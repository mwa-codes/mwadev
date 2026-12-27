"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const VIEWS = [
    { tab: "Full stack", text: "About my work", href: "#about", dark: "#8fdcff", light: "#2563eb" },
    { tab: "Consulinq", text: "Read the Consulinq case study", href: "/projects/conslinq", dark: "#a9b4ff", light: "#4f46e5" },
    { tab: "AI Kit Tools", text: "Read about AI Kit Tools", href: "/projects/aikittools", dark: "#77f0c4", light: "#047857" },
    { tab: "KarobaarBook", text: "Open KarobaarBook", href: "https://karobaarbook.vercel.app", dark: "#ffc77d", light: "#b45309" },
    { tab: "Artisan Cookware", text: "Visit Artisan Cookware", href: "https://www.artisancookware.co", dark: "#dfe8f2", light: "#475569" },
];

type Vec = number[];
const TAU = Math.PI * 2;
const R = Math.random;

/* each shape returns [x, y, z, nx, ny, nz] */
const unit = (x: number, y: number, z: number): Vec => {
    const l = Math.hypot(x, y, z) || 1;
    return [x / l, y / l, z / l];
};
const torus = (c: Vec, r: number, t: number, upright = false): Vec => {
    const a = R() * TAU, b = R() * TAU;
    let n = [Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)];
    let p = [Math.cos(a) * r + n[0] * t, n[1] * t, Math.sin(a) * r + n[2] * t];
    if (upright) { p = [p[0], p[2], p[1]]; n = [n[0], n[2], n[1]]; }
    return [p[0] + c[0], p[1] + c[1], p[2] + c[2], ...n];
};
const knot = (): Vec => {
    const f = (u: number) => {
        const r = 1.25 + 0.55 * Math.cos(3 * u);
        return [r * Math.cos(2 * u), r * Math.sin(2 * u), 0.75 * Math.sin(3 * u)];
    };
    const u = R() * TAU, p = f(u), q = f(u + 0.01);
    const T = unit(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
    const A = unit(-T[1], T[0], 0);
    const B = [T[1] * A[2] - T[2] * A[1], T[2] * A[0] - T[0] * A[2], T[0] * A[1] - T[1] * A[0]];
    const a = R() * TAU;
    const n = [0, 1, 2].map((i) => A[i] * Math.cos(a) + B[i] * Math.sin(a));
    return [p[0] + n[0] * 0.3, p[1] + n[1] * 0.3, p[2] + n[2] * 0.3, ...n];
};
const layers = (): Vec => {
    if (R() < 0.08) {
        const k = (R() * 4) | 0, x = k & 1 ? 1.1 : -1.1, z = k & 2 ? 0.8 : -0.8;
        return [x, R() * 2.2 - 1.1, z, ...unit(x, 0, z)];
    }
    const y = (((R() * 3) | 0) - 1) * 1.1, edge = R() < 0.3;
    let x = R() * 3 - 1.5, z = R() * 2.2 - 1.1;
    if (edge) { if (R() < 0.5) x = x < 0 ? -1.5 : 1.5; else z = z < 0 ? -1.1 : 1.1; }
    else if (R() < 0.55) z = Math.round(z * 4) / 4;
    return [x, y + (R() < 0.5 ? 0.06 : -0.06), z, 0, 1, 0];
};
const six = (): Vec => {
    if (R() < 0.13) return torus([0, 0, 0], 1.7, 0.015, true);
    const a = (((R() * 6) | 0) / 6) * TAU, n = unit(R() - 0.5, R() - 0.5, R() - 0.5);
    return [Math.cos(a) * 1.7 + n[0] * 0.42, Math.sin(a) * 1.7 + n[1] * 0.42, n[2] * 0.42, ...n];
};
const ledger = (): Vec => {
    const s = R() < 0.5 ? -1 : 1, row = R() < 0.6;
    let u = R(), v = R() * 2 - 1;
    if (row) { v = Math.round(v * 7) / 8; u = 0.1 + u * 0.8; }
    const h = (x: number) => 0.42 * Math.sin(x * Math.PI * 0.85) * (1 - x * 0.45);
    const y = h(u) - 0.3 + (row ? 0.04 : 0), slope = (h(u + 0.01) - h(u)) / 0.019;
    return [s * u * 1.9, y, v * 1.35, ...unit(-s * slope, 1, 0)];
};
const lathe = (profile: number[][]): Vec => {
    const i = (R() * (profile.length - 1)) | 0, [r1, y1] = profile[i], [r2, y2] = profile[i + 1];
    const t = R(), a = R() * TAU, r = r1 + (r2 - r1) * t, n = unit(y2 - y1, r1 - r2, 0);
    return [r * Math.cos(a), y1 + (y2 - y1) * t, r * Math.sin(a), n[0] * Math.cos(a), n[1], n[0] * Math.sin(a)];
};
const pot = (): Vec => {
    const q = R();
    if (q < 0.5) return lathe([[0, -1.1], [0.9, -1.1], [1.18, -1], [1.3, -0.75], [1.32, 0.35]]);
    if (q < 0.58) return torus([0, 0.37, 0], 1.34, 0.07);
    if (q < 0.8) return lathe([[1.3, 0.5], [1.05, 0.72], [0.6, 0.88], [0.05, 0.95]]);
    if (q < 0.87) return R() < 0.6 ? torus([0, 1.24, 0], 0.19, 0.09) : lathe([[0.09, 0.95], [0.09, 1.2]]);
    const s = R() < 0.5 ? -1 : 1, p = torus([s * 1.34, 0.1, 0], 0.42, 0.075);
    if ((p[0] - s * 1.34) * s < 0) p[0] = 2 * s * 1.34 - p[0];
    return p;
};

const vertexShader = `
attribute vec3 nA, pB, nB; attribute float rnd;
uniform float uT, uM, uAge, uScale, uDim, uLight; uniform vec2 uHit, uMouse; uniform vec3 uCol;
varying vec3 vC; varying float vA;
void main(){
  float m = smoothstep(0., 1., clamp(uM*1.6 - rnd*.6, 0., 1.)), fly = sin(m*3.14159);
  vec3 p = mix(position, pB, m);
  p += fly*(.3+rnd)*vec3(sin(p.y*3.+rnd*9.), cos(p.z*3.+rnd*7.), sin(p.x*3.+rnd*5.));
  p += .012*vec3(sin(uT*1.7+rnd*40.), cos(uT*1.3+rnd*60.), sin(uT+rnd*80.));
  vec4 w = modelMatrix*vec4(p, 1.);
  vec3 n = normalize(mat3(modelMatrix)*mix(nA, nB, m)), v = normalize(cameraPosition - w.xyz);
  if (dot(n, v) < 0.) n = -n;
  vec3 L = normalize(vec3(sin(uT*.5)*3., 3., 3.) - w.xyz);
  float dif = max(dot(n, L), 0.), spec = pow(max(dot(n, normalize(L+v)), 0.), 28.), rim = pow(1.-dot(n, v), 3.);
  vec3 onDark = uCol*(.18+.75*dif) + spec*.9 + uCol.bgr*rim*.6;
  vec3 onLight = uCol*(1.15-.55*dif) + spec*.25;
  vC = mix(onDark, onLight, uLight) + fly*uCol*.3*(1.-uLight);
  gl_Position = projectionMatrix*viewMatrix*w;
  vec2 s = gl_Position.xy/gl_Position.w, d = s - uMouse;
  float l = length(d); s += d/(l+.001)*smoothstep(.25, 0., l)*.07;
  d = s - uHit; l = length(d);
  float ring = exp(-pow((l-uAge*1.5)*9., 2.))*exp(-uAge*2.2);
  s += d/(l+.001)*ring*.13;
  gl_Position.xy = s*gl_Position.w;
  float spark = step(.985, rnd);
  gl_PointSize = uScale*(1.+rnd*.9+spark*(2.+2.*sin(uT*3.+rnd*99.)))*(15./gl_Position.w);
  vA = uDim*(.75+spark*.25);
}`;
const fragmentShader = `
varying vec3 vC; varying float vA;
void main(){
  float a = smoothstep(1., .15, length(gl_PointCoord-.5)*2.);
  if (a < .01) discard;
  gl_FragColor = vec4(vC, a*vA*.8);
}`;

/* sample the MWA logo PNG into an extruded particle slab */
const logoShape = async (): Promise<(() => Vec) | null> => {
    try {
        const img = new Image();
        img.src = "/logo.png";
        await img.decode();
        const S = 512;
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = S;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return null;
        ctx.drawImage(img, 0, 0, S, S);
        const data = ctx.getImageData(0, 0, S, S).data;
        const alpha = (x: number, y: number) => {
            if (x < 0 || y < 0 || x >= S || y >= S) return 0;
            return data[(y * S + x) * 4 + 3];
        };
        const inside = new Uint8Array(S * S);
        let minX = S, maxX = 0, minY = S, maxY = 0;
        const pixels: number[] = [];
        for (let y = 0; y < S; y++) {
            for (let x = 0; x < S; x++) {
                if (alpha(x, y) > 128) {
                    inside[y * S + x] = 1;
                    pixels.push(y * S + x);
                    if (x < minX) minX = x;
                    if (x > maxX) maxX = x;
                    if (y < minY) minY = y;
                    if (y > maxY) maxY = y;
                }
            }
        }
        if (!pixels.length) return null;
        const cx = (minX + maxX + 1) / 2, cy = (minY + maxY + 1) / 2;
        const scale = 3.2 / (maxX - minX + 1);
        const thickness = 0.16;
        const at = (x: number, y: number) => (x < 0 || y < 0 || x >= S || y >= S ? 0 : inside[y * S + x]);
        return () => {
            const p = pixels[(R() * pixels.length) | 0];
            const x = p % S, y = (p / S) | 0;
            const wx = (x - cx) * scale, wy = -(y - cy) * scale;
            const edge = !at(x - 1, y) || !at(x + 1, y) || !at(x, y - 1) || !at(x, y + 1);
            if (edge && R() < 0.85) {
                const gx = alpha(x + 1, y) - alpha(x - 1, y);
                const gy = alpha(x, y + 1) - alpha(x, y - 1);
                const l = Math.hypot(gx, gy);
                if (l > 1) return [wx, wy, (R() * 2 - 1) * thickness, -gx / l, gy / l, 0];
            }
            const front = R() < 0.5 ? 1 : -1;
            return [wx, wy, front * thickness, 0, 0, front];
        };
    } catch {
        return null;
    }
};

export default function HeroSculpture() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const morphRef = useRef<(i: number) => void>(() => {});
    const viewRef = useRef(0);
    const [view, setView] = useState(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        let dead = false;
        let cleanup = () => {};

        (async () => {
            const THREE = await import("three");
            if (dead) return;
            const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
            const N = innerWidth < 768 ? 10000 : 22000;
            const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
            const dpr = Math.min(devicePixelRatio, 2);
            renderer.setPixelRatio(dpr);
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);

            const shapes = [(await logoShape()) ?? knot, layers, six, ledger, pot].map((f) => {
                const p = new Float32Array(N * 3), n = new Float32Array(N * 3);
                for (let i = 0; i < N; i++) {
                    const q = f();
                    p.set(q.slice(0, 3), i * 3);
                    n.set(q.slice(3), i * 3);
                }
                return { p, n };
            });

            const rnd = new Float32Array(N).map(() => R());
            const first = shapes[viewRef.current];
            const attr = (a: Float32Array, size = 3) => new THREE.BufferAttribute(a, size);
            const pos = attr(first.p.slice()), nA = attr(first.n.slice());
            const pB = attr(first.p.slice()), nB = attr(first.n.slice());
            const geometry = new THREE.BufferGeometry();
            geometry.setAttribute("position", pos);
            geometry.setAttribute("nA", nA);
            geometry.setAttribute("pB", pB);
            geometry.setAttribute("nB", nB);
            geometry.setAttribute("rnd", attr(rnd, 1));

            const uniforms = {
                uT: { value: 0 }, uM: { value: 1 }, uAge: { value: 9 }, uScale: { value: 1 }, uLight: { value: 0 },
                uHit: { value: new THREE.Vector2() }, uMouse: { value: new THREE.Vector2(9, 9) },
                uCol: { value: new THREE.Color(VIEWS[viewRef.current].dark) },
            };
            const materials = [1].map((dim) => new THREE.ShaderMaterial({
                uniforms: { ...uniforms, uDim: { value: dim } },
                vertexShader, fragmentShader, transparent: true, depthWrite: false,
            }));
            const object = new THREE.Points(geometry, materials[0]);
            object.frustumCulled = false;
            scene.add(object);

            /* follow the site theme: glow on dark, ink on light */
            let light = false;
            const target = new THREE.Color();
            const paint = () => target.set(VIEWS[viewRef.current][light ? "light" : "dark"]);
            const scheme = matchMedia("(prefers-color-scheme: dark)");
            const theme = () => {
                const root = document.documentElement.classList;
                light = root.contains("light") || (!root.contains("dark") && !scheme.matches);
                uniforms.uLight.value = light ? 1 : 0;
                materials.forEach((m) => {
                    m.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
                });
                paint();
                uniforms.uCol.value.copy(target);
            };
            theme();
            const watcher = new MutationObserver(theme);
            watcher.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
            scheme.addEventListener("change", theme);

            morphRef.current = (i) => {
                const done = uniforms.uM.value;
                const from = pos.array as Float32Array, fromN = nA.array as Float32Array;
                const to = pB.array as Float32Array, toN = nB.array as Float32Array;
                for (let j = 0; j < N; j++) {
                    let m = Math.min(1, Math.max(0, done * 1.6 - rnd[j] * 0.6));
                    m = m * m * (3 - 2 * m);
                    for (let k = j * 3; k < j * 3 + 3; k++) {
                        from[k] += (to[k] - from[k]) * m;
                        fromN[k] += (toN[k] - fromN[k]) * m;
                    }
                }
                to.set(shapes[i].p);
                toN.set(shapes[i].n);
                pos.needsUpdate = nA.needsUpdate = pB.needsUpdate = nB.needsUpdate = true;
                uniforms.uM.value = calm ? 1 : 0;
                paint();
            };

            const size = () => {
                const w = canvas.clientWidth, h = canvas.clientHeight;
                renderer.setSize(w, h, false);
                camera.aspect = w / h;
                camera.position.set(0, 1.3, Math.max(9, 8.4 / camera.aspect));
                camera.lookAt(0, -0.35, 0);
                camera.updateProjectionMatrix();
                uniforms.uScale.value = dpr * Math.min(1, h / 700 + 0.2);
            };
            size();
            const resizer = new ResizeObserver(size);
            resizer.observe(canvas);

            let dragX: number | null = null, startX = 0, startY = 0, yaw = 0;
            const ndc = (e: PointerEvent): [number, number] => {
                const b = canvas.getBoundingClientRect();
                return [((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2];
            };
            canvas.onpointerdown = (e) => { dragX = startX = e.clientX; startY = e.clientY; };
            canvas.onpointermove = (e) => {
                uniforms.uMouse.value.set(...ndc(e));
                if (dragX !== null) { yaw += (e.clientX - dragX) * 0.008; dragX = e.clientX; }
            };
            canvas.onpointerup = (e) => {
                if (Math.hypot(e.clientX - startX, e.clientY - startY) < 8) {
                    uniforms.uHit.value.set(...ndc(e));
                    uniforms.uAge.value = 0;
                }
                dragX = null;
            };
            canvas.onpointercancel = canvas.onpointerleave = () => {
                dragX = null;
                uniforms.uMouse.value.set(9, 9);
            };

            let last = performance.now(), t = 0;
            const frame = (now: number) => {
                const dt = Math.min(0.05, (now - last) / 1000);
                last = now;
                if (!calm) t += dt;
                uniforms.uT.value = t;
                uniforms.uAge.value += dt;
                uniforms.uM.value = Math.min(1, uniforms.uM.value + dt / 1.9);
                uniforms.uCol.value.lerp(target, 0.06);
                object.rotation.set(0.3, yaw + Math.sin(t * 0.33) * 0.7, 0);
                renderer.render(scene, camera);
            };
            /* stop drawing when the hero is scrolled out of view */
            const visible = new IntersectionObserver(([entry]) => {
                renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
            });
            visible.observe(canvas);

            cleanup = () => {
                renderer.setAnimationLoop(null);
                visible.disconnect();
                resizer.disconnect();
                watcher.disconnect();
                scheme.removeEventListener("change", theme);
                geometry.dispose();
                materials.forEach((m) => m.dispose());
                renderer.dispose();
            };
        })().catch((error) => console.warn("3D hero unavailable", error));

        return () => { dead = true; cleanup(); };
    }, []);

    const choose = (i: number) => {
        if (i === viewRef.current) return;
        viewRef.current = i;
        setView(i);
        morphRef.current(i);
    };

    return (
        <div className="w-full min-w-0">
            <canvas
                ref={canvasRef}
                role="img"
                aria-label="3D particle sculpture that changes shape with the selected project"
                className="block w-full h-[340px] sm:h-[440px] lg:h-[560px] cursor-grab touch-pan-y"
            />
            <div className="flex flex-wrap justify-center gap-2">
                {VIEWS.map((v, i) => (
                    <button
                        key={v.tab}
                        type="button"
                        aria-pressed={i === view}
                        onClick={() => choose(i)}
                        className="rounded-full border border-gray-300 dark:border-gray-700 px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300 aria-pressed:bg-gray-900 aria-pressed:text-white dark:aria-pressed:bg-white dark:aria-pressed:text-gray-900"
                    >
                        {v.tab}
                    </button>
                ))}
            </div>
            <p className="mt-3 text-center text-sm">
                <Link href={VIEWS[view].href} className="underline underline-offset-4">{VIEWS[view].text}</Link>
            </p>
        </div>
    );
}
