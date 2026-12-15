const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(ROOT, 'manifest.json');
const V1_DIR = path.join(ROOT, 'providers');
const V2_DIR = path.join(ROOT, 'dist', 'v2', 'providers');
const KEYS_PATH = path.join(ROOT, '.anivio-keys.json');

function loadKeys() {
  const keys = JSON.parse(fs.readFileSync(KEYS_PATH, 'utf8'));
  return {
    envelopeKey: Buffer.from(keys.envelopeKeyHex, 'hex'),
    sealKey: Buffer.from(keys.sealKeyHex, 'hex'),
  };
}

function decryptAnv1Envelope(payload, envelopeKey) {
  if (!payload.startsWith('ANV1:')) {
    throw new Error('Missing ANV1: prefix');
  }
  const rest = payload.slice(5);
  const colon = rest.indexOf(':');
  if (colon === -1) throw new Error('Malformed ANV1 envelope');
  const iv = Buffer.from(rest.slice(0, colon), 'hex');
  const combined = Buffer.from(rest.slice(colon + 1), 'base64');
  const ct = combined.subarray(0, combined.length - 16);
  const tag = combined.subarray(combined.length - 16);
  const decipher = crypto.createDecipheriv('aes-256-gcm', envelopeKey, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(ct), decipher.final()]).toString('utf8');
}

function unsealForQuickJs(hexPayload, sealKey) {
  const colon = String(hexPayload || '').indexOf(':');
  if (colon === -1) return '';
  const iv = Buffer.from(hexPayload.slice(0, colon), 'hex');
  const combined = Buffer.from(hexPayload.slice(colon + 1), 'hex');
  const ct = combined.subarray(0, combined.length - 16);
  const tag = combined.subarray(combined.length - 16);
  const decipher = crypto.createDecipheriv('aes-256-gcm', sealKey, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(ct), decipher.final()]).toString('utf8');
}

/**
 * Evaluates code inside the EXACT PluginRuntime.kt wrapper:
 * var module = { exports: {} }; var exports = module.exports; (function() { ... })();
 */
function evalLikeAnivioPluginRuntime(code, filename, { includeUnseal = false, sealKey = null } = {}) {
  const mod = { exports: {} };
  const sandbox = {
    module: mod,
    exports: mod.exports,
    SCRAPER_ID: filename,
    SCRAPER_SETTINGS: {},
    fetch: globalThis.fetch,
    URL: globalThis.URL,
    URLSearchParams: globalThis.URLSearchParams,
    console: { log() {}, warn() {}, error() {}, info() {}, debug() {} },
    Promise,
    JSON,
    Math,
    Date,
    RegExp,
    Array,
    Object,
    String,
    Number,
    Boolean,
    Error,
    parseInt,
    parseFloat,
    isNaN,
    encodeURIComponent,
    decodeURIComponent,
    atob: globalThis.atob,
    btoa: globalThis.btoa,
    TextEncoder: globalThis.TextEncoder,
    TextDecoder: globalThis.TextDecoder,
    Uint8Array: globalThis.Uint8Array,
    globalThis: null,
  };
  sandbox.globalThis = sandbox;
  sandbox.global = sandbox;
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  if (includeUnseal) {
    sandbox.__anivio_unseal = (hexPayload) => {
      try {
        return unsealForQuickJs(hexPayload, sealKey);
      } catch (_) {
        return '';
      }
    };
  }
  const wrapped = `(function() {\n${code}\n})();`;
  vm.runInNewContext(wrapped, sandbox, { filename });
  const getStreams = (mod.exports && mod.exports.getStreams) || sandbox.getStreams;
  const onSettings = (mod.exports && mod.exports.onSettings) || sandbox.onSettings;
  return { getStreams, onSettings };
}

(async () => {
  const { envelopeKey, sealKey } = loadKeys();
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const v1Files = fs.readdirSync(V1_DIR).filter(f => f.endsWith('.js')).sort();
  const v2Files = fs.readdirSync(V2_DIR).filter(f => f.endsWith('.js')).sort();

  if (v1Files.length !== manifest.scrapers.length || v2Files.length !== manifest.scrapers.length) {
    throw new Error(`Count mismatch: manifest=${manifest.scrapers.length} v1=${v1Files.length} v2=${v2Files.length}`);
  }

  let evalFailures = 0;
  for (const sc of manifest.scrapers) {
    const file = path.basename(sc.filename);
    const v1Enc = fs.readFileSync(path.join(V1_DIR, file), 'utf8');
    const v2Enc = fs.readFileSync(path.join(V2_DIR, file), 'utf8');

    // 1. Verify v1 (providers/*.js) ANV1 decrypts & executes cleanly with __anivio_unseal
    let v1Code = '';
    try {
      v1Code = decryptAnv1Envelope(v1Enc, envelopeKey);
      const r1 = evalLikeAnivioPluginRuntime(v1Code, `v1/${file}`, { includeUnseal: true, sealKey });
      if (typeof r1.getStreams !== 'function') throw new Error('v1 missing getStreams');
    } catch (e) {
      console.error(`FAIL v1 eval ${file}: ${e.message}`);
      evalFailures++;
    }

    // 2. Verify v1 REJECTS execution outside Anivio (missing __anivio_unseal)
    try {
      evalLikeAnivioPluginRuntime(v1Code, `v1-no-unseal/${file}`, { includeUnseal: false });
      console.error(`FAIL v1 anti-copy check ${file}: executed without __anivio_unseal!`);
      evalFailures++;
    } catch (_) {
      // Expected throw!
    }

    // 3. Verify v2 ANV1 decrypts & executes cleanly with __anivio_unseal
    let v2Code = '';
    try {
      v2Code = decryptAnv1Envelope(v2Enc, envelopeKey);
      const r2 = evalLikeAnivioPluginRuntime(v2Code, `v2/${file}`, { includeUnseal: true, sealKey });
      if (typeof r2.getStreams !== 'function') throw new Error('v2 missing getStreams');
    } catch (e) {
      console.error(`FAIL v2 eval ${file}: ${e.message}`);
      evalFailures++;
    }

    // 4. Verify v2 REJECTS execution outside Anivio (missing __anivio_unseal)
    try {
      evalLikeAnivioPluginRuntime(v2Code, `v2-no-unseal/${file}`, { includeUnseal: false });
      console.error(`FAIL v2 anti-copy check ${file}: executed without __anivio_unseal!`);
      evalFailures++;
    } catch (_) {
      // Expected throw!
    }
  }

  console.log(`Static & Runtime Eval Check: ${manifest.scrapers.length} providers checked, evalFailures=${evalFailures}`);
  if (evalFailures > 0) process.exit(1);

  // 5. Live smoke test across representative providers (both providers/*.js and dist/v2 ANV1 encrypted)
  const SMOKE = [
    { file: 'subsplease.js', id: '209867', type: 'tv', s: 1, e: 1 },
    { file: 'animeworldindia.js', id: '1429', type: 'tv', s: 1, e: 1 },
    { file: 'kotokai.js', id: '603', type: 'tv', s: 1, e: 1 },
    { file: 'anv.js', id: '603', type: 'tv', s: 1, e: 1 },
    { file: 'anifam.js', id: '1429', type: 'tv', s: 1, e: 1 },
    { file: 'moviebox.js', id: '603', type: 'tv', s: 1, e: 1 },
    { file: 'hinatatv.js', id: '603', type: 'tv', s: 1, e: 1 },
    { file: 'anigato.js', id: '603', type: 'tv', s: 1, e: 1 },
    { file: 'zanix.js', id: '603', type: 'tv', s: 1, e: 1 },
    { file: 'hentaimama.js', id: '603', type: 'tv', s: 1, e: 1 },
  ];

  let liveFailures = 0;
  for (const tc of SMOKE) {
    const v1Code = decryptAnv1Envelope(fs.readFileSync(path.join(V1_DIR, tc.file), 'utf8'), envelopeKey);
    const v2Code = decryptAnv1Envelope(fs.readFileSync(path.join(V2_DIR, tc.file), 'utf8'), envelopeKey);

    const p1 = evalLikeAnivioPluginRuntime(v1Code, `v1/${tc.file}`, { includeUnseal: true, sealKey });
    const p2 = evalLikeAnivioPluginRuntime(v2Code, `v2/${tc.file}`, { includeUnseal: true, sealKey });

    const [s1, s2] = await Promise.all([
      p1.getStreams(tc.id, tc.type, tc.s, tc.e),
      p2.getStreams(tc.id, tc.type, tc.s, tc.e),
    ]);

    const ok1 = Array.isArray(s1) && s1.length > 0 && typeof s1[0].url === 'string' && s1[0].url.length > 0;
    const ok2 = Array.isArray(s2) && s2.length > 0 && typeof s2[0].url === 'string' && s2[0].url.length > 0;
    console.log(`  Smoke ${tc.file} (${tc.id}): v1=${ok1 ? s1.length + ' streams' : 'FAIL'} | v2=${ok2 ? s2.length + ' streams' : 'FAIL'}`);
    if (!ok1 || !ok2) liveFailures++;
  }

  console.log(`Live Smoke Failures: ${liveFailures}`);
  process.exit(liveFailures > 0 ? 1 : 0);
})();
