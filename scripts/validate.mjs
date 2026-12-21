// Minimal sanity check so a typo in resume.json fails the build, not the live site.
import { readFileSync } from 'node:fs';

const file = new URL('../src/data/resume.json', import.meta.url);
let data;
try { data = JSON.parse(readFileSync(file, 'utf8')); }
catch (e) { console.error('resume.json is not valid JSON:', e.message); process.exit(1); }

const errors = [];
const need = (cond, msg) => { if (!cond) errors.push(msg); };
const ym = /^\d{4}-(0[1-9]|1[0-2])$/;

need(data.basics?.name, 'basics.name is required');
need(data.basics?.label, 'basics.label is required');
need(Array.isArray(data.work) && data.work.length, 'work must be a non-empty array');
(data.work ?? []).forEach((w, i) => {
  need(w.name && w.position, `work[${i}] needs name and position`);
  need(ym.test(w.startDate ?? ''), `work[${i}].startDate must look like 2024-03`);
  if (w.endDate) need(ym.test(w.endDate), `work[${i}].endDate must look like 2024-03`);
});
(data.projects ?? []).forEach((p, i) => {
  need(p.name, `projects[${i}] needs a name`);
  need(ym.test(p.startDate ?? ''), `projects[${i}] (${p.name}) startDate must look like 2024-03`);
  if (p.endDate) need(ym.test(p.endDate), `projects[${i}] (${p.name}) endDate must look like 2024-03`);
  need(Array.isArray(p.keywords ?? []), `projects[${i}] (${p.name}) keywords must be an array`);
});

if (errors.length) { console.error('resume.json problems:\n - ' + errors.join('\n - ')); process.exit(1); }
console.log('resume.json OK');
