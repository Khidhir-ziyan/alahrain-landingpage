import React from "react";

const Product = () => {
  return (
    <section id="product" className="flex flex-col lg:flex-row items-center justify-between px-6 md:px-20 py-12 gap-10 ">
      {/* Kiri: Gambar dan Judul */}
      <div
        className="relative w-full lg:w-1/2 h-[400px] bg-cover bg-center rounded-lg shadow-md"
        style={{
          backgroundImage: "url('/product.jpg')", // Ganti path gambar
        }}
      >
        <div className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-sm" />
        <div className="absolute z-10 inset-0 flex flex-col items-start justify-center px-6 md:px-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#376A54] mb-2">
            Produk Kami
          </h2>
          <div className="w-[100px] h-[4px] bg-lime-400 rounded-full mb-4"></div>
          <p className="text-[#376A54] font-semibold">
            Kami menyediakan produk berkualitas dalam tiga kategori
          </p>
        </div>
      </div>

      {/* Kanan: Kategori */}
      <div
        className="w-full lg:w-1/2 flex flex-col md:flex-row
       justify-center items-center gap-4"
      >
        {/* Herbal */}
        <div className="group relative bg-gradient-to-t from-lime-400 to-yellow-400 w-full h-[150px] md:h-[400px] flex flex-col items-center justify-center text-gray-400 shadow-sm overflow-hidden rounded-sm transition-all duration-300 hover:shadow-lg hover:scale-105">
          {/* Gambar */}
          <img
            src="/book.jpg" // Ganti dengan path gambar kamu
            alt="Herbal"
            className="absolute top-0 left-0 w-full h-full object-cover opacity-30 group-hover:opacity-90 transition-opacity duration-300"
          />

          {/* Overlay & Konten */}
          <div className="relative z-10 flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold text-white drop-shadow-lg">01</h1>
            <p className="text-gray-700 text-sm font-medium mb-1  px-2 py-1 rounded">
              Herbal dan Kosmetik
            </p>
          </div>
        </div>

        {/* Kitab dan Buku */}
        <div className="group relative bg-gradient-to-t from-gray-100 to-white w-full h-[150px] md:h-[400px] flex flex-col items-center justify-center text-gray-400 shadow-sm overflow-hidden rounded-sm transition-all duration-300 hover:shadow-lg hover:scale-105">
          {/* Gambar */}
          <img
            src="/book.jpg" // Ganti dengan path gambar kamu
            alt="Kitab dan Buku"
            className="absolute top-0 left-0 w-full h-full object-cover opacity-30 group-hover:opacity-90 transition-opacity duration-300"
          />

          {/* Overlay & Konten */}
          <div className="relative z-10 flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold text-white drop-shadow-lg">02</h1>
            <p className="text-gray-700 text-sm font-medium mb-1  px-2 py-1 rounded">
              Kitab dan Buku
            </p>
          </div>
        </div>

        {/* Busana Muslim */}
        {/* <div className="group relative bg-gradient-to-t from-gray-100 to-white w-full h-[150px] md:h-[400px] flex flex-col items-center justify-center text-gray-400 shadow-sm overflow-hidden rounded-sm transition-all duration-300 hover:shadow-lg hover:scale-105"> */}
          {/* Gambar */}
          {/* <img
            src="/book.jpg" // Ganti dengan path gambar kamu
            alt="Kitab dan Buku"
            className="absolute top-0 left-0 w-full h-full object-cover opacity-30 group-hover:opacity-90 transition-opacity duration-300"
          /> */}

          {/* Overlay & Konten */}
          {/* <div className="relative z-10 flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold text-white drop-shadow-lg">03</h1>
            <p className="text-gray-700 text-sm font-medium mb-1  px-2 py-1 rounded">
              Busana Muslim
            </p>
          </div>
        </div> */}


      </div>
    </section>
  );
};

export default Product;
