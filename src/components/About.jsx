import { section } from 'framer-motion/client'
import React from 'react'

const About = () => {
  return (
    <>
    <section id='about' className='scroll-mt-20 py-0'>

      <div
  className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] bg-cover bg-center"
  style={{
    backgroundImage: "url('/about.jpg')",
  }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-green-900/60 backdrop-brightness-50 z-0"></div>

  {/* Konten Tengah */}
  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 md:px-20 text-center">
    <h1 className="text-2xl md:text-4xl font-medium text-white">Tentang Kami</h1>
    <div className="w-[100px] h-[4px] rounded-full bg-gradient-to-r from-lime-200 to-yellow-200 my-3"></div>

    <p className="text-white text-sm md:text-xl max-w-5xl leading-relaxed mt-4">
      Albahrain merupakan sebuah toko yang berkomitmen menyediakan produk-produk Islami yang bernilai dan bermanfaat bagi umat. Fokus utama kami adalah menghadirkan pilihan herbal alami, kitab-kitab keilmuan terpercaya, serta busana muslim seperti jubah yang mendukung gaya hidup yang sehat dan syar’i. <br className="hidden md:block" />
      Semoga kehadiran Albahrain dapat menjadi wasilah kebaikan bagi banyak orang, dan Allah ﷻ memberkahi setiap langkah dalam perjalanan ini.
    </p>
  </div>
</div>

    </section>
    </>
  )
}

export default About
