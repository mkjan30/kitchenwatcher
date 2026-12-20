#!/usr/bin/env node
// Lists CPSC recalls that look kitchen-related and aren't in data/recalls.json yet. A person then reads each notice and adds it
// by hand (PLAN.md "Recall alerts"); nothing is published from here.
// Usage: npm run check:recalls   (--test runs the parser self-check)
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib.mjs';

const KITCHEN = /blend|juicer|\bmixer|toast|microwave|oven|\branges?\b|cooktop|stove|air.?fry|fryer|cooker|crock|kettle|coffee|espresso|french press|cookware|skillet|\bpans?\b|\bpots?\b|saut|\bknife|\bknives|cutlery|grater|mandoline|food process|chopper|slicer|refrigerat|freezer|fridge|dishwasher|\bice (maker|crush)|waffle|griddle|grill|kitchen|bakeware|\bbowl|\bmug|tumbler|pitcher|\bmills?\b|grinder|fire (ext|spray)|sous vide|dehydrat|popcorn|thermometer|cann(er|ing)|cutting board|carafe|thermos|food (jar|storage)|utensil|can opener|vacuum seal|\bwok|fondue|smoke (alarm|detector)|carbon monoxide/i;

// The API reports its own outages as HTTP 200 with one fake "recall" titled "Error…". That must never read as "no recalls".
export function parse(text) {
  const d = JSON.parse(text);
  if (!Array.isArray(d)) throw new Error('unexpected response');
  const err = d.find((r) => !r.RecallNumber || /^Error/.test(r.Title ?? ''));
  if (err) throw new Error(err.Title ?? 'record without a number');
  return d;
}
const isKitchen = (r) => KITCHEN.test([r.Title, ...r.Products.map((p) => `${p.Name} ${p.Type}`)].join(' '));

if (process.argv.includes('--test')) {
  assert.throws(() => parse('[{"RecallNumber":null,"Title":"Error retrieving Recalls: The underlying provider failed on Open."}]'));
  assert.deepEqual(parse('[]'), []);
  assert(isKitchen({ Title: 'Acme Recalls Toaster Ovens', Products: [] }) && !isKitchen({ Title: 'Acme Recalls Bicycles', Products: [] }));
  console.log('check-recalls: self-test ok');
  process.exit(0);
}

const { checked, recalls } = JSON.parse(readFileSync(join(ROOT, 'data/recalls.json'), 'utf8'));
const have = new Set(recalls.map((r) => r.number.replace('-', '')));
// Look back two weeks before the last check: CPSC sometimes posts late.
const start = new Date(Date.parse(checked) - 14 * 864e5).toISOString().slice(0, 10);
const url = `https://www.saferproducts.gov/RestWebServices/Recall?format=json&RecallDateStart=${start}`;

let found;
for (let n = 0; !found; n++) {
  try {
    found = parse(await (await fetch(url, { signal: AbortSignal.timeout(60_000) })).text());
  } catch (e) {
    if (n === 6) { console.error(`check-recalls: FAILED, CPSC database unavailable (${e.message}). This does not mean there are no recalls.`); process.exit(1); }
    await new Promise((r) => setTimeout(r, 1000 * 2 ** n));
  }
}
const fresh = found.filter((r) => isKitchen(r) && !have.has(r.RecallNumber)).sort((a, b) => b.RecallDate.localeCompare(a.RecallDate));
console.log(`check-recalls: ${found.length} recalls since ${start}, ${fresh.length} possible kitchen recalls not on /recalls/`);
for (const r of fresh) console.log(`  ${r.RecallDate.slice(0, 10)}  ${r.RecallNumber}  ${r.Title}\n    ${r.URL}`);
