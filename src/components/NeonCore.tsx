'use client';

import { motion } from 'framer-motion';

export default function NeonCore() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {/* Central pulsating core */}
      <motion.div
        className="absolute w-64 h-64"
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          rotate: { duration: 12, repeat: Infinity, ease: "linear" },
          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        {/* Morphing hexagon */}
        <div className="plasma-hex absolute inset-0 rounded-full bg-gradient-to-r from-purple-600/30 via-blue-500/30 to-pink-600/30 blur-3xl" />

        <motion.div
          className="absolute inset-0"
          animate={{
            borderRadius: ['30%', '50%', '30%'],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="w-full h-full border-4 border-cyan-400/50 shadow-[0_0_30px_#00f5ff,inset_0_0_30px_#00f5ff]" />
        </motion.div>
      </motion.div>

      {/* Expanding plasma rings */}
      {[0, 0.3, 0.6, 0.9, 1.2].map((delay, i) => (
        <motion.div
          key={i}
          className="absolute w-32 h-32 rounded-full border-2 border-purple-500/30"
          style={{
            boxShadow: '0 0 20px rgba(138, 43, 226, 0.5)',
          }}
          animate={{
            scale: [1, 3.5],
            opacity: [0.8, 0],
          }}
          transition={{
            duration: 2.8,
            delay: delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Particle burst emitters */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 360) / 8;
        return (
          <motion.div
            key={`burst-${i}`}
            className="absolute"
            style={{
              width: 4,
              height: 4,
            }}
            animate={{
              x: [0, Math.cos((angle * Math.PI) / 180) * 200],
              y: [0, Math.sin((angle * Math.PI) / 180) * 200],
              opacity: [1, 0],
              scale: [1, 0],
            }}
            transition={{
              duration: 1.5,
              delay: (i * 0.1) % 1.5,
              repeat: Infinity,
              ease: "easeOut",
            }}
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                backgroundColor: i % 3 === 0 ? '#ffd700' : i % 3 === 1 ? '#00f5ff' : '#ff00ff',
                boxShadow: `0 0 10px ${i % 3 === 0 ? '#ffd700' : i % 3 === 1 ? '#00f5ff' : '#ff00ff'}`,
              }}
            />
          </motion.div>
        );
      })}

      {/* Light rays */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 360) / 12;
        return (
          <motion.div
            key={`ray-${i}`}
            className="absolute w-1 h-64 origin-bottom"
            style={{
              background: 'linear-gradient(to top, rgba(255, 215, 0, 0.3), transparent)',
              transform: `rotate(${angle}deg)`,
              left: 'calc(50% - 2px)',
              top: 'calc(50% - 256px)',
            }}
            animate={{
              opacity: [0, 0.6, 0],
              scaleY: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3,
              delay: i * 0.1,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}

      {/* Orbital glowing orbs */}
      {[0, 120, 240].map((angle, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute w-12 h-12"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 8,
            delay: i * 0.5,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <motion.div
            className="absolute w-12 h-12 rounded-full"
            style={{
              left: 150,
              background: 'radial-gradient(circle, rgba(255,215,0,0.8) 0%, transparent 70%)',
              backdropFilter: 'blur(10px)',
              border: '2px solid rgba(255,215,0,0.5)',
              boxShadow: '0 0 30px #ffd700, inset 0 0 20px #ffd700',
            }}
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
