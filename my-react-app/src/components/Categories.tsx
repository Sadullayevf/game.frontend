import React from 'react'

interface Props {
  categories: string[]
  active?: string | null
  onChange: (c: string | null) => void
}

const Categories: React.FC<Props> = ({ categories, active, onChange }) => {
  return (
    <div className="flex gap-2 items-center">
      <button onClick={() => onChange(null)} className={`px-3 py-1 rounded text-sm ${!active ? 'bg-neon/8 text-neon' : 'text-gray-300'}`}>
        All
      </button>
      {categories.map((c) => (
        <button
          key={c}
          onClick={() => onChange(c)}
          className={`px-3 py-1 rounded text-sm ${active === c ? 'bg-neon/8 text-neon' : 'text-gray-300'}`}
        >
          {c}
        </button>
      ))}
    </div>
  )
}

export default Categories
const Categories = () => {
  const categories = ["Action", "Racing", "Horror", "Sports", "Multiplayer"];

  return (
    <section className="bg-gray-950 px-8 py-16">
      <h2 className="text-3xl font-bold text-white mb-8">
        Categories
      </h2>

      <div className="grid md:grid-cols-5 gap-6">
        {categories.map((cat) => (
          <div
            key={cat}
            className="bg-gray-800 text-white py-6 text-center rounded-xl hover:bg-cyan-400 hover:text-black transition cursor-pointer"
          >
            {cat}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
