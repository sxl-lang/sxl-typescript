import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parse, stringify, canonicalize, toJSON, fromJSON, NativeJSONError } from "../dist/index.js";

test("README native example", () => {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.ok(readme.includes("@array(decimal)[12.50,18.99,24.75]"));
  const value = parse("@array(decimal)[12.50,18.99,24.75]");
  assert.equal(stringify(value), "@array(decimal)[12.5,18.99,24.75]");
  assert.equal(canonicalize(value, {profile:"sxl-core-0.3-canonical-1"}), "[@decimal(12.5),@decimal(18.99),@decimal(24.75)]");
  assert.equal(toJSON("@int(9007199254740993)", {native:"string"}), '"9007199254740993"');
  assert.throws(() => toJSON("@int(9007199254740993)"), NativeJSONError);
  assert.throws(() => fromJSON('"\\ud800"'), SyntaxError);
});

test("0.5.1 documented JSON import options", () => {
  assert.equal(fromJSON('[{"id":1}]', false), "[{id:1}]");
  assert.equal(fromJSON('[{"id":1}]', {tables:false}), "[{id:1}]");
  assert.throws(() => fromJSON('{"a":"\\uD800","a":"ok"}', false), SyntaxError);
});
