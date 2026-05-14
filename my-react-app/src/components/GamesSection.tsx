import React, { useMemo } from 'react'
import { Game } from '../types'
import GameCard from './GameCard'

interface Props {
  games: Game[]
  query?: string
  category?: string | null
}

const GamesSection: React.FC<Props> = ({ games, query = '', category = null }) => {
  const filtered = useMemo(() => {
    return games.filter((g) => {
      const matchesQuery = g.title.toLowerCase().includes(query.toLowerCase())
      const matchesCategory = category ? g.category === category : true
      return matchesQuery && matchesCategory
    })
  }, [games, query, category])

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold mb-4 neon-text">All Games</h2>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((g) => (
          <GameCard key={g.id} game={g} />
        ))}
      </div>
    </section>
  )
}

export default GamesSection
import GameCard from "./GameCard";
import { games } from "../data/games";

const GamesSection = () => {
  return (
    <section className="bg-black px-8 py-16">
      <h2 className="text-3xl font-bold text-white mb-10">
        Popular Games
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {games.map((game) => (
          <GameCard
            key={game.id}
            title={game.title}
            image={game.image}
            rating={game.rating}
          />
        ))}
      </div>
    </section>
  );
};

export default GamesSection;
