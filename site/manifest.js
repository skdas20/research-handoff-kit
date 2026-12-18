export const maxBytes = 50 * 1024 * 1024;
export const maxFiles = 100;

function validName(name) {
  return typeof name === 'string' && name.length > 0 && name.length <= 255
    && !/[/\\\u0000-\u001f]/u.test(name) && name !== '.' && name !== '..';
}

export async function inventory(files) {
  if (!files.length || files.length > maxFiles) throw new Error('Choose between 1 and 100 files.');
  if (files.reduce((sum, file) => sum + file.size, 0) > maxBytes) {
    throw new Error('Together the files must be 50 MiB or smaller.');
  }
  const names = new Set();
  for (const file of files) {
    if (!validName(file.name) || names.has(file.name)) {
      throw new Error('Use unique filenames without path separators or control characters.');
    }
    names.add(file.name);
  }
  const entries = [];
  for (const file of files) {
    const hash = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
    const sha256 = Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('');
    entries.push({ name: file.name, bytes: file.size, sha256 });
  }
  return entries.sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
}

export function parseManifest(text) {
  const manifest = JSON.parse(text);
  if (manifest?.version !== 1 || manifest?.algorithm !== 'SHA-256'
    || !Array.isArray(manifest.files) || !manifest.files.length || manifest.files.length > maxFiles) {
    throw new Error('Choose a version 1 manifest exported from this kit.');
  }
  const names = new Set();
  for (const entry of manifest.files) {
    if (!validName(entry?.name) || names.has(entry.name)
      || !Number.isSafeInteger(entry.bytes) || entry.bytes < 0 || entry.bytes > maxBytes
      || typeof entry.sha256 !== 'string' || !/^[0-9a-f]{64}$/.test(entry.sha256)) {
      throw new Error('The manifest has an invalid or duplicate entry.');
    }
    names.add(entry.name);
  }
  return manifest.files;
}

export function compare(expected, actual) {
  const known = new Map(actual.map((entry) => [entry.name, entry]));
  const expectedNames = new Set(expected.map((entry) => entry.name));
  return [
    ...expected.map((entry) => {
      const current = known.get(entry.name);
      return {
        name: entry.name,
        status: !current ? 'Missing'
          : current.sha256 === entry.sha256 && current.bytes === entry.bytes ? 'Verified' : 'Changed',
        ...(current && (current.sha256 !== entry.sha256 || current.bytes !== entry.bytes)
          ? { detail: `Expected ${entry.bytes} bytes; observed ${current.bytes} bytes.` +
            (current.bytes === entry.bytes ? ' Contents differ.' : '') } : {}),
      };
    }),
    ...actual.filter((entry) => !expectedNames.has(entry.name))
      .map((entry) => ({ name: entry.name, status: 'Extra' })),
  ];
}
