import React from 'react'
import { motion } from 'framer-motion'

const Hero: React.FC = () => {
  return (
    <section className="h-screen flex items-center justify-center bg-black">
      <div className="max-w-4xl text-center px-6">
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-extrabold neon-text leading-tight"
        >
          Play Free <span className="text-white">Online</span> Games
        </motion.h1>

        <motion.p className="mt-4 text-gray-300" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          A premium collection of free-to-play browser games with smooth animations and a dark, neon theme.
        </motion.p>

        <motion.div className="mt-8 flex justify-center gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <a href="#" className="px-6 py-3 rounded bg-neon text-black font-semibold shadow-neon">Explore Games</a>
          <a href="#" className="px-6 py-3 rounded border border-neutral-800 text-gray-300">How it works</a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="h-[80vh] flex flex-col justify-center items-center text-center bg-gradient-to-b from-black to-gray-900">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-bold text-white mb-6"
      >
        Play Free Games Instantly
      </motion.h1>

      <p className="text-gray-400 max-w-xl mb-8">
        No download. No limits. Just pure gaming experience.
      </p>

      <motion.button
        whileHover={{ scale: 1.1 }}
        className="px-8 py-4 bg-cyan-400 text-black font-bold rounded-xl"
      >
        START PLAYING
      </motion.button>
    </section>
  );
};

export default Hero;
