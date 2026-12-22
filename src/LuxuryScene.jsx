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
    let renderer;\n    try {\n      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });\n    } catch (error) {\n      host.classList.add('scene-fallback');\n      return () => host.classList.remove('scene-fallback');\n    }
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

    if (variant === 'hero' || variant === 'fashion') {
      const mannequin = new THREE.Group();
      const torsoProfile = [new THREE.Vector2(0.30,-0.28),new THREE.Vector2(0.46,-0.08),new THREE.Vector2(0.39,0.25),new THREE.Vector2(0.34,0.48),new THREE.Vector2(0.51,0.76),new THREE.Vector2(0.47,0.94),new THREE.Vector2(0.20,1.12),new THREE.Vector2(0.14,1.30)];
      mannequin.add(new THREE.Mesh(new THREE.LatheGeometry(torsoProfile,48),rose));
      const skirtProfile = [new THREE.Vector2(0.36,-0.18),new THREE.Vector2(0.45,-0.38),new THREE.Vector2(0.58,-0.72),new THREE.Vector2(0.78,-1.20),new THREE.Vector2(0.92,-1.55),new THREE.Vector2(0.88,-1.62)];
      const skirt = new THREE.Mesh(new THREE.LatheGeometry(skirtProfile,64),dark); skirt.position.y=-0.12; mannequin.add(skirt);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.16,0.34,32),pearl); neck.position.y=1.34; mannequin.add(neck);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.31,40,32),pearl); head.scale.set(0.82,1.18,0.9); head.position.y=1.78; mannequin.add(head);
      const shoulder = new THREE.Mesh(new THREE.TorusGeometry(0.43,0.035,12,64),gold); shoulder.scale.set(1.15,0.52,0.72); shoulder.position.y=0.88; mannequin.add(shoulder);
      const waist = new THREE.Mesh(new THREE.TorusGeometry(0.37,0.025,10,64),gold); waist.position.y=0.08; mannequin.add(waist);
      const armGeo = new THREE.CapsuleGeometry(0.075,0.78,6,16);
      const armL = new THREE.Mesh(armGeo,pearl); armL.position.set(-0.54,0.28,0); armL.rotation.z=-0.13; mannequin.add(armL);
      const armR = new THREE.Mesh(armGeo,pearl); armR.position.set(0.54,0.28,0); armR.rotation.z=0.13; mannequin.add(armR);
      mannequin.scale.setScalar(variant === 'hero' ? 0.95 : 0.65); mannequin.position.y=-0.1; group.add(mannequin);
    } else {
      const main = new THREE.Mesh(new THREE.TorusKnotGeometry(variant === 'dance' ? 1.1 : 1.0,0.28,180,24,variant === 'dance' ? 3 : 2,5),variant === 'life' ? pearl : rose);
      main.scale.setScalar(variant === 'statement' ? 1.0 : 0.78); group.add(main);
      const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.26,2),variant === 'dance' ? pearl : dark); inner.position.set(0.08,0.05,0.12); group.add(inner);
    }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(variant === 'hero' ? 2.0 : 1.35,0.025,12,140),gold); ring.rotation.set(1.1,0.35,0.2); group.add(ring);
    const beads = new THREE.Group();
    for (let i=0;i<18;i++) { const a=i/18*Math.PI*2; const bead=new THREE.Mesh(new THREE.SphereGeometry(0.035,12,12),pearl); bead.position.set(Math.cos(a)*2.05,Math.sin(a)*2.05,Math.sin(a*2)*0.18); beads.add(bead); }
    group.add(beads);
    const resize=()=>{const w=Math.max(host.clientWidth,1),h=Math.max(host.clientHeight,1);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
    resize();
    let frame=0,raf=0,pointerX=0,pointerY=0;
    const onMove=e=>{const r=host.getBoundingClientRect();pointerX=((e.clientX-r.left)/r.width-.5)*.32;pointerY=((e.clientY-r.top)/r.height-.5)*.22;};
    host.addEventListener('pointermove',onMove);
    const animate=()=>{raf=requestAnimationFrame(animate);frame+=0.006;group.rotation.y+=(pointerX+Math.sin(frame*.7)*.12-group.rotation.y)*.025;group.rotation.x+=(pointerY+Math.cos(frame*.55)*.08-group.rotation.x)*.025;ring.rotation.z=frame*.22;beads.rotation.z=-frame*.16;renderer.render(scene,camera);};
    animate();
    const observer=new ResizeObserver(resize);observer.observe(host);
    return ()=>{cancelAnimationFrame(raf);observer.disconnect();host.removeEventListener('pointermove',onMove);renderer.dispose();renderer.forceContextLoss();host.innerHTML='';scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();}});};
  },[variant]);
  return <div className={'luxury-scene scene-'+variant} ref={mount} aria-label="Interactive 3D couture sculpture" role="img"/>;
}