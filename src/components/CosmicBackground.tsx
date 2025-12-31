'use client';

import { motion } from 'framer-motion';

export default function CosmicBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Elegant gradient background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 50% 50%, #0a0a23 0%, #1a0033 40%, #2a0a45 70%, #1a0020 100%)',
            'radial-gradient(circle at 60% 40%, #1a0033 0%, #0a0a23 40%, #2a0a45 70%, #1a0020 100%)',
            'radial-gradient(circle at 40% 60%, #2a0a45 0%, #1a0033 40%, #0a0a23 70%, #1a0020 100%)',
            'radial-gradient(circle at 50% 50%, #0a0a23 0%, #1a0033 40%, #2a0a45 70%, #1a0020 100%)',
          ],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Subtle vignette overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 100%)',
        }}
      />

      {/* Floating elegant orbs with glassmorphism */}
      {[
        { size: 400, x: '15%', y: '25%', delay: 0, color: 'rgba(138, 43, 226, 0.12)' },
        { size: 500, x: '75%', y: '65%', delay: 1.5, color: 'rgba(0, 245, 255, 0.1)' },
        { size: 350, x: '50%', y: '85%', delay: 3, color: 'rgba(255, 0, 255, 0.08)' },
      ].map((orb, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            backdropFilter: 'blur(60px)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
          }}
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 25, 0],
            scale: [1, 1.08, 0.95, 1],
          }}
          transition={{
            duration: 18,
            delay: orb.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Inner ethereal glow */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: `radial-gradient(circle, ${orb.color.replace('0.1', '0.25')} 0%, transparent 60%)`,
            }}
            animate={{
              scale: [1, 1.25, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      ))}

      {/* Elegant light sweeps */}
      <motion.div
        className="absolute top-0 left-0 w-full h-1/2"
        style={{
          background: 'linear-gradient(180deg, rgba(0, 245, 255, 0.08) 0%, transparent 100%)',
        }}
        animate={{
          opacity: [0.2, 0.45, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-0 right-0 w-full h-1/2"
        style={{
          background: 'linear-gradient(0deg, rgba(138, 43, 226, 0.08) 0%, transparent 100%)',
        }}
        animate={{
          opacity: [0.2, 0.45, 0.2],
        }}
        transition={{
          duration: 6,
          delay: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Sophisticated lens flare */}
      <motion.div
        className="absolute left-1/3 top-1/3 w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255, 215, 0, 0.15) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{
          x: [0, 80, 0],
          y: [0, -40, 0],
          scale: [1, 1.3, 1],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute right-1/3 bottom-1/3 w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0, 245, 255, 0.15) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{
          x: [0, -80, 0],
          y: [0, 40, 0],
          scale: [1, 1.3, 1],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{
          duration: 10,
          delay: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Refined ornamental corner accents */}
      {[
        { position: 'top-0 left-0', gradient: 'linear-gradient(135deg, rgba(255,215,0,0.12) 0%, transparent 70%)' },
        { position: 'top-0 right-0', gradient: 'linear-gradient(225deg, rgba(0,245,255,0.12) 0%, transparent 70%)' },
        { position: 'bottom-0 left-0', gradient: 'linear-gradient(45deg, rgba(255,0,255,0.12) 0%, transparent 70%)' },
        { position: 'bottom-0 right-0', gradient: 'linear-gradient(315deg, rgba(138,43,226,0.12) 0%, transparent 70%)' },
      ].map((corner, i) => (
        <motion.div
          key={`corner-${i}`}
          className={`absolute ${corner.position} w-96 h-96`}
          style={{
            background: corner.gradient,
          }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 5,
            delay: i * 1.25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
