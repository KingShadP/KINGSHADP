import { Canvas } from '@react-three/fiber';
import { useGLTF, Environment, Float, PresentationControls, ContactShadows, OrbitControls } from '@react-three/drei';
import { Suspense, useMemo } from 'react';
import { motion } from 'motion/react';

// Using high-quality remote assets as placeholders for the .glb and .hdr request
// Ideally, these would be local .glb and .hdr in the public/ folder.
const GLB_URL = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb';
const HDR_URL = 'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_08_1k.hdr';

function Model() {
  const { scene } = useGLTF(GLB_URL);
  
  // Apply luxury aesthetic to the model materials if possible
  useMemo(() => {
    scene.traverse((child) => {
      if (child.type === 'Mesh') {
        const mesh = child as any;
        if (mesh.material) {
          // Enhancing the "Avarice Luxury" look: Cold, platinum, high contrast
          mesh.material.roughness = 0.1;
          mesh.material.metalness = 1.0;
          mesh.material.envMapIntensity = 2;
        }
      }
    });
  }, [scene]);

  return <primitive object={scene} scale={2} />;
}

function Loader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-transparent z-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-[1px] bg-black animate-pulse" />
        <span className="font-mono text-[8px] tracking-[4px] uppercase opacity-40">INITIALIZING 3D MODULE...</span>
      </div>
    </div>
  );
}

export function Luxury3DView() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-[600px] relative bg-transparent overflow-hidden"
    >
      <Suspense fallback={<Loader />}>
        <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 45 }}>
          <color attach="background" args={['transparent']} />
          <ambientLight intensity={0.2} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          
          <PresentationControls
            global
            config={{ mass: 2, tension: 500 }}
            snap={{ mass: 4, tension: 1500 }}
            rotation={[0, 0.3, 0]}
            polar={[-Math.PI / 3, Math.PI / 3]}
            azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
          >
            <Float
              speed={1.5} 
              rotationIntensity={0.5} 
              floatIntensity={0.5}
            >
              <Model />
            </Float>
          </PresentationControls>

          <Environment url={HDR_URL} />
          
          <ContactShadows 
            position={[0, -1.5, 0]} 
            opacity={0.4} 
            scale={20} 
            blur={2} 
            far={4.5} 
          />
          
          <OrbitControls enableZoom={false} enablePan={false} />
        </Canvas>
      </Suspense>

      {/* Aesthetic Overlays */}
      <div className="absolute top-8 left-8 border-l border-black/20 pl-4 py-2 pointer-events-none">
        <div className="font-sans text-[10px] tracking-[6px] uppercase font-bold text-black mb-1">
          Structural Prototype // 01
        </div>
        <div className="font-mono text-[8px] tracking-[2px] text-black/40">
          SCANNING BIOMETRIC SIGNATURE... OK
        </div>
      </div>

      <div className="absolute bottom-8 right-8 text-right pointer-events-none">
        <div className="font-mono text-[8px] tracking-[4px] text-black opacity-30">
          ROTATIONAL INTERFACE ACTIVE
        </div>
      </div>
    </motion.div>
  );
}
