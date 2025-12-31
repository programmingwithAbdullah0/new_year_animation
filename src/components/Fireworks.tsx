'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Firework {
  id: number;
  x: number;
  y: number;
  color: string;
  delay: number;
  particles: Array<{
    angle: number;
    distance: number;
    particleDelay: number;
  }>;
}

export default function Fireworks() {
  const [fireworks, setFireworks] = useState<Firework[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const colors = ['#ffd700', '#00f5ff', '#ff00ff', '#ff0066', '#00ff88'];
    const fireworkArray: Firework[] = [];

    for (let i = 0; i < 8; i++) {
      const particles = Array.from({ length: 20 }).map((_, particleIndex) => ({
        angle: (particleIndex * 360) / 20,
        distance: 60 + Math.random() * 40,
        particleDelay: i * 0.35 + Math.random() * 0.1,
      }));

      fireworkArray.push({
        id: i,
        x: Math.random() * 80 + 10,
        y: Math.random() * 60 + 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: i * 0.35,
        particles,
      });
    }

    setFireworks(fireworkArray);
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="absolute inset-0 pointer-events-none overflow-hidden" />;
  }

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {fireworks.map((fw) => (
        <div
          key={fw.id}
          className="absolute"
          style={{
            left: `${fw.x}%`,
            top: `${fw.y}%`,
          }}
        >
          {/* Central explosion point */}
          <motion.div
            className="absolute w-3 h-3 rounded-full"
            style={{
              backgroundColor: fw.color,
              boxShadow: `0 0 20px ${fw.color}`,
            }}
            animate={{
              scale: [0, 2, 0],
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: 1.5,
              delay: fw.delay,
              repeat: Infinity,
              repeatDelay: 2.8 - 1.5,
              ease: "easeOut",
            }}
          />

          {/* Particle burst (20 particles per firework) */}
          {fw.particles.map((particle, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-2 h-2 rounded-full"
              style={{
                backgroundColor: fw.color,
                boxShadow: `0 0 10px ${fw.color}`,
              }}
              animate={{
                x: [0, Math.cos((particle.angle * Math.PI) / 180) * particle.distance],
                y: [
                  0,
                  Math.sin((particle.angle * Math.PI) / 180) * particle.distance,
                  Math.sin((particle.angle * Math.PI) / 180) * particle.distance + 30,
                ],
                opacity: [1, 0.8, 0],
                scale: [1, 0.8, 0],
              }}
              transition={{
                duration: 1.5,
                delay: particle.particleDelay,
                repeat: Infinity,
                repeatDelay: 2.8 - 1.5,
                ease: "easeOut",
              }}
            />
          ))}

          {/* Expanding ring effect */}
          <motion.div
            className="absolute w-6 h-6 rounded-full border-2"
            style={{
              borderColor: fw.color,
              boxShadow: `0 0 20px ${fw.color}`,
              left: -12,
              top: -12,
            }}
            animate={{
              scale: [1, 15],
              opacity: [0.8, 0],
            }}
            transition={{
              duration: 1.5,
              delay: fw.delay,
              repeat: Infinity,
              repeatDelay: 2.8 - 1.5,
              ease: "easeOut",
            }}
          />

          {/* Trail effect */}
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={`trail-${i}`}
              className="absolute w-1 h-12 rounded-full"
              style={{
                background: `linear-gradient(to bottom, ${fw.color}, transparent)`,
                left: -2,
                top: -60,
              }}
              animate={{
                y: [0, 60],
                opacity: [0, 1, 0],
                scaleY: [0, 1, 0.5],
              }}
              transition={{
                duration: 0.8,
                delay: fw.delay - 0.5 + i * 0.05,
                repeat: Infinity,
                repeatDelay: 2.8 - 0.8,
                ease: "easeOut",
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
