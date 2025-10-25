"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getLinkClass = (path) => {
    const base = "transition-all duration-300 font-medium relative group";
    return pathname === path
      ? `text-amber-300 ${base}`
      : `text-stone-100 hover:text-lime-300 ${base}`;
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "shadow-2xl bg-gradient-to-r from-stone-900/95 to-green-900/95 backdrop-blur-xl py-3"
          : "shadow-lg bg-gradient-to-r from-stone-500 to-green-900 py-4"
      }`}
      data-testid="main-header"
    >
      <div className="container mx-auto flex justify-between items-center px-5">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center text-2xl font-extrabold tracking-wide text-stone-100 hover:opacity-90 transition-all duration-300 group"
          onClick={closeMenu}
          data-testid="logo-link"
        >
          <div className="bg-gradient-to-br from-stone-100 to-gray-200 rounded-lg p-1 flex items-center shadow-lg group-hover:shadow-lime-400/50 transition-all duration-300 group-hover:scale-110">
            <Image
              src="/Logo Arvo 25.26.png"
              alt="/Logo Arvo 25.26.png"
              width={46}
              height={46}
              className="rounded-md"
            />
          </div>
          <span className="ml-3 bg-gradient-to-r from-amber-300 via-lime-300 to-amber-400 bg-clip-text text-transparent group-hover:from-lime-300 group-hover:to-amber-300 transition-all duration-300">
            Arvolution
          </span>
        </Link>

        {/* Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="text-stone-100 md:hidden focus:outline-none hover:text-lime-300 transition-colors duration-300"
          data-testid="mobile-menu-button"
        >
          <div className="w-7 h-6 flex flex-col justify-between">
            <span
              className={`block h-0.5 w-full bg-current transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-2.5" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-full bg-current transition-all duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-full bg-current transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-2.5" : ""
              }`}
            />
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/" className={getLinkClass("/")} data-testid="nav-home">
            <span>Home</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-lime-400 to-amber-400 group-hover:w-full transition-all duration-300" />
          </Link>
          <Link
            href="/contact"
            className={getLinkClass("/contact")}
            data-testid="nav-contact"
          >
            <span>Contact</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-lime-400 to-amber-400 group-hover:w-full transition-all duration-300" />
          </Link>
          <Link
            href="/register"
            className="px-6 py-2.5 bg-gradient-to-r from-lime-400 to-amber-400 hover:from-lime-300 hover:to-amber-300 text-green-900 font-bold rounded-lg shadow-lg hover:shadow-lime-400/50 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
            data-testid="nav-register"
          >
            Daftar
          </Link>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`md:hidden bg-gradient-to-b from-green-950/98 to-stone-900/98 backdrop-blur-xl border-t border-lime-400/20 shadow-2xl transition-all duration-500 overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        data-testid="mobile-menu"
      >
        <ul className="flex flex-col items-center space-y-6 p-8">
          <li className="w-full text-center animate-slideInLeft">
            <Link
              href="/"
              className={`block py-2 text-lg ${getLinkClass("/")}`}
              onClick={closeMenu}
              data-testid="mobile-nav-home"
            >
              Home
            </Link>
          </li>
          <li className="w-full text-center animate-slideInLeft animation-delay-100">
            <Link
              href="/contact"
              className={`block py-2 text-lg ${getLinkClass("/contact")}`}
              onClick={closeMenu}
              data-testid="mobile-nav-contact"
            >
              Contact
            </Link>
          </li>
          <li className="w-full text-center animate-slideInLeft animation-delay-200">
            <Link
              href="/register"
              className="block w-full bg-gradient-to-r from-lime-400 to-amber-400 hover:from-lime-300 hover:to-amber-300 text-green-900 font-bold px-6 py-3 rounded-lg shadow-lg transition-all duration-300 hover:scale-105"
              onClick={closeMenu}
              data-testid="mobile-nav-register"
            >
              Daftar Sekarang
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;