import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import test from "node:test";
import { join } from "node:path";

const roots = ["app", "components", "content"];
function files(path) { return readdirSync(path).flatMap((name) => { const full = join(path,name); return statSync(full).isDirectory() ? files(full) : /\.(tsx?|css)$/.test(full) ? [full] : []; }); }
const source = roots.flatMap(files).map((file) => readFileSync(file,"utf8")).join("\n");

test("public source has no shell placeholders", () => {
  for (const token of ["Title TBD", "Dates TBD", "Draft role", "Resume (draft)", "still being finalized", "Placeholder roles"]) assert.equal(source.includes(token), false, token);
});

test("required profile and project links are exact", () => {
  for (const value of ["github.com/mrnicholasbcarter-code", "linkedin.com/in/nicholas-carter-dev", "upwork.com/freelancers/~01aa0036f6c4dd8a21", "prediction-market-sdk", "verdict-core", "verdict-risk"]) assert.match(source, new RegExp(value.replaceAll("/", "\\/")));
});

test("domain email is published and resume downloads exist", () => {
  assert.match(readFileSync("content/site.ts", "utf8"), /email:\s*"nick@nickcarter\.dev"/);
  assert.equal(source.includes("mr.nicholas.b.carter@gmail.com"), false);
  assert.match(source, /mailto:\$\{site\.email\}/);
  for (const slug of ["general", "data-ai", "full-stack"]) {
    assert.equal(existsSync(`public/resumes/nicholas-carter-${slug}-resume.pdf`), true);
  }
});


test("public copy keeps project limits without internal launch notes", () => {
  for (const phrase of ["Employment timeline withheld", "domain address will be published", "no verified employer/title/date source"]) {
    assert.equal(source.includes(phrase), false, phrase);
  }
  assert.match(readFileSync("content/site.ts", "utf8"), /alpha/);
  assert.match(readFileSync("content/site.ts", "utf8"), /fixtures/);
});


test("career copy represents the supplied resumes without private contact details", () => {
  const content = readFileSync("content/site.ts", "utf8");
  for (const name of ["more than 15 years", "AgileThought", "Mad Mobile", "Blue Cross Blue Shield of Michigan", "Compuware", "Wayne County", "Lakeland High School"]) assert.ok(content.includes(name), name);
  assert.equal(source.includes("941-248-4178"), false);
  assert.equal(source.includes("This project-based profile"), false);
});

test("no page claims a UI lead title", () => {
  assert.doesNotMatch(source, /\bUI[ -]+(team )?lead\b/i);
});

test("career facts match LinkedIn and retired claims stay out", () => {
  const content = readFileSync("content/site.ts", "utf8");
  for (const fact of ["Dec 2023 – Present", "two private AI inference servers", "Wayne County Compass", "MySysco Inventory", "500,000 Google Play downloads", "Individual Contribution Award", "Built three infotainment apps", "Enlighten", "Motor City Interactive", "Summit Sports"]) assert.ok(content.includes(fact), fact);
  for (const retired of ["22 years", "Vanity Fair", "Kubernetes"]) assert.equal(source.includes(retired), false, retired);
});
