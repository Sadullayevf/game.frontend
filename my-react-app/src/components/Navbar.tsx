import React from 'react'
import { Link } from 'react-router-dom'
import SearchBar from './SearchBar'
import DarkModeToggle from './DarkModeToggle'

const Navbar: React.FC = () => {
  return (
    <header className="w-full border-b border-neutral-900 bg-black/60 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl font-extrabold neon-text">G-Play</Link>
          <nav className="hidden md:flex gap-4 text-sm text-gray-300">
            <Link to="/" className="hover:text-neon">Home</Link>
            <a className="hover:text-neon" href="#">Categories</a>
            <a className="hover:text-neon" href="#">Top</a>
          </nav>
        </div>

        <div className="flex items-center gap-4 flex-1 md:flex-none">
          <div className="flex-1 md:w-80">
            <SearchBar onChange={() => {}} />
          </div>
          <DarkModeToggle />
          <button className="ml-2 px-3 py-1 bg-neon/6 text-neon rounded">Login</button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
import { FaGamepad } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="bg-black text-white flex justify-between items-center px-8 py-4 border-b border-gray-800">
      <div className="flex items-center gap-2 text-xl font-bold text-cyan-400">
        <FaGamepad />
        GameStorm
      </div>

      <ul className="hidden md:flex gap-6 text-gray-300">
        <li className="hover:text-cyan-400 cursor-pointer">Home</li>
        <li className="hover:text-cyan-400 cursor-pointer">Action</li>
        <li className="hover:text-cyan-400 cursor-pointer">Racing</li>
        <li className="hover:text-cyan-400 cursor-pointer">Multiplayer</li>
      </ul>

      <button className="bg-cyan-400 text-black px-4 py-2 rounded-lg font-bold hover:shadow-[0_0_20px_cyan]">
        Login
      </button>
    </nav>
  );
};

export default Navbar;
