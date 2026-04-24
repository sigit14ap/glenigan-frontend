const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const MODE = (process.env.NG_ENV || process.argv[2] || 'development').toLowerCase();
const ENV_FILE = MODE === 'production' ? '.env.production' : '.env';
const ENV_PATH = path.join(ROOT, ENV_FILE);
const OUT_DIR = path.join(ROOT, 'public');
const OUT_PATH = path.join(OUT_DIR, 'config.json');

function parse(src) {
  const out = {};
  for (const raw of src.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

function required(env, key) {
  const v = env[key];
  if (v === undefined || v === '') {
    throw new Error(`[load-env] missing required env var: ${key} in ${ENV_FILE}`);
  }
  return v;
}

function main() {
  if (!fs.existsSync(ENV_PATH)) {
    throw new Error(`[load-env] env file not found: ${ENV_PATH}. Copy .env.example to ${ENV_FILE}.`);
  }
  const env = parse(fs.readFileSync(ENV_PATH, 'utf8'));
  const production = String(required(env, 'NG_APP_PRODUCTION')).toLowerCase() === 'true';
  const apiBaseUrl = required(env, 'NG_APP_API_BASE_URL');
  const pageSize = Number.parseInt(required(env, 'NG_APP_DEFAULT_PAGE_SIZE'), 10);
  if (!Number.isFinite(pageSize) || pageSize <= 0) {
    throw new Error('[load-env] NG_APP_DEFAULT_PAGE_SIZE must be a positive integer');
  }
  const config = { production, apiBaseUrl, defaultPageSize: pageSize };
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(config, null, 2) + '\n');
  process.stdout.write(`[load-env] wrote ${path.relative(ROOT, OUT_PATH)} from ${ENV_FILE} (production=${production})\n`);
}

main();
