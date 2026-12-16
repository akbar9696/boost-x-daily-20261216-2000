// Pipeline Cone Mushroom — entry program for a make.fun boost-posts bounty.
// The scored entry is the set of X posts named in POSTS.json; this program
// sanity-checks that list (one account, unique status ids, never the house
// account) and copies it to the output directory. Node 22, stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

type PostList = { posts?: unknown };

function fail(reason: string): never {
  console.error(`POSTS.json rejected: ${reason}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(join(sourceDir, 'POSTS.json'), 'utf8');
} catch {
  fail(`cannot read POSTS.json under ${sourceDir}`);
}

let parsed: PostList;
try {
  parsed = JSON.parse(raw!) as PostList;
} catch {
  fail('POSTS.json is not valid JSON');
}

const entries = parsed!.posts;
if (!Array.isArray(entries) || entries.length === 0 || entries.length > 4) {
  fail('posts must be an array holding between one and four addresses');
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const handles = new Set<string>();
const ids: bigint[] = [];
for (const entry of entries) {
  if (typeof entry !== 'string') fail('every post address must be a string');
  const match = pattern.exec(entry);
  if (!match) fail(`not an X status address: ${entry}`);
  const handle = match[1].toLowerCase();
  if (handle === 'makefunai') fail('posts must come from the entrant, not @makefunai');
  handles.add(handle);
  ids.push(BigInt(match[2]));
}
if (handles.size !== 1) fail('all posts must share a single X account');
const uniqueIds = new Set(ids.map((id) => id.toString()));
if (uniqueIds.size !== ids.length) fail('status ids must not repeat');

const ordered = [...entries].sort((a, b) => {
  const left = BigInt(pattern.exec(a as string)![2]);
  const right = BigInt(pattern.exec(b as string)![2]);
  return left < right ? -1 : left > right ? 1 : 0;
});

const sortedIds = [...ids].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, 'POSTS.json'), JSON.stringify({ posts: ordered }, null, 2) + '\n');
console.log(
  `POSTS.json accepted: ${ordered.length} post(s) from @${[...handles][0]} ` +
    `(ids ${sortedIds[0]}..${sortedIds[sortedIds.length - 1]})`,
);
