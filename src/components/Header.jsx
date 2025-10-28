import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoMenu, IoClose } from 'react-icons/io5';

const navItems = [
  { name: 'Beranda', href: '#home' },
  { name: 'Tentang Kami', href: '#about' },
  { name: 'Produk', href: '#product' },
  { name: 'Partner', href: '#partners' },
  { name: 'Kontak', href: '#contact' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        isScrolled ? 'bg-white/70 backdrop-blur-md shadow-sm' : 'bg-white'
      } px-6 md:px-20 py-1`}
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
        >
          <div className=" text-emerald-700 font-bold text-xl rounded-lg w-20 h-20 flex items-center justify-center">
            <img src="/light.png" alt="Logo Al Bahrain" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-emerald-700">
              Al Bahrain
            </h3>
          </div>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
              className="relative text-emerald-700 after:rounded-full font-medium after:block after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[4px] after:bg-gradient-to-l after:from-lime-400 after:to-emerald-600 after:transition-all after:duration-300 hover:after:w-full after:content-['']"
            >
              {item.name}
            </motion.a>
          ))}
        </nav>

        {/* Desktop Button */}
        <motion.div
          className="hidden md:flex"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <button className="bg-gradient-to-r from-lime-400 to-yellow-400 hover:shadow-lg hover:bg-emerald-700 text-white font-semibold py-2 px-5 rounded-sm transition duration-300">
            <a href="https://wa.me/6285762597943">Hubungi Kami</a>

          </button>
        </motion.div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-emerald-700 text-2xl">
            <AnimatePresence mode="wait" initial={false}>
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.4 }}
                >
                  <IoClose />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.4 }}
                >
                  <IoMenu />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            // Classes for mobile menu container
            // top-[100%] instead of mt-3 for absolute positioning relative to parent (header)
            // bg-white shadow-lg for solid background as per previous discussions
            className="absolute top-[100%] left-0 w-full md:hidden z-40 rounded-b-md bg-white shadow-lg py-4 px-6"
          >
            <ul className="flex flex-col items-center space-y-4"> {/* items-center di ul untuk centering list items */}
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  // text-center pada a tag untuk meratakan teks ke tengah
                  className="block w-full py-2 text-gray-800 text-center hover:text-emerald-700 font-medium transition"
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4 w-full"> {/* w-full untuk tombol agar mengambil lebar penuh */}
                <button className="w-full bg-gradient-to-r from-lime-400 to-yellow-400 text-white py-2 rounded-lg hover:shadow-lg hover:bg-emerald-700 transition">
                  Hubungi Kami
                </button>
              </div>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
