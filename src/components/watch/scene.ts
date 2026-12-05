/**
 * A medium-sized restaurant kitchen, drawn with three.js.
 *
 * Cold rooms and a dry store on the left, a cook line under an extraction hood
 * along the back wall, fridges and a freezer to the right, a prep island in the
 * middle and a hot-hold pass at the front.
 *
 * It plays by itself behind the hero. `update()` is handed the few things the
 * story needs (doors, heat lamps, which units are alerting, the time); every
 * other small motion runs off the clock. Nothing here listens to scrolling.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** The units that carry a label. Other units are monitored too, but stay quiet. */
export type UnitId = "walkin" | "main" | "freezer" | "prep" | "hothold";

export type SceneFrame = {
  /** The unit the headline is naming. The camera shows its half of the kitchen. */
  focus: UnitId;
  /** 0 = walk-in door shut, 1 = open. */
  door: number;
  /** 0 = main fridge door shut, 1 = open. */
  fridgeDoor: number;
  /** 0 = freezer lid down, 1 = lifted. */
  lid: number;
  /** 1 = heat lamps on, 0 = off. */
  heat: number;
  /** 0 = in range, 1 = alerting, for each labelled unit. */
  alerts: Record<UnitId, number>;
  /** Minutes since midnight, for the wall clock. */
  clockMinutes: number;
  /** Seconds, for idle motion. Held at 0 when motion is reduced. */
  seconds: number;
};

export type Projected = { x: number; y: number; visible: boolean };

export type KitchenScene = {
  update(frame: SceneFrame): void;
  resize(width: number, height: number, pixelRatio: number): void;
  project(id: UnitId): Projected;
  dispose(): void;
};

const MINT = new THREE.Color(0x2dd4a0);
const RED = new THREE.Color(0xff3b3f);
const LAMP_ON = new THREE.Color(0xffa24a);
const LAMP_OFF = new THREE.Color(0x4a3a52);

/** Where each unit's label attaches, in world space. */
const ANCHORS: Record<UnitId, THREE.Vector3> = {
  walkin: new THREE.Vector3(-4.55, 2.8, -1.55),
  main: new THREE.Vector3(4.3, 2.25, -3.4),
  freezer: new THREE.Vector3(6.0, 1.06, -3.4),
  prep: new THREE.Vector3(1.9, 1.0, 0.75),
  hothold: new THREE.Vector3(-2.9, 1.8, 2.9),
};

/** When the copy is stacked under the kitchen, the kitchen sits in a band this many pixels down. The hero lays the band out (`data-band`). */
const TALL_TOP = 72;

type Pose = { pos: [number, number, number]; look: [number, number, number] };

/** The camera shows half the kitchen at a time: one view of the cold rooms and the pass, one of the cook line and the fridges. */
const LEFT_HALF: Pose = { pos: [0.9, 5.4, 11.1], look: [-3.6, 1.2, 0.6] };
const RIGHT_HALF: Pose = { pos: [6.4, 5.3, 9.5], look: [4.2, 1.1, -1.0] };
const HALF: Record<UnitId, Pose> = { walkin: LEFT_HALF, hothold: LEFT_HALF, main: RIGHT_HALF, freezer: RIGHT_HALF, prep: RIGHT_HALF };

/** How far a sensor's rings spread, and how big its light is, in metres. */
const RING_REACH = 0.95;
const SENSOR_GLOW = 0.3;
const RING_PERIOD = 2.6;

function tileTexture(base: string, grout: string, line: number) {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = grout;
  ctx.lineWidth = line;
  ctx.strokeRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function glowTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.35, "rgba(255,255,255,0.35)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Light falling out of an open door: bright at the threshold, gone a couple of metres out. */
function spillTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createLinearGradient(0, 0, 0, 128);
  gradient.addColorStop(0, "rgba(255,255,255,0.9)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(18, 0);
  ctx.lineTo(46, 0);
  ctx.lineTo(64, 128);
  ctx.lineTo(0, 128);
  ctx.closePath();
  ctx.fill();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createKitchenScene(canvas: HTMLCanvasElement): KitchenScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // Shadows only change when a door moves, so they are redrawn on demand.
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = environment;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 160);
  let layout: "wide" | "tall" = "wide";
  let size = { width: 1, height: 1 };
  let band = 1;

  // ── Materials ────────────────────────────────────────────────────────────
  const white = new THREE.MeshStandardMaterial({ color: 0xf1f0f6, roughness: 0.55, metalness: 0.02 });
  const offWhite = new THREE.MeshStandardMaterial({ color: 0xdedde8, roughness: 0.6, metalness: 0.05 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xc3c5d3, roughness: 0.3, metalness: 0.85 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2a2440, roughness: 0.7, metalness: 0.1 });
  const base = new THREE.MeshStandardMaterial({ color: 0x3a2a78, roughness: 0.8 });
  const card = new THREE.MeshStandardMaterial({ color: 0xcdb38a, roughness: 0.85 });
  const crate = new THREE.MeshStandardMaterial({ color: 0x7a5cf0, roughness: 0.6 });
  const glass = new THREE.MeshStandardMaterial({
    color: 0xb9c9ff,
    roughness: 0.05,
    metalness: 0.3,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
  });
  const violet = new THREE.MeshBasicMaterial({ color: 0x7a4dfa, toneMapped: false });
  const flame = new THREE.MeshBasicMaterial({ color: 0x6fb4ff, toneMapped: false });
  const ember = new THREE.MeshBasicMaterial({ color: 0xff7a3c, toneMapped: false });
  const lampGlow = new THREE.MeshBasicMaterial({ color: LAMP_ON.clone(), toneMapped: false });
  const ovenGlow = new THREE.MeshBasicMaterial({ color: 0xffb066, toneMapped: false });
  const warmGlow = new THREE.MeshBasicMaterial({ color: 0xffd9a0, toneMapped: false });
  const display = new THREE.MeshBasicMaterial({ color: 0x7fe8ff, toneMapped: false });
  const foods = [0xe9e2d0, 0xa9c4b5, 0x9db7d9, 0xf4f3f7, 0xd9c48f, 0xc9bfe6].map(
    (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.7 }),
  );
  const hotFoods = [0xe8a04a, 0xf4efe2, 0x8fbf7a, 0xb5653a].map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.75 }));

  const disposables: { dispose(): void }[] = [
    pmrem,
    environment,
    white,
    offWhite,
    steel,
    dark,
    base,
    card,
    crate,
    glass,
    violet,
    flame,
    ember,
    lampGlow,
    ovenGlow,
    warmGlow,
    display,
    ...foods,
    ...hotFoods,
  ];
  const track = <T extends { dispose(): void }>(item: T) => {
    disposables.push(item);
    return item;
  };

  const box = (w: number, h: number, d: number, material: THREE.Material, radius = 0.025) => {
    const r = Math.min(radius, w / 2.01, h / 2.01, d / 2.01);
    const mesh = new THREE.Mesh(track(new RoundedBoxGeometry(w, h, d, 2, r)), material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };
  const cylinder = (radius: number, height: number, material: THREE.Material, segments = 24, topRadius = radius) => {
    const mesh = new THREE.Mesh(track(new THREE.CylinderGeometry(topRadius, radius, height, segments)), material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };
  const place = <T extends THREE.Object3D>(object: T, parent: THREE.Object3D, x: number, y: number, z: number) => {
    object.position.set(x, y, z);
    parent.add(object);
    return object;
  };
  /** A small part that should neither cast nor catch shadows. */
  const flat = <T extends THREE.Mesh>(mesh: T) => {
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    return mesh;
  };
  /** A tiled surface whose tiles stay the same size whatever the surface measures. */
  const tiled = (w: number, h: number, material: THREE.Material, tile: number) => {
    const geometry = track(new THREE.PlaneGeometry(w, h));
    const uv = geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * w) / tile, (uv.getY(i) * h) / tile);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.receiveShadow = true;
    return mesh;
  };

  const glowMap = track(glowTexture());
  const glowMaterial = (color: THREE.ColorRepresentation, opacity: number) =>
    track(
      new THREE.MeshBasicMaterial({
        map: glowMap,
        color,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );

  // Each monitored unit carries a status strip and a pool of the same light on the floor.
  type Signal = { strip: THREE.MeshBasicMaterial; pool: THREE.MeshBasicMaterial; poolMesh: THREE.Mesh; seed: number };
  const signals: Record<string, Signal> = {};
  const addSignal = (id: string, parent: THREE.Object3D, x: number, y: number, z: number, width: number, poolSize: number) => {
    const strip = track(new THREE.MeshBasicMaterial({ color: MINT.clone(), toneMapped: false }));
    place(flat(new THREE.Mesh(track(new RoundedBoxGeometry(width, 0.05, 0.02, 2, 0.009)), strip)), parent, x, y, z);
    const pool = glowMaterial(MINT.clone(), 0.5);
    const poolMesh = place(new THREE.Mesh(track(new THREE.PlaneGeometry(poolSize, poolSize * 0.7)), pool), parent, x, 0.012, z + poolSize * 0.3);
    poolMesh.rotation.x = -Math.PI / 2;
    signals[id] = { strip, pool, poolMesh, seed: Object.keys(signals).length * 1.7 };
  };
  /**
   * The sensor itself: a small white puck with a violet ring and a light. It sits inside
   * its unit, lying on a shelf or fixed upright, and is seen through the unit's glass.
   * Rings of light spread out from it.
   */
  type Pulse = { at: THREE.Object3D; led: THREE.MeshBasicMaterial; core: THREE.SpriteMaterial; rings: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>[]; seed: number; named: number };
  const pulses: Record<string, Pulse> = {};
  const addSensor = (id: string, parent: THREE.Object3D, x: number, y: number, z: number, facing: "up" | "front") => {
    const sensor = place(new THREE.Group(), parent, x, y, z);
    if (facing === "front") sensor.rotation.x = Math.PI / 2;
    place(cylinder(0.085, 0.04, white, 32), sensor, 0, 0, 0);
    // On its face: the violet ring, and the status light near the edge.
    place(flat(new THREE.Mesh(track(new THREE.TorusGeometry(0.056, 0.007, 8, 40)), violet)), sensor, 0, 0.021, 0).rotation.x = Math.PI / 2;
    const led = track(new THREE.MeshBasicMaterial({ color: MINT.clone(), toneMapped: false }));
    place(flat(cylinder(0.013, 0.006, led, 16)), sensor, 0, 0.021, 0.03);
    const core = track(
      new THREE.SpriteMaterial({
        map: glowMap,
        color: MINT.clone(),
        transparent: true,
        depthTest: false,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    );
    place(new THREE.Sprite(core), sensor, 0, 0.03, 0.03).scale.setScalar(SENSOR_GLOW);
    pulses[id] = { at: sensor, led, core, rings: [], seed: Object.keys(pulses).length * 0.37, named: 0 };
  };

  // ── The room: a floor slab and two tiled walls, floating in the dark ─────
  const room = new THREE.Group();
  scene.add(room);

  const ROOM_W = 14;
  const ROOM_D = 8.4;
  const BACK = -ROOM_D / 2;
  const LEFT = -ROOM_W / 2;
  const WALL_H = 3.2;

  place(box(ROOM_W + 0.4, 0.3, ROOM_D + 0.4, white, 0.1), room, 0, -0.15, 0);
  place(box(ROOM_W, 0.25, ROOM_D, base, 0.1), room, 0, -0.42, 0).castShadow = false;

  const floorMaterial = track(new THREE.MeshStandardMaterial({ map: track(tileTexture("#e3e0ee", "#cdc8de", 3)), roughness: 0.75 }));
  const floor = place(tiled(ROOM_W, ROOM_D, floorMaterial, 0.6), room, 0, 0.002, 0);
  floor.rotation.x = -Math.PI / 2;

  const wallMaterial = track(new THREE.MeshStandardMaterial({ map: track(tileTexture("#f6f5fa", "#dcd8ea", 4)), roughness: 0.45 }));
  // Back wall.
  place(box(ROOM_W + 0.4, WALL_H + 0.1, 0.22, white, 0.06), room, 0, WALL_H / 2 - 0.05, BACK - 0.09);
  place(tiled(ROOM_W, WALL_H - 0.1, wallMaterial, 0.4), room, 0, WALL_H / 2 - 0.02, BACK + 0.025);
  // Left wall, with the doorway through to the dining room near the front.
  const DOOR_Z0 = 2.0;
  const DOOR_Z1 = 3.2;
  const DOOR_H = 2.2;
  const leftWall = (z0: number, z1: number, y0: number, y1: number) => {
    place(box(0.22, y1 - y0 + 0.05, z1 - z0, white, 0.04), room, LEFT - 0.09, (y0 + y1) / 2 - 0.025, (z0 + z1) / 2);
    const tiles = place(tiled(z1 - z0, y1 - y0 - 0.05, wallMaterial, 0.4), room, LEFT + 0.025, (y0 + y1) / 2, (z0 + z1) / 2);
    tiles.rotation.y = Math.PI / 2;
  };
  leftWall(BACK, DOOR_Z0, 0, WALL_H);
  leftWall(DOOR_Z1, ROOM_D / 2 + 0.2, 0, WALL_H);
  leftWall(DOOR_Z0, DOOR_Z1, DOOR_H, WALL_H);
  // Warm light from the dining room beyond the door.
  const beyond = place(flat(new THREE.Mesh(track(new THREE.PlaneGeometry(DOOR_Z1 - DOOR_Z0, DOOR_H)), warmGlow)), room, LEFT - 0.19, DOOR_H / 2, (DOOR_Z0 + DOOR_Z1) / 2);
  beyond.rotation.y = Math.PI / 2;
  // The swing door itself, hinged at the back edge of the doorway.
  const swing = place(new THREE.Group(), room, LEFT - 0.02, 0, DOOR_Z0 + 0.02);
  {
    const w = DOOR_Z1 - DOOR_Z0 - 0.04;
    place(box(0.06, DOOR_H - 0.06, w, offWhite, 0.02), swing, 0, DOOR_H / 2, w / 2);
    place(box(0.07, 0.36, w - 0.04, steel, 0.01), swing, 0, 0.22, w / 2);
    place(box(0.07, 0.3, 0.12, steel, 0.01), swing, 0, 1.15, w - 0.14);
    const porthole = place(flat(cylinder(0.2, 0.075, warmGlow, 32)), swing, 0, 1.6, w / 2);
    porthole.rotation.z = Math.PI / 2;
    const rim = place(flat(new THREE.Mesh(track(new THREE.TorusGeometry(0.2, 0.025, 8, 32)), steel)), swing, 0.04, 1.6, w / 2);
    rim.rotation.y = Math.PI / 2;
  }
  const doorLight = place(new THREE.PointLight(0xffd9a0, 2.2, 5, 1.8), room, LEFT + 0.7, 1.4, (DOOR_Z0 + DOOR_Z1) / 2);

  // The camera stands inside the room, so it has its right-hand wall, and floor running on toward the camera.
  {
    place(box(0.22, WALL_H + 0.1, ROOM_D + 0.4, white, 0.06), room, -LEFT + 0.09, WALL_H / 2 - 0.05, 0);
    const tiles = place(tiled(ROOM_D, WALL_H - 0.1, wallMaterial, 0.4), room, -LEFT - 0.025, WALL_H / 2 - 0.02, 0);
    tiles.rotation.y = -Math.PI / 2;
    const apron = place(tiled(ROOM_W + 9, 13.8, floorMaterial, 0.6), room, -4.5, 0.003, ROOM_D / 2 + 6.9);
    apron.rotation.x = -Math.PI / 2;
  }

  // A soft violet halo under the slab keeps it afloat.
  const halo = place(new THREE.Mesh(track(new THREE.PlaneGeometry(32, 21)), glowMaterial(0x6634ee, 0.55)), room, 0, -0.7, 0);
  halo.rotation.x = -Math.PI / 2;

  // ── Cold rooms: a walk-in chiller whose door opens, and a second room beside it ──
  const H = 2.6;
  const D = 2.6;
  const T = 0.1;
  const coldZ = BACK + 0.05 + D / 2;
  const fans: THREE.Object3D[] = [];
  const roofUnit = (parent: THREE.Object3D, x: number) => {
    place(box(1.1, 0.42, 0.8, offWhite, 0.05), parent, x, H + 0.21, 0.2);
    const fan = place(new THREE.Group(), parent, x, H + 0.21, 0.61);
    place(flat(cylinder(0.17, 0.02, dark, 24)), fan, 0, 0, 0).rotation.x = Math.PI / 2;
    for (let i = 0; i < 3; i++) place(flat(box(0.28, 0.05, 0.012, steel, 0.01)), fan, 0, 0, 0.014).rotation.z = (i * Math.PI) / 3;
    fans.push(fan);
  };

  // Each cold room has a viewing window beside its door. Through it: lit shelves of
  // stock, and the room's sensor clipped under the upper shelf.
  const interiorMaterial = track(new THREE.MeshBasicMaterial({ color: 0xdff6ee }));
  const glazedPanel = (parent: THREE.Object3D, x0: number, x1: number, z: number, [a, b, c, d]: [number, number, number, number]) => {
    const strip = (l: number, r: number, lo: number, hi: number) => place(box(r - l, hi - lo, T, white), parent, (l + r) / 2, (lo + hi) / 2, z);
    strip(x0, a, 0, H);
    strip(b, x1, 0, H);
    strip(a, b, 0, c);
    strip(a, b, d, H);
    place(box(b - a, d - c, 0.02, glass, 0.005), parent, (a + b) / 2, (c + d) / 2, z).castShadow = false;
    // A dark gasket around the glass.
    for (const y of [c, d]) place(flat(box(b - a + 0.08, 0.04, 0.02, dark, 0.008)), parent, (a + b) / 2, y, z + T / 2 + 0.004);
    for (const x of [a, b]) place(flat(box(0.04, d - c + 0.08, 0.02, dark, 0.008)), parent, x, (c + d) / 2, z + T / 2 + 0.004);
  };
  const coldInterior = (id: string, parent: THREE.Object3D, x0: number, x1: number, z: number, sensorX: number) => {
    const mid = (x0 + x1) / 2;
    const w = x1 - x0;
    place(new THREE.Mesh(track(new THREE.PlaneGeometry(w, H - 2 * T)), interiorMaterial), parent, mid, H / 2, z - 0.95);
    for (const y of [0.98, 1.66]) place(box(w - 0.1, 0.03, 0.42, steel, 0.01), parent, mid, y, z - 0.6);
    const count = Math.floor((w - 0.2) / 0.4);
    for (let i = 0; i < count; i++) {
      const tall = 0.2 + ((i * 5) % 3) * 0.05;
      place(box(0.32, tall, 0.34, foods[(i * 2 + 1) % foods.length], 0.03), parent, x0 + 0.3 + i * 0.4, 0.995 + tall / 2, z - 0.6);
    }
    place(flat(box(0.05, 0.07, 0.03, steel, 0.008)), parent, sensorX, 1.625, z - 0.4);
    addSensor(id, parent, sensorX, 1.52, z - 0.37, "front");
    place(new THREE.PointLight(0xd8fff2, 1.6, 1.6, 1.5), parent, mid, 1.35, z - 0.12);
  };

  const W = 3.1;
  const walkin = place(new THREE.Group(), room, LEFT + 0.1 + W / 2, 0, coldZ);
  const doorLeft = 0.3;
  const doorWidth = 1.0;
  const doorHeight = 2.05;
  const front = D / 2 - T / 2;

  place(box(W, H, T, white), walkin, 0, H / 2, -front);
  place(box(T, H, D, white), walkin, -W / 2 + T / 2, H / 2, 0);
  place(box(T, H, D, white), walkin, W / 2 - T / 2, H / 2, 0);
  place(box(W, T, D, white), walkin, 0, H - T / 2, 0);
  place(box(W, 0.04, D, offWhite, 0.01), walkin, 0, 0.02, 0);
  // Front wall, built around the door opening and the viewing window.
  const rightWidth = W / 2 - (doorLeft + doorWidth);
  glazedPanel(walkin, -W / 2, doorLeft, front, [-1.0, -0.15, 1.0, 1.9]);
  coldInterior("walkin", walkin, -W / 2 + T, 0.1, front - T / 2, -0.78);
  place(box(rightWidth, H, T, white), walkin, W / 2 - rightWidth / 2, H / 2, front);
  place(box(doorWidth, H - doorHeight, T, white), walkin, doorLeft + doorWidth / 2, doorHeight + (H - doorHeight) / 2, front);
  roofUnit(walkin, -0.7);

  // Inside: lit shelves, visible through the door when it stands ajar.
  place(new THREE.Mesh(track(new THREE.PlaneGeometry(W - 2 * T, H - 2 * T)), interiorMaterial), walkin, 0, H / 2, -front + T / 2 + 0.005);
  for (const y of [0.55, 1.15, 1.75]) {
    place(box(W - 0.5, 0.03, 0.5, steel, 0.01), walkin, 0, y, -front + 0.4);
    for (let i = 0; i < 6; i++) {
      const item = box(0.34, 0.2 + ((i * 7 + y * 10) % 3) * 0.05, 0.36, foods[(i + Math.round(y * 4)) % foods.length], 0.03);
      place(item, walkin, -1.1 + i * 0.44, y + 0.13, -front + 0.4);
    }
  }
  const coldLight = place(new THREE.PointLight(0xd8fff2, 0, 7, 1.6), walkin, doorLeft + doorWidth / 2, 1.5, D / 2 + 0.5);
  const spillMaterial = track(
    new THREE.MeshBasicMaterial({
      map: track(spillTexture()),
      color: 0xd8fff2,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  const spill = place(new THREE.Mesh(track(new THREE.PlaneGeometry(2.4, 2.6)), spillMaterial), walkin, doorLeft + doorWidth / 2 + 0.25, 0.014, D / 2 + 1.3);
  spill.rotation.x = -Math.PI / 2;
  spill.rotation.z = Math.PI;

  // The door, hinged on its left edge so the gap opens toward the camera.
  const hinge = place(new THREE.Group(), walkin, doorLeft, 0, D / 2 + 0.01);
  place(box(doorWidth - 0.02, doorHeight - 0.02, 0.09, white, 0.03), hinge, doorWidth / 2, doorHeight / 2 + 0.02, 0.02);
  place(box(0.05, 0.6, 0.06, steel, 0.02), hinge, doorWidth - 0.14, 1.05, 0.1);
  for (const y of [0.45, 1.65]) place(box(0.16, 0.07, 0.03, steel, 0.01), hinge, 0.06, y, 0.075);
  const windowMaterial = track(new THREE.MeshBasicMaterial({ color: 0xbfeee0, toneMapped: false }));
  place(flat(new THREE.Mesh(track(new RoundedBoxGeometry(0.3, 0.42, 0.012, 2, 0.05)), windowMaterial)), hinge, doorWidth / 2, 1.55, 0.066);
  addSignal("walkin", walkin, doorLeft + doorWidth / 2, doorHeight + 0.27, D / 2 + 0.012, 0.5, 2.6);

  // Second cold room: same build, door kept shut.
  {
    const w = 2.2;
    const coldRoom = place(new THREE.Group(), room, LEFT + 0.1 + W + w / 2, 0, coldZ);
    place(box(w, H, T, white), coldRoom, 0, H / 2, -front);
    for (const side of [-1, 1]) place(box(T, H, D, white), coldRoom, side * (w / 2 - T / 2), H / 2, 0);
    place(box(w, T, D, white), coldRoom, 0, H - T / 2, 0);
    glazedPanel(coldRoom, -w / 2, 0, front, [-0.9, -0.2, 1.0, 1.9]);
    place(box(w / 2, H, T, white), coldRoom, w / 4, H / 2, front);
    coldInterior("coldroom", coldRoom, -w / 2 + T, 0, front - T / 2, -0.69);
    for (const z of [-0.45, 0.45]) place(flat(box(0.012, H - 0.1, 0.014, offWhite, 0.004)), coldRoom, w / 2 + 0.003, H / 2, z);
    place(box(0.98, doorHeight - 0.02, 0.09, white, 0.03), coldRoom, 0.52, doorHeight / 2 + 0.02, D / 2 + 0.03);
    place(box(0.05, 0.6, 0.06, steel, 0.02), coldRoom, 0.88, 1.05, D / 2 + 0.11);
    for (const y of [0.45, 1.65]) place(box(0.16, 0.07, 0.03, steel, 0.01), coldRoom, 0.07, y, D / 2 + 0.085);
    const pane = track(new THREE.MeshBasicMaterial({ color: 0xa9d8f0, toneMapped: false }));
    place(flat(new THREE.Mesh(track(new RoundedBoxGeometry(0.3, 0.42, 0.012, 2, 0.05)), pane)), coldRoom, 0.52, 1.55, D / 2 + 0.076);
    roofUnit(coldRoom, 0.2);
    addSignal("coldroom", coldRoom, 0.52, doorHeight + 0.27, D / 2 + 0.012, 0.5, 2.2);
  }

  // ── Dry store: racking along the left wall ───────────────────────────────
  {
    const rack = place(new THREE.Group(), room, LEFT + 0.42, 0, 0.1);
    const length = 2.8;
    for (const x of [-0.26, 0.26]) for (const z of [-1, 0, 1]) place(cylinder(0.02, 1.95, steel, 8), rack, x, 0.975, (z * length) / 2.06);
    [0.22, 0.8, 1.38, 1.92].forEach((y, row) => {
      place(box(0.58, 0.03, length, steel, 0.01), rack, 0, y, 0);
      for (let i = 0; i < 6; i++) {
        const z = -1.15 + i * 0.46;
        const kind = (i + row * 2) % 4;
        if (row === 3 && i % 2) continue;
        if (kind === 0) place(box(0.44, 0.3, 0.38, card, 0.015), rack, 0, y + 0.165, z);
        else if (kind === 1) place(box(0.46, 0.2, 0.36, foods[0], 0.08), rack, 0, y + 0.115, z);
        else if (kind === 2) for (const dx of [-0.13, 0.13]) place(cylinder(0.1, 0.26, steel, 16), rack, dx, y + 0.145, z);
        else place(box(0.4, 0.22, 0.34, foods[(i + row) % foods.length], 0.03), rack, 0, y + 0.125, z);
      }
    });
    // Sacks on the floor at the end of the rack.
    place(box(0.5, 0.2, 0.7, foods[0], 0.09), rack, 0.1, 0.1, 1.95);
    place(box(0.48, 0.2, 0.66, foods[0], 0.09), rack, 0.12, 0.3, 1.97).rotation.y = 0.12;
  }

  // Extraction fan in the left wall, above the racking.
  const wallFan = place(new THREE.Group(), room, LEFT + 0.03, 2.55, 0.1);
  wallFan.rotation.y = Math.PI / 2;
  place(box(0.84, 0.84, 0.06, offWhite, 0.03), wallFan, 0, 0, 0);
  place(flat(cylinder(0.34, 0.03, dark, 32)), wallFan, 0, 0, 0.03).rotation.x = Math.PI / 2;
  const wallFanBlades = place(new THREE.Group(), wallFan, 0, 0, 0.055);
  for (let i = 0; i < 4; i++) {
    const blade = place(flat(box(0.3, 0.11, 0.012, steel, 0.01)), wallFanBlades, 0, 0, 0);
    blade.position.set(Math.cos((i * Math.PI) / 2) * 0.16, Math.sin((i * Math.PI) / 2) * 0.16, 0);
    blade.rotation.z = (i * Math.PI) / 2;
  }
  place(flat(new THREE.Mesh(track(new THREE.TorusGeometry(0.34, 0.015, 6, 40)), steel)), wallFan, 0, 0, 0.075);
  for (const r of [0, Math.PI / 2]) place(flat(box(0.68, 0.012, 0.012, steel, 0.004)), wallFan, 0, 0, 0.08).rotation.z = r;

  // ── Cook line under the extraction hood ──────────────────────────────────
  const line = place(new THREE.Group(), room, 0, 0, BACK + 0.05 + 0.45);
  const LD = 0.9;
  const flames: THREE.Mesh[] = [];
  /** Where steam rises from, in room space, and how high it climbs. */
  const steamSources: { at: THREE.Vector3; tall: number }[] = [];
  const steamAt = (x: number, y: number, z: number, tall: number) => steamSources.push({ at: new THREE.Vector3(x, y, z), tall });
  {
    // Stainless splashback.
    place(box(4.9, 1.1, 0.02, steel, 0.008), line, 0.9, 1.5, -LD / 2 + 0.02);

    // Fryer.
    const fryerX = -0.95;
    place(box(0.7, 0.9, LD, steel, 0.03), line, fryerX, 0.45, 0);
    const oil = track(new THREE.MeshStandardMaterial({ color: 0xc98a2e, roughness: 0.15, metalness: 0.2 }));
    for (const dx of [-0.16, 0.16]) {
      place(flat(box(0.27, 0.02, 0.5, oil, 0.008)), line, fryerX + dx, 0.905, 0.02);
      place(box(0.03, 0.03, 0.3, dark, 0.01), line, fryerX + dx, 0.99, 0.36).rotation.x = 0.5;
      place(flat(cylinder(0.035, 0.03, dark, 12)), line, fryerX + dx, 0.62, LD / 2 + 0.012).rotation.x = Math.PI / 2;
    }
    steamAt(fryerX, 0.95, line.position.z, 0.8);

    // Six-burner range with an oven underneath.
    const rangeX = 0.3;
    place(box(1.6, 0.88, LD, steel, 0.03), line, rangeX, 0.44, 0);
    place(box(1.56, 0.03, LD - 0.06, dark, 0.01), line, rangeX, 0.895, 0);
    place(box(1.3, 0.5, 0.03, dark, 0.02), line, rangeX, 0.38, LD / 2 + 0.005);
    place(flat(box(0.9, 0.24, 0.012, ovenGlow, 0.02)), line, rangeX, 0.38, LD / 2 + 0.024);
    place(box(1.1, 0.03, 0.04, steel, 0.012), line, rangeX, 0.68, LD / 2 + 0.05);
    for (let i = 0; i < 6; i++) place(flat(cylinder(0.03, 0.03, dark, 12)), line, rangeX - 0.625 + i * 0.25, 0.79, LD / 2 + 0.012).rotation.x = Math.PI / 2;
    for (let i = 0; i < 6; i++) {
      const x = rangeX - 0.5 + (i % 3) * 0.5;
      const z = i < 3 ? -0.2 : 0.2;
      place(flat(cylinder(0.13, 0.02, steel, 20)), line, x, 0.92, z);
      // Three of the burners are lit, with something on them.
      if (i === 0 || i === 2 || i === 4) {
        flames.push(place(flat(cylinder(0.1, 0.05, flame, 16, 0.07)), line, x, 0.955, z));
        if (i === 0) {
          place(cylinder(0.19, 0.34, steel), line, x, 1.16, z);
          steamAt(x, 1.36, line.position.z + z, 0.95);
        } else if (i === 2) {
          place(cylinder(0.15, 0.18, steel), line, x, 1.08, z);
          place(box(0.26, 0.025, 0.03, dark, 0.01), line, x + 0.26, 1.13, z);
          steamAt(x, 1.2, line.position.z + z, 0.95);
        } else {
          place(cylinder(0.17, 0.05, dark), line, x, 1.01, z);
          place(box(0.03, 0.025, 0.3, dark, 0.01), line, x, 1.02, z + 0.3);
        }
      }
    }

    // Chargrill: bars glowing over the heat.
    const grillX = 1.65;
    place(box(1.0, 0.9, LD, steel, 0.03), line, grillX, 0.45, 0);
    place(box(0.9, 0.04, LD - 0.14, dark, 0.01), line, grillX, 0.91, 0);
    for (let i = 0; i < 7; i++) place(flat(box(0.02, 0.012, LD - 0.2, ember, 0.004)), line, grillX - 0.36 + i * 0.12, 0.935, 0);
    for (let i = 0; i < 3; i++) place(flat(cylinder(0.035, 0.03, dark, 12)), line, grillX - 0.3 + i * 0.3, 0.68, LD / 2 + 0.012).rotation.x = Math.PI / 2;

    // Combi oven, standing clear of the hood.
    const combiX = 2.8;
    place(box(0.95, 0.5, LD - 0.1, steel, 0.02), line, combiX, 0.25, 0);
    place(box(0.95, 1.3, LD, steel, 0.04), line, combiX, 1.17, 0);
    place(box(0.62, 1.0, 0.03, dark, 0.03), line, combiX - 0.12, 1.2, LD / 2 + 0.005);
    place(flat(box(0.46, 0.8, 0.012, ovenGlow, 0.03)), line, combiX - 0.12, 1.2, LD / 2 + 0.024);
    place(box(0.03, 0.7, 0.05, steel, 0.012), line, combiX + 0.2, 1.2, LD / 2 + 0.05);
    place(flat(box(0.14, 0.2, 0.012, display, 0.01)), line, combiX + 0.36, 1.55, LD / 2 + 0.01);
    for (let i = 0; i < 3; i++) place(flat(cylinder(0.03, 0.02, dark, 12)), line, combiX + 0.36, 1.25 - i * 0.14, LD / 2 + 0.012).rotation.x = Math.PI / 2;

    // The hood, its duct, and the fan on top.
    const hoodX = 0.4;
    place(box(3.75, 0.42, 1.24, steel, 0.05), line, hoodX, 2.4, 0.16);
    place(box(3.8, 0.14, 1.3, steel, 0.03), line, hoodX, 2.12, 0.18);
    place(flat(box(3.5, 0.02, 0.012, dark, 0.004)), line, hoodX, 2.33, 0.785);
    place(flat(box(0.5, 0.03, 0.012, warmGlow, 0.008)), line, hoodX - 1.2, 2.12, 0.835);
    place(flat(box(0.5, 0.03, 0.012, warmGlow, 0.008)), line, hoodX + 1.2, 2.12, 0.835);
    place(box(0.72, 1.3, 0.72, steel, 0.03), line, hoodX, 3.25, -0.02);
    place(box(0.8, 0.06, 0.8, steel, 0.02), line, hoodX, 3.2, -0.02);
  }
  const cowl = place(new THREE.Group(), line, 0.4, 3.9, -0.02);
  place(cylinder(0.46, 0.08, steel, 32), cowl, 0, 0.04, 0);
  const cowlWheel = place(new THREE.Group(), cowl, 0, 0.26, 0);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const louvre = place(flat(box(0.035, 0.34, 0.16, steel, 0.008)), cowlWheel, Math.cos(a) * 0.36, 0, Math.sin(a) * 0.36);
    louvre.rotation.y = -a + 0.5;
  }
  place(cylinder(0.3, 0.3, dark, 24), cowl, 0, 0.26, 0).castShadow = false;
  place(cylinder(0.5, 0.06, steel, 32, 0.4), cowl, 0, 0.47, 0);
  const hoodLight = place(new THREE.PointLight(0xffdcae, 5, 5.5, 1.7), line, 0.4, 1.95, 0.25);

  // ── Glass-door display fridge ────────────────────────────────────────────
  const fridge = place(new THREE.Group(), room, 4.3, 0, BACK + 0.05 + 0.4);
  const fridgeHinge = new THREE.Group();
  {
    const w = 1.5;
    const h = 2.1;
    const d = 0.8;
    place(box(w, h, 0.05, dark), fridge, 0, h / 2, -d / 2 + 0.025);
    for (const x of [-1, 1]) place(box(0.05, h, d, white), fridge, (x * (w - 0.05)) / 2, h / 2, 0);
    place(box(w, 0.28, d, white, 0.04), fridge, 0, h - 0.14, 0);
    place(box(w, 0.2, d, dark, 0.03), fridge, 0, 0.1, 0);
    const backlight = track(new THREE.MeshBasicMaterial({ color: 0xcfe0f5 }));
    place(new THREE.Mesh(track(new THREE.PlaneGeometry(w - 0.1, h - 0.5)), backlight), fridge, 0, 1.0, -d / 2 + 0.055);
    [0.2, 0.62, 1.04, 1.46].forEach((y, row) => {
      place(box(w - 0.1, 0.02, d - 0.12, white, 0.008), fridge, 0, y, 0);
      for (let i = 0; i < 7; i++) {
        const material = foods[(i * 3 + row * 2) % foods.length];
        const tall = 0.16 + ((i + row) % 3) * 0.05;
        const item = (i + row) % 2 ? cylinder(0.055, tall, material, 12) : box(0.12, tall, 0.12, material, 0.02);
        place(item, fridge, -0.57 + i * 0.19, y + 0.01 + tall / 2, 0.12);
      }
    });
    place(box(0.04, h - 0.48, 0.05, white, 0.015), fridge, 0, 1.01, d / 2 - 0.02);
    // Left pane fixed; the right pane swings open on its outer edge.
    place(box(w / 2 - 0.06, h - 0.5, 0.025, glass, 0.01), fridge, -(w / 4 - 0.005), 1.01, d / 2).castShadow = false;
    place(box(0.03, 0.5, 0.04, steel, 0.012), fridge, -0.09, 1.1, d / 2 + 0.03);
    place(fridgeHinge, fridge, w / 2 - 0.03, 1.01, d / 2);
    place(box(w / 2 - 0.06, h - 0.5, 0.025, glass, 0.01), fridgeHinge, -(w / 4 - 0.025), 0, 0).castShadow = false;
    place(box(0.03, 0.5, 0.04, steel, 0.012), fridgeHinge, -(w / 2 - 0.12), 0.09, 0.03);
    addSensor("main", fridge, -0.52, 1.5, 0.22, "up");
    addSignal("main", fridge, 0, h - 0.14, d / 2 + 0.012, 0.42, 1.9);
  }

  // ── Display freezer with a sloping glass lid, and a shelf of pans above it ──
  const freezerLid = new THREE.Group();
  {
    const freezer = place(new THREE.Group(), room, 6.0, 0, BACK + 0.05 + 0.4);
    const w = 1.6;
    const d = 0.8;
    const low = 0.65;
    const high = 0.93;
    const t = 0.05;
    place(box(w, 0.12, d, white, 0.03), freezer, 0, 0.09, 0);
    place(box(w, low - 0.03, t, white, 0.02), freezer, 0, (low + 0.03) / 2, d / 2 - t / 2);
    place(box(w, high - 0.03, t, white, 0.02), freezer, 0, (high + 0.03) / 2, -d / 2 + t / 2);
    // The end panels follow the slope of the lid.
    const profile = new THREE.Shape();
    profile.moveTo(-d / 2, 0.03);
    profile.lineTo(d / 2, 0.03);
    profile.lineTo(d / 2, low);
    profile.lineTo(-d / 2, high);
    profile.closePath();
    const endGeometry = track(new THREE.ExtrudeGeometry(profile, { depth: t, bevelEnabled: false }));
    for (const x of [-w / 2 + t, w / 2]) {
      const end = place(new THREE.Mesh(endGeometry, white), freezer, x, 0, 0);
      end.rotation.y = -Math.PI / 2;
      end.castShadow = true;
      end.receiveShadow = true;
    }
    // Inside: a frosted lining, frozen stock, and the sensor fixed to the back wall.
    const frost = track(new THREE.MeshBasicMaterial({ color: 0xd3e6f7 }));
    place(new THREE.Mesh(track(new THREE.PlaneGeometry(w - 2 * t, high - 0.16)), frost), freezer, 0, (high + 0.14) / 2, -d / 2 + t + 0.004);
    for (let i = 0; i < 6; i++) {
      const tall = 0.3 + ((i * 2) % 3) * 0.05;
      place(box(0.22, tall, 0.5, foods[(i * 3 + 2) % foods.length], 0.03), freezer, -0.62 + i * 0.25, 0.15 + tall / 2, 0.02);
    }
    addSensor("freezer", freezer, 0.3, 0.7, -d / 2 + t + 0.03, "front");
    // The lid lifts on its back edge.
    place(freezerLid, freezer, 0, high, -d / 2 + t / 2);
    const lid = place(new THREE.Group(), freezerLid, 0, 0, 0);
    const length = Math.hypot(d - t, high - low);
    lid.rotation.x = Math.atan2(high - low, d - t);
    for (const z of [0.025, length - 0.025]) place(box(w + 0.02, 0.04, 0.05, offWhite, 0.012), lid, 0, 0.02, z);
    for (const x of [-(w / 2 - 0.015), 0, w / 2 - 0.015]) place(box(x ? 0.05 : 0.03, 0.04, length, offWhite, 0.012), lid, x, 0.02, length / 2);
    place(box(w - 0.06, 0.012, length - 0.06, glass, 0.004), lid, 0, 0.02, length / 2).castShadow = false;
    place(box(0.4, 0.03, 0.04, steel, 0.012), lid, 0, 0.02, length + 0.03);
    for (let i = 0; i < 5; i++) place(flat(box(0.32, 0.014, 0.01, dark, 0.004)), freezer, 0.5, 0.16 + i * 0.035, d / 2 + 0.003);
    addSignal("freezer", freezer, -0.42, 0.5, d / 2 + 0.012, 0.36, 1.7);

    place(box(1.7, 0.03, 0.32, steel, 0.01), freezer, 0, 1.78, -0.2);
    for (const x of [-0.75, 0.75]) place(box(0.03, 0.22, 0.28, steel, 0.01), freezer, x, 1.66, -0.2);
    place(cylinder(0.16, 0.2, steel), freezer, -0.5, 1.895, -0.2);
    place(cylinder(0.12, 0.15, steel), freezer, -0.12, 1.87, -0.2);
    for (let i = 0; i < 3; i++) place(box(0.34, 0.07, 0.24, foods[3], 0.015), freezer, 0.46, 1.83 + i * 0.075, -0.2);
  }

  // ── Prep island: under-counter fridges, and pans hanging from the rack above ──
  const hanging: THREE.Group[] = [];
  {
    const prep = place(new THREE.Group(), room, 2.6, 0, 0.3);
    const w = 3.0;
    const d = 0.85;
    place(box(w, 0.05, d, steel, 0.015), prep, 0, 0.9, 0);
    // Two under-counter fridges. The right one has a steel door; the left one a glass
    // door, with its lit shelf of tubs and its sensor on the back wall.
    place(box(0.8, 0.78, d - 0.08, white, 0.04), prep, -0.3, 0.47, 0);
    place(box(0.72, 0.66, 0.03, steel, 0.02), prep, -0.31, 0.5, d / 2 - 0.02);
    for (const x of [-1.09, -0.31]) place(box(0.3, 0.03, 0.035, dark, 0.012), prep, x, 0.8, d / 2 + 0.01);
    place(box(0.05, 0.78, d - 0.08, white, 0.02), prep, -1.475, 0.47, 0);
    place(box(0.8, 0.1, d - 0.08, white, 0.02), prep, -1.1, 0.13, 0);
    place(box(0.8, 0.05, d - 0.08, white, 0.02), prep, -1.1, 0.835, 0);
    place(box(0.8, 0.78, 0.05, white, 0.02), prep, -1.1, 0.47, 0.02);
    const chilled = track(new THREE.MeshBasicMaterial({ color: 0xcfe0f5 }));
    place(new THREE.Mesh(track(new THREE.PlaneGeometry(0.7, 0.63)), chilled), prep, -1.075, 0.495, 0.05);
    const tubs: [number, number, number][] = [
      [-1.36, 0.2, 1],
      [-0.98, 0.16, 4],
      [-0.84, 0.24, 2],
    ];
    for (const [x, tall, food] of tubs) place(box(0.12, tall, 0.16, foods[food], 0.02), prep, x, 0.18 + tall / 2, 0.2);
    addSensor("prep", prep, -1.2, 0.44, 0.075, "front");
    place(box(0.72, 0.66, 0.02, glass, 0.006), prep, -1.09, 0.5, d / 2 - 0.02).castShadow = false;
    for (const y of [0.185, 0.815]) place(flat(box(0.72, 0.03, 0.03, steel, 0.008)), prep, -1.09, y, d / 2 - 0.02);
    for (const x of [-1.435, -0.745]) place(flat(box(0.03, 0.66, 0.03, steel, 0.008)), prep, x, 0.5, d / 2 - 0.02);
    for (const [x, z] of [
      [1.42, 0.34],
      [1.42, -0.34],
      [0.2, 0.34],
      [0.2, -0.34],
    ]) {
      place(cylinder(0.025, 0.88, steel, 8), prep, x, 0.44, z);
    }
    place(box(1.3, 0.03, d - 0.1, steel, 0.01), prep, 0.8, 0.22, 0);
    place(cylinder(0.2, 0.26, steel), prep, 0.55, 0.365, 0);
    place(box(0.5, 0.2, 0.36, foods[3], 0.03), prep, 1.1, 0.335, 0);
    // On the counter: a board, a pot and a stack of bowls.
    place(box(0.56, 0.03, 0.38, foods[0], 0.012), prep, -0.75, 0.94, 0.08);
    place(box(0.2, 0.06, 0.07, hotFoods[2], 0.02), prep, -0.82, 0.985, 0.1);
    place(cylinder(0.19, 0.24, steel), prep, 0.35, 1.045, 0.02);
    for (let i = 0; i < 4; i++) place(cylinder(0.13 - i * 0.004, 0.035, white), prep, 1.05, 0.945 + i * 0.036, 0.1);
    // Overshelf with a rail of hanging pans.
    for (const x of [-1.45, 1.45]) place(cylinder(0.022, 0.95, steel, 8), prep, x, 1.4, -0.36);
    place(box(w, 0.03, 0.3, steel, 0.01), prep, 0, 1.86, -0.3);
    for (let i = 0; i < 4; i++) place(box(0.3, 0.16, 0.22, foods[(i * 2 + 1) % foods.length], 0.03), prep, -1.1 + i * 0.42, 1.955, -0.3);
    place(cylinder(0.014, w - 0.1, steel, 8), prep, 0, 1.78, -0.12).rotation.z = Math.PI / 2;
    for (let i = 0; i < 5; i++) {
      const hook = place(new THREE.Group(), prep, 0.25 + i * 0.26, 1.78, -0.12);
      const big = i % 2 === 0;
      place(flat(box(0.02, big ? 0.24 : 0.34, 0.012, steel, 0.005)), hook, 0, big ? -0.12 : -0.17, 0);
      if (big) place(flat(cylinder(0.11, 0.035, i === 2 ? dark : steel, 20)), hook, 0, -0.34, 0).rotation.x = Math.PI / 2;
      else place(flat(cylinder(0.05, 0.04, steel, 12)), hook, 0, -0.37, 0).rotation.x = Math.PI / 2;
      hanging.push(hook);
    }
    addSignal("prep", prep, -0.7, 0.865, d / 2 - 0.03, 0.36, 1.6);
  }

  // ── The pass: hot-hold wells under heat lamps, and the order tickets ─────
  const tickets: THREE.Group[] = [];
  const pass = place(new THREE.Group(), room, -2.6, 0, 3.0);
  {
    const w = 3.4;
    const d = 0.8;
    // The counter's body, with a glass-fronted hot cupboard in it: warm-lit, plates
    // stacked inside, and the hot-hold sensor on its back wall.
    place(box(0.75, 0.86, d - 0.06, white, 0.04), pass, -1.325, 0.43, 0);
    place(box(1.65, 0.86, d - 0.06, white, 0.04), pass, 0.875, 0.43, 0);
    place(box(1.0, 0.12, d - 0.06, white, 0.02), pass, -0.45, 0.06, 0);
    place(box(1.0, 0.12, d - 0.06, white, 0.02), pass, -0.45, 0.8, 0);
    place(box(1.0, 0.86, 0.05, white, 0.02), pass, -0.45, 0.43, 0.02);
    const warmth = track(new THREE.MeshBasicMaterial({ color: 0xffc98a }));
    place(new THREE.Mesh(track(new THREE.PlaneGeometry(0.98, 0.62)), warmth), pass, -0.45, 0.43, 0.05);
    for (const x of [-0.82, -0.14]) for (let i = 0; i < 5; i++) place(cylinder(0.1, 0.02, white), pass, x, 0.135 + i * 0.022, 0.2);
    addSensor("hothold", pass, -0.52, 0.42, 0.075, "front");
    place(box(0.98, 0.62, 0.02, glass, 0.006), pass, -0.45, 0.43, d / 2 - 0.04).castShadow = false;
    for (const y of [0.125, 0.735]) place(flat(box(1.0, 0.03, 0.03, steel, 0.008)), pass, -0.45, y, d / 2 - 0.04);
    for (const x of [-0.94, -0.45, 0.04]) place(flat(box(0.03, 0.62, 0.03, steel, 0.008)), pass, x, 0.43, d / 2 - 0.04);
    place(box(w + 0.04, 0.05, d, steel, 0.015), pass, 0, 0.9, 0);
    for (let i = 0; i < 4; i++) {
      const x = -1.32 + i * 0.58;
      place(box(0.52, 0.05, 0.5, dark, 0.01), pass, x, 0.925, 0);
      place(flat(box(0.45, 0.04, 0.43, hotFoods[i], 0.02)), pass, x, 0.945, 0);
    }
    steamAt(pass.position.x - 1.0, 1.0, pass.position.z, 0.5);
    steamAt(pass.position.x - 0.2, 1.0, pass.position.z, 0.5);
    for (let i = 0; i < 5; i++) place(cylinder(0.15, 0.022, white), pass, 1.3, 0.935 + i * 0.024, 0.05);
    place(box(0.22, 0.14, 0.2, dark, 0.03), pass, 0.9, 0.995, -0.18);
    // Gantry with the lamps.
    for (const x of [-1.64, 1.64]) place(box(0.04, 0.78, 0.04, steel, 0.012), pass, x, 1.3, -0.3);
    place(box(w, 0.04, 0.34, steel, 0.012), pass, 0, 1.7, -0.2);
    for (let i = 0; i < 4; i++) {
      const x = -1.32 + i * 0.58;
      place(flat(cylinder(0.008, 0.1, dark, 6)), pass, x, 1.63, -0.02);
      place(flat(cylinder(0.15, 0.13, steel, 20, 0.05)), pass, x, 1.52, -0.02);
      place(flat(cylinder(0.12, 0.012, lampGlow, 20)), pass, x, 1.452, -0.02);
    }
    // Order tickets clipped along the rail.
    for (let i = 0; i < 4; i++) {
      const ticket = place(new THREE.Group(), pass, 0.72 + i * 0.26, 1.68, -0.025);
      place(flat(box(0.12, 0.26 - (i % 2) * 0.06, 0.004, white, 0.001)), ticket, 0, -(0.26 - (i % 2) * 0.06) / 2, 0);
      tickets.push(ticket);
    }
    addSignal("hothold", pass, -0.45, 0.8, d / 2 - 0.02, 0.5, 2.3);
  }
  const lampLight = place(new THREE.PointLight(0xff9a4a, 5, 4, 1.8), pass, -0.45, 1.35, 0.05);
  const lampPool = glowMaterial(0xff9a4a, 0.35);
  const lampPoolMesh = place(new THREE.Mesh(track(new THREE.PlaneGeometry(3.2, 1.1)), lampPool), pass, -0.45, 0.975, 0);
  lampPoolMesh.rotation.x = -Math.PI / 2;

  // ── Upright two-door fridge against the right-hand wall, facing into the room ──
  {
    const w = 1.3;
    const h = 2.05;
    const d = 0.8;
    const upright = place(new THREE.Group(), room, -LEFT - 0.05 - d / 2, 0, 0.7);
    upright.rotation.y = -Math.PI / 2;
    place(box(w, h - 0.12, d, white, 0.04), upright, 0, (h + 0.12) / 2, 0);
    place(box(w, 0.12, d - 0.06, dark, 0.02), upright, 0, 0.06, -0.03);
    // Two solid doors with a thin gap between them, each with a long bar handle near the middle.
    for (const side of [-1, 1]) {
      place(box(w / 2 - 0.03, h - 0.42, 0.04, offWhite, 0.02), upright, (side * w) / 4, 0.12 + (h - 0.42) / 2 + 0.04, d / 2 + 0.02);
      place(box(0.03, 0.62, 0.04, steel, 0.012), upright, side * 0.07, 1.15, d / 2 + 0.06);
    }
    // Control panel along the top.
    place(box(w - 0.04, 0.24, 0.03, white, 0.02), upright, 0, h - 0.15, d / 2 + 0.01);
    place(box(0.16, 0.07, 0.01, dark, 0.01), upright, -0.38, h - 0.15, d / 2 + 0.03);
    addSensor("upright", upright, 0.3, 1.62, d / 2 + 0.05, "front");
    addSignal("upright", upright, 0.22, h - 0.15, d / 2 + 0.03, 0.34, 1.7);
  }

  // ── Delivery corner: a tray trolley and a stack of crates ────────────────
  {
    const trolley = place(new THREE.Group(), room, 6.35, 0, 3.1);
    for (const x of [-0.28, 0.28]) for (const z of [-0.36, 0.36]) place(cylinder(0.018, 1.7, steel, 8), trolley, x, 0.9, z);
    for (let i = 0; i < 7; i++) place(box(0.54, 0.02, 0.7, i % 3 ? steel : foods[4], 0.008), trolley, 0, 0.3 + i * 0.21, 0);
    place(box(0.6, 0.03, 0.76, steel, 0.01), trolley, 0, 1.75, 0);

    const stack = place(new THREE.Group(), room, -6.2, 0, 3.8);
    stack.rotation.y = 0.15;
    place(box(0.7, 0.08, 0.5, dark, 0.02), stack, 0, 0.09, 0);
    for (let i = 0; i < 3; i++) place(box(0.64, 0.3, 0.44, i === 1 ? foods[2] : crate, 0.03), stack, 0, 0.29 + i * 0.31, 0);
    place(box(0.64, 0.3, 0.44, crate, 0.03), stack, 0.78, 0.16, 0.1).rotation.y = 0.3;
  }

  // ── Wall clock: shows the visitor's own time ─────────────────────────────
  const clockFace = place(new THREE.Group(), room, 5.9, 2.72, BACK + 0.05);
  place(cylinder(0.3, 0.04, dark, 40), clockFace, 0, 0, 0).rotation.x = Math.PI / 2;
  place(flat(cylinder(0.265, 0.045, white, 40)), clockFace, 0, 0, 0.004).rotation.x = Math.PI / 2;
  for (let i = 0; i < 12; i++) {
    const tick = place(flat(box(0.012, i % 3 ? 0.03 : 0.055, 0.004, dark, 0.002)), clockFace, 0, 0, 0.028);
    const angle = (i / 12) * Math.PI * 2;
    tick.position.set(Math.sin(angle) * 0.22, Math.cos(angle) * 0.22, 0.028);
    tick.rotation.z = -angle;
  }
  const hourHand = place(new THREE.Group(), clockFace, 0, 0, 0.032);
  place(flat(box(0.022, 0.14, 0.006, dark, 0.003)), hourHand, 0, 0.06, 0);
  const minuteHand = place(new THREE.Group(), clockFace, 0, 0, 0.038);
  place(flat(box(0.014, 0.21, 0.006, dark, 0.003)), minuteHand, 0, 0.095, 0);
  const secondHand = place(new THREE.Group(), clockFace, 0, 0, 0.044);
  place(flat(box(0.006, 0.23, 0.004, violet, 0.002)), secondHand, 0, 0.09, 0);

  // ── Steam: a few soft puffs rising from each hot pan ─────────────────────
  const PUFFS = 4;
  const steam = steamSources.flatMap((source, s) =>
    Array.from({ length: PUFFS }, (_, i) => {
      const material = track(new THREE.SpriteMaterial({ map: glowMap, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
      const sprite = new THREE.Sprite(material);
      room.add(sprite);
      return { sprite, material, source: source.at, offset: i / PUFFS + s * 0.37, tall: source.tall };
    }),
  );

  // ── Rings: two to a sensor, spreading from it and always facing the camera ──
  scene.updateMatrixWorld(true);
  const ringGeometry = track(new THREE.RingGeometry(0.94, 1, 72));
  for (const pulse of Object.values(pulses)) {
    for (let i = 0; i < 2; i++) {
      const material = track(
        new THREE.MeshBasicMaterial({ color: MINT.clone(), transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false }),
      );
      const ring = new THREE.Mesh(ringGeometry, material);
      pulse.at.getWorldPosition(ring.position);
      ring.renderOrder = 10;
      scene.add(ring);
      pulse.rings.push(ring);
    }
  }

  // ── Light: a dim violet room with warm light where the cooking is ────────
  const sky = new THREE.HemisphereLight(0x8a78f0, 0x1b0f42, 1.25);
  scene.add(sky);
  const moon = new THREE.DirectionalLight(0xaab4ff, 1.35);
  moon.position.set(-6, 11, 8);
  moon.castShadow = true;
  moon.shadow.mapSize.set(2048, 2048);
  moon.shadow.camera.left = -11;
  moon.shadow.camera.right = 11;
  moon.shadow.camera.top = 10;
  moon.shadow.camera.bottom = -10;
  moon.shadow.camera.near = 1;
  moon.shadow.camera.far = 45;
  moon.shadow.bias = -0.0004;
  moon.shadow.normalBias = 0.03;
  moon.shadow.radius = 6;
  scene.add(moon, moon.target);
  scene.environmentIntensity = 0.2;
  renderer.toneMappingExposure = 0.98;

  const offset = new THREE.Vector3();
  const target = new THREE.Vector3();
  const projected = new THREE.Vector3();
  const colour = new THREE.Color();
  let shadowKey = -1;

  // The camera keeps its own place and aim, and eases them toward the half of the kitchen in focus.
  const eye = new THREE.Vector3();
  const aim = new THREE.Vector3();
  let standing = false;
  let lastSeconds = 0;
  let elapsed = 0;

  function setCamera(seconds: number, focus: UnitId) {
    elapsed = Math.min(0.1, Math.max(0, seconds - lastSeconds));
    lastSeconds = seconds;
    const pose = HALF[focus];
    const ease = standing ? 1 - Math.exp(-elapsed * 1.7) : 1;
    standing = true;
    eye.lerp(offset.set(...pose.pos), ease);
    aim.lerp(target.set(...pose.look), ease);
    // The camera is hand-held: it never quite stops.
    camera.position.copy(eye);
    camera.position.x += Math.sin(seconds * 0.23) * 0.16;
    camera.position.y += Math.sin(seconds * 0.17 + 1) * 0.07;
    camera.lookAt(aim);
  }

  function applyLayout() {
    const { width, height } = size;
    camera.aspect = width / height;
    if (layout === "wide") {
      // The copy is on the left, so the kitchen sits right of centre. A narrower screen
      // stands further back, so the unit in focus is never cut off at the right edge.
      camera.zoom = Math.min(1, camera.aspect / 1.6);
      camera.setViewOffset(width, height, -width * 0.19, -height * 0.03, width, height);
    } else {
      // The copy is underneath: the kitchen sits in a band below the logo, showing what
      // a wide screen shows, a little closer.
      camera.zoom = (band / height) * 1.15;
      camera.setViewOffset(width, height, 0, height / 2 - (TALL_TOP + band / 2), width, height);
    }
    camera.updateProjectionMatrix();
  }

  /** The dining-room door gets pushed open now and then, and swings back to rest. */
  function swingAngle(seconds: number) {
    const t = (seconds % 19) - 11;
    return t < 0 ? 0 : 0.95 * Math.exp(-t * 0.9) * Math.sin(t * 3.6);
  }

  return {
    update(frame) {
      const { seconds } = frame;
      setCamera(seconds, frame.focus);

      // Doors.
      hinge.rotation.y = -frame.door * 0.52;
      coldLight.intensity = frame.door * 9;
      spillMaterial.opacity = frame.door * 0.5;
      windowMaterial.color.setRGB(0.75, 0.93, 0.88).multiplyScalar(0.85 + 0.15 * frame.door);
      fridgeHinge.rotation.y = frame.fridgeDoor * 1.15;
      freezerLid.rotation.x = -frame.lid * 0.8;
      const swung = swingAngle(seconds);
      swing.rotation.y = swung;
      doorLight.intensity = 2.2 + Math.abs(swung) * 5;
      const key = Math.round((frame.door + frame.fridgeDoor * 3 + frame.lid * 5 + swung * 7) * 250);
      if (key !== shadowKey) {
        shadowKey = key;
        renderer.shadowMap.needsUpdate = true;
      }

      // Status lights: steady mint in range, flashing red while alerting.
      for (const id of Object.keys(signals)) {
        const signal = signals[id];
        const alert = frame.alerts[id as UnitId] ?? 0;
        const breathe = 0.9 + 0.1 * Math.sin(seconds * 1.6 + signal.seed);
        const flash = 0.55 + 0.45 * Math.sin(seconds * 9);
        const level = THREE.MathUtils.lerp(breathe, flash, alert);
        colour.copy(MINT).lerp(RED, alert);
        signal.strip.color.copy(colour).multiplyScalar(0.35 + 0.65 * level);
        signal.pool.color.copy(colour);
        signal.pool.opacity = THREE.MathUtils.lerp(0.42 * breathe, 0.95 * flash, alert);
        signal.poolMesh.scale.setScalar(1 + alert * 0.35);
      }

      // Sensors: a light on each, and rings spreading from it. The unit in focus and
      // any unit alerting pulse harder; an alerting one turns red.
      for (const id of Object.keys(pulses)) {
        const pulse = pulses[id];
        const alert = frame.alerts[id as UnitId] ?? 0;
        pulse.named += ((id === frame.focus ? 1 : 0) - pulse.named) * (1 - Math.exp(-elapsed * 4));
        const strength = Math.max(pulse.named, alert);
        colour.copy(MINT).lerp(RED, alert);
        pulse.led.color.copy(colour);
        pulse.core.color.copy(colour);
        pulse.core.opacity = 0.55 + 0.25 * Math.sin(seconds * 3 + pulse.seed * 9);
        pulse.rings.forEach((ring, i) => {
          const life = (seconds / RING_PERIOD + i / 2 + pulse.seed) % 1;
          ring.scale.setScalar(RING_REACH * (0.1 + 0.9 * life) * (1 + 0.3 * strength));
          ring.quaternion.copy(camera.quaternion);
          ring.material.color.copy(colour);
          ring.material.opacity = (1 - life) ** 1.6 * (0.34 + 0.56 * strength);
        });
      }

      // Heat lamps over the pass.
      lampGlow.color.copy(LAMP_OFF).lerp(LAMP_ON, frame.heat);
      lampLight.intensity = 5 * frame.heat;
      lampPool.opacity = 0.35 * frame.heat;

      // The small things that never stop.
      hourHand.rotation.z = -((frame.clockMinutes % 720) / 720) * Math.PI * 2;
      minuteHand.rotation.z = -((frame.clockMinutes % 60) / 60) * Math.PI * 2;
      secondHand.rotation.z = -(Math.floor(frame.clockMinutes * 60) % 60) * (Math.PI / 30);
      fans.forEach((fan, i) => (fan.rotation.z = seconds * (2.2 + i * 0.5)));
      wallFanBlades.rotation.z = -seconds * 5;
      cowlWheel.rotation.y = seconds * 2.4;
      flames.forEach((mesh, i) => {
        const flicker = 0.8 + 0.2 * Math.sin(seconds * 17 + i * 2.1) + 0.12 * Math.sin(seconds * 31 + i);
        mesh.scale.set(flicker, 0.7 + 0.5 * flicker, flicker);
      });
      flame.color.setRGB(0.42, 0.7, 1).multiplyScalar(0.85 + 0.15 * Math.sin(seconds * 13));
      ember.color.setRGB(1, 0.45, 0.2).multiplyScalar(0.75 + 0.25 * Math.sin(seconds * 2.3));
      ovenGlow.color.setRGB(1, 0.69, 0.4).multiplyScalar(0.85 + 0.1 * Math.sin(seconds * 1.1));
      display.color.setRGB(0.5, 0.91, 1).multiplyScalar(seconds % 2 < 1.6 ? 1 : 0.45);
      hoodLight.intensity = 5 + 0.25 * Math.sin(seconds * 7.3);
      hanging.forEach((hook, i) => (hook.rotation.z = Math.sin(seconds * 1.3 + i * 1.9) * 0.05));
      tickets.forEach((ticket, i) => (ticket.rotation.x = 0.06 + Math.sin(seconds * 2.1 + i * 1.3) * 0.07));
      for (const puff of steam) {
        const life = (seconds * 0.28 + puff.offset) % 1;
        puff.sprite.position.set(
          puff.source.x + Math.sin(life * 5 + puff.offset * 9) * 0.07,
          puff.source.y + life * puff.tall,
          puff.source.z + Math.cos(life * 4 + puff.offset * 7) * 0.05,
        );
        puff.sprite.scale.setScalar(0.22 + life * 0.5);
        puff.material.opacity = 0.2 * Math.sin(Math.PI * life);
      }

      renderer.render(scene, camera);
    },

    resize(width, height, pixelRatio) {
      size = { width, height };
      // The same test the page's own layout uses, so the two always agree.
      layout = window.matchMedia("(min-aspect-ratio: 4/3)").matches ? "wide" : "tall";
      band = canvas.parentElement?.querySelector<HTMLElement>("[data-band]")?.offsetHeight || width * 0.6;
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height, false);
      applyLayout();
    },

    project(id) {
      projected.copy(ANCHORS[id]).project(camera);
      return {
        x: (projected.x * 0.5 + 0.5) * size.width,
        y: (-projected.y * 0.5 + 0.5) * size.height,
        visible: projected.z < 1 && Math.abs(projected.x) < 1.05 && Math.abs(projected.y) < 1.05,
      };
    },

    dispose() {
      for (const item of disposables) item.dispose();
      renderer.dispose();
    },
  };
}
