import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { pages } from "./src/pages.js";

for (const route of ["", ...Object.keys(pages)]) {
  const html = readFileSync("dist/" + route + "/index.html", "utf8");
  assert.match(html, /<html lang="en" data-connected>/);
  assert.ok(html.includes("How much storage?"));
  assert.ok(html.includes("Confirm booking"));
  assert.doesNotMatch(html, /#admin|href=["']\/admin|Your approved legal text|localhost:/i);
  assert.match(html,/One-year limited warranty/);
  assert.doesNotMatch(html,/<textarea[^>]*name="otherIssue"[^>]*required/);
}
for (const page of ["index", "customer"]) {
  const html = readFileSync("dist/" + page + ".html", "utf8");
  const assets = [...html.matchAll(/(?:href|src)="(\/assets\/[^"]+)"/g)];
  assert.ok(assets.length);
  for (const [, asset] of assets) assert.ok(existsSync("dist" + asset), asset);
}
console.log("Live routes and referenced build assets passed");
