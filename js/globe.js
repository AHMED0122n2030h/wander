// WANDER: real Three.js globes (opening + interactive atlas). Textures are local.
import * as THREE from './vendor/three.module.js';
import { DESTS, byId, IMG } from './destinations.js';

const TEX = 'assets/textures/';
const isSmall = () => window.matchMedia('(max-width: 800px)').matches || (navigator.hardwareConcurrency || 8) <= 4;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function webglOK() {
  try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; }
}

export function latLon(lat, lon, r = 1) {
  const la = THREE.MathUtils.degToRad(lat), lo = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(r * Math.cos(lo) * Math.cos(la), r * Math.sin(la), -r * Math.sin(lo) * Math.cos(la));
}

const loader = new THREE.TextureLoader();
function tex(name, srgb = true, renderer) {
  const t = loader.load(TEX + name);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 1;
  return t;
}

function buildEarth(renderer, small, sun) {
  const group = new THREE.Group();
  const seg = small ? 56 : 112;
  const uniforms = {
    dayMap: { value: tex('earth_atmos_2048.jpg', true, renderer) },
    nightMap: { value: tex('earth_lights_2048.png', true, renderer) },
    specMap: { value: tex('earth_specular_2048.jpg', false, renderer) },
    sunDir: { value: sun.clone().normalize() },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 wp=modelMatrix*vec4(position,1.0); vV=normalize(cameraPosition-wp.xyz); gl_Position=projectionMatrix*viewMatrix*wp; }`,
    fragmentShader: `uniform sampler2D dayMap; uniform sampler2D nightMap; uniform sampler2D specMap; uniform vec3 sunDir;
      varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){
        vec3 n=normalize(vN); float ndl=dot(n,normalize(sunDir));
        vec3 day=texture2D(dayMap,vUv).rgb; vec3 night=texture2D(nightMap,vUv).rgb;
        float spec=texture2D(specMap,vUv).r;
        float d=smoothstep(-0.12,0.35,ndl);
        vec3 lit=day*(0.22+0.95*max(ndl,0.0));
        vec3 h=normalize(normalize(sunDir)+vV); float s=pow(max(dot(n,h),0.0),140.0)*spec*0.6;
        
        vec3 dark=day*0.06+night*vec3(1.5,1.05,0.55);
        vec3 col=mix(dark,lit,d);
        float fr=pow(1.0-max(dot(n,vV),0.0),3.0);
        col+=vec3(0.25,0.5,0.85)*fr*0.55*(0.35+d);
        gl_FragColor=vec4(col,1.0);
        #include <colorspace_fragment>
      }`,
  });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(1, seg, seg), mat);
  group.add(earth);
  let clouds = null;
  if (!small) {
    const ct = tex('earth_clouds_1024.png', true, renderer);
    clouds = new THREE.Mesh(new THREE.SphereGeometry(1.012, 64, 64), new THREE.MeshBasicMaterial({ map: ct, transparent: true, opacity: .42, depthWrite: false }));
    group.add(clouds);
  }
  // atmosphere
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(1.14, 48, 48), new THREE.ShaderMaterial({
    transparent: true, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `varying vec3 vN; varying vec3 vV; void main(){ float i=pow(0.72-dot(vN,vV),2.2); i=clamp(i,0.0,1.0); gl_FragColor=vec4(0.30,0.62,1.0,1.0)*i*1.15; }`,
  }));
  return { group, earth, clouds, atmo, uniforms };
}

function stars(count, spread = 60) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = spread * (0.6 + Math.random() * 0.4), u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
    p[i * 3] = r * s * Math.cos(a); p[i * 3 + 1] = r * u; p[i * 3 + 2] = r * s * Math.sin(a);
  }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ color: 0xcfe3f2, size: 0.11, sizeAttenuation: true, transparent: true, opacity: .8, depthWrite: false }));
}

function makeRenderer(canvas, small) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: !small, alpha: true, powerPreference: small ? 'low-power' : 'high-performance' });
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
  r.setClearColor(0x000000, 0);
  return r;
}

/* ------------------------------ INTRO GLOBE ------------------------------ */
export function createIntroGlobe(canvas) {
  const small = isSmall();
  const renderer = makeRenderer(canvas, small);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  camera.position.set(0, 0, 7.2);
  const { group, clouds, uniforms } = buildEarth(renderer, small, new THREE.Vector3(-1, .35, .9));
  group.rotation.set(0.35, -1.7, 0); // Africa and Europe first; Cairo-side of the world
  scene.add(group);
  const st = stars(small ? 500 : 1400); scene.add(st);
  const state = { x: 0, y: 0, tx: 0, ty: 0, spin: 0.045, fade: 0, running: true, disposed: false };
  const api = { camera, group, state, renderer };
  function resize() {
    const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.setViewOffset && 0; camera.updateProjectionMatrix();
  }
  resize(); window.addEventListener('resize', resize);
  const onMove = (e) => { state.tx = (e.clientX / window.innerWidth - .5); state.ty = (e.clientY / window.innerHeight - .5); };
  window.addEventListener('pointermove', onMove);
  let lastT = performance.now();
  const clock = { getDelta() { const n = performance.now(), d = (n - lastT) / 1000; lastT = n; return d; } };
  let last = 0;
  function frame() {
    if (state.disposed) return;
    requestAnimationFrame(frame);
    if (!state.running) return;
    const dt = Math.min(clock.getDelta(), .1);
    if (small && performance.now() - last < 33) return; last = performance.now();
    state.x += (state.tx - state.x) * .05; state.y += (state.ty - state.y) * .05;
    if (!reduced()) group.rotation.y += state.spin * dt;
    group.rotation.x = 0.35 + state.y * 0.35; group.position.x = state.x * -0.18;
    group.rotation.z = state.x * 0.08;
    if (clouds && !reduced()) clouds.rotation.y += dt * 0.012;
    st.rotation.y += dt * 0.004;
    renderer.render(scene, camera);
  }
  frame();
  api.pause = () => { state.running = false; };
  api.dispose = () => {
    state.disposed = true; window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove);
    scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose && o.material.dispose(); });
    renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss();
  };
  return api;
}

/* ------------------------------ ATLAS GLOBE ------------------------------ */
export function createAtlas({ canvas, labelsEl, onSelect }) {
  const small = isSmall();
  const renderer = makeRenderer(canvas, small);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const HOME = 4.4, ZOOM = 3.2;
  camera.position.set(0, 0, HOME);
  const { group, clouds } = buildEarth(renderer, small, new THREE.Vector3(-.35, .35, 1));
  group.quaternion.setFromEuler(new THREE.Euler(0.45, -1.9, 0));
  scene.add(group);
  scene.add(stars(small ? 300 : 800, 40));

  const markers = {}, labels = {}, hits = [];
  const gold = new THREE.MeshBasicMaterial({ color: 0xe0b074 }), goldRing = (o) => new THREE.MeshBasicMaterial({ color: 0xc99c63, transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false });
  DESTS.forEach((d) => {
    const pos = latLon(d.lat, d.lon, 1.005);
    const m = new THREE.Group(); m.position.copy(pos); m.lookAt(pos.clone().multiplyScalar(2));
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.017, 16, 16), gold);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.03, 0.036, 40), goldRing(.9));
    const pulse = new THREE.Mesh(new THREE.RingGeometry(0.03, 0.036, 40), goldRing(.5));
    const hit = new THREE.Mesh(new THREE.SphereGeometry(small ? 0.075 : 0.055, 8, 8), new THREE.MeshBasicMaterial({ visible: false }));
    hit.userData.id = d.id;
    m.add(dot, ring, pulse, hit); group.add(m); hits.push(hit);
    markers[d.id] = { g: m, pulse, ring, dir: pos.clone().normalize() };
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'atlas__label'; el.tabIndex = -1; el.innerHTML = `<i></i><span>${d.name}</span>`;
    el.addEventListener('click', () => select(d.id));
    labelsEl.appendChild(el); labels[d.id] = el;
  });

  const routeGroup = new THREE.Group(); group.add(routeGroup);
  const state = { drag: false, vx: 0, vy: 0, selected: null, visible: false, idle: 0, route: [], tween: null };
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();

  function resize() {
    const w = canvas.clientWidth || 600, h = canvas.clientHeight || 600;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.position.z = state.selected ? ZOOM : (w / h < 0.9 ? HOME + 1.0 : HOME);
    camera.updateProjectionMatrix();
  }
  resize(); window.addEventListener('resize', resize);

  // pointer: drag to rotate, click to select
  let sx = 0, sy = 0, lx = 0, ly = 0, moved = 0;
  canvas.addEventListener('pointerdown', (e) => { state.drag = true; sx = lx = e.clientX; sy = ly = e.clientY; moved = 0; canvas.setPointerCapture(e.pointerId); state.tween && state.tween.kill(); });
  canvas.addEventListener('pointermove', (e) => {
    if (!state.drag) return;
    const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    const qy = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dx * 0.006);
    const qx = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), dy * 0.006);
    group.quaternion.premultiply(qy).premultiply(qx); state.vx = dx * 0.006; state.vy = dy * 0.006;
  });
  const up = (e) => {
    if (!state.drag) return; state.drag = false;
    if (moved < 6) {
      const r = canvas.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const h = ray.intersectObjects(hits, false).find((x) => facing(markers[x.object.userData.id]));
      if (h) select(h.object.userData.id);
    }
  };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', () => { state.drag = false; });
  canvas.style.touchAction = 'pan-y';

  const tmp = new THREE.Vector3();
  function facing(mk) { tmp.copy(mk.dir).applyQuaternion(group.quaternion); return tmp.z > 0.12; }

  function select(id, silent) {
    const mk = markers[id]; if (!mk) return;
    state.selected = id; state.idle = 0;
    const from = group.quaternion.clone();
    const to = new THREE.Quaternion().setFromUnitVectors(mk.dir, new THREE.Vector3(0.0, 0.0, 1));
    // tilt slightly so the marker sits a bit above centre
    to.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.12));
    const o = { t: 0 };
    state.tween && state.tween.kill();
    const dur = reduced() ? 0.01 : 1.6;
    state.tween = gsap.to(o, { t: 1, duration: dur, ease: 'power3.inOut', onUpdate: () => group.quaternion.slerpQuaternions(from, to, o.t) });
    gsap.to(camera.position, { z: ZOOM + (camera.aspect < .9 ? 1 : 0), duration: dur, ease: 'power3.inOut' });
    Object.entries(labels).forEach(([k, el]) => el.classList.toggle('is-active', k === id));
    if (!silent) onSelect && onSelect(id);
  }
  function reset() {
    state.selected = null;
    const to = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.45, -1.9, 0)), from = group.quaternion.clone(), o = { t: 0 };
    state.tween && state.tween.kill();
    state.tween = gsap.to(o, { t: 1, duration: reduced() ? .01 : 1.4, ease: 'power3.inOut', onUpdate: () => group.quaternion.slerpQuaternions(from, to, o.t) });
    gsap.to(camera.position, { z: camera.aspect < .9 ? HOME + 1 : HOME, duration: 1.2, ease: 'power3.inOut' });
    Object.values(labels).forEach((el) => el.classList.remove('is-active'));
  }

  function setRoute(ids) {
    state.route = ids.slice();
    while (routeGroup.children.length) { const c = routeGroup.children.pop(); c.geometry.dispose(); c.material.dispose(); }
    for (let i = 0; i < ids.length - 1; i++) {
      const a = markers[ids[i]].dir, b = markers[ids[i + 1]].dir, pts = [];
      const ang = a.angleTo(b), lift = 0.05 + ang * 0.13;
      for (let k = 0; k <= 64; k++) {
        const t = k / 64, v = new THREE.Vector3().copy(a).lerp(b, t).normalize();
        // slerp-ish via normalize of lerp is fine for visual arcs
        pts.push(v.multiplyScalar(1.005 + Math.sin(Math.PI * t) * lift));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xf0cf9a, transparent: true, opacity: .95 }));
      routeGroup.add(line);
      const o = { n: 0 }; geo.setDrawRange(0, 0);
      gsap.to(o, { n: pts.length, duration: reduced() ? .01 : 1.4, delay: .15, ease: 'power2.inOut', onUpdate: () => geo.setDrawRange(0, Math.floor(o.n)) });
    }
  }

  let lastT2 = performance.now(); const clock = { getDelta() { const n = performance.now(), d = (n - lastT2) / 1000; lastT2 = n; return d; } }; let last = 0;
  const pv = new THREE.Vector3();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), .1);
    if (!state.visible || document.hidden) return;
    if (small && now - last < 33) return; last = now;
    if (!state.drag && !state.selected && !reduced()) {
      group.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.07 * dt));
    }
    if (!state.drag && (state.vx || state.vy)) {
      group.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), state.vx)).premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), state.vy));
      state.vx *= .93; state.vy *= .93; if (Math.abs(state.vx) < 1e-4) state.vx = 0; if (Math.abs(state.vy) < 1e-4) state.vy = 0;
    }
    if (clouds && !reduced()) clouds.rotation.y += dt * 0.015;
    const tt = now / 1000;
    Object.entries(markers).forEach(([id, mk]) => {
      const p = (tt * .6 + DESTS.findIndex((d) => d.id === id) * .17) % 1;
      mk.pulse.scale.setScalar(1 + p * 2.2); mk.pulse.material.opacity = .5 * (1 - p);
      const sel = state.selected === id || state.route.includes(id);
      mk.ring.scale.setScalar(sel ? 1.5 : 1);
    });
    renderer.render(scene, camera);
    // HTML labels
    const w = canvas.clientWidth, h = canvas.clientHeight;
    Object.entries(markers).forEach(([id, mk]) => {
      const el = labels[id];
      pv.copy(mk.dir).multiplyScalar(1.02).applyQuaternion(group.quaternion).project(camera);
      const vis = facing(mk);
      el.style.opacity = vis ? 1 : 0; el.style.pointerEvents = vis ? 'auto' : 'none'; el.tabIndex = vis ? 0 : -1;
      let lx = (pv.x * .5 + .5) * w; const ly = (-pv.y * .5 + .5) * h, lw = el.offsetWidth || 90;
      if (lx + 14 + lw > w - 8) lx -= lw + 28; // flip to the left side so labels stay inside the frame
      el.style.transform = `translate(${Math.max(4, lx)}px, ${ly}px)`;
    });
  }
  requestAnimationFrame(frame);

  new IntersectionObserver((es) => { state.visible = es[0].isIntersecting; }, { threshold: 0.05 }).observe(canvas);

  return { select, reset, setRoute, resize, state, group, camera };
}
