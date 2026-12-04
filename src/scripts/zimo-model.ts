import * as T from "three";

export function mountModel(root: HTMLElement) {
  const pageReduced = matchMedia("(prefers-reduced-motion: reduce)");
  if (pageReduced.matches) return;
  const panel = root.closest(".render");
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!context) return;
  let renderer: T.WebGLRenderer;
  try {
    renderer = new T.WebGLRenderer({
      canvas,
      context,
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
  } catch {
    return;
  }
  renderer.setClearColor(0, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  root.replaceChildren(renderer.domElement);
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-4.5, 4.5, 4.5, -4.5, 0.1, 100);
  camera.position.set(8.5, 7, 10);
  camera.lookAt(0, 0.2, 0);
  scene.add(new T.HemisphereLight(0xfbf5dc, 0x75847a, 2.6));
  const lamp = new T.DirectionalLight(0xfff2c8, 3);
  lamp.position.set(3, 7, 5);
  scene.add(lamp);
  const product = new T.Group();
  scene.add(product);
  const material = (color: number, roughness = 0.55, metalness = 0.15) =>
    new T.MeshStandardMaterial({ color, roughness, metalness });
  const shell = material(0x333f36, 0.47, 0.28);
  const lid = material(0xd5ad0b, 0.38, 0.26);
  const display = material(0x191f1a);
  const board = material(0x246350);
  const copper = material(0xdfaa37, 0.38, 0.43);
  const black = material(0x18201c);
  const metal = material(0x9aada3, 0.35, 0.5);
  const light = new T.MeshBasicMaterial({ color: 0xf8e357 });
  const teal = new T.MeshBasicMaterial({ color: 0x72d7aa });
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    m: T.Material,
    outline?: number,
  ) {
    const geometry = new T.BoxGeometry(w, h, d);
    const mesh = new T.Mesh(geometry, m);
    mesh.position.set(x, y, z);
    product.add(mesh);
    if (outline !== undefined) {
      const line = new T.LineSegments(
        new T.EdgesGeometry(geometry),
        new T.LineBasicMaterial({ color: outline, transparent: true, opacity: 0.67 }),
      );
      mesh.add(line);
    }
  }
  function cylinder(x: number, y: number, z: number, r: number, h: number, m: T.Material) {
    const mesh = new T.Mesh(new T.CylinderGeometry(r, r, h, 16), m);
    mesh.position.set(x, y, z);
    product.add(mesh);
  }
  box(0, -1.2, 0, 4.9, 0.32, 3.34, shell, 0x829183);
  for (const x of [-2.39, 2.39]) box(x, -0.97, 0, 0.14, 0.33, 3.34, shell, 0x829183);
  for (const z of [-1.6, 1.6]) box(0, -0.97, z, 4.65, 0.33, 0.13, shell, 0x829183);
  box(0, 0.1, 0, 4.35, 0.12, 2.88, board, 0x93aa8c);
  box(-0.35, 0.25, 0.04, 0.94, 0.2, 0.85, black, 0x65716a);
  box(1.35, 0.23, -0.73, 0.63, 0.16, 0.43, black, 0x65716a);
  for (let i = 0; i < 8; i++) {
    for (const x of [-0.88, 0.18]) box(x, 0.182, -0.32 + i * 0.1, 0.18, 0.034, 0.048, metal);
  }
  for (let i = 0; i < 6; i++) {
    box(-1.43 + i * 0.26, 0.169, 0.67 + i * 0.09, 0.035, 0.024, 0.62, copper);
    box(-1.43 + i * 0.26, 0.17, 0.98 + i * 0.09, 0.24, 0.024, 0.034, copper);
  }
  for (const x of [-1.95, 1.95])
    for (const z of [-1.21, 1.21]) {
      cylinder(x, 0.18, z, 0.105, 0.05, metal);
      cylinder(x, 0.88, z, 0.028, 1.42, copper);
    }
  for (let i = 0; i < 3; i++) box(1.72 - i * 0.54, 0.27, 1.23, 0.39, 0.26, 0.43, black, 0x66786a);
  box(0, 1.64, 0, 4.9, 0.18, 3.34, lid, 0xffed86);
  box(-0.43, 1.752, -0.22, 2.31, 0.046, 1.45, display, 0x727a62);
  for (let i = 0; i < 5; i++)
    box(
      -1.25 + i * 0.39,
      1.783,
      0.12 - i * 0.051,
      0.22,
      0.012,
      0.2 + i * 0.13,
      i === 4 ? light : teal,
    );
  box(-0.43, 1.78, -0.73, 1.8, 0.012, 0.026, teal);
  for (let i = 0; i < 3; i++)
    cylinder(1.5, 1.77, -0.56 + 0.39 * i, 0.1, 0.04, i === 0 ? light : black);
  const grid = new T.GridHelper(14, 22, 0x778465, 0x445045);
  grid.position.y = -1.47;
  const gridMaterial = grid.material as T.Material;
  gridMaterial.transparent = true;
  gridMaterial.opacity = 0.31;
  scene.add(grid);

  let visible = false;
  let raf = 0;
  let pointer = 0;
  let angle = 0;
  const draw = () => renderer.render(scene, camera);
  const resize = () => {
    const { width, height } = root.getBoundingClientRect();
    if (!height || !width) return;
    const ratio = width / height;
    const span = 3.73 / Math.min(ratio, 1);
    camera.left = -span * ratio;
    camera.right = span * ratio;
    camera.top = span;
    camera.bottom = -span;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    draw();
  };
  const tick = () => {
    raf = 0;
    if (!visible || document.hidden || pageReduced.matches) return;
    const target = pointer * 0.36;
    angle += (target - angle) * 0.12;
    product.rotation.y = angle;
    draw();
    if (Math.abs(target - angle) > 0.003) raf = requestAnimationFrame(tick);
  };
  const sync = () => {
    if (visible && !document.hidden && !pageReduced.matches && !raf)
      raf = requestAnimationFrame(tick);
    else if (raf && (!visible || document.hidden || pageReduced.matches)) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    if (pageReduced.matches) {
      product.rotation.y = 0;
      product.position.y = 0;
      draw();
    }
  };
  root.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      const bounds = root.getBoundingClientRect();
      pointer = ((e.clientX - bounds.left) / bounds.width - 0.5) * 2;
      sync();
    },
    { passive: true },
  );
  root.addEventListener("pointerleave", () => {
    pointer = 0;
    sync();
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    sync();
  });
  observer.observe(root);
  new ResizeObserver(resize).observe(root);
  document.addEventListener("visibilitychange", sync);
  pageReduced.addEventListener("change", sync);
  renderer.domElement.addEventListener("webglcontextlost", () => {
    visible = false;
    sync();
    panel?.classList.remove("ready");
    renderer.domElement.hidden = true;
  });
  resize();
  panel?.classList.add("ready");
}
