"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export default function GM3DViewer({ reportId }: { reportId: string }) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [metrics, setMetrics] = useState<any>(null);
  const CDN = process.env.NEXT_PUBLIC_CDN_BASE!;

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 1.6, 3);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    mountRef.current.appendChild(renderer.domElement);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(3, 3, 3);
    scene.add(light);

    const grid = new THREE.GridHelper(10, 10);
    // @ts-ignore
    grid.position.y = -1;
    scene.add(grid);

    let mixer: THREE.AnimationMixer | null = null;

    const loader = new GLTFLoader();
    loader.load(`${CDN}/${reportId}.gltf`, (gltf) => {
      scene.add(gltf.scene);
      if (gltf.animations.length) {
        mixer = new THREE.AnimationMixer(gltf.scene);
        const action = mixer.clipAction(gltf.animations[0]);
        action.play();
      }
      animate();
    });

    fetch(`${CDN}/${reportId}-metrics.json`).then(r => r.json()).then(setMetrics).catch(()=>{});

    function animate(){
      requestAnimationFrame(animate);
      if (mixer) mixer.update(1/60);
      renderer.render(scene, camera);
    }

    function handleResize(){
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth; const h = mountRef.current.clientHeight;
      camera.aspect = w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h);
    }
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      mountRef.current?.firstChild && mountRef.current.removeChild(mountRef.current.firstChild);
    };
  }, [reportId]);

  // Derive peak club head speed (mph) from common metric keys.
  function getPeakSpeedMph(m: any): number | null {
    if (!m) return null;
    const mph = m?.club_head_peak_speed_mph;
    if (typeof mph === "number" && isFinite(mph)) return mph;
    const mps = m?.club_head_peak_speed_mps ?? m?.club_head_peak_speed_ms;
    if (typeof mps === "number" && isFinite(mps)) return mps * 2.23693629;
    const kph = m?.club_head_peak_speed_kph ?? m?.club_head_peak_speed_kmh;
    if (typeof kph === "number" && isFinite(kph)) return kph * 0.621371192;
    return null;
  }

  const tempo = metrics?.tempo?.ratio;
  const plane = metrics?.swing_plane_deg;
  const peakMph = getPeakSpeedMph(metrics);

  return (
    <div className="relative card h-[520px] overflow-hidden">
      <div ref={mountRef} className="w-full h-full" />
      {(tempo || plane || peakMph) && (
        <div className="absolute bottom-3 right-3 text-xs px-3 py-2 rounded bg-black/60 flex gap-2">
          {typeof tempo === "number" && isFinite(tempo) && (
            <span>Tempo {tempo.toFixed(2)}</span>
          )}
          {typeof plane === "number" && isFinite(plane) && (
            <span>· Plane {plane.toFixed(0)}°</span>
          )}
          {typeof peakMph === "number" && isFinite(peakMph) && (
            <span>· Peak {peakMph.toFixed(0)} mph</span>
          )}
        </div>
      )}
    </div>
  );
}
