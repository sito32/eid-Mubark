/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Heart, Moon, Star } from 'lucide-react';

const CornerImage = ({ className, mirrored = false }: { className?: string; mirrored?: boolean }) => (
  <motion.div 
    className={`absolute w-72 h-72 md:w-[64rem] md:h-[64rem] z-0 pointer-events-none ${className}`}
    animate={{ 
      scale: [1, 1.1, 1],
      rotate: mirrored ? [0, -8, 8, 0] : [0, 8, -8, 0]
    }}
    transition={{ 
      duration: 10, 
      repeat: Infinity, 
      ease: "easeInOut" 
    }}
  >
    <img 
      src="/40160541_23_maret_12 copy.png" 
      alt="Decorative corner" 
      className={`w-full h-full object-contain ${mirrored ? 'scale-x-[-1] scale-y-[-1]' : ''}`}
      referrerPolicy="no-referrer"
    />
  </motion.div>
);

const FloatingStar = ({ delay = 0, style }: { delay?: number; style?: React.CSSProperties; key?: React.Key }) => (
  <motion.div
    className="absolute text-gold/40"
    style={style}
    animate={{ 
      y: [0, -40, 0],
      opacity: [0.1, 0.5, 0.1],
      scale: [0.7, 1.3, 0.7]
    }}
    transition={{ 
      duration: 6 + Math.random() * 4, 
      repeat: Infinity, 
      delay,
      ease: "easeInOut" 
    }}
  >
    <Star className="w-4 h-4 fill-current" />
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-card-bg">
      {/* Background Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(25)].map((_, i) => (
          <FloatingStar 
            key={i} 
            delay={i * 0.3} 
            style={{ 
              left: `${Math.random() * 100}%`, 
              top: `${Math.random() * 100}%` 
            }}
          />
        ))}
      </div>

      {/* Main Card Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ 
          opacity: 1, 
          scale: 1, 
          y: 0,
          rotate: [0, 0.8, -0.8, 0]
        }}
        transition={{ 
          opacity: { duration: 1.5 },
          scale: { duration: 1.5 },
          y: { duration: 1.5 },
          rotate: { duration: 12, repeat: Infinity, ease: "easeInOut" }
        }}
        className="relative w-full max-w-5xl md:aspect-[16/10] bg-card-bg rounded-2xl shadow-[0_50px_120px_rgba(0,0,0,0.7)] border-4 border-gold/20 overflow-hidden flex flex-col items-center justify-center p-6 sm:p-8 md:p-16 min-h-[600px] md:min-h-0"
      >
        {/* Corner Images */}
        <CornerImage className="-top-12 -left-12 md:-top-24 md:-left-24" />
        <CornerImage className="-bottom-12 -right-12 md:-bottom-24 md:-right-24" mirrored />

        {/* Inner Border Decoration */}
        <div className="absolute inset-4 border border-gold/10 rounded-xl pointer-events-none" />
        <div className="absolute inset-8 border border-gold/5 rounded-lg pointer-events-none" />

        {/* Content */}
        <div className="relative z-20 flex flex-col items-center text-center space-y-8 md:space-y-10">
          {/* Animated Moon/Star Icon */}
          <motion.div 
            animate={{ 
              rotate: [0, 15, -15, 0],
              scale: [1, 1.1, 0.95, 1],
              x: [0, 8, -8, 0],
              y: [0, -8, 8, 0],
              filter: [
                'drop-shadow(0 0 30px rgba(229,199,107,0.5))',
                'drop-shadow(0 0 50px rgba(229,199,107,0.8))',
                'drop-shadow(0 0 30px rgba(229,199,107,0.5))'
              ]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10"
          >
            <Moon className="w-16 h-16 sm:w-24 sm:h-24 md:w-36 md:h-36 text-gold fill-gold drop-shadow-[0_0_40px_rgba(229,199,107,0.6)]" />
            <Star className="absolute -top-1 -right-1 w-6 h-6 sm:w-10 sm:h-10 text-gold fill-gold animate-twinkle" />
            <Star className="absolute bottom-1 -left-2 w-4 h-4 sm:w-6 sm:h-6 text-gold/60 fill-gold/60 animate-twinkle" style={{ animationDelay: '1s' }} />
          </motion.div>

          {/* Main Greeting */}
          <div className="space-y-1 sm:space-y-2 z-10">
            <motion.h1 
              className="text-4xl sm:text-6xl md:text-[10rem] font-romantic text-gold tracking-tight leading-none text-shimmer"
            >
              Eid Mubarak
            </motion.h1>
            <p className="text-lg sm:text-2xl md:text-5xl font-fancy text-cream/90">
              My Dearest Jannat
            </p>
          </div>

          {/* Message */}
          <div className="max-w-2xl space-y-4 sm:space-y-6 font-angelia text-xl sm:text-2xl md:text-5xl text-cream/80 leading-relaxed px-4 z-10">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              Wishing you a joyful Eid filled with immense happiness, 
              endless love, and countless blessings.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="font-romantic text-2xl sm:text-4xl md:text-6xl text-gold"
            >
              You are my most precious gift.
            </motion.p>
          </div>

          {/* Hearts Decoration */}
          <div className="flex gap-6 pt-4">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  scale: [1, 1.4, 1],
                  opacity: [0.3, 1, 0.3],
                  y: [0, -15, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  delay: i * 0.6 
                }}
              >
                <Heart className="w-10 h-10 text-gold fill-gold" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Subtle Glow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
        <div className="absolute inset-0 noise-bg opacity-[0.04] pointer-events-none" />
      </motion.div>
    </div>
  );
}

