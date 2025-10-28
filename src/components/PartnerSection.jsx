import React from "react";
import Marquee from "react-fast-marquee";

const App = () => {
  const partners = [
    "/logo.svg",
    "/logo.svg",
    "/logo.svg",
    "/logo.svg",
    "/logo.svg",
    "/logo.svg",

  ];

  return (
    <section id="partners" className="py-20 bg-white flex flex-col items-center ">
      <h2 className="text-center text-2xl md:text-3xl font-semibold text-[#376A54] mb-8">
        Partner Kami
      </h2>
      <div className="w-[100px] h-[4px] rounded-full bg-gradient-to-r from-lime-200 to-yellow-200 my-3"></div>

      {/* Container dengan padding */}
      <div className="px-6 md:px-20 py-6 md:py-15">
        <Marquee speed={40} gradient={false} pauseOnHover={true}>
          {partners.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Partner ${index + 1}`}
              className="h-20  md:h-40 w-auto object-contain mx-4 grayscale hover:grayscale-0 transition duration-300"
            />
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default App;
