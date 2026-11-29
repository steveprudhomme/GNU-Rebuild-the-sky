import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import test from "node:test";
import {fieldObjects,inPhoto,placeMarkers} from "../web/annotations.js";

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

test("the NGC 6207 exposure contains both galaxies and HD 151023", async () => {
  const {photos,grid} = await read("../demo/atlas/catalog.json");
  const photo = photos.find(p => p.name === "NGC 6207");
  photo.center = photo.vertices[Math.floor(photo.vertices.length / 2)];
  photo.radius = Math.max(...photo.vertices.map(v => Math.hypot(...v.map((x,i)=>x-photo.center[i]))));
  const objects = await fieldObjects(photo,(p,r)=>inPhoto(p,r,grid),direction,x=>x);
  const lookup = name => objects.find(o => o.name === name);
  assert.ok(lookup("NGC 6207").target);
  assert.ok(lookup("NGC 6207").major > lookup("IC 4617").major);
  assert.ok(lookup("HD 151023"));
});

test("overlapping photos share markers and restore them when the front layer closes", () => {
  const node = () => ({style:{}, setAttribute(key,value){this[key]=value;}});
  function marker() {
    return {obj:{name:"IC 4617",ra:250,dec:36,center:[0.1,0.2,1],label:"IC 4617"},
      group:node(),ring:node(),label:{...node(),getComputedTextLength:()=>50}};
  }
  const front = marker(), back = marker();
  const transform = [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];
  function draw(items){
    const occupied=[], seen=new Set();
    for(const item of items) placeMarkers({items:[item]},transform,800,600,occupied,seen);
  }
  draw([front,back]);
  assert.equal(front.group.style.display,"");
  assert.equal(back.group.style.display,"none");
  assert.equal(front.label.style.visibility,"visible");
  draw([back]);
  assert.equal(back.group.style.display,"");
  assert.equal(back.group.transform,front.group.transform);
  draw([back,front]);
  assert.equal(front.group.style.display,"none");
});
