import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
const manifest=JSON.parse(readFileSync("upstream-snapshots.json","utf8"));
const upstream=process.argv[2];
assert.ok(upstream,"Pass the pinned central checkout directory");
for(const path of manifest.paths){
 assert.deepEqual(readFileSync(resolve(path)),readFileSync(resolve(upstream,path)),path+" differs from pinned central snapshot");
}
console.log("Verified "+manifest.paths.length+" upstream snapshots at "+manifest.revision);
