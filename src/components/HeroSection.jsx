import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section
  id="home"
  className="relative flex flex-col items-center justify-center min-h-screen
  pt-[70px] pb-16 md:pt-[140px] md:pb-20 overflow-hidden bg-gradient-to-r from-white via-lime-200/60 to-yellow-200/60"
>


      {/* Container Utama Konten Hero */}
      <div
        className="relative z-10 pt-10 flex flex-col-reverse md:flex-row items-center justify-center
        w-full max-w-6xl px-6 md:px-20"
      >
        {/* Konten Kiri (Teks) */}
        <div className="flex-1 text-center md:text-left mt-10 md:mt-0 md:pr-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-700 text-lg md:text-xl font-medium mb-2"
          >
            Selamat Datang di
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-lime-400 to-yellow-400 bg-clip-text text-transparent mb-4"
          >
            AL BAHRAIN
          </motion.h1>
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: '80px', opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-20 h-1 bg-gradient-to-r from-lime-400 to-yellow-400 mb-6 rounded-full mx-auto md:mx-0"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-gray-600 text-base md:text-lg mb-8 max-w-md mx-auto md:mx-0"
          >
            Menyediakan produk herbah dan buku Islami berkualitas tinggi untuk kebutuhan Anda.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-lime-400 to-yellow-400 hover:shadow-lg hover:bg-emerald-700 text-white font-semibold py-2 px-5 rounded-sm transition duration-300"
          >
            <span>Lihat selengkapnya</span>
          </motion.button>
        </div>

        {/* Konten Kanan (Gambar Hero) */}
        <div className="flex-1 w-full flex justify-center items-center relative">
          <motion.img
            src="/light.png"
            alt="Hero Image"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
            className="w-[250px] md:w-full max-w-md h-auto rounded-sm"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
