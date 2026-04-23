"use client";

import React, { useRef, useMemo, useState, useCallback, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useTexture, Html } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { WORKSHOPS_DATA } from '@/lib/workshops-data';

function latLngToVector3(lat: number, lng: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function Atmosphere({ radius }: { radius: number }) {
  const mesh = useMemo(() => {
    const g = new THREE.SphereGeometry(radius * 1.05, 64, 64);
    const m = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.BackSide,
      uniforms: {
        glowColor: { value: new THREE.Color("#ffd700") },
        viewVector: { value: new THREE.Vector3(0, 0, 1) }
      },
      vertexShader: `
        varying float intensity;
        void main() {
          vec3 vNormal = normalize(normalMatrix * normal);
          vec3 vNormel = normalize(normalMatrix * viewMatrix[2].xyz);
          intensity = pow(0.7 - dot(vNormal, vNormel), 2.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying float intensity;
        void main() {
          vec3 glow = glowColor * intensity;
          gl_FragColor = vec4(glow, intensity * 0.5);
        }
      `
    });
    return new THREE.Mesh(g, m);
  }, [radius]);

  return <primitive object={mesh} />;
}

const WorkshopMarker = React.forwardRef<THREE.Group, { workshop: typeof WORKSHOPS_DATA[0], onSelect: (w: typeof WORKSHOPS_DATA[0]) => void, isSelected: boolean, labelsVisible: boolean }>(({ workshop, onSelect, isSelected, labelsVisible }, ref) => {
  const [hovered, setHovered] = useState(false);
  const pos = useMemo(() => latLngToVector3(workshop.lat, workshop.lng, 2.05), [workshop.lat, workshop.lng]);
  
  const mesh = useMemo(() => {
    const g = new THREE.SphereGeometry(0.08, 16, 16);
    const m = new THREE.MeshStandardMaterial({ 
      color: workshop.color,
      emissive: workshop.color,
      emissiveIntensity: 2
    });
    return new THREE.Mesh(g, m);
  }, [workshop.color]);

  useFrame(() => {
    const targetScale = hovered || isSelected ? 2.5 : 1.0;
    mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    if (mesh.material instanceof THREE.MeshStandardMaterial) {
      mesh.material.color.set(isSelected ? "#ffffff" : workshop.color);
      mesh.material.emissiveIntensity = THREE.MathUtils.lerp(mesh.material.emissiveIntensity, hovered || isSelected ? 10 : 2, 0.1);
    }
  });

  return (
    <group position={pos} ref={ref}>
      <primitive 
        object={mesh} 
        onPointerOver={(e: any) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={(e: any) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; }}
        onClick={(e: any) => { e.stopPropagation(); onSelect(workshop); }}
      />
      <AnimatePresence>
        {(labelsVisible || hovered || isSelected) && (
            <Html distanceFactor={10} position={[0, 0.2, 0]} center>
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                onClick={(e: any) => { e.stopPropagation(); onSelect(workshop); }}
                className="whitespace-nowrap bg-black/95 backdrop-blur-xl border border-gold/60 px-2 py-1 rounded-sm shadow-[0_0_15px_rgba(212,175,55,0.3)] pointer-events-auto cursor-pointer"
              >
              <p className="text-[10px] font-cinzel text-gold tracking-[0.1em] font-bold">{workshop.title}</p>
              <div className="flex items-center gap-1.5 mt-0.5 border-t border-gold/20 pt-0.5">
                <div className="w-1 h-1 rounded-full bg-gold animate-pulse" />
                <p className="text-[8px] font-space text-white/80 uppercase tracking-wider">{workshop.domain}</p>
                <div className="h-1.5 w-px bg-gold/30 mx-0.5" />
                <p className="text-[8px] font-space text-gold/60 uppercase">{workshop.duration}</p>
              </div>
            </motion.div>
          </Html>
        )}
      </AnimatePresence>
    </group>
  );
});

WorkshopMarker.displayName = 'WorkshopMarker';

function GlobeContent({ selectedId, activeFilter, onSelectWorkshop }: { selectedId: number | null, activeFilter: string, onSelectWorkshop: (w: typeof WORKSHOPS_DATA[0]) => void }) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const [labelsVisible, setLabelsVisible] = useState(false);
  const globeGroupRef = useRef<THREE.Group>(null);
  const markerRefs = useRef<Map<number, THREE.Group>>(new Map());
  
    const textures = useTexture({
      map: 'https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-night.jpg',
      bumpMap: 'https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png',
    });

  const mainGlobe = useMemo(() => {
    const g = new THREE.SphereGeometry(2, 64, 64);
    const m = new THREE.MeshStandardMaterial({ 
      map: textures.map,
      bumpMap: textures.bumpMap,
      bumpScale: 0.05,
      metalness: 0.1, 
      roughness: 0.8,
      emissive: "#ffd700",
      emissiveIntensity: 0.05,
      emissiveMap: textures.map
    });
    return new THREE.Mesh(g, m);
  }, [textures]);

  const clouds = useMemo(() => {
    const g = new THREE.SphereGeometry(2.03, 64, 64);
    const m = new THREE.MeshStandardMaterial({ 
      color: "#ffffff",
      transparent: true, 
      opacity: 0.1,
      wireframe: false
    });
    const mesh = new THREE.Mesh(g, m);
    return mesh;
  }, []);

  useFrame((state, delta) => {
    const distance = camera.position.length();
    // Adjusted distance for better visibility
    if (distance < 7.0 && !labelsVisible) setLabelsVisible(true);
    if (distance >= 7.0 && labelsVisible) setLabelsVisible(false);

    if (globeGroupRef.current) {
      if (!selectedId) {
        globeGroupRef.current.rotation.y += delta * 0.05;
      }
      clouds.rotation.y += delta * 0.02; // Always rotate clouds slightly for depth
    }

    if (selectedId && globeGroupRef.current) {
      const selected = WORKSHOPS_DATA.find(w => w.id === selectedId);
      if (selected) {
        // Find the marker's world position
        const marker = markerRefs.current.get(selectedId);
        if (marker) {
          const worldPos = new THREE.Vector3();
          marker.getWorldPosition(worldPos);
          
          // Target position for camera (further out)
          const targetCameraPos = worldPos.clone().normalize().multiplyScalar(5.5);
          camera.position.lerp(targetCameraPos, 0.08);
          
          // Make sure camera looks at the center
          const targetLookAt = new THREE.Vector3(0, 0, 0);
          camera.lookAt(targetLookAt);
          
          if (controlsRef.current) {
            controlsRef.current.target.lerp(targetLookAt, 0.1);
            controlsRef.current.update();
          }
        }
      }
    }
  });

  const filteredWorkshops = useMemo(() => {
    if (activeFilter === 'All') return WORKSHOPS_DATA;
    return WORKSHOPS_DATA.filter(w => w.domain === activeFilter);
  }, [activeFilter]);

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={2} color="#ffd700" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#4444ff" />
      
      <Atmosphere radius={2} />
      
      <group ref={globeGroupRef}>
        <primitive object={mainGlobe} />
        <primitive object={clouds} />
        {filteredWorkshops.map(w => (
          <WorkshopMarker 
            key={w.id} 
            workshop={w} 
            onSelect={(selected) => {
              onSelectWorkshop(selected);
            }}
            isSelected={selectedId === w.id}
            labelsVisible={labelsVisible}
            ref={(el: any) => {
              if (el) markerRefs.current.set(w.id, el);
              else markerRefs.current.delete(w.id);
            }}
          />
        ))}
      </group>

      <OrbitControls 
        ref={controlsRef}
        enablePan={false}
        enableZoom={true}
        minDistance={3.5}
        maxDistance={10}
        autoRotate={!selectedId}
        autoRotateSpeed={0.5}
        makeDefault
      />
    </>
  );
}

export default function InteractiveGlobe({ onWorkshopSelect, selectedId, activeFilter }: any) {
  const handleSelectWorkshop = useCallback((workshop: any) => {
    const isAlreadySelected = selectedId === workshop.id;
    const newId = isAlreadySelected ? null : workshop.id;
    
    if (newId === null) {
      onWorkshopSelect(null);
    } else {
      onWorkshopSelect(workshop);
    }
  }, [selectedId, onWorkshopSelect]);

  return (
    <div className="relative w-full h-full bg-[#000814]">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <Suspense fallback={null}>
          <GlobeContent 
            selectedId={selectedId} 
            activeFilter={activeFilter} 
            onSelectWorkshop={handleSelectWorkshop} 
          />
        </Suspense>
      </Canvas>

      <div className="absolute top-4 left-4 pointer-events-none">
        <div className="bg-black/60 backdrop-blur-md border border-gold/20 px-4 py-2">
          <p className="text-gold font-cinzel text-xs tracking-widest uppercase">Global Arena</p>
        </div>
      </div>

      <AnimatePresence>
        {selectedId && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute top-1/2 right-4 -translate-y-1/2 pointer-events-none"
          >
            <div className="bg-gold/10 backdrop-blur-xl border border-gold/50 p-4 w-48 text-right">
              <p className="text-gold font-cinzel text-xs mb-1 uppercase">Selection</p>
              <p className="text-white font-bold text-sm">
                {WORKSHOPS_DATA.find(w => w.id === selectedId)?.title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
