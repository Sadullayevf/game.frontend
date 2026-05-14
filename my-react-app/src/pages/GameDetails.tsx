import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { games } from '../data/games'

const GameDetails: React.FC = () => {
  const { id } = useParams()
  const game = games.find((g) => g.id === id)

  if (!game) {
    return (
      <div className="max-w-4xl mx-auto p-8">
        <h2 className="text-2xl neon-text">Game not found</h2>
        <Link to="/" className="text-neon underline mt-4 block">Back home</Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-6 rounded-lg overflow-hidden shadow-neon">
        <img src={game.banner || game.thumbnail} alt={game.title} className="w-full h-64 object-cover" />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold neon-text mb-2">{game.title}</h1>
          <p className="text-sm text-gray-400 mb-4">Category: {game.category} • Rating: {game.rating}</p>
          <p className="text-gray-300 mb-6">{game.description}</p>

          <div className="bg-black rounded-lg p-4 border border-neutral-800">
            <h3 className="text-xl mb-2">Play</h3>
            <div className="aspect-video bg-neutral-900 rounded overflow-hidden">
              {game.iframe ? (
                <iframe src={game.iframe} title={game.title} className="w-full h-full" />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">No embed available</div>
              )}
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="p-4 bg-neutral-900 rounded">Related / ads</div>
          <Link to="/" className="block text-sm text-neon">Back to games</Link>
        </aside>
      </div>
    </div>
  )
}

export default GameDetails
