import React, { useEffect, useState } from 'react'

const KEY = 'favorites'

const FavoriteHeart: React.FC<{ id: string }> = ({ id }) => {
  const [fav, setFav] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      const arr = raw ? JSON.parse(raw) as string[] : []
      setFav(arr.includes(id))
    } catch {
      setFav(false)
    }
  }, [id])

  const toggle = () => {
    try {
      const raw = localStorage.getItem(KEY)
      const arr = raw ? JSON.parse(raw) as string[] : []
      if (arr.includes(id)) {
        const next = arr.filter((s) => s !== id)
        localStorage.setItem(KEY, JSON.stringify(next))
        setFav(false)
      } else {
        const next = [...arr, id]
        localStorage.setItem(KEY, JSON.stringify(next))
        setFav(true)
      }
    } catch {
      setFav(!fav)
    }
  }

  return (
    <button onClick={toggle} aria-label="favorite" className="text-neon">
      {fav ? '❤️' : '🤍'}
    </button>
  )
}

export default FavoriteHeart
