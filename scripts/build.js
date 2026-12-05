const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const JavaScriptObfuscator = require('javascript-obfuscator');

const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src', 'providers');
const V1_DIR = path.join(ROOT, 'providers');
const DIST_V1 = path.join(ROOT, 'dist', 'v1');
const DIST_V2 = path.join(ROOT, 'dist', 'v2');
const KEYS_PATH = path.join(ROOT, '.anivio-keys.json');

const SKIP_OBFUSCATE = new Set(['kisskh.js']);

function loadKeys() {
  const envEnv = process.env.ANV_ENVELOPE_KEY;
  const envSeal = process.env.ANV_SEAL_KEY;
  if (envEnv && envSeal) {
    return {
      envelopeKey: Buffer.from(envEnv.trim(), 'hex'),
      sealKey: Buffer.from(envSeal.trim(), 'hex'),
    };
  }
  if (!fs.existsSync(KEYS_PATH)) {
    throw new Error(`Missing ${KEYS_PATH}. Run initialization or set ANV_ENVELOPE_KEY / ANV_SEAL_KEY.`);
  }
  const raw = JSON.parse(fs.readFileSync(KEYS_PATH, 'utf8'));
  return {
    envelopeKey: Buffer.from(raw.envelopeKeyHex, 'hex'),
    sealKey: Buffer.from(raw.sealKeyHex, 'hex'),
  };
}

/**
 * Encrypts a short secret string for CryptoBridge.__anivio_unseal(hexPayload).
 * Format: "<24-hex-iv>:<hex(ciphertext || 16B GCM authTag)>"
 */
function sealStringForQuickJs(plaintext, sealKey) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', sealKey, iv);
  const ct = Buffer.concat([cipher.update(Buffer.from(plaintext, 'utf8')), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString('hex')}:${Buffer.concat([ct, tag]).toString('hex')}`;
}

/**
 * Wraps the entire obfuscated plugin in ANV1 envelope format for PluginRuntime.kt.
 * Format: "ANV1:<24-hex-iv>:<base64(ciphertext || 16B GCM authTag)>"
 */
function encryptAnv1Envelope(jsCode, envelopeKey) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', envelopeKey, iv);
  const ct = Buffer.concat([cipher.update(Buffer.from(jsCode, 'utf8')), cipher.final()]);
  const tag = cipher.getAuthTag();
  const payloadB64 = Buffer.concat([ct, tag]).toString('base64');
  return `ANV1:${iv.toString('hex')}:${payloadB64}`;
}

/**
 * Lexical JS scanner that replaces standalone 'https://...' or "https://..." string literals
 * with __anivio_unseal("<iv>:<ct>") while safely skipping comments, template literals, and regexes.
 */
function sealUrlStringLiterals(source, sealKey) {
  let out = '';
  let i = 0;
  const n = source.length;
  // Tracks whether a `/` at current position starts a regex literal
  let canRegex = true;

  function unescapeJsString(rawInner) {
    try {
      return JSON.parse('"' + rawInner.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\\\\([\\'"bfnrtu0-9x])/g, '\\$1') + '"');
    } catch (_) {
      return rawInner;
    }
  }

  while (i < n) {
    const ch = source[i];

    // Whitespace
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
      out += ch;
      i++;
      continue;
    }

    // Line comment
    if (ch === '/' && source[i + 1] === '/') {
      const end = source.indexOf('\n', i);
      if (end === -1) {
        out += source.slice(i);
        break;
      }
      out += source.slice(i, end);
      i = end;
      continue;
    }

    // Block comment
    if (ch === '/' && source[i + 1] === '*') {
      const end = source.indexOf('*/', i + 2);
      if (end === -1) {
        out += source.slice(i);
        break;
      }
      out += source.slice(i, end + 2);
      i = end + 2;
      continue;
    }

    // Regex literal
    if (ch === '/' && canRegex) {
      let j = i + 1;
      let inClass = false;
      while (j < n) {
        const c = source[j];
        if (c === '\\') { j += 2; continue; }
        if (c === '[') inClass = true;
        else if (c === ']' && inClass) inClass = false;
        else if (c === '/' && !inClass) { j++; break; }
        j++;
      }
      while (j < n && /[gimsuvy]/.test(source[j])) j++;
      out += source.slice(i, j);
      i = j;
      canRegex = false;
      continue;
    }

    // Single or Double quoted string literal
    if (ch === '\'' || ch === '"') {
      const quote = ch;
      let j = i + 1;
      let closed = false;
      while (j < n) {
        const c = source[j];
        if (c === '\\') { j += 2; continue; }
        if (c === quote) { closed = true; break; }
        j++;
      }
      if (!closed) {
        out += source.slice(i);
        break;
      }
      const rawLiteral = source.slice(i, j + 1);
      const inner = source.slice(i + 1, j);
      let decoded = null;
      try {
        decoded = vm.runInNewContext(rawLiteral);
      } catch (_) {
        decoded = null;
      }
      if (
        typeof decoded === 'string' &&
        /^https?:\/\/[^\s"'<>]+$/i.test(decoded) &&
        decoded.length >= 12 &&
        decoded.indexOf('http://www.w3.org/') !== 0
      ) {
        const sealed = sealStringForQuickJs(decoded, sealKey);
        out += `__anivio_unseal(${JSON.stringify(sealed)})`;
      } else {
        out += rawLiteral;
      }
      i = j + 1;
      canRegex = false;
      continue;
    }

    // Template literal (copy untouched)
    if (ch === '`') {
      let j = i + 1;
      while (j < n) {
        const c = source[j];
        if (c === '\\') { j += 2; continue; }
        if (c === '`') { j++; break; }
        j++;
      }
      out += source.slice(i, j);
      i = j;
      canRegex = false;
      continue;
    }

    // Track punctuation vs identifiers for regex context detection
    if (/[a-zA-Z0-9_$)\]]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[a-zA-Z0-9_$]/.test(source[j])) j++;
      const word = source.slice(i, j);
      out += word;
      i = j;
      canRegex = /^(return|case|throw|typeof|void|delete|in|of|instanceof|new|else|await|yield)$/.test(word);
      continue;
    }

    out += ch;
    canRegex = '(=,:;!&|?{([+-*~%^<>'.indexOf(ch) !== -1;
    i++;
  }

  return out;
}

const OBFUSCATOR_OPTS = {
  compact: true,
  identifierNamesGenerator: 'hexadecimal',
  renameGlobals: false,
  renameProperties: false,
  reservedNames: [
    '^getStreams$',
    '^onSettings$',
    '^getChapters$',
    '^getChapterImages$',
    '^SCRAPER_SETTINGS$',
    '^SCRAPER_ID$',
    '^module$',
    '^exports$',
    '^globalThis$',
    '^require$',
    '^cheerio$',
    '^fetch$',
    '^console$',
    '^__anivio_unseal$',
  ],
  stringArray: true,
  stringArrayEncoding: ['rc4'],
  stringArrayRotate: true,
  stringArrayShuffle: true,
  stringArrayThreshold: 0.9,
  splitStrings: true,
  splitStringsChunkLength: 8,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.45,
  numbersToExpressions: true,
  transformObjectKeys: true,
  deadCodeInjection: false,
  selfDefending: false,
  debugProtection: false,
  domainLock: [],
};

function obfuscateQuickJs(code, filename) {
  if (SKIP_OBFUSCATE.has(filename)) return code;
  const res = JavaScriptObfuscator.obfuscate(code, OBFUSCATOR_OPTS);
  return res.getObfuscatedCode();
}

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDirRecursive(s, d);
    else fs.copyFileSync(s, d);
  }
}

function main() {
  const { envelopeKey, sealKey } = loadKeys();
  if (!fs.existsSync(SRC_DIR)) {
    throw new Error(`Readable sources directory missing: ${SRC_DIR}`);
  }

  const files = fs.readdirSync(SRC_DIR).filter(f => f.endsWith('.js')).sort();
  if (files.length === 0) throw new Error('No .js files found in src/providers');

  fs.mkdirSync(V1_DIR, { recursive: true });
  fs.mkdirSync(path.join(DIST_V1, 'providers'), { recursive: true });
  fs.mkdirSync(path.join(DIST_V2, 'providers'), { recursive: true });

  let sealedCount = 0;
  let unsealedFallbackCount = 0;

  for (const file of files) {
    const srcPath = path.join(SRC_DIR, file);
    const rawCode = fs.readFileSync(srcPath, 'utf8');

    // Seal URL literals + native Anivio guard -> obfuscate -> ANV1 AES-256-GCM envelope
    // Both tracked providers/*.js (and dist/v1 + dist/v2) emit ANV1-encrypted bundles now.
    let v2Source = rawCode;
    if (!SKIP_OBFUSCATE.has(file)) {
      const candidateSealed = sealUrlStringLiterals(rawCode, sealKey);
      try {
        new vm.Script(`(function(){\n${candidateSealed}\n})();`);
        v2Source = candidateSealed;
        sealedCount++;
      } catch (e) {
        console.warn(`[build] URL-seal parse fallback for ${file}: ${e.message}`);
        unsealedFallbackCount++;
      }
    } else {
      unsealedFallbackCount++;
    }

    const guardToken = sealStringForQuickJs('ANIVIO_OK', sealKey);
    const guardedV2 = `if(typeof __anivio_unseal!=="function"||__anivio_unseal(${JSON.stringify(guardToken)})!=="ANIVIO_OK"){throw new Error("Anivio native runtime required");}\n` + v2Source;
    const obfV2 = SKIP_OBFUSCATE.has(file) ? guardedV2 : obfuscateQuickJs(guardedV2, file);
    const encV2 = encryptAnv1Envelope(obfV2, envelopeKey);

    fs.writeFileSync(path.join(V1_DIR, file), encV2, 'utf8');
    fs.writeFileSync(path.join(DIST_V1, 'providers', file), encV2, 'utf8');
    fs.writeFileSync(path.join(DIST_V2, 'providers', file), encV2, 'utf8');
  }

  // Copy manifest.json & icons/ to dist/v1 and dist/v2
  for (const distRoot of [DIST_V1, DIST_V2]) {
    fs.copyFileSync(path.join(ROOT, 'manifest.json'), path.join(distRoot, 'manifest.json'));
    copyDirRecursive(path.join(ROOT, 'icons'), path.join(distRoot, 'icons'));
  }

  console.log(`Built ${files.length} providers -> ANV1 + __anivio_unseal across providers/, dist/v1, dist/v2 (${sealedCount} URL-sealed, ${unsealedFallbackCount} guard-sealed).`);
}

main();
