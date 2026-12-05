const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const KEYS_PATH = path.join(ROOT, '.anivio-keys.json');
const DIST_DIR = path.join(ROOT, 'dist');

function runNode(scriptRel) {
  console.log(`\n==> Running ${scriptRel}...`);
  const res = spawnSync(process.execPath, [path.join(ROOT, scriptRel)], {
    cwd: ROOT,
    stdio: 'inherit',
  });
  if (res.status !== 0) {
    throw new Error(`${scriptRel} failed with exit code ${res.status}`);
  }
}

function execOrThrow(cmd, args, opts = {}) {
  const res = spawnSync(cmd, args, { stdio: 'inherit', ...opts });
  if (res.status !== 0) {
    throw new Error(`Command failed (${cmd} ${args.join(' ')}): exit ${res.status}`);
  }
}

function loadDeployConfig() {
  const keys = fs.existsSync(KEYS_PATH) ? JSON.parse(fs.readFileSync(KEYS_PATH, 'utf8')) : {};
  return {
    sshHost: process.env.ANIVIO_VPS_HOST || keys.vpsSshHost || 'oracle',
    remoteWebRoot: process.env.ANIVIO_VPS_WEB_ROOT || keys.vpsWebRoot || '/var/www/anivio-plugins',
    cfZoneId: process.env.CF_ZONE_ID || keys.cfZoneId || '',
    cfApiToken: process.env.CF_API_TOKEN || keys.cfApiToken || '',
  };
}

async function purgeCloudflare(cfZoneId, cfApiToken) {
  if (!cfZoneId || !cfApiToken) {
    console.log('Skipping Cloudflare purge (missing cfZoneId or cfApiToken in .anivio-keys.json / env).');
    return;
  }
  console.log('\n==> Purging Cloudflare edge cache...');
  const res = await fetch(`https://api.cloudflare.com/client/v4/zones/${cfZoneId}/purge_cache`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${cfApiToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ purge_everything: true }),
  });
  const json = await res.json();
  if (!res.ok || !json.success) {
    throw new Error(`Cloudflare purge failed: ${JSON.stringify(json.errors || json)}`);
  }
  console.log('Cloudflare cache purged cleanly.');
}

async function main() {
  const cfg = loadDeployConfig();

  // 1. Build ANV1 + __anivio_unseal encrypted bundles
  runNode('scripts/build.js');

  // 2. Verify all 48 providers (eval + live smoke checks)
  runNode('scripts/verify.js');

  // 3. Upload dist/v1 + dist/v2 to VPS via compressed single tarball
  const tarPath = path.join(os.tmpdir(), `anivio_dist_${Date.now()}.tar.gz`);
  try {
    console.log(`\n==> Packing dist/ and uploading to ${cfg.sshHost}...`);
    execOrThrow('tar', ['-czf', tarPath, '-C', DIST_DIR, '.']);
    execOrThrow('scp', ['-q', tarPath, `${cfg.sshHost}:/tmp/anivio_dist.tar.gz`]);

    const remoteScript = [
      'set -euo pipefail',
      'rm -rf /tmp/anivio_dist_stage',
      `mkdir -p /tmp/anivio_dist_stage "${cfg.remoteWebRoot}/v2"`,
      'tar -xzf /tmp/anivio_dist.tar.gz -C /tmp/anivio_dist_stage',
      'rm -f /tmp/anivio_dist.tar.gz',
      `cp -a /tmp/anivio_dist_stage/v1/. "${cfg.remoteWebRoot}/"`,
      `cp -a /tmp/anivio_dist_stage/v2/. "${cfg.remoteWebRoot}/v2/"`,
      'rm -rf /tmp/anivio_dist_stage',
      `chmod -R a+rX "${cfg.remoteWebRoot}"`,
      `echo "VPS deployed: v1=$(ls "${cfg.remoteWebRoot}/providers" | wc -l) v2=$(ls "${cfg.remoteWebRoot}/v2/providers" | wc -l)"`,
    ].join('\n');

    const sshRes = spawnSync('ssh', [cfg.sshHost, 'bash -s'], {
      input: remoteScript,
      stdio: ['pipe', 'inherit', 'inherit'],
    });
    if (sshRes.status !== 0) {
      throw new Error(`Remote deploy failed with exit code ${sshRes.status}`);
    }
  } finally {
    if (fs.existsSync(tarPath)) fs.unlinkSync(tarPath);
  }

  // 4. Purge Cloudflare cache
  await purgeCloudflare(cfg.cfZoneId, cfg.cfApiToken);

  // 5. Optional --push flag to commit & push updated ANV1 providers/manifest to origin/main
  if (process.argv.includes('--push')) {
    console.log('\n==> Pushing ANV1 artifacts to GitHub...');
    execOrThrow('git', ['add', 'providers/', 'manifest.json', 'README.md', '.gitignore', 'package.json', 'scripts/'], { cwd: ROOT });
    const status = execFileSync('git', ['status', '--short'], { cwd: ROOT, encoding: 'utf8' });
    if (status.trim()) {
      execOrThrow('git', ['commit', '-m', 'chore(deploy): build & sync ANV1 providers'], { cwd: ROOT });
      execOrThrow('git', ['push', 'origin', 'main'], { cwd: ROOT });
    } else {
      console.log('Nothing new to commit on git.');
    }
  }

  console.log('\nDeploy complete!');
}

main().catch((err) => {
  console.error('\nDEPLOY ERROR:', err && err.message ? err.message : err);
  process.exit(1);
});
