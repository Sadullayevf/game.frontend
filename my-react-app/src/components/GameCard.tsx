import React, { useState } from 'react'
import { Game } from '../types'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import FavoriteHeart from './FavoriteHeart'

interface Props {
  game: Game
}

const GameCard: React.FC<Props> = ({ game }) => {
  const [hover, setHover] = useState(false)

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      className="relative rounded-lg overflow-hidden card-gradient border border-neutral-800"
    >
      <Link to={`/game/${game.id}`}>
        <img src={game.thumbnail} alt={game.title} loading="lazy" className="w-full h-40 object-cover" />
      </Link>

      <div className="p-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg">{game.title}</h3>
            <div className="text-xs text-gray-400">{game.category}</div>
          </div>
          <div className="flex flex-col items-end">
            <div className="text-sm text-neon">{game.rating.toFixed(1)}</div>
            <FavoriteHeart id={game.id} />
          </div>
        </div>

        <div className="mt-3 flex gap-2">
          <Link
            to={`/game/${game.id}`}
            className="ml-auto inline-flex items-center gap-2 px-3 py-1 rounded bg-neon/7 text-sm text-neon hover:brightness-110"
          >
            Play
          </Link>
        </div>
      </div>

      {hover && <div className="absolute inset-0 pointer-events-none ring-1 ring-neon/10" />}
    </motion.div>
  )
}

export default GameCard
import { motion } from "framer-motion";

interface Props {
  title: string;
  image: string;
  rating: number;
}

const GameCard: React.FC<Props> = ({ title, image, rating }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-cyan-400/40 transition"
    >
      <img src={image} alt={title} className="w-full h-48 object-cover" />

      <div className="p-4">
        <h3 className="text-white text-lg font-semibold">{title}</h3>
        <p className="text-gray-400 text-sm">⭐ {rating}</p>

        <button className="mt-3 w-full py-2 bg-cyan-400 text-black font-bold rounded-lg">
          PLAY NOW
        </button>
      </div>
    </motion.div>
  );
};

export default GameCard;
