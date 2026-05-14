import React, { useMemo, useState } from 'react'
import Hero from '../components/Hero'
import GamesSection from '../components/GamesSection'
import FeaturedGames from '../components/FeaturedGames'
import Categories from '../components/Categories'
import SearchBar from '../components/SearchBar'
import { games } from '../data/games'

const Home: React.FC = () => {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const categories = useMemo(() => {
    const set = new Set(games.map((g) => g.category))
    return Array.from(set)
  }, [])

  return (
    <main>
      <Hero />
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <SearchBar value={query} onChange={setQuery} />
          <Categories
            categories={categories}
            active={activeCategory}
            onChange={setActiveCategory}
          />
        </div>

        <FeaturedGames games={games.slice(0, 3)} />

        <GamesSection
          games={games}
          query={query}
          category={activeCategory}
        />
      </section>
    </main>
  )
}

export default Home
