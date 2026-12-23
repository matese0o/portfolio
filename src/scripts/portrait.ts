// The character as a full figure made of cubes, so it can be turned all the way around.
// portrait.json is the front view, one letter per cube; the sides and back are worked out here.
import { AmbientLight, BoxGeometry, CanvasTexture, Color, DirectionalLight, Group, HemisphereLight, InstancedMesh, MeshLambertMaterial, Object3D, PCFShadowMap, PerspectiveCamera, Scene, SRGBColorSpace, WebGLRenderer } from 'three';
import data from '../data/portrait.json';

type Cube = [x: number, y: number, z: number, colour: string];
const colours = data.colours as Record<string, string>;
const W = data.body[0].length, H = data.body.length, TALL = H + 6, k = 5 / H, MID = 27.5;
const front = (rows: string[], x: number, y: number) => rows[Math.min(y, H - 1)]?.[x] ?? '.';
const noise = (x: number, y = 0) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5; return v - Math.floor(v); };
const round = (u: number, v: number, p: number) => Math.abs(u) ** p + Math.abs(v) ** p <= 1;

// Shoulders: how wide and deep the blazer is at each height
const span = (y: number) => { const t = Math.min(1, Math.max(0, (y - 41) / 9)); return { a: 9 + 14 * Math.sqrt(t) + Math.max(0, y - 50) * .12, b: 5.5 + 3.5 * t }; };
const chest = (x: number, y: number) => { const { a, b } = span(y), u = Math.abs(x - MID) / a; return u >= 1 ? -99 : b * (1 - u ** 2.6) ** (1 / 2.6); };

const bodyAt = (x: number, y: number, z: number): string | null => {
  const dx = x - MID;
  if (y >= 32 && y < 43 && round(dx / 5.6, (z + 1) / 5.6, 2)) return 'd';
  if (y >= 39 && y < 46 && round(dx / 6.9, (z + 1) / 6.9, 2)) return y === 39 ? 'J' : 't';
  if (y < 42) return null;
  const { a, b } = span(y);
  if (!round(dx / a, z / b, 2.6)) return null;
  if (z > 0) { const c = front(data.body, x, y); return 'tjJ'.includes(c) ? c : 'j'; }
  if (y < 45 && Math.abs(dx) < 11) return 'J';
  return Math.abs(dx) < .6 && y > 50 ? 't' : 'j';
};
const strand = (x: number, z: number, y: number) => (noise(Math.round(Math.atan2(x - MID, z) * 9)) > .72 && y > 7 && y < 45 ? 'H' : 'h');
const headAt = (x: number, y: number, z: number): string | null => {
  const dx = x - MID, seen = front(data.head, x, y), hair = seen === 'h' || seen === 'H';
  const v = (y - 22) / 14.6, face = Math.abs(dx / 10.6) ** 2.5 + Math.abs(v) ** 2.3 + Math.abs(z / 9) ** 6 <= 1;
  const drop = Math.max(0, y - 19), wide = 14.4 + drop * .04, deep = 13 - Math.max(0, y - 34) * .12;
  const shell = y < 19 ? (dx / 14.4) ** 2 + ((y - 19) / 16.4) ** 2 + ((z + 1) / 13) ** 2 <= 1 : round(dx / wide, (z + 1) / deep, 2.2);
  // The back falls to just below the shoulders, with uneven ends
  if (z < -1 && shell && y < 47 + noise(Math.round(Math.atan2(dx, z) * 7)) * 4) return strand(x, z, y);
  if (hair && z >= -3) {
    // Around the face the locks follow the head, then ease down onto the blazer
    const t = Math.min(1, Math.max(0, (y - 32) / 13)), ease = t * t * (3 - 2 * t);
    const near = deep * Math.max(0, 1 - Math.abs(dx / wide) ** 2.2) ** (1 / 2.2) - 1, rest = Math.max(chest(x, Math.max(y, 46)) + 2, 2);
    if (y < 32 ? shell : z <= near + (rest - near) * ease) return seen;
  }
  return face ? 's' : null;
};
// Only the cubes on the outside are ever visible
const surface = (at: (x: number, y: number, z: number) => string | null, from: number, to: number) => {
  const solid = new Map<number, string>(), id = (x: number, y: number, z: number) => (y * 100 + x) * 100 + z + 50, out: Cube[] = [];
  for (let y = from; y < to; y++) for (let x = 0; x < W; x++) for (let z = -17; z <= 15; z++) { const c = at(x, y, z); if (c) solid.set(id(x, y, z), c); }
  for (let y = from; y < to; y++) for (let x = 0; x < W; x++) for (let z = -17; z <= 15; z++) {
    const c = solid.get(id(x, y, z));
    if (c && !([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].every(([i, j, l]) => solid.has(id(x + i, y + j, z + l))))) out.push([x, y, z, c]);
  }
  return out;
};

export function build(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene(), camera = new PerspectiveCamera(22, W / H, 1, 40);
  camera.position.set(0, .16, 13.6); camera.lookAt(0, .16, 0);
  const sun = new DirectionalLight('#fff8ee', 2.3); sun.position.set(-3.5, 5, 7.5); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.normalBias = .04; sun.shadow.bias = -.001;
  Object.assign(sun.shadow.camera, { left: -3.2, right: 3.2, top: 3.2, bottom: -3.2, near: 2, far: 18 });
  const rim = new DirectionalLight('#ffffff', 1.5); rim.position.set(5, 3, -4);
  scene.add(sun, rim, new HemisphereLight('#ffffff', '#cbb9b4', 1.5), new AmbientLight('#ffffff', .35));

  const figure = new Group(), head = new Group(); figure.add(head); scene.add(figure);
  const cube = new BoxGeometry(k, k, k), spot = new Object3D(), tint = new Color();
  // Each side of a cube has a slightly darker edge, so the blocks read without gaps between them
  const tile = document.createElement('canvas'); tile.width = tile.height = 32;
  const pen = tile.getContext('2d')!; pen.fillStyle = '#fff'; pen.fillRect(0, 0, 32, 32); pen.strokeStyle = 'rgb(70 50 45 / .34)'; pen.lineWidth = 3; pen.strokeRect(0, 0, 32, 32);
  const map = new CanvasTexture(tile); map.colorSpace = SRGBColorSpace; map.anisotropy = 4;
  const make = (list: Cube[], to: Group) => {
    const mesh = new InstancedMesh(cube, new MeshLambertMaterial({ map }), list.length);
    list.forEach(([x, y, z, c], i) => {
      spot.position.set((x - MID) * k, (H / 2 - y - .5) * k, z * k); spot.updateMatrix(); mesh.setMatrixAt(i, spot.matrix);
      mesh.setColorAt(i, tint.set(colours[c]).multiplyScalar(.94 + noise(x + z, y) * .12));
    });
    mesh.castShadow = mesh.receiveShadow = true; to.add(mesh);
    return mesh;
  };

  // The face: painted cubes on the skin, with the glasses standing in front of it
  const skull = surface(headAt, 0, 62), nearest = new Map<string, number>();
  skull.forEach(([x, y, z, c], i) => { const key = `${x},${y}`, was = nearest.get(key); if (c === 's' && (was === undefined || skull[was][2] < z)) nearest.set(key, i); });
  const paint = (x: number, y: number, c: string) => { const i = nearest.get(`${x},${y}`); if (i !== undefined) skull[i][3] = c; };
  for (const x of [21, 22, 23, 24, 25, 30, 31, 32, 33, 34]) paint(x, x === 21 || x === 34 ? 17 : 16, 'H');
  for (const x of [20, 21, 22, 33, 34, 35]) for (const y of [26, 27]) paint(x, y, 'b');
  for (const x of [24, 31]) paint(x, 30, 'l');
  for (let x = 25; x < 31; x++) paint(x, 31, 'l');
  for (let x = 26; x < 30; x++) paint(x, 32, 'm');
  const extra: Cube[] = [], G = 11;
  for (const a of [19, 29]) { const b = a + 7; for (let x = a + 1; x < b; x++) extra.push([x, 18, G, 'g'], [x, 24, G, 'g']); for (let y = 19; y < 24; y++) extra.push([a, y, G, 'g'], [b, y, G, 'g']); }
  for (const x of [27, 28]) extra.push([x, 20, G, 'g'], [x, 25, 10, 's'], [x, 26, 10, 's'], [x, 26, 11, 's'], [x, 27, 10, 'd']);
  for (const x of [18, 37]) for (let z = 1; z <= G; z++) extra.push([x, 19, z, 'g']);
  const skin = make(skull, head); make(extra, head); make(surface(bodyAt, 32, TALL), figure);

  let state = '';
  const eyes = (look: number, shut: boolean) => {
    if (state === (state = `${look}${shut}`)) return;
    for (const a of [19, 29]) for (let x = a + 2; x <= a + 5; x++) for (let y = 20; y <= 22; y++) {
      const i = nearest.get(`${x},${y}`); if (i === undefined) continue;
      const pupil = x - a - 3 - look === 0 || x - a - 4 - look === 0;
      skin.setColorAt(i, tint.set(colours[shut ? (y === 22 ? 'e' : 's') : y === 20 || pupil ? 'e' : 'w']));
    }
    skin.instanceColor!.needsUpdate = true;
  };
  eyes(0, false);
  return {
    size: () => { renderer.setSize(canvas.clientWidth, canvas.clientHeight, false); camera.aspect = canvas.clientWidth / canvas.clientHeight; camera.updateProjectionMatrix(); },
    draw: (turn: number, x: number, y: number, shut: boolean) => {
      figure.rotation.set(y * .07, turn + x * .3, 0); head.rotation.set(y * .08, x * .16, 0);
      eyes(x > .35 ? 1 : x < -.35 ? -1 : 0, shut);
      renderer.render(scene, camera);
    },
  };
}
