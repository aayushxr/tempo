/**
 * The hardware: four of the sensors and the base station, standing still on a stainless
 * prep table, with each status light blinking. These are illustrative models, not CAD of the real hardware.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** The two pieces a caption can point at. */
export type KitPart = "sensor" | "station";

export type KitScene = {
  update(seconds: number): void;
  resize(width: number, height: number, pixelRatio: number): void;
  /** Where a part sits on the canvas, in CSS pixels. */
  project(part: KitPart): { x: number; y: number };
  dispose(): void;
};

/** A puck with softened edges, as a lathe profile from the centre of the base to the centre of the top. */
function puckProfile(radius: number, height: number, fillet: number) {
  const points: THREE.Vector2[] = [new THREE.Vector2(0, 0), new THREE.Vector2(radius - fillet, 0)];
  for (let i = 1; i <= 8; i++) {
    const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2);
    points.push(new THREE.Vector2(radius - fillet + Math.cos(a) * fillet, fillet + Math.sin(a) * fillet));
  }
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * (Math.PI / 2);
    points.push(new THREE.Vector2(radius - fillet + Math.cos(a) * fillet, height - fillet + Math.sin(a) * fillet));
  }
  points.push(new THREE.Vector2(0, height));
  return points;
}

/**
 * The natour wordmark, or just its first letter, as a texture tinted to `colour`.
 * It starts blank and fills in once the logo file has loaded, then calls `onReady`
 * so a still frame can redraw.
 */
function markTexture(part: "wordmark" | "n", colour: string, onReady: () => void) {
  const canvas = document.createElement("canvas");
  canvas.width = part === "n" ? 256 : 512;
  canvas.height = part === "n" ? 256 : 128;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  fetch("/brand/natour-logo.svg")
    .then((response) => response.text())
    .then((svg) => {
      const d = /<path[^>]*\sd="([^"]+)"/.exec(svg)?.[1];
      const viewBox = /viewBox="([^"]+)"/.exec(svg)?.[1].trim().split(/\s+/).map(Number);
      const ctx = canvas.getContext("2d");
      if (!d || !viewBox || !ctx) return;
      // The wordmark is one path; its first closed shape is the letter n.
      const path = new Path2D(part === "n" ? d.slice(0, d.indexOf("Z") + 1) : d);
      const [x, y, w, h] = part === "n" ? [3.9, -35.3, 37, 35.3] : viewBox;
      const scale = Math.min((canvas.width * 0.94) / w, (canvas.height * 0.86) / h);
      ctx.setTransform(scale, 0, 0, scale, (canvas.width - w * scale) / 2 - x * scale, (canvas.height - h * scale) / 2 - y * scale);
      ctx.fillStyle = colour;
      ctx.fill(path);
      texture.needsUpdate = true;
      onReady();
    })
    .catch(() => {
      // Without the logo file the devices are simply unmarked.
    });
  return texture;
}

/** Brushed stainless steel: fine streaks running left to right, as a roughness and colour map. */
function brushedTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "rgb(190 192 196)";
    ctx.fillRect(0, 0, 1024, 1024);
    // Long, fine grain lines of slightly different brightness, the way a satin finish catches light.
    for (let y = 0; y < 1024; y++) {
      const shade = 172 + Math.random() * 40;
      ctx.fillStyle = `rgb(${shade} ${shade + 1} ${shade + 4} / 0.55)`;
      ctx.fillRect(0, y, 1024, 1);
    }
    for (let i = 0; i < 1800; i++) {
      const shade = 150 + Math.random() * 100;
      ctx.fillStyle = `rgb(${shade} ${shade} ${shade + 3} / ${0.15 + Math.random() * 0.25})`;
      ctx.fillRect(Math.random() * 1024 - 200, Math.random() * 1024, 120 + Math.random() * 700, 1);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 2);
  texture.anisotropy = 8;
  return texture;
}

/** A soft round glow, white at the centre and fading to nothing, to tint with a light's colour. */
function glowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const fade = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    fade.addColorStop(0, "rgb(255 255 255 / 1)");
    fade.addColorStop(0.3, "rgb(255 255 255 / 0.6)");
    fade.addColorStop(1, "rgb(255 255 255 / 0)");
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, 64, 64);
  }
  return new THREE.CanvasTexture(canvas);
}

/** A status light between blinks, and while it is lit. */
const LIGHT_IDLE = new THREE.Color(0x8fb3a6);
const LIGHT_LIT = new THREE.Color(0x3df5a8);
/** How long a blink stays lit, in seconds. */
const BLINK = 0.14;
/** A sensor beside the base station: about a third of its width. */
const SENSOR_SCALE = 0.62;

export function createKitScene(canvas: HTMLCanvasElement): KitScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = environment;
  scene.environmentIntensity = 0.45;

  const camera = new THREE.PerspectiveCamera(26, 1, 0.5, 80);

  const shell = new THREE.MeshStandardMaterial({ color: 0xf6f5fa, roughness: 0.42, metalness: 0.02 });
  const trim = new THREE.MeshStandardMaterial({ color: 0xe2e0ec, roughness: 0.5 });
  const ink = new THREE.MeshStandardMaterial({ color: 0x2a2440, roughness: 0.55 });
  const violet = new THREE.MeshStandardMaterial({ color: 0x6634ee, roughness: 0.4, emissive: 0x6634ee, emissiveIntensity: 0.25 });
  const glowMap = glowTexture();
  // The kit stands on a stainless steel kitchen counter.
  const brushed = brushedTexture();
  const steel = new THREE.MeshStandardMaterial({ color: 0xe4e6ea, metalness: 0.85, roughness: 0.36, roughnessMap: brushed, map: brushed });
  // The upstand and the front skirt have the grain running the same way, so they share the material.
  let lastSeconds = 0;
  let disposed = false;
  const redraw = () => {
    if (!disposed) draw(lastSeconds);
  };
  // The base station carries the full name, each sensor just the n.
  const decal = (part: "wordmark" | "n") => {
    const map = markTexture(part, "#6634ee", redraw);
    const material = new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 });
    return { map, material };
  };
  const wordmark = decal("wordmark");
  const letter = decal("n");
  const disposables: { dispose(): void }[] = [
    pmrem,
    environment,
    shell,
    trim,
    ink,
    violet,
    glowMap,
    brushed,
    steel,
    wordmark.map,
    wordmark.material,
    letter.map,
    letter.material,
  ];

  const mesh = (geometry: THREE.BufferGeometry, material: THREE.Material) => {
    disposables.push(geometry);
    const m = new THREE.Mesh(geometry, material);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };
  const add = <T extends THREE.Object3D>(object: T, parent: THREE.Object3D, x = 0, y = 0, z = 0) => {
    object.position.set(x, y, z);
    parent.add(object);
    return object;
  };

  // A traditional stainless prep table: a thin top at y = 0 with a rolled front edge and a
  // skirt below it, and an upstand against the wall behind. It runs off both sides of the frame.
  const FRONT = 2.5;
  const BACK = -6.2;
  const top = add(mesh(new THREE.BoxGeometry(30, 0.06, FRONT - BACK), steel), scene, 0, -0.03, (FRONT + BACK) / 2);
  const roll = (radius: number, y: number, z: number) => {
    const edge = add(mesh(new THREE.CylinderGeometry(radius, radius, 30, 20), steel), scene, 0, y, z);
    edge.rotation.z = Math.PI / 2;
    return edge;
  };
  roll(0.07, -0.03, FRONT);
  add(mesh(new THREE.BoxGeometry(30, 0.7, 0.05), steel), scene, 0, -0.4, FRONT + 0.02);
  add(mesh(new THREE.BoxGeometry(30, 1.8, 0.06), steel), scene, 0, 0.9, BACK);
  roll(0.05, 1.8, BACK + 0.02);
  for (const part of [top]) part.castShadow = false;

  // Each device has a small green status light that blinks to show it is live. Every
  // light keeps its own time, so the kit never blinks in unison.
  const lights: { core: THREE.MeshBasicMaterial; glow: THREE.MeshBasicMaterial; offset: number; period: number }[] = [];
  const statusLight = (offset: number, period: number) => {
    const core = new THREE.MeshBasicMaterial({ toneMapped: false });
    const glow = new THREE.MeshBasicMaterial({ color: LIGHT_LIT, map: glowMap, transparent: true, depthWrite: false, toneMapped: false });
    disposables.push(core, glow);
    lights.push({ core, glow, offset, period });
    return { core, glow };
  };
  const flat = (geometry: THREE.BufferGeometry, material: THREE.Material) => {
    const m = mesh(geometry, material);
    m.castShadow = false;
    m.receiveShadow = false;
    return m;
  };

  // ── Sensor: a white puck with the n and one status light, the same on both faces ─────────
  const makeSensor = (offset: number) => {
    const status = statusLight(offset, 2.6);
    const sensor = new THREE.Group();
    add(mesh(new THREE.LatheGeometry(puckProfile(1, 0.5, 0.16), 64), shell), sensor);
    const face = add(new THREE.Group(), sensor);
    add(flat(new THREE.PlaneGeometry(0.34, 0.34), status.glow), face, 0, 0.5045, 0.5).rotation.x = -Math.PI / 2;
    add(flat(new THREE.CircleGeometry(0.06, 24), status.core), face, 0, 0.505, 0.5).rotation.x = -Math.PI / 2;
    const mark = add(mesh(new THREE.PlaneGeometry(0.74, 0.74), letter.material), face, 0, 0.504, -0.06);
    mark.rotation.x = -Math.PI / 2;
    mark.castShadow = false;
    // The back face: the same parts turned half a turn about the puck's width, so the n reads the right way round
    // and the light stays at the bottom when the sensor is turned over.
    const back = add(face.clone(), sensor, 0, 0.5, 0);
    back.rotation.z = Math.PI;
    const seam = add(mesh(new THREE.TorusGeometry(1.0, 0.008, 8, 96), trim), sensor, 0, 0.25, 0);
    seam.rotation.x = Math.PI / 2;
    seam.castShadow = false;
    sensor.scale.setScalar(SENSOR_SCALE);
    return sensor;
  };

  // Everything stands on one stage, so the whole kit can sway together.
  const stage = add(new THREE.Group(), scene, -0.15, 0, 0);

  // Four sensors: two stacked, one propped on its edge so its face shows, one lying in front.
  const STACK = 0.5 * SENSOR_SCALE;
  const lower = add(makeSensor(0.9), stage, -2.75, 0, 0.5);
  const upper = add(makeSensor(1.7), stage, -2.65, STACK, 0.44);
  const propped = add(new THREE.Group(), stage, -1.35, SENSOR_SCALE, -0.5);
  add(makeSensor(0), propped, 0, 0, -STACK / 2).rotation.x = Math.PI / 2;
  const front = add(makeSensor(2.2), stage, -1.0, 0, 1.35);

  // ── Base station: a low box with a light bar and a short antenna ─────────
  const station = add(new THREE.Group(), stage, 1.55, 0, -0.35);
  add(mesh(new RoundedBoxGeometry(3.4, 0.9, 2.6, 6, 0.32), shell), station, 0, 0.45, 0);
  // The seam plate follows the shell's rounded corners.
  const plate = new THREE.Shape();
  const [px, pz, pr] = [1.71, 1.31, 0.33];
  plate.moveTo(-px + pr, -pz);
  plate.lineTo(px - pr, -pz);
  plate.absarc(px - pr, -pz + pr, pr, -Math.PI / 2, 0, false);
  plate.lineTo(px, pz - pr);
  plate.absarc(px - pr, pz - pr, pr, 0, Math.PI / 2, false);
  plate.lineTo(-px + pr, pz);
  plate.absarc(-px + pr, pz - pr, pr, Math.PI / 2, Math.PI, false);
  plate.lineTo(-px, -pz + pr);
  plate.absarc(-px + pr, -pz + pr, pr, Math.PI, Math.PI * 1.5, false);
  const plateGeometry = new THREE.ExtrudeGeometry(plate, { depth: 0.06, bevelEnabled: false, curveSegments: 16 });
  plateGeometry.rotateX(-Math.PI / 2);
  add(mesh(plateGeometry, trim), station, 0, 0.17, 0).castShadow = false;
  const stationLight = statusLight(0.5, 2.6);
  add(flat(new THREE.PlaneGeometry(0.3, 0.3), stationLight.glow), station, -1.15, 0.56, 1.303);
  add(flat(new THREE.CircleGeometry(0.045, 24), stationLight.core), station, -1.15, 0.56, 1.304);
  const badge = add(mesh(new THREE.PlaneGeometry(1.7, 0.425), wordmark.material), station, -0.55, 0.903, 0.62);
  badge.rotation.x = -Math.PI / 2;
  badge.castShadow = false;
  add(mesh(new THREE.CylinderGeometry(0.075, 0.085, 1.7, 24), ink), station, 1.25, 1.55, -0.85);
  add(mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 24), ink), station, 1.25, 0.95, -0.85);
  add(mesh(new THREE.SphereGeometry(0.075, 16, 12), ink), station, 1.25, 2.4, -0.85).castShadow = false;
  // Power lead: out of the back, down onto the surface, and straight back, away from the viewer.
  const lead = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.3, 0.3, -1.2),
    new THREE.Vector3(-0.3, 0.26, -1.5),
    new THREE.Vector3(-0.2, 0.06, -1.95),
    new THREE.Vector3(-0.05, 0.05, -2.7),
    new THREE.Vector3(-0.25, 0.05, -3.6),
    new THREE.Vector3(-0.1, 0.05, -4.6),
    new THREE.Vector3(0.1, 0.05, -5.6),
  ]);
  add(mesh(new THREE.TubeGeometry(lead, 96, 0.05, 10), ink), station);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd9d4ea, 1.1));
  const key = new THREE.DirectionalLight(0xfff6ea, 2.2);
  key.position.set(-5, 9, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -8;
  key.shadow.camera.right = 8;
  key.shadow.camera.top = 8;
  key.shadow.camera.bottom = -8;
  key.shadow.camera.far = 30;
  key.shadow.radius = 8;
  key.shadow.normalBias = 0.03;
  scene.add(key);

  const look = new THREE.Vector3(0, 0.75, 0);
  /** Where captions attach, on the stage: the top of the upright sensor, and the front foot of the base station. */
  const ANCHORS: Record<KitPart, THREE.Vector3> = {
    sensor: new THREE.Vector3(-1.35, 2 * SENSOR_SCALE + 0.02, -0.5),
    station: new THREE.Vector3(1.7, 0.05, 1.05),
  };
  const projected = new THREE.Vector3();
  let size = { width: 1, height: 1 };

  function draw(seconds: number) {
    lastSeconds = seconds;
    // The kit stands still on the counter; only the status lights move.
    stage.rotation.y = 0;
    station.rotation.y = -0.38;
    lower.rotation.y = 0.5;
    upper.rotation.y = -0.4;
    upper.position.y = STACK + 0.02;
    propped.rotation.y = 0.3;
    front.rotation.y = 0.15;
    for (const light of lights) {
      // A blink: on for a moment, then off until the next one.
      const since = (seconds + light.offset) % light.period;
      const lit = since < BLINK ? 1 : Math.exp(-(since - BLINK) * 22);
      light.core.color.lerpColors(LIGHT_IDLE, LIGHT_LIT, lit);
      light.glow.opacity = 0.7 * lit;
    }
    renderer.render(scene, camera);
  }

  return {
    update: draw,

    project(part) {
      projected.copy(ANCHORS[part]);
      stage.localToWorld(projected).project(camera);
      return { x: (projected.x * 0.5 + 0.5) * size.width, y: (-projected.y * 0.5 + 0.5) * size.height };
    },

    resize(width, height, pixelRatio) {
      size = { width, height };
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Stand far enough back that every piece fits, however narrow the frame.
      const halfWidth = 3.75;
      const distance = Math.max(9.2, halfWidth / (Math.tan(THREE.MathUtils.degToRad(13)) * camera.aspect));
      camera.position.set(0, distance * 0.42, distance * 0.91);
      camera.lookAt(look);
      camera.updateProjectionMatrix();
    },

    dispose() {
      disposed = true;
      for (const item of disposables) item.dispose();
      renderer.dispose();
    },
  };
}
