//@ts-nocheck
'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaSearch, FaUserCircle, FaHeart, FaHome, FaFilm, FaTv, FaBroadcastTower } from 'react-icons/fa';

const NavBar = () => {
  const [inputSearch, setInputSearch] = useState('');
  const router = useRouter();

  function handleSearch(e) {
    e.preventDefault();
    if (inputSearch.trim()) {
      router.push('/search?movie=' + encodeURIComponent(inputSearch));
      setInputSearch('');
    }
  }

  return (
    <nav className="w-full h-[80px] bg-gradient-to-r from-[#0f171e] via-[#1a1a1a] to-[#0f171e] shadow-lg flex items-center justify-between px-8 sticky top-0 z-50">
      {/* Logo & Brand */}
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2">

          <span className="text-2xl font-extrabold text-cyan-400 tracking-wide">Prime Video</span>
        </Link>
        {/* Navigation Links */}
        <ul className="flex items-center gap-7 text-lg font-medium">
          <li>
            <Link href="/" className="flex items-center gap-1 hover:text-cyan-400 transition">
              <FaHome /> Home
            </Link>
          </li>
          <li>
            <Link href="/favorite" className="flex items-center gap-1 hover:text-cyan-400 transition">
              <FaHeart /> Favorites
            </Link>
          </li>


       
        </ul>
      </div>
      {/* Search & Account */}
      <div className="flex items-center gap-4">
        <form onSubmit={handleSearch} className="flex items-center bg-[#222] rounded-full px-3 py-1 border border-cyan-700 focus-within:ring-2 ring-cyan-400">
          <input
            type="text"
            placeholder="Search movies, shows..."
            className="bg-transparent outline-none text-white px-2 py-1 w-[180px] md:w-[250px] placeholder-gray-400"
            value={inputSearch}
            onChange={(e) => setInputSearch(e.target.value)}
          />
          <button
            type="submit"
            className="text-cyan-400 hover:text-cyan-300 p-2"
            aria-label="Search"
          >
            <FaSearch size={18} />
          </button>
        </form>
        <Link
          href="/account"
          className="flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-[#0f171e] px-4 py-2 rounded-full font-semibold transition"
        >
          <FaUserCircle size={22} /> Account
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;
