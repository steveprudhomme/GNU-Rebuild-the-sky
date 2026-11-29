import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import test from "node:test";
import {fieldObjects,inPhoto} from "../web/annotations.js";

const read = async path => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
globalThis.fetch = async path => ({ok:true, json:() => read("../web/" + path)});
const direction = (ra, dec) => {
  const a = ra * Math.PI / 180, d = dec * Math.PI / 180;
  return [Math.cos(d)*Math.cos(a), Math.sin(d), Math.cos(d)*Math.sin(a)];
};

test("M 13 uses the field of each published exposure", async () => {
  const {photos,grid} = await read("../demo/atlas/catalog.json");
  const exposures = photos.filter(p => p.name.replace(/ /g,"") === "M13");
  assert.equal(exposures.length,3);
  const detected = new Set();
  for (const photo of exposures) {
    photo.center = photo.vertices[Math.floor(photo.vertices.length/2)];
    photo.radius = Math.max(...photo.vertices.map(v => Math.hypot(...v.map((x,i)=>x-photo.center[i]))));
    const objects = await fieldObjects(photo,(p,r)=>inPhoto(p,r,grid),direction,x=>x);
    assert.equal(objects.filter(o=>o.target).length,1);
    assert.ok(objects[0].target);
    assert.match(objects[0].label,/NGC 6205/);
    for (const obj of objects) detected.add(obj.name);
  }
  for (const name of ["IC 4617","HD 150998","HD 150679","HD 151086"]) assert.ok(detected.has(name),name);
  for (const name of ["NGC 6207","HD 151023"]) assert.ok(!detected.has(name),name);
});

test("a wider field includes both galaxies and four HD stars", async () => {
  const photo = {name:"M 13",center:direction(250.42,36.46),radius:0.035};
  const contains = (p,r) => Math.hypot(...r.map((v,i)=>v-p.center[i])) <= p.radius;
  const objects = await fieldObjects(photo,contains,direction,x=>x);
  const byName = new Map(objects.map(o=>[o.name,o]));
  for (const id of [151023,151086,150998,150679]) assert.ok(byName.has("HD "+id));
  assert.ok(byName.get("NGC 6207").major > byName.get("IC 4617").major);
  assert.ok(objects[0].target);
});
