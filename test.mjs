import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

{
  const html = readFileSync("dist/index.html", "utf8");
  assert.ok(!existsSync("dist/services/index.html"));
  assert.match(html, /<main class="w" id="app"><\/main>/);
  assert.match(html, /<html lang="en" data-connected>/);
  assert.doesNotMatch(html,/How much storage|name="storage"|data-k="storage"/);
  assert.ok(html.includes("Confirm booking"));
  assert.doesNotMatch(html, /#admin|href=["']\/admin|Your approved legal text|localhost:/i);
  assert.match(html,/6-month display and battery warranty/);
  assert.doesNotMatch(html,/<textarea[^>]*name="otherIssue"[^>]*required/);
}
for (const page of ["index", "customer"]) {
  const html = readFileSync("dist/" + page + ".html", "utf8");
  const assets = [...html.matchAll(/(?:href|src)="(\/assets\/[^"]+)"/g)];
  assert.ok(assets.length);
  for (const [, asset] of assets) assert.ok(existsSync("dist" + asset), asset);
}
console.log("Live template and referenced build assets passed");
