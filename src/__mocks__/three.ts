// Mock Three.js for testing 3D components
export class Vector3 {
  x: number;
  y: number;
  z: number;

  constructor(x = 0, y = 0, z = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  }

  set(x: number, y: number, z: number) {
    this.x = x;
    this.y = y;
    this.z = z;
    return this;
  }

  add(v: Vector3) {
    this.x += v.x;
    this.y += v.y;
    this.z += v.z;
    return this;
  }

  clone() {
    return new Vector3(this.x, this.y, this.z);
  }
}

export class Vector2 {
  x: number;
  y: number;

  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }
}

export class Euler {
  x: number;
  y: number;
  z: number;
  order: string;

  constructor(x = 0, y = 0, z = 0, order = 'XYZ') {
    this.x = x;
    this.y = y;
    this.z = z;
    this.order = order;
  }
}

export class Quaternion {
  x: number;
  y: number;
  z: number;
  w: number;

  constructor(x = 0, y = 0, z = 0, w = 1) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.w = w;
  }
}

export class Object3D {
  position = new Vector3();
  rotation = new Euler();
  scale = new Vector3(1, 1, 1);
  visible = true;
  userData = {};
  children: Object3D[] = [];
  parent: Object3D | null = null;

  add(object: Object3D) {
    this.children.push(object);
    object.parent = this;
  }

  remove(object: Object3D) {
    const index = this.children.indexOf(object);
    if (index !== -1) {
      this.children.splice(index, 1);
      object.parent = null;
    }
  }

  traverse(callback: (obj: Object3D) => void) {
    callback(this);
    this.children.forEach(child => child.traverse(callback));
  }
}

export class Scene extends Object3D {
  type = 'Scene';
  background: any = null;
  environment: any = null;
}

export class Group extends Object3D {
  type = 'Group';
}

export class Mesh extends Object3D {
  type = 'Mesh';
  geometry: any;
  material: any;

  constructor(geometry?: any, material?: any) {
    super();
    this.geometry = geometry;
    this.material = material;
  }
}

export class BoxGeometry {
  type = 'BoxGeometry';
  parameters: any;

  constructor(width = 1, height = 1, depth = 1) {
    this.parameters = { width, height, depth };
  }
}

export class PlaneGeometry {
  type = 'PlaneGeometry';
  parameters: any;

  constructor(width = 1, height = 1) {
    this.parameters = { width, height };
  }
}

export class SphereGeometry {
  type = 'SphereGeometry';
  parameters: any;

  constructor(radius = 1, widthSegments = 32, heightSegments = 16) {
    this.parameters = { radius, widthSegments, heightSegments };
  }
}

export class MeshBasicMaterial {
  type = 'MeshBasicMaterial';
  color: any;
  map: any;
  transparent: boolean;
  opacity: number;

  constructor(parameters: any = {}) {
    this.color = parameters.color || 0xffffff;
    this.map = parameters.map || null;
    this.transparent = parameters.transparent || false;
    this.opacity = parameters.opacity || 1;
  }
}

export class MeshStandardMaterial {
  type = 'MeshStandardMaterial';
  color: any;
  map: any;
  normalMap: any;
  roughness: number;
  metalness: number;

  constructor(parameters: any = {}) {
    this.color = parameters.color || 0xffffff;
    this.map = parameters.map || null;
    this.normalMap = parameters.normalMap || null;
    this.roughness = parameters.roughness || 1;
    this.metalness = parameters.metalness || 0;
  }
}

export class Camera extends Object3D {
  type = 'Camera';
  matrixWorldInverse = {};
  projectionMatrix = {};
}

export class PerspectiveCamera extends Camera {
  type = 'PerspectiveCamera';
  fov: number;
  aspect: number;
  near: number;
  far: number;

  constructor(fov = 50, aspect = 1, near = 0.1, far = 2000) {
    super();
    this.fov = fov;
    this.aspect = aspect;
    this.near = near;
    this.far = far;
  }

  updateProjectionMatrix() {
    // Mock implementation
  }

  lookAt(target: Vector3) {
    // Mock implementation
  }
}

export class OrthographicCamera extends Camera {
  type = 'OrthographicCamera';
  left: number;
  right: number;
  top: number;
  bottom: number;
  near: number;
  far: number;

  constructor(left = -1, right = 1, top = 1, bottom = -1, near = 0.1, far = 2000) {
    super();
    this.left = left;
    this.right = right;
    this.top = top;
    this.bottom = bottom;
    this.near = near;
    this.far = far;
  }

  updateProjectionMatrix() {
    // Mock implementation
  }
}

export class WebGLRenderer {
  domElement: HTMLCanvasElement;
  shadowMap: any = { enabled: false, type: 'PCFSoftShadowMap' };
  outputEncoding: any = 'sRGBEncoding';
  toneMapping: any = 'ACESFilmicToneMapping';
  toneMappingExposure: number = 1;

  constructor(parameters: any = {}) {
    this.domElement = parameters.canvas || document.createElement('canvas');
  }

  setSize(width: number, height: number, updateStyle?: boolean) {
    this.domElement.width = width;
    this.domElement.height = height;
    if (updateStyle) {
      this.domElement.style.width = width + 'px';
      this.domElement.style.height = height + 'px';
    }
  }

  setPixelRatio(ratio: number) {
    // Mock implementation
  }

  render(scene: Scene, camera: Camera) {
    // Mock implementation - could emit events for testing
  }

  dispose() {
    // Mock cleanup
  }
}

export class Light extends Object3D {
  type = 'Light';
  color: any;
  intensity: number;

  constructor(color = 0xffffff, intensity = 1) {
    super();
    this.color = color;
    this.intensity = intensity;
  }
}

export class AmbientLight extends Light {
  type = 'AmbientLight';
}

export class DirectionalLight extends Light {
  type = 'DirectionalLight';
  target = new Object3D();
  shadow: any = { 
    mapSize: { width: 512, height: 512 },
    camera: new OrthographicCamera()
  };
}

export class PointLight extends Light {
  type = 'PointLight';
  distance: number;
  decay: number;

  constructor(color = 0xffffff, intensity = 1, distance = 0, decay = 1) {
    super(color, intensity);
    this.distance = distance;
    this.decay = decay;
  }
}

export class SpotLight extends Light {
  type = 'SpotLight';
  target = new Object3D();
  distance: number;
  angle: number;
  penumbra: number;
  decay: number;

  constructor(color = 0xffffff, intensity = 1, distance = 0, angle = Math.PI / 3, penumbra = 0, decay = 1) {
    super(color, intensity);
    this.distance = distance;
    this.angle = angle;
    this.penumbra = penumbra;
    this.decay = decay;
  }
}

export class TextureLoader {
  load(url: string, onLoad?: Function, onProgress?: Function, onError?: Function) {
    const texture = new Texture();
    // Simulate async loading
    if (onLoad) {
      setTimeout(() => onLoad(texture), 100);
    }
    return texture;
  }
}

export class Texture {
  image: any = null;
  mapping: any = 'UVMapping';
  wrapS: any = 'ClampToEdgeWrapping';
  wrapT: any = 'ClampToEdgeWrapping';
  magFilter: any = 'LinearFilter';
  minFilter: any = 'LinearMipmapLinearFilter';
}

export class Color {
  r: number;
  g: number;
  b: number;

  constructor(color?: any) {
    this.r = 1;
    this.g = 1;
    this.b = 1;
    if (color !== undefined) {
      this.set(color);
    }
  }

  set(color: any) {
    if (typeof color === 'number') {
      this.setHex(color);
    } else if (typeof color === 'string') {
      this.setStyle(color);
    }
    return this;
  }

  setHex(hex: number) {
    this.r = ((hex >> 16) & 255) / 255;
    this.g = ((hex >> 8) & 255) / 255;
    this.b = (hex & 255) / 255;
    return this;
  }

  setStyle(style: string) {
    // Mock implementation for CSS color parsing
    return this;
  }
}

// Japanese aesthetic constants for virtual gallery
export const JapaneseAestheticConstants = {
  MA_SPACING: {
    MINIMAL: 0.5,
    COMFORTABLE: 1.0,
    GENEROUS: 1.618, // Golden ratio
    EXPANSIVE: 2.618,
  },
  
  WABI_SABI_VARIATIONS: {
    SUBTLE: 0.001,
    MODERATE: 0.005,
    PRONOUNCED: 0.01,
  },
  
  KANSO_COLORS: {
    WHITE: 0xFFFFF0, // Natural white
    BEIGE: 0xF5F5DC,
    GRAY: 0x808080,
    BLACK: 0x2F2F2F,
  },
  
  LIGHTING: {
    MUSEUM: { intensity: 0.6, color: 0xFFFFFF },
    GALLERY: { intensity: 0.8, color: 0xFFFFF8 },
    NATURAL: { intensity: 1.0, color: 0xFFFAF0 },
    ZEN: { intensity: 0.4, color: 0xF0F8FF },
  },
};

// Mock LOD for performance testing
export class LOD extends Object3D {
  type = 'LOD';
  levels: any[] = [];

  addLevel(object: Object3D, distance: number) {
    this.levels.push({ object, distance });
  }

  update(camera: Camera) {
    // Mock LOD calculation
  }
}

// Mock Raycaster for interaction testing
export class Raycaster {
  ray: any = { origin: new Vector3(), direction: new Vector3() };
  near: number = 0;
  far: number = Infinity;

  setFromCamera(coords: Vector2, camera: Camera) {
    // Mock implementation
  }

  intersectObjects(objects: Object3D[], recursive?: boolean): any[] {
    // Mock intersection results
    return [];
  }
}

// Constants
export const MOUSE = {
  LEFT: 0,
  MIDDLE: 1,
  RIGHT: 2,
  ROTATE: 0,
  DOLLY: 1,
  PAN: 2,
};

export const TOUCH = {
  ROTATE: 0,
  PAN: 1,
  DOLLY_PAN: 2,
  DOLLY_ROTATE: 3,
};

// Clock for animation timing
export class Clock {
  private startTime: number = 0;
  private oldTime: number = 0;
  private elapsedTime: number = 0;
  private running: boolean = false;

  start() {
    this.startTime = performance.now();
    this.oldTime = this.startTime;
    this.elapsedTime = 0;
    this.running = true;
  }

  stop() {
    this.getElapsedTime();
    this.running = false;
  }

  getElapsedTime() {
    this.getDelta();
    return this.elapsedTime;
  }

  getDelta() {
    let diff = 0;
    if (this.running) {
      const newTime = performance.now();
      diff = (newTime - this.oldTime) / 1000;
      this.oldTime = newTime;
      this.elapsedTime += diff;
    }
    return diff;
  }
}

// Export for ES modules compatibility
export * from './three';
export default {
  Vector3,
  Vector2,
  Euler,
  Quaternion,
  Object3D,
  Scene,
  Group,
  Mesh,
  BoxGeometry,
  PlaneGeometry,
  SphereGeometry,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Camera,
  PerspectiveCamera,
  OrthographicCamera,
  WebGLRenderer,
  Light,
  AmbientLight,
  DirectionalLight,
  PointLight,
  SpotLight,
  TextureLoader,
  Texture,
  Color,
  LOD,
  Raycaster,
  Clock,
  MOUSE,
  TOUCH,
  JapaneseAestheticConstants,
};