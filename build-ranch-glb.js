const fs = require("fs");
const path = require("path");
const { build } = require("./ranch-geometry.js");

function pad4(n) { return (n + 3) & ~3; }

function writeGlb(parts, file) {
  const bins = [];
  const bufferViews = [];
  const accessors = [];
  const primitives = [];
  const materials = [];
  let offset = 0;

  function align() {
    const pad = (4 - (offset % 4)) % 4;
    if (pad) {
      bins.push(Buffer.alloc(pad));
      offset += pad;
    }
  }

  parts.forEach((part) => {
    const pos = Buffer.from(new Float32Array(part.positions).buffer);
    const nrm = Buffer.from(new Float32Array(part.normals).buffer);
    const idxArr = part.indices.some((n) => n > 65535) ? new Uint32Array(part.indices) : new Uint16Array(part.indices);
    const idx = Buffer.from(idxArr.buffer);
    align();
    const posOff = offset;
    bins.push(pos); offset += pos.length;
    align();
    const nrmOff = offset;
    bins.push(nrm); offset += nrm.length;
    align();
    const idxOff = offset;
    bins.push(idx); offset += idx.length;

    const vCount = part.positions.length / 3;
    let min = [Infinity, Infinity, Infinity];
    let max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < part.positions.length; i += 3) {
      for (let k = 0; k < 3; k++) {
        min[k] = Math.min(min[k], part.positions[i + k]);
        max[k] = Math.max(max[k], part.positions[i + k]);
      }
    }
    const posView = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset: posOff, byteLength: pos.length, target: 34962 });
    const nrmView = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset: nrmOff, byteLength: nrm.length, target: 34962 });
    const idxView = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset: idxOff, byteLength: idx.length, target: 34963 });
    const posAcc = accessors.length;
    accessors.push({ bufferView: posView, componentType: 5126, count: vCount, type: "VEC3", min, max });
    const nrmAcc = accessors.length;
    accessors.push({ bufferView: nrmView, componentType: 5126, count: vCount, type: "VEC3" });
    const idxAcc = accessors.length;
    accessors.push({
      bufferView: idxView,
      componentType: idxArr instanceof Uint32Array ? 5125 : 5123,
      count: part.indices.length,
      type: "SCALAR",
    });
    const mat = materials.length;
    const factor = [part.color[0], part.color[1], part.color[2], part.alpha];
    const material = {
      doubleSided: true,
      pbrMetallicRoughness: {
        baseColorFactor: factor,
        metallicFactor: part.color[0] > 0.7 && part.color[1] > 0.5 && part.color[2] < 0.35 ? 0.7 : 0.02,
        roughnessFactor: 0.72,
      },
    };
    if (part.alpha < 0.99) {
      material.alphaMode = "BLEND";
    }
    materials.push(material);
    primitives.push({
      attributes: { POSITION: posAcc, NORMAL: nrmAcc },
      indices: idxAcc,
      material: mat,
    });
  });

  align();
  const bin = Buffer.concat(bins);
  const json = Buffer.from(JSON.stringify({
    asset: { version: "2.0", generator: "ranch-model" },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0, name: "Ranch" }],
    meshes: [{ name: "Ranch", primitives }],
    materials,
    buffers: [{ byteLength: bin.length }],
    bufferViews,
    accessors,
  }));
  const jsonPad = Buffer.alloc(pad4(json.length) - json.length, 0x20);
  const jsonChunk = Buffer.concat([json, jsonPad]);
  const binPad = Buffer.alloc(pad4(bin.length) - bin.length, 0);
  const binChunk = Buffer.concat([bin, binPad]);
  const total = 12 + 8 + jsonChunk.length + 8 + binChunk.length;
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(total, 8);
  function chunk(type, data) {
    const h = Buffer.alloc(8);
    h.writeUInt32LE(data.length, 0);
    h.writeUInt32LE(type, 4);
    return Buffer.concat([h, data]);
  }
  const glb = Buffer.concat([
    header,
    chunk(0x4e4f534a, jsonChunk),
    chunk(0x004e4942, binChunk),
  ]);
  fs.writeFileSync(file, glb);
  return glb.length;
}

const parts = build();
const out = path.join(__dirname, "ranch-model.glb");
const bytes = writeGlb(parts, out);
const verts = parts.reduce((n, p) => n + p.positions.length / 3, 0);
console.log("parts", parts.length, "verts", verts, "bytes", bytes);
