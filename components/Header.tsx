"use client";

import Link from "next/link";
import { useState } from "react";
import { FiSearch, FiMenu } from "react-icons/fi";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-30 border-b border-white/20 mt-5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between 
                      bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl transition-all">
        
        {/* لوگو */}
        <div className="text-green-400 font-extrabold text-2xl tracking-widest">
          پرتو
        </div>

        {/* منو دسکتاپ */}
        <nav className="hidden md:flex space-x-9 space-x-reverse text-white font-medium">
          <Link href="/" className="hover:text-green-400 transition-all duration-300">
            صفحه اصلی
          </Link>
          <Link href="/services" className="hover:text-green-400 transition-all duration-300">
            خدمات
          </Link>
          <Link href="/product" className="hover:text-green-400 ml-2 transition-all duration-300">
            محصولات
          </Link>
          <Link href="/about" className="hover:text-green-400 transition-all duration mr-10">
            درباره ما
          </Link>
        </nav>

        {/* جستجو */}
        <div className="hidden md:flex items-center bg-white/20 backdrop-blur-md rounded-xl px-3 py-1.5">
          <FiSearch className="text-white mr-2" />
          <input
            type="text"
            placeholder="جستجو..."
            className="bg-transparent placeholder-white/70 text-white focus:outline-none w-40"
          />
        </div>

        {/* دکمه تماس */}
        <Link
          href="/contact"
          className="ml-4 px-5 py-2 rounded-xl bg-green-500/80 text-black font-semibold 
                     shadow-md hover:shadow-green-500/50 hover:bg-green-400 transition-all duration-300"
        >
          تماس با ما
        </Link>

        {/* منو موبایل */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-2xl ml-3"
        >
          <FiMenu />
        </button>
      </div>

      {/* منو موبایل */}
      {menuOpen && (
        <div className="md:hidden mt-2 bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg py-4 px-6 space-y-3 text-white font-medium transition-all">
          <Link href="/" className="block hover:text-green-400 transition-all duration-300">
            صفحه اصلی
          </Link>
          <Link href="/services" className="block hover:text-green-400 transition-all duration-300">
            خدمات
          </Link>
          <Link href="/product" className="block hover:text-green-400 transition-all duration-300">
            محصولات
          </Link>
          <Link href="/about" className="block hover:text-green-400 transition-all duration-300">
            درباره ما
          </Link>
          <Link
            href="/contact"
            className="block mt-2 px-4 py-2 rounded-xl bg-green-500/80 text-black font-semibold 
                       shadow-md hover:shadow-green-500/50 hover:bg-green-400 transition-all duration-300"
          >
            تماس با ما
          </Link>
        </div>
      )}
    </header>
  );
}
