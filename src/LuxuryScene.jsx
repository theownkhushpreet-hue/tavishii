import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function LuxuryScene({ variant = 'hero' }) {
  const mount = useRef(null);
  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const key = new THREE.DirectionalLight(0xffe6df, 3.2); key.position.set(3, 4, 5); scene.add(key);
    const rim = new THREE.PointLight(0xc98791, 18, 18); rim.position.set(-3, -1, 3); scene.add(rim);
    const group = new THREE.Group(); scene.add(group);
    const rose = new THREE.MeshPhysicalMaterial({ color: 0xc98791, metalness: 0.72, roughness: 0.19, clearcoat: 1, clearcoatRoughness: 0.12 });
    const pearl = new THREE.MeshPhysicalMaterial({ color: 0xf6e8df, metalness: 0.32, roughness: 0.13, clearcoat: 1 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xc9a36e, metalness: 0.86, roughness: 0.22 });
    const dark = new THREE.MeshPhysicalMaterial({ color: 0x583d45, metalness: 0.55, roughness: 0.2, clearcoat: 1 });
    const main = new THREE.Mesh(new THREE.TorusKnotGeometry(variant === 'dance' ? 1.1 : 1.0, variant === 'fashion' ? 0.22 : 0.28, 180, 24, variant === 'dance' ? 3 : 2, 5), variant === 'life' ? pearl : rose);
    main.scale.setScalar(variant === 'hero' ? 1.28 : 0.78); group.add(main);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(variant === 'hero' ? 1.85 : 1.18, 0.025, 12, 140), gold);
    ring.rotation.set(1.1, 0.35, 0.2); group.add(ring);
    const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(variant === 'hero' ? 0.42 : 0.26, 2), variant === 'dance' ? pearl : dark);
    inner.position.set(0.08, 0.05, 0.12); group.add(inner);
    const beads = new THREE.Group();
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * Math.PI * 2;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 12), pearl);
      bead.position.set(Math.cos(a) * 2.05, Math.sin(a) * 2.05, Math.sin(a * 2) * 0.18);
      beads.add(bead);
    }
    group.add(beads);
    const resize = () => {
      const w = Math.max(host.clientWidth, 1), h = Math.max(host.clientHeight, 1);
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    resize();
    let frame = 0, raf = 0, pointerX = 0, pointerY = 0;
    const onMove = (e) => { const r = host.getBoundingClientRect(); pointerX = ((e.clientX-r.left)/r.width-.5)*.32; pointerY = ((e.clientY-r.top)/r.height-.5)*.22; };
    host.addEventListener('pointermove', onMove);
    const animate = () => {
      raf = requestAnimationFrame(animate); frame += 0.006;
      group.rotation.y += (pointerX + Math.sin(frame * .7) * .12 - group.rotation.y) * .025;
      group.rotation.x += (pointerY + Math.cos(frame * .55) * .08 - group.rotation.x) * .025;
      ring.rotation.z = frame * .22;
      beads.rotation.z = -frame * .16;
      renderer.render(scene, camera);
    };
    animate();
    const observer = new ResizeObserver(resize); observer.observe(host);
    return () => { cancelAnimationFrame(raf); observer.disconnect(); host.removeEventListener('pointermove', onMove); renderer.dispose(); host.innerHTML = ''; scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (Array.isArray(o.material)) o.material.forEach(m=>m.dispose()); else o.material.dispose(); } }); };
  }, [variant]);
  return <div className={'luxury-scene ' + variant} ref={mount} aria-label="Interactive abstract 3D metallic sculpture" role="img"/>;
}