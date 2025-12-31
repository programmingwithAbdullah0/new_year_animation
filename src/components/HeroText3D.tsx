'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function HeroText3D() {
  const text = "ANOTHER YEAR FADES AWAY";
  const year = "2026";

  const letterVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.8,
        ease: "easeOut" as const,
      },
    }),
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-start gap-3 px-4 pt-20 md:pt-24 min-h-screen">
      {/* Profile Picture - TOP POSITION */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="relative mt-6 md:mt-8"
      >
        {/* Simple outer glow */}
        <div
          className="absolute -inset-5 rounded-full blur-xl"
          style={{
            background: 'radial-gradient(circle, rgba(255,215,0,0.4) 0%, rgba(0,245,255,0.2) 50%, transparent 70%)',
          }}
        />

        {/* Clean border frame */}
        <div className="relative">
          <div
            className="absolute -inset-2 rounded-full"
            style={{
              background: 'linear-gradient(135deg, #ffd700, #00f5ff, #ff00ff, #ffd700)',
            }}
          />

          {/* Main picture - BIGGER SIZE */}
          <div className="relative w-44 h-44 md:w-52 md:h-52 lg:w-60 lg:h-60 rounded-full overflow-hidden border-4 border-white shadow-[0_0_40px_rgba(255,215,0,0.8)] mt-6">
            <Image
              src="/aa.png"
              alt="Programming with Abdullah"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </motion.div>

      {/* Main hero text - ANOTHER YEAR FADES AWAY */}
      <div className="flex flex-wrap justify-center gap-1 md:gap-2 mt-2">
        {text.split('').map((char, i) => (
          <motion.div
            key={i}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={letterVariants}
            className="relative"
          >
            <motion.span
              className="text-3d block text-3xl md:text-5xl lg:text-7xl font-black text-white select-none tracking-tight"
              style={{
                textShadow: `
                  0 0 30px rgba(255, 255, 255, 0.9),
                  0 0 60px #ffd700,
                  0 0 90px #ffd700,
                  0 0 120px #ff00ff,
                  3px 3px 0 rgba(255, 215, 0, 0.7),
                  6px 6px 0 rgba(138, 43, 226, 0.6),
                  9px 9px 0 rgba(255, 0, 255, 0.5),
                  2px 2px 20px rgba(255, 255, 255, 0.8)
                `,
                filter: 'drop-shadow(0 0 40px rgba(255, 215, 0, 0.9))',
                WebkitTextStroke: '1.5px rgba(255, 215, 0, 0.4)',
              }}
              animate={{
                scale: [1, 1.03, 1],
                textShadow: [
                  `0 0 30px rgba(255, 255, 255, 0.9), 0 0 60px #ffd700, 0 0 90px #ffd700, 0 0 120px #ff00ff, 3px 3px 0 rgba(255, 215, 0, 0.7), 6px 6px 0 rgba(138, 43, 226, 0.6), 9px 9px 0 rgba(255, 0, 255, 0.5), 2px 2px 20px rgba(255, 255, 255, 0.8)`,
                  `0 0 40px rgba(255, 255, 255, 1), 0 0 70px #ff00ff, 0 0 100px #ff00ff, 0 0 130px #ffd700, 3px 3px 0 rgba(255, 0, 255, 0.7), 6px 6px 0 rgba(138, 43, 226, 0.6), 9px 9px 0 rgba(255, 215, 0, 0.5), 2px 2px 20px rgba(255, 255, 255, 0.9)`,
                  `0 0 30px rgba(255, 255, 255, 0.9), 0 0 60px #ffd700, 0 0 90px #ffd700, 0 0 120px #ff00ff, 3px 3px 0 rgba(255, 215, 0, 0.7), 6px 6px 0 rgba(138, 43, 226, 0.6), 9px 9px 0 rgba(255, 0, 255, 0.5), 2px 2px 20px rgba(255, 255, 255, 0.8)`,
                ],
              }}
              transition={{
                scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
                textShadow: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>

            {/* Elegant scanline effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-transparent via-white/15 to-transparent"
              animate={{
                y: ['-100%', '200%'],
              }}
              transition={{
                duration: 2.5,
                delay: i * 0.1,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                mixBlendMode: 'overlay',
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Year display - 2026 */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 1, type: "spring" }}
        className="relative mt-2"
      >
        {/* Decorative line above year */}
        <motion.div
          className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"
          animate={{
            scaleX: [0.8, 1.2, 0.8],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="text-5xl md:text-7xl lg:text-9xl font-black text-white"
          style={{
            textShadow: `
              0 0 40px rgba(255, 255, 255, 1),
              0 0 80px #ffd700,
              0 0 120px #ffd700,
              0 0 160px #ff00ff,
              5px 5px 0 rgba(255, 215, 0, 0.8),
              10px 10px 0 rgba(255, 0, 255, 0.6),
              15px 15px 0 rgba(138, 43, 226, 0.5),
              3px 3px 30px rgba(255, 255, 255, 0.9)
            `,
            filter: 'drop-shadow(0 0 60px rgba(255, 215, 0, 1))',
            WebkitTextStroke: '2.5px rgba(255, 215, 0, 0.6)',
            letterSpacing: '0.1em',
          }}
          animate={{
            scale: [1, 1.06, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {year}
        </motion.div>

        {/* Decorative line below year */}
        <motion.div
          className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
          animate={{
            scaleX: [0.8, 1.2, 0.8],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            delay: 1,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Majestic glow effect */}
        <motion.div
          className="absolute inset-0 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(255,215,0,0.6) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Elegant spark trail followers */}
      {[
        { x: [120, -80, 150], y: [100, -50, 80], color: '#ffd700' },
        { x: [-150, 90, -120], y: [-80, 120, -90], color: '#00f5ff' },
        { x: [80, -140, 100], y: [-100, 70, -80], color: '#ffd700' },
        { x: [-100, 160, -90], y: [90, -110, 100], color: '#00f5ff' },
        { x: [140, -70, 130], y: [-70, 130, -60], color: '#ffd700' },
        { x: [-120, 110, -140], y: [110, -90, 120], color: '#00f5ff' },
      ].map((spark, i) => (
        <motion.div
          key={`spark-${i}`}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: spark.color,
            boxShadow: `0 0 15px ${spark.color}`,
          }}
          animate={{
            x: spark.x,
            y: spark.y,
            opacity: [0, 1, 0],
            scale: [0, 1.2, 0],
          }}
          transition={{
            duration: 3.5,
            delay: i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
