'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function GlassPanels() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const text1 = "GOODBYE 2025";
  const text2 = "WELCOME 2026";
  const attribution = "Programming with Abdullah";

  return (
    <>
      <div className="absolute bottom-[35%] sm:bottom-[38%] md:bottom-36 left-0 right-0 z-20 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-8 px-4">
        {/* Goodbye 2025 Panel */}
        <motion.div
          initial={{ opacity: 0, x: -100, rotateY: -45 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ delay: 1.5, duration: 1, type: "spring" }}
          className="relative group"
        >
          <motion.div
            className="glass-panel relative px-8 py-4 rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(20px)',
              border: '2px solid rgba(255, 255, 255, 0.15)',
              boxShadow: `
                0 8px 32px 0 rgba(138, 43, 226, 0.4),
                inset 0 0 20px rgba(255, 255, 255, 0.08)
              `,
            }}
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Glitch effect overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-transparent"
              animate={{
                x: [-100, 200],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            />

            <div className="relative text-2xl md:text-3xl font-black text-white">
              {mounted && text1.split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 + i * 0.05 }}
                  className="inline-block"
                  style={{
                    textShadow: '0 0 25px rgba(255, 0, 100, 0.9), 0 2px 0 rgba(255, 255, 255, 0.5)',
                    filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.3))',
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </div>

            {/* Floating particles inside panel */}
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-red-400"
                style={{
                  left: `${20 + i * 15}%`,
                  top: '50%',
                  boxShadow: '0 0 10px rgba(255, 0, 100, 0.8)',
                }}
                animate={{
                  y: [-20, 20],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
              />
            ))}
          </motion.div>

          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 rounded-2xl blur-xl -z-10"
            style={{
              background: 'radial-gradient(circle, rgba(255, 0, 100, 0.5) 0%, transparent 70%)',
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 2, type: "spring" }}
          className="hidden md:block w-px h-16 bg-gradient-to-b from-transparent via-cyan-400 to-transparent"
        />

        {/* Welcome 2026 Panel */}
        <motion.div
          initial={{ opacity: 0, x: 100, rotateY: 45 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ delay: 1.5, duration: 1, type: "spring" }}
          className="relative group"
        >
          <motion.div
            className="glass-panel relative px-8 py-4 rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(20px)',
              border: '2px solid rgba(255, 255, 255, 0.15)',
              boxShadow: `
                0 8px 32px 0 rgba(0, 245, 255, 0.4),
                inset 0 0 20px rgba(255, 255, 255, 0.08)
              `,
            }}
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 3,
              delay: 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"
              animate={{
                x: [-200, 200],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <div className="relative text-2xl md:text-3xl font-black text-white">
              {mounted && text2.split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 + i * 0.05 }}
                  className="inline-block"
                  style={{
                    textShadow: '0 0 25px rgba(0, 245, 255, 0.9), 0 2px 0 rgba(255, 255, 255, 0.5)',
                    filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.3))',
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </div>

            {/* Floating particles inside panel */}
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-cyan-400"
                style={{
                  left: `${20 + i * 15}%`,
                  top: '50%',
                  boxShadow: '0 0 10px rgba(0, 245, 255, 0.8)',
                }}
                animate={{
                  y: [20, -20],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
              />
            ))}
          </motion.div>

          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 rounded-2xl blur-xl -z-10"
            style={{
              background: 'radial-gradient(circle, rgba(0, 245, 255, 0.5) 0%, transparent 70%)',
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </motion.div>

        {/* Connecting spark trails - Using fixed seed values for SSR compatibility */}
        {[
          { x: [80, -90], y: [60, -70], color: '#ffd700' },
          { x: [-70, 85], y: [-65, 75], color: '#00f5ff' },
          { x: [95, -80], y: [-50, 80], color: '#ffd700' },
          { x: [-85, 75], y: [70, -85], color: '#00f5ff' },
          { x: [70, -95], y: [85, -60], color: '#ffd700' },
          { x: [-60, 90], y: [-80, 65], color: '#00f5ff' },
          { x: [90, -75], y: [75, -90], color: '#ffd700' },
          { x: [-90, 80], y: [-70, 90], color: '#00f5ff' },
        ].map((trail, i) => (
          <motion.div
            key={`trail-${i}`}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: trail.color,
              boxShadow: `0 0 10px ${trail.color}`,
              left: '50%',
              top: '50%',
            }}
            animate={{
              x: trail.x,
              y: trail.y,
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 2,
              delay: i * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Attribution - Programming with Abdullah */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-3 md:bottom-5 left-0 right-0 z-20 flex items-center justify-center"
      >
        <motion.div
          className="relative px-6 py-3 rounded-xl overflow-hidden"
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            backdropFilter: 'blur(15px)',
            border: '1.5px solid rgba(255, 255, 255, 0.12)',
            boxShadow: `
              0 4px 20px 0 rgba(138, 43, 226, 0.25),
              inset 0 0 15px rgba(255, 255, 255, 0.05)
            `,
          }}
          animate={{
            boxShadow: [
              '0 4px 20px 0 rgba(138, 43, 226, 0.25), inset 0 0 15px rgba(255, 255, 255, 0.05)',
              '0 4px 25px 0 rgba(0, 245, 255, 0.35), inset 0 0 20px rgba(255, 255, 255, 0.08)',
              '0 4px 20px 0 rgba(138, 43, 226, 0.25), inset 0 0 15px rgba(255, 255, 255, 0.05)',
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            animate={{
              x: [-150, 150],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 1,
            }}
          />

          <div className="relative text-lg md:text-xl font-bold text-white tracking-wide">
            {mounted && attribution.split('').map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5 + i * 0.03 }}
                className="inline-block"
                style={{
                  textShadow: '0 0 15px rgba(255, 255, 255, 0.7), 0 0 30px rgba(0, 245, 255, 0.5), 0 1px 0 rgba(255, 255, 255, 0.4)',
                  filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.3))',
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </div>

          {/* Glowing particles around attribution */}
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-cyan-300"
              style={{
                left: `${25 + i * 25}%`,
                top: '50%',
                boxShadow: '0 0 8px rgba(0, 245, 255, 0.8)',
              }}
              animate={{
                y: [-10, 10],
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 1.5,
                delay: i * 0.3,
                repeat: Infinity,
              }}
            />
          ))}
        </motion.div>

        {/* Glow effect for attribution */}
        <motion.div
          className="absolute inset-0 rounded-xl blur-lg -z-10"
          style={{
            background: 'radial-gradient(circle, rgba(0, 245, 255, 0.3) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
          }}
        />
      </motion.div>
    </>
  );
}
