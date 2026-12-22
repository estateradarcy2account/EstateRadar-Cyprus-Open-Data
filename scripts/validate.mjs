#!/usr/bin/env node
// Checks every data file against datapackage.json. No dependencies: node scripts/validate.mjs
import { readFileSync, readdirSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const errors = [];
const check = (ok, message) => { if (!ok) errors.push(message); };

function parseCsv(text) {
  const rows = [[""]];
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    const row = rows.at(-1);
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { row[row.length - 1] += c; i += 1; }
      else if (c === '"') quoted = false;
      else row[row.length - 1] += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") row.push("");
    else if (c === "\n") rows.push([""]);
    else if (c !== "\r") row[row.length - 1] += c;
  }
  return rows.filter((row) => row.length > 1 || row[0] !== "");
}

const TYPES = {
  string: () => true,
  number: (v) => /^-?\d+(\.\d+)?$/.test(v),
  integer: (v) => /^-?\d+$/.test(v),
  date: (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)),
  yearmonth: (v) => /^\d{4}-(0[1-9]|1[0-2])$/.test(v),
};
const REQUIRED = ["source", "updated", "observation_period", "geography", "sample_size", "price_basis", "reliability", "reliability_reason", "methodology", "limitations", "canonical_url", "license"];

const pkg = JSON.parse(read("datapackage.json"));
check(read("CITATION.cff").includes(`version: ${pkg.version}\n`), "CITATION.cff and datapackage.json have different versions");
check(read("CHANGELOG.md").includes(`## ${pkg.version}`), "CHANGELOG.md has no entry for this version");
check(readdirSync(new URL("../data", import.meta.url)).filter((name) => !name.startsWith(".")).length === pkg.resources.length, "data/ and datapackage.json list different datasets");

for (const resource of pkg.resources) {
  const meta = resource["estateradar:metadata"] ?? {};
  for (const key of REQUIRED) check(meta[key] && (!Array.isArray(meta[key]) || meta[key].length), `${resource.name}: metadata.${key} is missing`);
  const [header, ...rows] = parseCsv(read(resource.path));
  const { fields, primaryKey } = resource.schema;
  check(header.join() === fields.map((f) => f.name).join(), `${resource.name}: header differs from the schema`);
  const json = JSON.parse(read(resource.path.replace(/\.csv$/, ".json")));
  check(JSON.stringify(json.metadata) === JSON.stringify(meta), `${resource.name}: JSON metadata differs from datapackage.json`);
  check(json.data.length === rows.length, `${resource.name}: JSON and CSV have a different number of rows`);
  // The overview tables are written by hand: their sample must be the one in the metadata.
  for (const [file, locale] of [["README.md", "en"], ["README.ru.md", "ru"]]) {
    const line = read(file).split("\n").find((text) => text.includes(`${resource.name}.csv)`)) ?? "";
    check(line.replace(/[,\s\u00a0]/g, "").includes(`|${meta.sample_size?.value}`), `${file}: the sample of ${resource.name} (${locale}) differs from its metadata`);
  }
  const keys = new Set();
  rows.forEach((row, n) => {
    const at = `${resource.name} row ${n + 2}`;
    check(row.length === fields.length, `${at}: ${row.length} cells`);
    fields.forEach((f, i) => {
      const value = row[i] ?? "";
      const original = json.data[n]?.[f.name];
      check(value === (original == null ? "" : String(original)), `${at}: ${f.name} differs between CSV and JSON`);
      if (value === "") { check(!f.constraints?.required, `${at}: ${f.name} is empty`); return; }
      check(TYPES[f.type]?.(value), `${at}: ${f.name} is not ${f.type}`);
      check(!f.constraints?.enum || f.constraints.enum.includes(value), `${at}: ${f.name} has an unexpected value`);
      check(!/^[=+@]/.test(value), `${at}: ${f.name} could run as a spreadsheet formula`);
    });
    keys.add(primaryKey.map((k) => row[header.indexOf(k)]).join("|"));
  });
  check(keys.size === rows.length, `${resource.name}: duplicate keys`);
  console.log(`${resource.name}: ${rows.length} rows`);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("OK");
