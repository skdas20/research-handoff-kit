import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compare, inventory, parseManifest } from '../site/manifest.js';

const file = (name, content) => new File([content], name);

test('records stable SHA-256 digests without contents', async () => {
  const records = await inventory([file('b.csv','abc'), file('a.csv','')]);
  assert.deepEqual(records.map((entry) => entry.name), ['a.csv','b.csv']);
  assert.deepEqual(records[1], {
    name:'b.csv', bytes:3, sha256:'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
  });
  const parsed = parseManifest(JSON.stringify({version:1, algorithm:'SHA-256', files:records}));
  assert.deepEqual(parsed, records);
});

test('distinguishes missing, changed, verified, and extra even with equal byte counts', async () => {
  const [expected, actual] = await Promise.all([
    inventory([file('a','X'), file('b','X'), file('c','X')]),
    inventory([file('a','X'), file('b','Y'), file('d','X')]),
  ]);
  assert.deepEqual(compare(expected,actual).map(({status}) => status),
    ['Verified','Changed','Missing','Extra']);
});

test('rejects duplicate file identities', async () => {
  await assert.rejects(inventory([file('a','X'), file('a','Y')]), /unique/);
  const files = await inventory([file('a','X')]);
  assert.throws(() => parseManifest(JSON.stringify({version:1, algorithm:'SHA-256', files:[...files,...files]})), /duplicate/);
});


test('rejects combined file sizes over 50 MiB before reading contents', async () => {
  let reads = 0;
  const large = (name, size) => ({
    name, size, async arrayBuffer() { reads++; return new ArrayBuffer(0); },
  });
  await assert.rejects(inventory([large('a', 50 * 1024 * 1024 + 1)]), /50 MiB/);
  await assert.rejects(inventory([large('a', 25 * 1024 * 1024),
    large('b', 25 * 1024 * 1024 + 1)]), /50 MiB/);
  assert.equal(reads, 0);
});
