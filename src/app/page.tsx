'use client';

import { motion } from 'framer-motion';
import CosmicBackground from '@/components/CosmicBackground';
import ParticleSystem from '@/components/ParticleSystem';
import NeonCore from '@/components/NeonCore';
import HeroText3D from '@/components/HeroText3D';
import GlassPanels from '@/components/GlassPanels';
import Fireworks from '@/components/Fireworks';

export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-black">
      {/* LAYER 1 - COSMIC BACKGROUND */}
      <CosmicBackground />

      {/* LAYER 1.5 - STARFIELD PARTICLES */}
      <ParticleSystem />

      {/* LAYER 2 - ENERGY CORE */}
      <NeonCore />

      {/* FIREWORKS LAYER */}
      <Fireworks />

      {/* LAYER 3 - HERO TEXT */}
      <div className="absolute inset-0 flex items-start justify-center z-10 overflow-y-auto">
        <HeroText3D />
      </div>

      {/* LAYER 4 - GLASS PANELS */}
      <GlassPanels />

      {/* Vignette effect */}
      <div
        className="absolute inset-0 pointer-events-none z-30"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(0, 0, 0, 0.3) 100%)',
        }}
      />

      {/* Corner accents */}
      <motion.div
        className="absolute top-0 left-0 w-64 h-64"
        style={{
          background: 'radial-gradient(circle at top left, rgba(0, 245, 255, 0.15) 0%, transparent 70%)',
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-0 right-0 w-64 h-64"
        style={{
          background: 'radial-gradient(circle at bottom right, rgba(255, 0, 255, 0.15) 0%, transparent 70%)',
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          delay: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Ambient light flares */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255, 215, 0, 0.1) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -30, 40, 0],
          scale: [1, 1.3, 0.9, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Cinematic lens flare */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none"
        animate={{
          opacity: [0, 0.2, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Performance indicator (hidden in production) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute top-4 right-4 z-50 text-green-400 text-xs font-mono bg-black/50 px-3 py-2 rounded backdrop-blur-sm">
          60 FPS RENDER
        </div>
      )}
    </main>
  );
}
