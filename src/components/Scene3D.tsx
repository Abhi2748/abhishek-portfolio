"use client";

import { useEffect, useRef } from "react";
import { NAV_SECTIONS } from "@/lib/data";
import { useActiveSection } from "@/hooks/useActiveSection";
import { ACCENT } from "@/lib/utils";

type SceneHandle = {
  setProgress(p: number): void;
  setPointer(x: number, y: number): void;
  dispose(): void;
};

async function createScene(
  canvas: HTMLCanvasElement,
  opts: { accent: string; motion: number; onHud?: (z: number, prog: number) => void }
): Promise<SceneHandle | null> {
  const THREE = await import("three");

  let renderer: import("three").WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch (e) {
    console.warn("[scene3d] WebGL unavailable", e);
    return null;
  }

  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const motionF = reduced ? 0 : opts.motion;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.75 : 2));

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a0c10, 0.0135);
  const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 420);
  camera.position.set(0, 1.5, 2);

  const accent = new THREE.Color(opts.accent);

  // camera flight path
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.5, 0),
    new THREE.Vector3(7, 0.5, -46),
    new THREE.Vector3(-9, -1, -96),
    new THREE.Vector3(9, 1.5, -146),
    new THREE.Vector3(-7, -1.5, -196),
    new THREE.Vector3(0, 0.5, -240),
  ]);

  // starfield: neutral + accent clouds
  function makeStars(count: number, mat: import("three").PointsMaterial) {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 180;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 2] = 15 - Math.random() * 330;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return new THREE.Points(g, mat);
  }
  const starCount = coarse ? 420 : 1000;
  const starsN = makeStars(
    starCount,
    new THREE.PointsMaterial({
      color: 0x6b7485,
      size: 0.55,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
    })
  );
  const starsA = makeStars(
    Math.floor(starCount * 0.35),
    new THREE.PointsMaterial({
      color: accent.clone(),
      size: 0.8,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  scene.add(starsN, starsA);

  // ground grid
  const grid = new THREE.GridHelper(520, 72, 0x1c212b, 0x131722);
  grid.position.set(0, -17, -120);
  grid.material.transparent = true;
  grid.material.opacity = 0.55;
  grid.material.depthWrite = false;
  scene.add(grid);

  // agent core (hero)
  const core = new THREE.Group();
  core.position.set(10, 1, -30);
  const coreMesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(6.5, 1),
    new THREE.MeshBasicMaterial({ color: accent.clone(), wireframe: true, transparent: true, opacity: 0.3 })
  );
  const corePts = new THREE.Points(
    new THREE.IcosahedronGeometry(6.5, 1),
    new THREE.PointsMaterial({
      color: accent.clone(),
      size: 0.32,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const coreInner = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.6, 0),
    new THREE.MeshBasicMaterial({ color: accent.clone(), wireframe: true, transparent: true, opacity: 0.5 })
  );
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(9.5, 0.035, 8, 110),
    new THREE.MeshBasicMaterial({ color: accent.clone(), transparent: true, opacity: 0.45 })
  );
  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(11.5, 0.02, 8, 110),
    new THREE.MeshBasicMaterial({ color: 0x58606f, transparent: true, opacity: 0.35 })
  );
  ring1.rotation.x = Math.PI / 2.3;
  ring2.rotation.x = Math.PI / 1.8;
  ring2.rotation.y = 0.6;
  core.add(coreMesh, corePts, coreInner, ring1, ring2);
  scene.add(core);

  // project artifacts along the route
  function artifact(geo: import("three").BufferGeometry, t: number, sideX: number, sideY: number) {
    const g = new THREE.Group();
    const p = curve.getPoint(t);
    g.position.set(p.x + sideX, p.y + (sideY || 0), p.z);
    g.add(
      new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({ color: accent.clone(), wireframe: true, transparent: true, opacity: 0.26 })
      )
    );
    g.add(
      new THREE.Points(
        geo,
        new THREE.PointsMaterial({ color: 0x8a93a3, size: 0.22, transparent: true, opacity: 0.8, depthWrite: false })
      )
    );
    scene.add(g);
    return g;
  }
  const art1 = artifact(new THREE.TorusKnotGeometry(3.4, 0.95, 90, 10), 0.34, 15, 2); // AlterEGO — entangled agents
  const art2 = artifact(new THREE.BoxGeometry(5.4, 5.4, 5.4, 3, 3, 3), 0.46, -15, 1); // JSON→SQL — structure
  const art3 = artifact(new THREE.OctahedronGeometry(4.4, 1), 0.58, 15, -1); // ClaimDesk — retrieval crystal

  // skills constellation
  const constG = new THREE.Group();
  {
    const cp = curve.getPoint(0.74);
    constG.position.set(cp.x - 12, cp.y + 3, cp.z);
  }
  const cN = coarse ? 90 : 140;
  const cPos = new Float32Array(cN * 3);
  const cVecs: import("three").Vector3[] = [];
  for (let i = 0; i < cN; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(4 + Math.random() * 8);
    cVecs.push(v);
    cPos[i * 3] = v.x;
    cPos[i * 3 + 1] = v.y;
    cPos[i * 3 + 2] = v.z;
  }
  const cGeo = new THREE.BufferGeometry();
  cGeo.setAttribute("position", new THREE.BufferAttribute(cPos, 3));
  constG.add(
    new THREE.Points(
      cGeo,
      new THREE.PointsMaterial({
        color: accent.clone(),
        size: 0.34,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    )
  );
  {
    // connect near pairs
    const seg: number[] = [];
    for (let i = 0; i < cN && seg.length < 720; i++)
      for (let j = i + 1; j < cN; j++)
        if (cVecs[i].distanceTo(cVecs[j]) < 4.4) {
          seg.push(cVecs[i].x, cVecs[i].y, cVecs[i].z, cVecs[j].x, cVecs[j].y, cVecs[j].z);
          if (seg.length >= 720) break;
        }
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(seg), 3));
    constG.add(new THREE.LineSegments(lGeo, new THREE.LineBasicMaterial({ color: 0x58606f, transparent: true, opacity: 0.3 })));
  }
  scene.add(constG);

  // exit gate (contact)
  const gate = new THREE.Group();
  gate.position.copy(curve.getPoint(0.985));
  const gateR1 = new THREE.Mesh(
    new THREE.TorusGeometry(8, 0.06, 8, 120),
    new THREE.MeshBasicMaterial({ color: accent.clone(), transparent: true, opacity: 0.8 })
  );
  const gateR2 = new THREE.Mesh(
    new THREE.TorusGeometry(5.4, 0.03, 8, 100),
    new THREE.MeshBasicMaterial({ color: 0x8a93a3, transparent: true, opacity: 0.4 })
  );
  gate.add(gateR1, gateR2);
  scene.add(gate);

  // data packets flying the route
  const pN = coarse ? 26 : 54;
  const pTs = new Float32Array(pN);
  const pSp = new Float32Array(pN);
  const pOff: import("three").Vector3[] = [];
  const pPos = new Float32Array(pN * 3);
  for (let i = 0; i < pN; i++) {
    pTs[i] = Math.random();
    pSp[i] = 0.01 + Math.random() * 0.02;
    pOff.push(new THREE.Vector3((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 5, 0));
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const packets = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      color: accent.clone(),
      size: 0.5,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  scene.add(packets);
  const _pv = new THREE.Vector3();
  function updatePackets(dt: number) {
    for (let i = 0; i < pN; i++) {
      pTs[i] += pSp[i] * dt * (motionF || (reduced ? 0 : 1));
      if (pTs[i] > 1) pTs[i] -= 1;
      curve.getPoint(pTs[i], _pv);
      pPos[i * 3] = _pv.x + pOff[i].x;
      pPos[i * 3 + 1] = _pv.y + pOff[i].y;
      pPos[i * 3 + 2] = _pv.z;
    }
    pGeo.attributes.position.needsUpdate = true;
  }
  updatePackets(1);

  // sizing
  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  // loop
  let targetP = 0;
  let prog = 0;
  let tpx = 0;
  let tpy = 0;
  let px = 0;
  let py = 0;
  let raf = 0;
  let disposed = false;
  let hudT = 0;
  const clk = new THREE.Clock();
  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  function frame() {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clk.getDelta(), 0.05);
    const t = clk.elapsedTime;
    prog += (targetP - prog) * Math.min(1, dt * 4.5);
    px += (tpx - px) * Math.min(1, dt * 3);
    py += (tpy - py) * Math.min(1, dt * 3);
    const pe = Math.max(0, Math.min(1, prog)) * 0.94;
    curve.getPoint(pe, camPos);
    curve.getPoint(Math.min(pe + 0.05, 1), camLook);
    camera.position.set(camPos.x + px * 2.4 * motionF, camPos.y - py * 1.5 * motionF, camPos.z);
    camera.lookAt(camLook);
    const m = motionF;
    core.rotation.y += dt * 0.22 * m;
    core.rotation.x += dt * 0.06 * m;
    coreInner.rotation.y -= dt * 0.5 * m;
    coreInner.rotation.z += dt * 0.3 * m;
    ring1.rotation.z += dt * 0.25 * m;
    ring2.rotation.z -= dt * 0.18 * m;
    art1.rotation.y += dt * 0.24 * m;
    art1.rotation.x += dt * 0.1 * m;
    art2.rotation.y -= dt * 0.18 * m;
    art2.rotation.z += dt * 0.1 * m;
    art3.rotation.y += dt * 0.2 * m;
    art3.rotation.x -= dt * 0.12 * m;
    constG.rotation.y += dt * 0.1 * m;
    gate.rotation.z += dt * 0.3 * m;
    starsA.rotation.z = Math.sin(t * 0.05) * 0.03 * m;
    if (m > 0) updatePackets(dt);
    renderer.render(scene, camera);
    if (opts.onHud && t - hudT > 0.12) {
      hudT = t;
      opts.onHud(camera.position.z, prog);
    }
  }
  frame();

  const onVis = () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
    } else if (!disposed) {
      clk.getDelta();
      frame();
    }
  };
  document.addEventListener("visibilitychange", onVis);

  return {
    setProgress(p: number) {
      targetP = Math.max(0, Math.min(1, p));
    },
    setPointer(x: number, y: number) {
      tpx = x;
      tpy = y;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      renderer.dispose();
    },
  };
}

export function Scene3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hudZRef = useRef<HTMLSpanElement>(null);
  const active = useActiveSection();

  useEffect(() => {
    let alive = true;
    let handle: SceneHandle | null = null;
    let onScroll: (() => void) | null = null;
    let onMove: ((e: MouseEvent) => void) | null = null;

    const canvas = canvasRef.current;
    if (!canvas) return;

    createScene(canvas, {
      accent: ACCENT,
      motion: 1,
      onHud: (z) => {
        if (hudZRef.current) {
          hudZRef.current.textContent =
            "CAM.Z " + (z <= 0 ? "−" : "+") + Math.abs(z).toFixed(1).padStart(5, "0");
        }
      },
    })
      .then((h) => {
        if (!alive) {
          h?.dispose();
          return;
        }
        handle = h;
        if (!h) {
          canvas.style.display = "none";
          return;
        }
        onScroll = () => {
          const d = document.documentElement;
          h.setProgress(d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight));
        };
        onMove = (e: MouseEvent) => {
          h.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("mousemove", onMove);
        onScroll();
      })
      .catch((e) => {
        console.warn("3D layer unavailable", e);
        canvas.style.display = "none";
      });

    return () => {
      alive = false;
      if (onScroll) window.removeEventListener("scroll", onScroll);
      if (onMove) window.removeEventListener("mousemove", onMove);
      handle?.dispose();
    };
  }, []);

  const sector = NAV_SECTIONS.find((s) => s.id === active) ?? NAV_SECTIONS[0];

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, transparent 52%, rgba(10,12,16,0.62) 100%)",
        }}
        aria-hidden
      />
      {/* Flight HUD */}
      <div className="pointer-events-none fixed bottom-16 left-[18px] z-[140] flex flex-col items-start gap-1 font-mono text-[10.5px] tracking-[0.14em] text-os-faint">
        <span ref={hudZRef} className="whitespace-nowrap">
          CAM.Z +000.0
        </span>
        <span className="whitespace-nowrap">
          SECTOR {sector.num} — {sector.label.toUpperCase()}
        </span>
      </div>
    </>
  );
}
