import { compare, inventory, parseManifest } from './manifest.js';

const files = document.querySelector('#files');
const manifest = document.querySelector('#manifest');
const credit = document.querySelector('#credit');
const showCredit = document.querySelector('#show-credit');
const result = document.querySelector('#result');
const rows = document.querySelector('#rows');
const table = document.querySelector('#results');
const actions = Array.from(document.querySelectorAll('button'));
const create = document.querySelector('#create');
const verify = document.querySelector('#verify');
const sample = document.querySelector('#sample');
let nextUrl;

showCredit.addEventListener('change', () => { credit.hidden = !showCredit.checked; });

function render(records) {
  rows.replaceChildren();
  for (const {name, status, detail} of records) {
    const row = document.createElement('tr');
    row.insertCell().textContent = name;
    row.insertCell().textContent = detail ? `${status} — ${detail}` : status;
    rows.append(row);
  }
  table.hidden = false;
}

async function run(action) {
  actions.forEach((button) => { button.disabled = true; });
  table.hidden = true;
  result.textContent = 'Checking files…';
  try { await action(); }
  catch (error) { result.textContent = error instanceof Error ? error.message : 'Could not read the files.'; }
  finally { actions.forEach((button) => { button.disabled = false; }); }
}

create.addEventListener('click', () => run(async () => {
  const entries = await inventory(Array.from(files.files));
  const data = { version: 1, algorithm: 'SHA-256', files: entries };
  if (showCredit.checked) data.credit = 'Built with research-handoff-kit by skdas20';
  if (nextUrl) URL.revokeObjectURL(nextUrl);
  nextUrl = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2) + '\n'], {type: 'application/json'}));
  const link = document.createElement('a');
  link.href = nextUrl;
  link.download = 'research-manifest.json';
  link.click();
  render(entries.map((entry) => ({name: entry.name, status: 'Recorded'})));
  result.textContent = 'Manifest downloaded. Review its filenames before sharing.';
}));

function showComparison(expected, actual) {
  const records = compare(expected, actual);
  render(records);
  const verified = records.filter((entry) => entry.status === 'Verified').length;
  result.textContent = `${verified} of ${expected.length} expected files verified. See the table for changes, extras, or missing inputs.`;
}

verify.addEventListener('click', () => run(async () => {
  const file = manifest.files[0];
  if (!file || file.size > 512 * 1024) throw new Error('Choose a JSON manifest no larger than 512 KiB.');
  const expected = parseManifest(await file.text());
  const chosen = Array.from(files.files);
  showComparison(expected, chosen.length ? await inventory(chosen) : []);
}));

sample.addEventListener('click', () => run(async () => {
  const [manifestResponse, dataResponse] = await Promise.all([
    fetch('./sample/manifest.json'), fetch('./sample/observations.csv'),
  ]);
  if (!manifestResponse.ok || !dataResponse.ok) throw new Error('The bundled example is unavailable.');
  const expected = parseManifest(await manifestResponse.text());
  const input = new File([await dataResponse.blob()], 'observations.csv');
  showComparison(expected, await inventory([input]));
}));
