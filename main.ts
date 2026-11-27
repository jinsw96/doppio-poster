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

// Accept every post-address shape the rules allow: x.com or twitter.com, an
// optional www./mobile. prefix, and X's own /i/web/status/<id> form, with any
// query or fragment after the id read past. A bare numeric id is refused: the
// gate wants the address, not just the id.
const POST_ADDRESS = /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:[A-Za-z0-9_]+\/status|[iI]\/web\/status)\/(\d+)(?:[?#].*)?$/;

const url = (parsed as Record<string, unknown>).url;
const match = typeof url === 'string' ? POST_ADDRESS.exec(url) : null;
if (!match) {
  fail(`POST.json url is not an X post address: ${String(url)}`);
}

// The address goes into the output as it is written in POST.json, trimmed: the
// gate compares it with the post the house read, so nothing is rewritten here.
// Only the id is logged, and two runs of the same commit therefore write the
// same bytes.
const postId = match[1];
const address = (url as string).trim();

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'POST.json'), `${JSON.stringify({ url: address })}\n`, 'utf8');
process.stdout.write(`handed in post ${postId}: ${address}\n`);
