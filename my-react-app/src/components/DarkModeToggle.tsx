import React, { useEffect, useState } from 'react'

const DarkModeToggle: React.FC = () => {
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem('theme')
      if (stored) return stored === 'dark'
      return true
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (dark) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {}
  }, [dark])

  return (
    <button onClick={() => setDark((v) => !v)} className="px-2 py-1 rounded border border-neutral-800">
      {dark ? '🌙' : '☀️'}
    </button>
  )
}

export default DarkModeToggle
