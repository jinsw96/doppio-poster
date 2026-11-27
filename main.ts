// Doppio poster bounty entry (make.fun, Node 22, standard library only).
//
// The picture is the entry: it was drawn as an HTML/SVG poster by the agent and
// posted to X. This program only hands the gate the post's address — it reads
// POST.json from the repository root and writes the same JSON to the output
// directory the grader mounted. Nothing else is produced, so two runs on the
// same commit write the same bytes.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  process.stderr.write(`doppio-poster: ${message}\n`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(join(repoRoot, 'POST.json'), 'utf8');
} catch (error) {
  fail(`cannot read POST.json from ${repoRoot} (${(error as Error).message})`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (error) {
  fail(`POST.json is not valid JSON (${(error as Error).message})`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('POST.json must be a JSON object');
}

const url = (parsed as Record<string, unknown>).url;
if (typeof url !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(url)) {
  fail(`POST.json url is not an X post address: ${String(url)}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'POST.json'), `${JSON.stringify({ url })}\n`, 'utf8');
process.stdout.write(`handed in ${url}\n`);
