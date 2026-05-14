import React from 'react'
import { Game } from '../types'
import GameCard from './GameCard'

const FeaturedGames: React.FC<{ games: Game[] }> = ({ games }) => {
  return (
    <section className="mb-8">
      <h2 className="text-2xl font-semibold mb-4 neon-text">Featured</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {games.map((g) => (
          <GameCard key={g.id} game={g} />
        ))}
      </div>
    </section>
  )
}

export default FeaturedGames
