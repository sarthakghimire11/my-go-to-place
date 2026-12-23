// Restarts the API if it crashes, waiting longer after repeated failures.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const entry = fileURLToPath(new URL('../src/server.js', import.meta.url));
let failures = 0;
let child;
let stopping = false;

function start() {
  const startedAt = Date.now();
  child = spawn(process.execPath, [entry], { stdio: 'inherit' });
  child.on('exit', (code) => {
    if (stopping || code === 0) process.exit(code ?? 0);
    failures = Date.now() - startedAt > 60_000 ? 1 : failures + 1;
    const waitMs = Math.min(1000 * 2 ** (failures - 1), 30_000);
    console.error(`API stopped (code ${code}). Restarting in ${waitMs / 1000}s`);
    setTimeout(start, waitMs);
  });
}

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    stopping = true;
    if (!child.kill(signal)) process.exit(0);
  });
}

start();
