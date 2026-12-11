import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  THREE_VIEW_MODES,
  computePacketProgress,
  computeWorkstationOffsets,
  type ThreeViewMode,
} from './threeSceneMath';

export interface ThreeHeroController {
  setMode: (mode: ThreeViewMode) => void;
  setScrollRatio: (ratio: number) => void;
  togglePause: () => boolean;
  resetCamera: () => void;
  dispose: () => void;
}

const PACKET_COUNT = 42;
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();
const _pt = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createBrushedMetalTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#7c7e84';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const shade = 110 + ((y * 19) % 30);
      ctx.fillStyle = `rgb(${shade},${shade},${shade + 4})`;
      ctx.fillRect(0, y, 256, 1);
    }
    for (let i = 0; i < 360; i++) {
      const x = (i * 67) % 256;
      const y = (i * 37) % 256;
      const w = 14 + (i % 26);
      const v = 98 + (i % 56);
      ctx.fillStyle = `rgba(${v},${v},${v},0.32)`;
      ctx.fillRect(x, y, w, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = maxAniso;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 124);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.28)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createKeyboardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#181a1f';
    ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = '#111318';
    ctx.fillRect(26, 22, 460, 146);
    for (let row = 0; row < 5; row++) {
      const cols = row === 4 ? 9 : 14;
      for (let col = 0; col < cols; col++) {
        const w = row === 4 && col === 4 ? 124 : (434 - (cols - 1) * 5) / cols;
        const xOffset =
          row === 4 && col > 4
            ? 38 + col * ((434 - 8 * 5) / 9 + 5) + 74
            : 38 + col * ((434 - (cols - 1) * 5) / cols + 5);
        const y = 32 + row * 26;
        ctx.fillStyle = row === 0 && col === 0 ? '#c8de5b' : '#262932';
        ctx.fillRect(xOffset, y, Math.min(w, 468 - xOffset), 20);
      }
    }
    // Trackpad
    ctx.strokeStyle = '#323642';
    ctx.lineWidth = 2;
    ctx.fillStyle = '#1d2027';
    ctx.fillRect(184, 182, 144, 58);
    ctx.strokeRect(184, 182, 144, 58);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface DynamicScreen {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D | null;
  texture: THREE.CanvasTexture;
}

function createDynamicScreen(width: number, height: number, maxAniso: number): DynamicScreen {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAniso;
  return { canvas, ctx, texture };
}

const CODE_LINES: Array<{ num: string; tokens: Array<[string, string]> }> = [
  { num: '01', tokens: [['# ', '#6e7681'], ['Django REST API · JWT & RBAC Endpoint', '#8b949e']] },
  { num: '02', tokens: [['@api_view', '#a6bbec'], ['([', '#d0d7de'], ['"POST"', '#e2b484'], ['])', '#d0d7de']] },
  { num: '03', tokens: [['@permission_classes', '#a6bbec'], ['([IsAuthenticated, ManagerRBAC])', '#d0d7de']] },
  { num: '04', tokens: [['def ', '#c8de5b'], ['approve_leave', '#f5f5f3'], ['(request, leave_id):', '#d0d7de']] },
  { num: '05', tokens: [['  record = LeaveRequest.objects.get(', '#d0d7de'], ['pk', '#7bd4c2'], ['=leave_id)', '#d0d7de']] },
  { num: '06', tokens: [['  record.status = ', '#d0d7de'], ['"APPROVED"', '#c8de5b']] },
  { num: '07', tokens: [['  record.save()  ', '#d0d7de'], ['# Persisted in MongoDB / MySQL', '#6e7681']] },
  { num: '08', tokens: [['  return ', '#c8de5b'], ['Response({', '#d0d7de'], ['"ok"', '#e2b484'], [': True, ', '#d0d7de'], ['"status"', '#e2b484'], [': record.status})', '#d0d7de']] },
  { num: '09', tokens: [['', '#6e7681']] },
  { num: '10', tokens: [['// ', '#6e7681'], ['React.js Component · Live Website UI', '#8b949e']] },
  { num: '11', tokens: [['export function ', '#c8de5b'], ['LeaveDashboard', '#7bd4c2'], ['({ token }: Props) {', '#d0d7de']] },
  { num: '12', tokens: [['  const ', '#c8de5b'], ['[rows, setRows] = useState<Leave[]>([]);', '#d0d7de']] },
  { num: '13', tokens: [['  useEffect(() => {', '#a6bbec'], [' fetchLeaves(token).then(setRows);', '#d0d7de'], [' }, []);', '#a6bbec']] },
  { num: '14', tokens: [['  return ', '#c8de5b'], ['<AppShell ', '#7bd4c2'], ['title=', '#a6bbec'], ['"Full Stack HRMS"', '#e2b484'], [' rows={rows} />', '#7bd4c2']] },
  { num: '15', tokens: [['}', '#d0d7de']] },
];

function drawCodeScreen(screen: DynamicScreen, elapsed: number): void {
  const { ctx, canvas } = screen;
  if (!ctx) return;
  const W = canvas.width;
  const H = canvas.height;

  // Editor background
  ctx.fillStyle = '#0f1217';
  ctx.fillRect(0, 0, W, H);

  // Top title bar & file tabs
  ctx.fillStyle = '#161b22';
  ctx.fillRect(0, 0, W, 56);
  ctx.fillStyle = '#262d38';
  ctx.fillRect(0, 55, W, 1);

  // Window buttons
  const dots = ['#e06c75', '#e5c07b', '#98c379'];
  dots.forEach((c, idx) => {
    ctx.beginPath();
    ctx.arc(28 + idx * 22, 28, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Tabs
  ctx.fillStyle = '#0f1217';
  ctx.fillRect(108, 10, 178, 46);
  ctx.fillStyle = '#c8de5b';
  ctx.fillRect(108, 10, 178, 3);
  ctx.font = '600 18px monospace';
  ctx.fillStyle = '#f5f5f3';
  ctx.fillText('views.py', 132, 39);

  ctx.font = '500 17px monospace';
  ctx.fillStyle = '#8b949e';
  ctx.fillText('App.tsx', 312, 39);
  ctx.fillText('schema.sql', 432, 39);

  ctx.fillStyle = '#c8de5b';
  ctx.font = '600 15px monospace';
  ctx.fillText('FULL STACK CODE', W - 182, 36);

  // Gutter
  ctx.fillStyle = '#12161d';
  ctx.fillRect(0, 56, 66, H - 122);
  ctx.fillStyle = '#232a35';
  ctx.fillRect(66, 56, 1, H - 122);

  // Active animated line highlight
  const activeIdx = Math.floor(elapsed * 1.4) % CODE_LINES.length;
  const lineStartY = 92;
  const lineStep = 29;

  ctx.fillStyle = 'rgba(200, 222, 91, 0.10)';
  ctx.fillRect(67, lineStartY + activeIdx * lineStep - 20, W - 67, 27);
  ctx.fillStyle = '#c8de5b';
  ctx.fillRect(67, lineStartY + activeIdx * lineStep - 20, 4, 27);

  // Code lines
  ctx.font = '500 18px monospace';
  CODE_LINES.forEach((line, idx) => {
    const y = lineStartY + idx * lineStep;
    ctx.fillStyle = idx === activeIdx ? '#c8de5b' : '#586170';
    ctx.fillText(line.num, 22, y);

    let x = 84;
    line.tokens.forEach(([text, color]) => {
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
      x += ctx.measureText(text).width;
    });

    if (idx === activeIdx && Math.floor(elapsed * 3) % 2 === 0) {
      ctx.fillStyle = '#c8de5b';
      ctx.fillRect(x + 4, y - 16, 9, 20);
    }
  });

  // Integrated terminal bar at bottom
  const termY = H - 102;
  ctx.fillStyle = '#141920';
  ctx.fillRect(0, termY, W, 102);
  ctx.fillStyle = '#2b3340';
  ctx.fillRect(0, termY, W, 1.5);

  ctx.font = '600 15px monospace';
  ctx.fillStyle = '#8b949e';
  ctx.fillText('TERMINAL · BUILD & API OUTPUT', 24, termY + 28);

  ctx.font = '500 17px monospace';
  ctx.fillStyle = '#c8de5b';
  ctx.fillText('✓ Django REST API + React.js compiled in 420ms', 24, termY + 58);

  const reqNum = 104 + (Math.floor(elapsed * 2) % 48);
  ctx.fillStyle = '#a6bbec';
  ctx.fillText(`→ GET /api/v1/projects/ 200 OK · Live UI synced (#${reqNum})`, 24, termY + 84);

  screen.texture.needsUpdate = true;
}

function drawWebsiteScreen(screen: DynamicScreen, elapsed: number): void {
  const { ctx, canvas } = screen;
  if (!ctx) return;
  const W = canvas.width;
  const H = canvas.height;

  // Crisp light-editorial website viewport inside 3D studio monitor
  ctx.fillStyle = '#f5f5f2';
  ctx.fillRect(0, 0, W, H);

  // Browser chrome
  ctx.fillStyle = '#14161a';
  ctx.fillRect(0, 0, W, 56);
  const dots = ['#e06c75', '#e5c07b', '#98c379'];
  dots.forEach((c, idx) => {
    ctx.beginPath();
    ctx.arc(28 + idx * 22, 28, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // URL Bar
  ctx.fillStyle = '#20242c';
  ctx.fillRect(118, 12, 540, 32);
  ctx.strokeStyle = '#323846';
  ctx.strokeRect(118, 12, 540, 32);
  ctx.font = '500 16px monospace';
  ctx.fillStyle = '#c8de5b';
  ctx.fillText('https://', 136, 34);
  ctx.fillStyle = '#f5f5f3';
  ctx.fillText('prafulsonwane.dev/full-stack-app', 214, 34);

  ctx.fillStyle = '#c8de5b';
  ctx.fillRect(W - 186, 13, 158, 30);
  ctx.fillStyle = '#111111';
  ctx.font = '700 14px sans-serif';
  ctx.fillText('LIVE WEBSITE', W - 156, 33);

  // Site Nav Bar
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 56, W, 54);
  ctx.fillStyle = '#e2e2dc';
  ctx.fillRect(0, 109, W, 1.5);

  ctx.fillStyle = '#121212';
  ctx.font = '700 20px sans-serif';
  ctx.fillText('Praful Sonwane', 34, 90);

  ctx.font = '500 15px sans-serif';
  ctx.fillStyle = '#555550';
  ctx.fillText('Dashboard', 320, 89);
  ctx.fillText('REST API', 430, 89);
  ctx.fillText('Projects', 530, 89);
  ctx.fillText('GitHub', 624, 89);

  ctx.fillStyle = '#121212';
  ctx.fillRect(W - 168, 70, 134, 28);
  ctx.fillStyle = '#c8de5b';
  ctx.font = '600 13px monospace';
  ctx.fillText('JWT ACTIVE', W - 144, 89);

  // Hero strip inside website
  ctx.fillStyle = '#121418';
  ctx.fillRect(32, 130, W - 64, 156);

  ctx.fillStyle = '#c8de5b';
  ctx.font = '600 14px monospace';
  ctx.fillText('FULL STACK WEB APPLICATION · REACT + DJANGO', 58, 164);

  ctx.fillStyle = '#f5f5f3';
  ctx.font = '600 34px sans-serif';
  ctx.fillText('Production UI Built From Code', 58, 210);

  ctx.fillStyle = '#a9b1bc';
  ctx.font = '400 17px sans-serif';
  ctx.fillText('Employee Leave HRMS · E-Commerce Storefronts · Virtual Classroom', 58, 244);

  // Animated build highlight pill bar inside website hero
  const pulse = (Math.sin(elapsed * 2.4) + 1) * 0.5;
  ctx.fillStyle = '#1f252e';
  ctx.fillRect(W - 266, 156, 206, 104);
  ctx.strokeStyle = '#333d4b';
  ctx.strokeRect(W - 266, 156, 206, 104);
  ctx.fillStyle = '#a6bbec';
  ctx.font = '600 13px monospace';
  ctx.fillText('API THROUGHPUT', W - 246, 182);
  ctx.fillStyle = '#f5f5f3';
  ctx.font = '700 28px monospace';
  ctx.fillText('200 OK', W - 246, 216);
  ctx.fillStyle = '#2c3543';
  ctx.fillRect(W - 246, 232, 166, 10);
  ctx.fillStyle = '#c8de5b';
  ctx.fillRect(W - 246, 232, 92 + pulse * 68, 10);

  // 3 Rendered Website Feature Cards below hero
  const cards = [
    { tag: 'REACT + DRF', title: 'Leave HRMS', stat: 'RBAC · JWT', accent: '#c8de5b' },
    { tag: 'DJANGO + MYSQL', title: 'Cake Commerce', stat: 'Cart · Orders', accent: '#a6bbec' },
    { tag: 'TAILWIND + MONGO', title: 'Virtual Class', stat: 'Live Rooms', accent: '#7bd4c2' },
  ];

  const activeCard = Math.floor(elapsed * 0.85) % cards.length;
  cards.forEach((card, i) => {
    const cx = 32 + i * 324;
    const cy = 308;
    const cw = 306;
    const ch = 196;
    const isFocused = i === activeCard;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx, cy, cw, ch);
    ctx.strokeStyle = isFocused ? '#121212' : '#d8d8d0';
    ctx.lineWidth = isFocused ? 2.5 : 1.2;
    ctx.strokeRect(cx, cy, cw, ch);

    // Card top accent strip
    ctx.fillStyle = card.accent;
    ctx.fillRect(cx, cy, cw, 8);

    ctx.fillStyle = '#6b6b64';
    ctx.font = '600 13px monospace';
    ctx.fillText(card.tag, cx + 20, cy + 38);

    ctx.fillStyle = '#121212';
    ctx.font = '700 24px sans-serif';
    ctx.fillText(card.title, cx + 20, cy + 74);

    // Mini UI skeleton lines inside card
    ctx.fillStyle = '#ecece6';
    ctx.fillRect(cx + 20, cy + 94, cw - 40, 14);
    ctx.fillRect(cx + 20, cy + 116, cw - 92, 12);

    ctx.fillStyle = '#15181e';
    ctx.fillRect(cx + 20, cy + 146, 136, 30);
    ctx.fillStyle = card.accent;
    ctx.font = '600 13px monospace';
    ctx.fillText(card.stat, cx + 34, cy + 166);
  });

  // Bottom rendered status strip
  ctx.fillStyle = '#e9e9e2';
  ctx.fillRect(32, 526, W - 64, 78);
  ctx.fillStyle = '#121212';
  ctx.font = '600 15px monospace';
  ctx.fillText('SQL / NOSQL SYNC', 54, 560);
  ctx.fillStyle = '#555550';
  ctx.font = '400 15px sans-serif';
  ctx.fillText('MySQL · MongoDB · PostgreSQL connected via Django ORM & REST Serializers', 54, 586);

  // Animated progress wave inside bottom strip
  for (let i = 0; i < 12; i++) {
    const bh = 14 + Math.round(((Math.sin(elapsed * 3.2 + i * 0.6) + 1) * 0.5) * 28);
    ctx.fillStyle = i % 3 === 0 ? '#121212' : '#7b8a38';
    ctx.fillRect(W - 220 + i * 14, 588 - bh, 8, bh);
  }

  screen.texture.needsUpdate = true;
}

export function mountThreeHeroScene(
  container: HTMLElement,
  onCaptionChange?: (caption: string, mode: ThreeViewMode) => void
): ThreeHeroController {
  const isSoftwareGl = detectSoftwareWebGL();
  const disposables: Array<() => void> = [];

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0c0e12);
  scene.fog = new THREE.FogExp2(0x0c0e12, 0.038);

  const width = Math.max(container.clientWidth, 320);
  const height = Math.max(container.clientHeight, 320);
  const initialAspect = width / height;

  const camera = new THREE.PerspectiveCamera(initialAspect < 1.15 ? 47 : 37, initialAspect, 0.1, 100);
  camera.position.set(1.6, 2.2, 7.2);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch {
    container.setAttribute('data-webgl-status', 'fallback');
    return {
      setMode: () => {},
      setScrollRatio: () => {},
      togglePause: () => false,
      resetCamera: () => {},
      dispose: () => {},
    };
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.cursor = 'grab';
  renderer.domElement.setAttribute(
    'aria-label',
    'Interactive 3D Full Stack Development model showing built code and live website'
  );
  container.innerHTML = '';
  container.appendChild(renderer.domElement);
  container.setAttribute('data-webgl-status', 'active');
  container.setAttribute('data-webgl-mode', 'studio');

  // Mandatory Studio Environment Map via RoomEnvironment on every device
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
  scene.environment = envTarget.texture;
  roomEnv.dispose();
  pmremGenerator.dispose();
  disposables.push(() => envTarget.dispose());

  // Studio 3-point warm/cool lighting rig
  const hemiLight = new THREE.HemisphereLight(0xb2c5f0, 0x1a1816, 1.0);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.4);
  keyLight.position.set(5.2, 7.6, 5.4);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 24;
    keyLight.shadow.bias = -0.0005;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xa6bbec, 1.45);
  rimLight.position.set(-5.8, 4.4, -4.6);
  scene.add(rimLight);

  const accentLight = new THREE.PointLight(0xc8de5b, 1.35, 11, 1.6);
  accentLight.position.set(0.0, 2.2, 2.4);
  scene.add(accentLight);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const metalTex = createBrushedMetalTexture(maxAniso);
  const contactTex = createContactShadowTexture();
  const keyboardTex = createKeyboardTexture();
  const codeScreen = createDynamicScreen(1024, 640, maxAniso);
  const websiteScreen = createDynamicScreen(1024, 640, maxAniso);
  drawCodeScreen(codeScreen, 0);
  drawWebsiteScreen(websiteScreen, 0);

  disposables.push(() => {
    metalTex.dispose();
    contactTex.dispose();
    keyboardTex.dispose();
    codeScreen.texture.dispose();
    websiteScreen.texture.dispose();
  });

  // Ground Plane + Subtle Architectural Grid
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x101318,
    roughness: 0.9,
    metalness: 0.08,
  });
  const floorGeo = new THREE.CircleGeometry(14, 64);
  floorGeo.rotateX(-Math.PI / 2);
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.position.y = -0.02;
  floorMesh.receiveShadow = !isSoftwareGl;
  scene.add(floorMesh);

  const gridHelper = new THREE.GridHelper(18, 24, 0x2a313e, 0x1a1f28);
  gridHelper.position.y = -0.01;
  scene.add(gridHelper);

  const shadowMat = new THREE.MeshBasicMaterial({
    map: contactTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.85,
  });
  const shadowGeo = new THREE.PlaneGeometry(6.8, 4.4);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
  shadowDisc.position.set(0, 0.005, 0.05);
  scene.add(shadowDisc);
  disposables.push(() => {
    floorGeo.dispose();
    floorMat.dispose();
    shadowGeo.dispose();
    shadowMat.dispose();
  });

  // Shared PBR Materials
  const darkAluminumMat = new THREE.MeshStandardMaterial({
    color: 0x262a33,
    roughness: 0.34,
    metalness: 0.82,
    roughnessMap: metalTex,
    envMapIntensity: 1.25,
  });

  const satinSilverMat = new THREE.MeshStandardMaterial({
    color: 0x9aa3b2,
    roughness: 0.28,
    metalness: 0.88,
    roughnessMap: metalTex,
    envMapIntensity: 1.35,
  });

  const matteSlateMat = new THREE.MeshStandardMaterial({
    color: 0x171a20,
    roughness: 0.62,
    metalness: 0.32,
  });

  const limeEmissiveMat = new THREE.MeshStandardMaterial({
    color: 0xc8de5b,
    emissive: 0xc8de5b,
    emissiveIntensity: 0.72,
    roughness: 0.26,
    metalness: 0.3,
  });

  const blueEmissiveMat = new THREE.MeshStandardMaterial({
    color: 0xa6bbec,
    emissive: 0xa6bbec,
    emissiveIntensity: 0.65,
    roughness: 0.26,
    metalness: 0.3,
  });

  // Anti-glare self-lit display materials so built code and live website stay crisp from every angle
  const codeDisplayMat = new THREE.MeshBasicMaterial({
    map: codeScreen.texture,
    toneMapped: false,
  });

  const websiteDisplayMat = new THREE.MeshBasicMaterial({
    map: websiteScreen.texture,
    toneMapped: false,
  });

  const keyboardMat = new THREE.MeshStandardMaterial({
    map: keyboardTex,
    roughness: 0.55,
    metalness: 0.25,
  });

  disposables.push(() => {
    darkAluminumMat.dispose();
    satinSilverMat.dispose();
    matteSlateMat.dispose();
    limeEmissiveMat.dispose();
    blueEmissiveMat.dispose();
    codeDisplayMat.dispose();
    websiteDisplayMat.dispose();
    keyboardMat.dispose();
  });

  // =========================================================================
  // COMPOSITE 3D FULL STACK DEVELOPMENT MODEL (Single Transformable Group)
  // =========================================================================
  const rootGroup = new THREE.Group();
  rootGroup.position.set(0, 0.12, 0);
  scene.add(rootGroup);

  // 0. Studio Desk Plinth
  const deskGroup = new THREE.Group();
  const deskTopGeo = new THREE.BoxGeometry(5.8, 0.14, 3.0);
  const deskTop = new THREE.Mesh(deskTopGeo, matteSlateMat);
  deskTop.position.y = 0.16;
  deskTop.receiveShadow = !isSoftwareGl;
  deskTop.castShadow = !isSoftwareGl;
  deskGroup.add(deskTop);

  const deskTrimGeo = new THREE.BoxGeometry(5.84, 0.03, 3.04);
  const deskTrim = new THREE.Mesh(deskTrimGeo, darkAluminumMat);
  deskTrim.position.y = 0.22;
  deskGroup.add(deskTrim);

  const deskFootGeo = new THREE.BoxGeometry(4.8, 0.09, 2.2);
  const deskFoot = new THREE.Mesh(deskFootGeo, darkAluminumMat);
  deskFoot.position.y = 0.05;
  deskGroup.add(deskFoot);
  rootGroup.add(deskGroup);
  disposables.push(() => {
    deskTopGeo.dispose();
    deskTrimGeo.dispose();
    deskFootGeo.dispose();
  });

  // 1. LEFT: Developer Laptop / Built Code Display
  const codeGroup = new THREE.Group();
  codeGroup.position.set(-1.42, 0.24, 0.28);
  codeGroup.rotation.y = 0.28;

  const laptopBaseGeo = new THREE.BoxGeometry(2.15, 0.08, 1.42);
  const laptopBase = new THREE.Mesh(laptopBaseGeo, darkAluminumMat);
  laptopBase.position.y = 0.04;
  laptopBase.castShadow = !isSoftwareGl;
  codeGroup.add(laptopBase);

  const kbGeo = new THREE.PlaneGeometry(1.94, 1.12);
  kbGeo.rotateX(-Math.PI / 2);
  const kbMesh = new THREE.Mesh(kbGeo, keyboardMat);
  kbMesh.position.set(0, 0.082, 0.06);
  codeGroup.add(kbMesh);

  // Hinged Code Lid
  const codeLidPivot = new THREE.Group();
  codeLidPivot.position.set(0, 0.08, -0.66);
  codeLidPivot.rotation.x = -0.22;

  const lidChassisGeo = new THREE.BoxGeometry(2.16, 1.38, 0.06);
  const lidChassis = new THREE.Mesh(lidChassisGeo, darkAluminumMat);
  lidChassis.position.set(0, 0.72, 0);
  lidChassis.castShadow = !isSoftwareGl;
  codeLidPivot.add(lidChassis);

  const lidGlowStripGeo = new THREE.BoxGeometry(0.55, 0.025, 0.066);
  const lidGlowStrip = new THREE.Mesh(lidGlowStripGeo, limeEmissiveMat);
  lidGlowStrip.position.set(0, 1.38, 0);
  codeLidPivot.add(lidGlowStrip);

  const codePlaneGeo = new THREE.PlaneGeometry(2.04, 1.26);
  const codePlane = new THREE.Mesh(codePlaneGeo, codeDisplayMat);
  codePlane.position.set(0, 0.72, 0.034);
  codeLidPivot.add(codePlane);

  codeGroup.add(codeLidPivot);
  rootGroup.add(codeGroup);
  disposables.push(() => {
    laptopBaseGeo.dispose();
    kbGeo.dispose();
    lidChassisGeo.dispose();
    lidGlowStripGeo.dispose();
    codePlaneGeo.dispose();
  });

  // 2. RIGHT-CENTER: Studio Display (Live Rendered Built Website)
  const websiteGroup = new THREE.Group();
  websiteGroup.position.set(1.18, 0.24, -0.05);
  websiteGroup.rotation.y = -0.22;

  const standBaseGeo = new THREE.BoxGeometry(1.1, 0.05, 0.76);
  const standBase = new THREE.Mesh(standBaseGeo, satinSilverMat);
  standBase.position.set(0, 0.025, -0.08);
  websiteGroup.add(standBase);

  const standStemGeo = new THREE.BoxGeometry(0.22, 0.86, 0.08);
  const standStem = new THREE.Mesh(standStemGeo, satinSilverMat);
  standStem.position.set(0, 0.45, -0.26);
  standStem.rotation.x = -0.08;
  websiteGroup.add(standStem);

  const monitorFrameGeo = new THREE.BoxGeometry(2.86, 1.82, 0.09);
  const monitorFrame = new THREE.Mesh(monitorFrameGeo, darkAluminumMat);
  monitorFrame.position.set(0, 1.36, -0.1);
  monitorFrame.castShadow = !isSoftwareGl;
  websiteGroup.add(monitorFrame);

  const monitorBackTrimGeo = new THREE.BoxGeometry(2.9, 1.86, 0.04);
  const monitorBackTrim = new THREE.Mesh(monitorBackTrimGeo, satinSilverMat);
  monitorBackTrim.position.set(0, 1.36, -0.14);
  websiteGroup.add(monitorBackTrim);

  const webPlaneGeo = new THREE.PlaneGeometry(2.72, 1.68);
  const webPlane = new THREE.Mesh(webPlaneGeo, websiteDisplayMat);
  webPlane.position.set(0, 1.36, -0.052);
  websiteGroup.add(webPlane);

  const monitorChinLightGeo = new THREE.BoxGeometry(0.42, 0.022, 0.02);
  const monitorChinLight = new THREE.Mesh(monitorChinLightGeo, limeEmissiveMat);
  monitorChinLight.position.set(0, 0.47, -0.05);
  websiteGroup.add(monitorChinLight);

  rootGroup.add(websiteGroup);
  disposables.push(() => {
    standBaseGeo.dispose();
    standStemGeo.dispose();
    monitorFrameGeo.dispose();
    monitorBackTrimGeo.dispose();
    webPlaneGeo.dispose();
    monitorChinLightGeo.dispose();
  });

  // 3. CENTER-BACK: Django / FastAPI Server Blade Unit
  const serverGroup = new THREE.Group();
  serverGroup.position.set(-0.22, 0.34, -0.96);

  const serverChassisGeo = new THREE.BoxGeometry(1.06, 0.56, 0.64);
  const serverChassis = new THREE.Mesh(serverChassisGeo, darkAluminumMat);
  serverChassis.position.y = 0.28;
  serverChassis.castShadow = !isSoftwareGl;
  serverGroup.add(serverChassis);

  const finGeo = new THREE.BoxGeometry(0.92, 0.035, 0.66);
  for (let i = 0; i < 4; i++) {
    const fin = new THREE.Mesh(finGeo, i === 0 ? limeEmissiveMat : satinSilverMat);
    fin.position.set(0, 0.14 + i * 0.11, 0);
    serverGroup.add(fin);
  }
  rootGroup.add(serverGroup);
  disposables.push(() => {
    serverChassisGeo.dispose();
    finGeo.dispose();
  });

  // 4. BACK-RIGHT-MID: SQL / MongoDB Database Cylinder Stack
  const dbGroup = new THREE.Group();
  dbGroup.position.set(0.62, 0.3, -1.04);

  const platterGeo = new THREE.CylinderGeometry(0.36, 0.38, 0.14, 24);
  const dbRingGeo = new THREE.TorusGeometry(0.37, 0.015, 10, 32);
  dbRingGeo.rotateX(Math.PI / 2);

  for (let i = 0; i < 3; i++) {
    const platter = new THREE.Mesh(platterGeo, darkAluminumMat);
    platter.position.y = 0.09 + i * 0.21;
    dbGroup.add(platter);

    const ring = new THREE.Mesh(dbRingGeo, i === 2 ? limeEmissiveMat : blueEmissiveMat);
    ring.position.y = 0.16 + i * 0.21;
    dbGroup.add(ring);
  }
  rootGroup.add(dbGroup);
  disposables.push(() => {
    platterGeo.dispose();
    dbRingGeo.dispose();
  });

  // 5. 3D Curved Data Conduits routed cleanly behind the displays (Code -> API Server -> DB -> Live Website)
  const conduitCurves = [
    // Rear of Code Laptop -> Django/FastAPI Server
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.28, 0.68, -0.58),
      new THREE.Vector3(-0.88, 1.38, -0.88),
      new THREE.Vector3(-0.34, 0.86, -0.96),
    ]),
    // Server -> Database Stack
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.08, 0.72, -0.96),
      new THREE.Vector3(0.28, 1.18, -1.1),
      new THREE.Vector3(0.62, 0.88, -1.04),
    ]),
    // Server/DB -> Rear of Live Rendered Website Monitor
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.32, 0.92, -1.0),
      new THREE.Vector3(0.76, 1.62, -0.78),
      new THREE.Vector3(1.14, 1.38, -0.26),
    ]),
  ];

  const conduitMat = new THREE.MeshStandardMaterial({
    color: 0x3b4558,
    emissive: 0x263144,
    emissiveIntensity: 0.7,
    roughness: 0.35,
    metalness: 0.65,
  });

  conduitCurves.forEach((curve) => {
    const tubeGeo = new THREE.TubeGeometry(curve, 32, 0.018, 8, false);
    const tube = new THREE.Mesh(tubeGeo, conduitMat);
    rootGroup.add(tube);
    disposables.push(() => tubeGeo.dispose());
  });
  disposables.push(() => conduitMat.dispose());

  // 6. Instanced Streaming Data Packets along the 3 Full-Stack Conduits
  const packetGeo = new THREE.OctahedronGeometry(0.052, 0);
  const packetMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0x8ea83e,
    emissiveIntensity: 0.48,
    roughness: 0.25,
    metalness: 0.2,
  });
  const packetMesh = new THREE.InstancedMesh(packetGeo, packetMat, PACKET_COUNT);
  const palette = [0xc8de5b, 0xa6bbec, 0xf5f5f3];
  for (let i = 0; i < PACKET_COUNT; i++) {
    _color.setHex(palette[i % palette.length]);
    packetMesh.setColorAt(i, _color);
  }
  if (packetMesh.instanceColor) packetMesh.instanceColor.needsUpdate = true;
  rootGroup.add(packetMesh);
  disposables.push(() => {
    packetGeo.dispose();
    packetMat.dispose();
  });

  // =========================================================================
  // INTERACTION STATE, SCROLL COUPLING & SOFTWARE-WEBGL PACED LOOP
  // =========================================================================
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentMode: ThreeViewMode = 'studio';
  let paused = false;
  let isDisposed = false;
  let isVisible = true;
  let elapsed = 0;
  let lastFrameMs = performance.now();
  let lastScreenDrawMs = 0;
  const screenDrawIntervalMs = isSoftwareGl ? 240 : 80;

  let curExplode = 0;
  let curAzimuth = THREE_VIEW_MODES.studio.cameraAzimuth;
  let curElevation = THREE_VIEW_MODES.studio.cameraElevation;
  let curRadius = THREE_VIEW_MODES.studio.cameraRadius;
  let curLookX = THREE_VIEW_MODES.studio.lookAtX;
  let curLookY = THREE_VIEW_MODES.studio.lookAtY;

  let dragYawOffset = 0;
  let dragPitchOffset = 0;
  let targetDragYaw = 0;
  let targetDragPitch = 0;
  let scrollRatio = 0;
  let curScrollRatio = 0;

  let isDragging = false;
  let lastPtrX = 0;
  let lastPtrY = 0;

  const domEl = renderer.domElement;

  const onPointerDown = (e: PointerEvent) => {
    isDragging = true;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
    domEl.style.cursor = 'grabbing';
    domEl.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - lastPtrX;
    const dy = e.clientY - lastPtrY;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
    targetDragYaw -= dx * 0.0068;
    targetDragPitch = Math.max(-0.22, Math.min(0.45, targetDragPitch + dy * 0.0045));
  };

  const onPointerUp = (e: PointerEvent) => {
    isDragging = false;
    domEl.style.cursor = 'grab';
    if (domEl.hasPointerCapture?.(e.pointerId)) {
      domEl.releasePointerCapture(e.pointerId);
    }
  };

  domEl.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);

  const onContextLost = (e: Event) => {
    e.preventDefault();
    container.setAttribute('data-webgl-status', 'context-lost');
  };
  const onContextRestored = () => {
    container.setAttribute('data-webgl-status', 'active');
  };
  domEl.addEventListener('webglcontextlost', onContextLost);
  domEl.addEventListener('webglcontextrestored', onContextRestored);

  const ro = new ResizeObserver((entries) => {
    const entry = entries[0];
    if (!entry || isDisposed) return;
    const w = Math.max(Math.round(entry.contentRect.width), 280);
    const h = Math.max(Math.round(entry.contentRect.height), 280);
    const aspect = w / h;
    camera.fov = aspect < 1.15 ? 47 : 37;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  ro.observe(container);

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.02 }
  );
  io.observe(container);

  const gl = renderer.getContext();
  const isWebGL2 = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;

  function afterDraw(next: () => void): void {
    if (!isSoftwareGl || !isWebGL2) {
      requestAnimationFrame(next);
      return;
    }
    const gl2 = gl as WebGL2RenderingContext;
    const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
    if (!sync) {
      setTimeout(next, 16);
      return;
    }
    gl2.flush();
    const poll = () => {
      if (isDisposed) {
        gl2.deleteSync(sync);
        return;
      }
      const status = gl2.clientWaitSync(sync, 0, 0);
      if (status === gl2.TIMEOUT_EXPIRED) {
        setTimeout(poll, 4);
      } else {
        gl2.deleteSync(sync);
        requestAnimationFrame(next);
      }
    };
    setTimeout(poll, 4);
  }

  function stepAndRender(nowMs: number): void {
    const dt = Math.min((nowMs - lastFrameMs) / 1000, 0.05);
    lastFrameMs = nowMs;

    const target = THREE_VIEW_MODES[currentMode];
    const damp = 1 - Math.exp(-5.4 * dt);

    if (!paused && !reducedMotion) {
      elapsed += dt;
    }

    curExplode += (target.explodeFactor - curExplode) * damp;
    curAzimuth += (target.cameraAzimuth - curAzimuth) * damp;
    curElevation += (target.cameraElevation - curElevation) * damp;
    curRadius += (target.cameraRadius - curRadius) * damp;
    curLookX += (target.lookAtX - curLookX) * damp;
    curLookY += (target.lookAtY - curLookY) * damp;
    dragYawOffset += (targetDragYaw - dragYawOffset) * damp;
    dragPitchOffset += (targetDragPitch - dragPitchOffset) * damp;
    curScrollRatio += (scrollRatio - curScrollRatio) * damp;

    // Update live Code & Website CanvasTextures smoothly without starving CPU
    if (!paused && !reducedMotion && nowMs - lastScreenDrawMs >= screenDrawIntervalMs) {
      lastScreenDrawMs = nowMs;
      drawCodeScreen(codeScreen, elapsed);
      drawWebsiteScreen(websiteScreen, elapsed);
    }

    // Smooth workstation layer offsets
    const offsets = computeWorkstationOffsets(curExplode);
    const gentleFloat = reducedMotion ? 0 : Math.sin(elapsed * 1.45) * 0.035;

    codeGroup.position.x = offsets.codeX;
    codeGroup.position.y = offsets.codeY + gentleFloat * 0.6;

    websiteGroup.position.x = offsets.websiteX;
    websiteGroup.position.y = offsets.websiteY - gentleFloat * 0.5;

    serverGroup.position.y = offsets.serverY + gentleFloat;
    dbGroup.position.y = offsets.dbY + gentleFloat * 1.25;
    dbGroup.rotation.y = elapsed * 0.22;

    // Update streaming data packets along the 3 full-stack conduits
    for (let i = 0; i < PACKET_COUNT; i++) {
      const curve = conduitCurves[i % conduitCurves.length];
      const u = computePacketProgress(
        Math.floor(i / conduitCurves.length),
        Math.ceil(PACKET_COUNT / conduitCurves.length),
        elapsed,
        target.packetSpeed
      );
      curve.getPointAt(u, _pt);
      _dummy.position.copy(_pt);
      _dummy.rotation.set(elapsed * 1.8 + i, elapsed * 1.3 + i, 0);
      const s = 0.8 + Math.sin(u * Math.PI) * 0.45;
      _dummy.scale.setScalar(s);
      _dummy.updateMatrix();
      packetMesh.setMatrixAt(i, _dummy.matrix);
    }
    packetMesh.instanceMatrix.needsUpdate = true;

    // Gentle scroll-coupled yaw + orbit camera
    const autoSway = paused || reducedMotion || isDragging ? 0 : Math.sin(elapsed * 0.38) * 0.09;
    const totalYaw = curAzimuth + dragYawOffset + autoSway + curScrollRatio * 0.24;
    const totalPitch = Math.max(0.08, Math.min(0.68, curElevation + dragPitchOffset));

    const horizDist = Math.cos(totalPitch) * curRadius;
    camera.position.set(
      curLookX + Math.sin(totalYaw) * horizDist,
      curLookY + Math.sin(totalPitch) * curRadius + curScrollRatio * 0.14,
      Math.cos(totalYaw) * horizDist
    );
    camera.lookAt(curLookX, curLookY, -0.15);

    renderer.render(scene, camera);
  }

  function tick(): void {
    if (isDisposed) return;
    const now = performance.now();
    if (isVisible) {
      stepAndRender(now);
      afterDraw(tick);
    } else {
      lastFrameMs = now;
      setTimeout(() => {
        if (!isDisposed) requestAnimationFrame(tick);
      }, 140);
    }
  }

  // Render crisp first frame immediately
  stepAndRender(performance.now());
  afterDraw(tick);

  return {
    setMode(mode: ThreeViewMode) {
      currentMode = mode;
      targetDragYaw = 0;
      targetDragPitch = 0;
      container.setAttribute('data-webgl-mode', mode);
      onCaptionChange?.(THREE_VIEW_MODES[mode].caption, mode);
    },
    setScrollRatio(ratio: number) {
      scrollRatio = Math.max(-1, Math.min(1, ratio));
    },
    togglePause() {
      paused = !paused;
      return paused;
    },
    resetCamera() {
      currentMode = 'studio';
      targetDragYaw = 0;
      targetDragPitch = 0;
      container.setAttribute('data-webgl-mode', 'studio');
      onCaptionChange?.(THREE_VIEW_MODES.studio.caption, 'studio');
    },
    dispose() {
      isDisposed = true;
      ro.disconnect();
      io.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('webglcontextlost', onContextLost);
      domEl.removeEventListener('webglcontextrestored', onContextRestored);
      disposables.forEach((fn) => fn());
      renderer.dispose();
    },
  };
}
