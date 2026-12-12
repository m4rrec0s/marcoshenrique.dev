"use client";

import { useEffect, useRef } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Group,
  Line,
  LineBasicMaterial,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  QuadraticBezierCurve3,
  Scene,
  SphereGeometry,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
} from "three";

const RADIUS = 1.6;
const DOTS = 2400;

/** Evenly spread points on a sphere (Fibonacci lattice). */
function fibonacciSphere(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    positions[i * 3] = Math.cos(theta) * r * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  return positions;
}

/** Deterministic pseudo-random so the globe looks the same on every load. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function buildGlobe() {
  const group = new Group();
  group.rotation.set(0.35, 0, 0.12);

  // Occluder so the far side of the dot cloud stays hidden.
  group.add(new Mesh(new SphereGeometry(RADIUS * 0.985, 48, 48), new MeshBasicMaterial({ color: "#0a0a0a" })));

  const dots = fibonacciSphere(DOTS, RADIUS);
  const dotGeometry = new BufferGeometry();
  dotGeometry.setAttribute("position", new BufferAttribute(dots, 3));
  group.add(
    new Points(
      dotGeometry,
      new PointsMaterial({ size: 0.016, color: "#f2ece4", transparent: true, opacity: 0.6, depthWrite: false }),
    ),
  );

  const random = seeded(7);
  const accents: Vector3[] = [];
  for (let i = 0; i < 26; i++) {
    const index = Math.floor(random() * DOTS);
    accents.push(new Vector3(dots[index * 3], dots[index * 3 + 1], dots[index * 3 + 2]).multiplyScalar(1.01));
  }
  const accentGeometry = new BufferGeometry().setFromPoints(accents);
  group.add(
    new Points(
      accentGeometry,
      new PointsMaterial({ size: 0.065, color: "#34d399", transparent: true, opacity: 0.95, depthWrite: false }),
    ),
  );

  const arcMaterial = new LineBasicMaterial({
    color: "#34d399",
    transparent: true,
    opacity: 0.5,
    blending: AdditiveBlending,
  });
  for (let i = 0; i < 12; i++) {
    const a = accents[i];
    const b = accents[(i * 7 + 5) % accents.length];
    const mid = a.clone().add(b).multiplyScalar(0.5).setLength(RADIUS + a.distanceTo(b) * 0.45);
    const curve = new QuadraticBezierCurve3(a, mid, b);
    group.add(new Line(new BufferGeometry().setFromPoints(curve.getPoints(64)), arcMaterial));
  }

  const ringA = new Mesh(
    new TorusGeometry(RADIUS * 1.32, 0.0025, 6, 200),
    new MeshBasicMaterial({ color: "#f2ece4", transparent: true, opacity: 0.22 }),
  );
  ringA.rotation.x = Math.PI / 2.15;
  const ringB = new Mesh(
    new TorusGeometry(RADIUS * 1.55, 0.002, 6, 200),
    new MeshBasicMaterial({ color: "#f2ece4", transparent: true, opacity: 0.1 }),
  );
  ringB.rotation.set(Math.PI / 1.8, 0.4, 0);
  group.add(ringA, ringB);

  return group;
}

/**
 * Dotted globe with connection arcs. Plain three.js (no React renderer) to keep
 * it small; renders only while `active` is true.
 */
export default function GlobeCanvas({ active }: { active: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    host.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    const scene = new Scene();
    const camera = new PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.z = 5.2;
    const globe = buildGlobe();
    scene.add(globe);

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    const pointer = { x: 0, y: 0 };
    const onPointer = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let intro = 0;
    let last = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const delta = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!activeRef.current) return;
      intro = Math.min(1, intro + delta * 0.6);
      globe.scale.setScalar(0.7 + (1 - Math.pow(1 - intro, 3)) * 0.3);
      globe.rotation.y += delta * 0.07;
      globe.rotation.x = MathUtils.lerp(globe.rotation.x, 0.35 - pointer.y * 0.2, 0.04);
      globe.rotation.z = MathUtils.lerp(globe.rotation.z, 0.12 + pointer.x * 0.12, 0.04);
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((object) => {
        const mesh = object as Mesh;
        mesh.geometry?.dispose();
        const material = mesh.material as { dispose?: () => void } | undefined;
        material?.dispose?.();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="h-full w-full" />;
}
