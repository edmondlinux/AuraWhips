import {
  CanvasTexture,
  Color,
  DataTexture,
  DataUtils,
  EquirectangularReflectionMapping,
  ExtrudeGeometry,
  Group,
  HalfFloatType,
  LatheGeometry,
  LinearFilter,
  Mesh,
  MeshPhysicalMaterial,
  NoToneMapping,
  Path,
  PerspectiveCamera,
  PMREMGenerator,
  RepeatWrapping,
  RGBAFormat,
  Scene,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector2,
  WebGLRenderer,
} from "three";

/*
 * The 3D can. Its outline was measured from public/images/hero-can.png, so it sits
 * exactly where the photo sat. Lengths are in can radii; depth is measured down
 * from the top of the rim.
 */
const HEIGHT = 3.815;
const LABEL_TOP = 0.09;
const LABEL_BOTTOM = 3.55;

/** The canvas covers this many design pixels; one can radius is 130 of them. */
const CANVAS = { width: 340, height: 620, radius: 130 };
const DISTANCE = 32;
/** The design shows the photo a little taller than it was shot. */
const STRETCH = 1.054;

type Point = [radius: number, depth: number];

/** Turns points listed from the bottom up into a round, smooth body. */
function turned(points: Point[]) {
  return new LatheGeometry(
    points.map(([radius, depth]) => new Vector2(radius, HEIGHT / 2 - depth)),
    128,
  );
}

function bodyGeometry() {
  const points: Point[] = [
    [0.975, LABEL_BOTTOM],
    [0.991, LABEL_BOTTOM - 0.02],
    [0.995, LABEL_BOTTOM - 0.06],
    [0.989, 2.4],
    [0.989, 1.6],
    [0.996, 0.8],
    [0.998, 0.68],
  ];
  // The four ridges that step in towards the lid.
  const ridges = 4;
  const steps = 14;
  for (let i = 0; i <= ridges * steps; i++) {
    const t = i / (ridges * steps);
    const bulge = Math.sin(((i % steps) / steps) * Math.PI) * 0.019;
    points.push([0.998 - 0.118 * t ** 1.12 + bulge, 0.635 - 0.505 * t]);
  }
  points.push([0.872, LABEL_TOP]);

  const geometry = turned(points);
  // Lay the label flat along the height, whatever the spacing of the points.
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < uv.count; i++) {
    const depth = HEIGHT / 2 - position.getY(i);
    uv.setY(i, 1 - (depth - LABEL_TOP) / (LABEL_BOTTOM - LABEL_TOP));
  }
  return geometry;
}

const baseGeometry = () =>
  turned([
    [0, 3.62],
    [0.4, 3.66],
    [0.62, 3.76],
    [0.68, 3.812],
    [0.73, 3.812],
    [0.775, 3.78],
    [0.82, 3.715],
    [0.9, 3.64],
    [0.955, 3.585],
    [0.975, LABEL_BOTTOM],
  ]);

const lidGeometry = () =>
  turned([
    [0.868, 0.1],
    [0.886, 0.094],
    [0.894, 0.07],
    [0.892, 0.035],
    [0.876, 0.01],
    [0.852, 0],
    [0.828, 0.008],
    [0.814, 0.03],
    [0.79, 0.15],
    [0.77, 0.19],
    [0.745, 0.19],
    [0.728, 0.165],
    [0.71, 0.13],
    [0.69, 0.122],
    [0, 0.122],
  ]);

function tabGeometry() {
  const tab = new Shape();
  tab.moveTo(-0.17, -0.12);
  tab.absarc(0, -0.14, 0.17, Math.PI, 0, false);
  tab.absarc(0, 0.16, 0.15, 0, Math.PI, false);
  tab.closePath();
  const hole = new Path();
  hole.absellipse(0, -0.15, 0.1, 0.085, 0, Math.PI * 2);
  tab.holes.push(hole);
  const geometry = new ExtrudeGeometry(tab, {
    depth: 0.012,
    bevelSize: 0.014,
    bevelThickness: 0.014,
    bevelSegments: 3,
    curveSegments: 28,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, HEIGHT / 2 - 0.1, -0.08);
  return geometry;
}

/** The raised outline of the opening, and the rivet that holds the tab. */
function openingGeometry() {
  const geometry = new TorusGeometry(0.27, 0.014, 8, 48);
  geometry.rotateX(Math.PI / 2);
  geometry.translate(0, HEIGHT / 2 - 0.12, 0.36);
  return geometry;
}

function rivetGeometry() {
  const geometry = new SphereGeometry(0.06, 20, 10);
  geometry.scale(1, 0.5, 1);
  geometry.translate(0, HEIGHT / 2 - 0.075, 0);
  return geometry;
}

/*
 * The photo's studio: one very large soft light filling the left side, near dark on
 * the right. The can only ever sees this through its reflections.
 */
function studio(renderer: WebGLRenderer) {
  const [width, height] = [256, 128];
  const data = new Uint16Array(width * height * 4);
  const smooth = (from: number, to: number, value: number) => {
    const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
    return t * t * (3 - 2 * t);
  };
  for (let row = 0; row < height; row++) {
    const up = Math.sin(((row + 0.5) / height - 0.5) * Math.PI);
    for (let column = 0; column < width; column++) {
      // Degrees to the right of the camera, -180 to 180.
      const around = 90 - ((column + 0.5) / width - 0.5) * 360;
      const right = around > 180 ? around - 360 : around;
      const softbox = smooth(4, -34, right) * smooth(-180, -150, right);
      const rim = smooth(150, 180, Math.abs(right)) * 0.35;
      const light =
        0.08 + 1.75 * softbox + rim + 0.5 * smooth(0.55, 1, up) * smooth(40, -40, right);
      const i = (row * width + column) * 4;
      data[i] = DataUtils.toHalfFloat(light * 0.985);
      data[i + 1] = DataUtils.toHalfFloat(light);
      data[i + 2] = DataUtils.toHalfFloat(light * 0.975);
      data[i + 3] = DataUtils.toHalfFloat(1);
    }
  }
  const map = new DataTexture(data, width, height, RGBAFormat, HalfFloatType);
  map.mapping = EquirectangularReflectionMapping;
  map.minFilter = map.magFilter = LinearFilter;
  map.needsUpdate = true;
  const generator = new PMREMGenerator(renderer);
  const target = generator.fromEquirectangular(map);
  generator.dispose();
  map.dispose();
  return target;
}

export async function createCanScene(canvas: HTMLCanvasElement, labelSrc: string) {
  const image = new Image();
  image.src = labelSrc;
  await image.decode();

  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    // Without a graphics chip this would be slow, so the still image stays instead.
    failIfMajorPerformanceCaveat: true,
  });
  renderer.toneMapping = NoToneMapping;

  const label = new CanvasTexture(image);
  label.colorSpace = SRGBColorSpace;
  label.wrapS = RepeatWrapping;
  // The seam starts at the front; the middle of the artwork belongs there.
  label.offset.x = 0.5;
  label.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  let light = studio(renderer);
  const paint = new MeshPhysicalMaterial({ map: label, roughness: 0.3, ior: 2.1 });
  const metal = new MeshPhysicalMaterial({
    color: new Color("#dedbd7"),
    metalness: 1,
    roughness: 0.2,
  });
  const base = new MeshPhysicalMaterial({
    color: new Color("#d6d2ce"),
    metalness: 0.25,
    roughness: 0.5,
  });

  const can = new Group();
  can.add(
    new Mesh(bodyGeometry(), paint),
    new Mesh(baseGeometry(), base),
    new Mesh(lidGeometry(), metal),
    new Mesh(tabGeometry(), metal),
    new Mesh(openingGeometry(), metal),
    new Mesh(rivetGeometry(), metal),
  );

  can.scale.y = STRETCH;

  const scene = new Scene();
  scene.environment = light.texture;
  scene.add(can);

  const { width, height, radius } = CANVAS;
  const fov = (2 * Math.atan(height / radius / 2 / DISTANCE) * 180) / Math.PI;
  const camera = new PerspectiveCamera(fov, width / height, DISTANCE - 4, DISTANCE + 4);
  camera.position.z = DISTANCE;

  await renderer.compileAsync(scene, camera);

  return {
    resize(cssWidth: number, cssHeight: number) {
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
      renderer.setSize(cssWidth, cssHeight, false);
    },
    /** Angles in radians. Positive tip leans the lid towards the viewer. */
    render(spin: number, tip: number) {
      can.rotation.set(tip, spin, 0);
      renderer.render(scene, camera);
    },
    /** The lighting lives on the graphics chip, so it is gone after a lost context. */
    relight() {
      light.dispose();
      light = studio(renderer);
      scene.environment = light.texture;
    },
    dispose() {
      can.children.forEach((part) => (part as Mesh).geometry.dispose());
      [paint, metal, base, label, light].forEach((item) => item.dispose());
      renderer.dispose();
    },
  };
}
