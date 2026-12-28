import * as THREE from "three";

/**
 * Gerak tiap model. Koordinat ruang glTF: Y ke atas, depan +Z.
 * `go(objek, sumbu, target)` bergerak halus menuju target.
 */
const paint = (node, color) =>
  node.traverse((part) => {
    if (part.isMesh) {
      part.material = part.material.clone();
      part.material.color.set(color);
    }
  });

/** Warna logo per sudut: sian, biru, lavender, ungu. */
function logoGradient(mesh) {
  const corner = { tl: "#62e2ff", tr: "#2c78ff", bl: "#a9b8ff", br: "#a23cff" };
  const pixels = new Uint8Array(32 * 32 * 4);
  const [tl, tr, bl, br] = [corner.tl, corner.tr, corner.bl, corner.br].map((c) => new THREE.Color().setStyle(c, THREE.LinearSRGBColorSpace));
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const low = bl.clone().lerp(br, x / 31);
      const color = low.lerp(tl.clone().lerp(tr, x / 31), y / 31);
      pixels.set([color.r * 255, color.g * 255, color.b * 255, 255], (y * 32 + x) * 4);
    }
  }
  const map = new THREE.DataTexture(pixels, 32, 32);
  map.colorSpace = THREE.SRGBColorSpace;
  map.magFilter = map.minFilter = THREE.LinearFilter;
  map.needsUpdate = true;

  mesh.geometry = mesh.geometry.clone();
  const at = mesh.geometry.attributes.position;
  const uv = new Float32Array(at.count * 2);
  for (let i = 0; i < at.count; i++) {
    uv[i * 2] = (at.getX(i) + 0.88) / 1.76;
    uv[i * 2 + 1] = (at.getY(i) + 0.88) / 1.76;
  }
  mesh.geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  mesh.material = mesh.material.clone();
  mesh.material.color.set("#ffffff");
  mesh.material.map = map;
}

export const SETUP = {
  tile: ({ tile }) => tile.traverse((part) => part.isMesh && logoGradient(part)),
  // Latar bagian ini gelap, jadi bagian yang biru tua dibuat terang.
  scale(n) {
    paint(n.stand_body, "#dfe8ff");
    paint(n.beam_bar, "#5b86ff");
    paint(n.weight_heavy, "#8b55ff");
  },
  safe: ({ door, dial }) => door.attach(dial),
};

const rest = (node) => node.userData.rest;

export const POSES = {
  notes(n, open, go) {
    go(n.folder_front.rotation, "x", rest(n.folder_front).rotation.x + (open ? 0.42 : 0));
    [0.36, 0.22, 0.08].forEach((lift, i) => {
      const sheet = n[`sheet_${i + 1}`];
      go(sheet.position, "y", rest(sheet).position.y + (open ? lift : 0), 7 - i);
      go(sheet.rotation, "z", rest(sheet).rotation.z + (open ? [0.12, -0.1, 0.03][i] : 0));
    });
  },
  board(n, moved, go) {
    const card = n.card_1;
    const from = rest(card).position;
    const target = moved ? { x: -0.23, y: -0.395 } : from;
    const left = Math.hypot(card.position.x - target.x, card.position.y - target.y);
    go(card.position, "x", target.x, 5);
    go(card.position, "y", target.y, 5);
    // Diangkat selama masih jauh dari tempat barunya.
    go(card.position, "z", from.z + Math.min(0.3, left * 0.8), 12);
    for (const other of [n.card_2, n.card_3]) go(other.position, "y", rest(other).position.y + (moved ? 0.37 : 0), 5);
  },
  calendar(n, marked, go) {
    go(n.day_due.position, "z", rest(n.day_due).position.z + (marked ? 0.16 : 0));
    for (const axis of ["x", "y", "z"]) go(n.day_due.scale, axis, marked ? 1.5 : 1);
  },
  chat(n, sent, go) {
    const { bubble_small: small, bubble_big: big } = n;
    go(small.position, "x", rest(small).position.x + (sent ? 0.12 : 0));
    go(small.position, "y", rest(small).position.y + (sent ? -0.06 : 0));
    go(small.position, "z", rest(small).position.z + (sent ? 0.25 : 0));
    for (const axis of ["x", "y", "z"]) go(small.scale, axis, sent ? 1.25 : 1);
    go(big.position, "y", rest(big).position.y + (sent ? 0.12 : 0));
  },
  safe(n, open, go) {
    go(n.dial.rotation, "z", open ? -2.4 : 0, 6);
    // Kenop berputar dulu, baru pintu terbuka.
    const ready = open ? n.dial.rotation.z < -1.4 : true;
    if (ready) go(n.door.rotation, "y", open ? -2 : 0, 4);
    go(n.secret.position, "z", rest(n.secret).position.z + (open ? 0.28 : 0), 4);
  },
  /** Volume beban sebanding dengan angka yang ditimbang. */
  scale(n, measure, go) {
    const disk = measure === "disk";
    go(n.beam.rotation, "z", disk ? -0.34 : -0.17, 3);
    const a = n.beam.rotation.z;
    for (const [side, pan, weight, size] of [
      [-1, n.pan_left, n.weight_light, disk ? 0.64 : 1],
      [1, n.pan_right, n.weight_heavy, disk ? 1.25 : 1],
    ]) {
      pan.position.set(side * 0.64 * Math.cos(a), 0.56 + side * 0.64 * Math.sin(a), 0);
      weight.position.set(pan.position.x, pan.position.y - 0.86, 0);
      for (const axis of ["x", "y", "z"]) go(weight.scale, axis, size, 5);
    }
  },
  keycaps(n, keys, go) {
    for (const key of ["ctrl", "alt", "n"]) {
      const node = n[`key_${key}`];
      go(node.position, "y", rest(node).position.y - (keys[key] ? 0.09 : 0), 22);
    }
  },
};
