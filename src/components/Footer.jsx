import React from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaFacebookF, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";

const navLinks = [
  { name: 'Beranda', href: '#home' },
  { name: 'Tentang Kami', href: '#about' },
  { name: 'Produk', href: '#product' },
  { name: 'Partner', href: '#partners' },
  { name: 'Kontak', href: '#contact' },
];

const Footer = () => {
  return (
    <footer id="contact" className="bg-gradient-to-b from-white to-gray-50 w-full border-t border-gray-200 px-6 md:px-20 py-12 text-gray-700">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Left Section: Logo + Info */}
          <motion.div
            className="flex flex-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-16 h-16 flex items-center justify-center">
                <img src="/light.png" alt="Logo Al Bahrain" className="w-full h-full object-contain" />
              </div>
              <h3 className="text-xl font-bold text-emerald-700">
                Al Bahrain
              </h3>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              Menyediakan produk berkualitas tinggi untuk kebutuhan Anda.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/albahrainmaktabah/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-emerald-700 text-gray-600 hover:text-white transition-all duration-300 transform hover:scale-110"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-emerald-700 text-gray-600 hover:text-white transition-all duration-300 transform hover:scale-110"
              >
                <FaFacebookF size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-emerald-700 text-gray-600 hover:text-white transition-all duration-300 transform hover:scale-110"
              >
                <FaTiktok size={18} />
              </a>
            </div>
          </motion.div>

          {/* Middle Section: Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-gray-800 mb-4">
              Navigasi
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-emerald-700 hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Section: Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-gray-800 mb-4">
              Hubungi Kami
            </h4>

            {/* Address */}
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-emerald-50 flex-shrink-0">
                <IoLocationSharp className="text-emerald-700" size={18} />
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Jl. Fatahillah II BLK Masjid Fatahillah No.66, Tanah Baru, Kecamatan Beji, Kota Depok, Jawa Barat 16426
              </p>
            </div>

            {/* WhatsApp */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-emerald-50 flex-shrink-0">
                <FaWhatsapp className="text-emerald-700" size={18} />
              </div>
              <a
                href="https://wa.me/6285762597943"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-600 hover:text-emerald-700 transition-colors duration-300"
              >
                +62 857 6259 7943
              </a>
            </div>
          </motion.div>
        </div>

        {/* Divider Line */}
        <div className="border-t border-gray-200 mb-6"></div>

        {/* Bottom Text */}
        <motion.p
          className="text-center text-sm text-gray-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          © {new Date().getFullYear()} Al Bahrain. All rights reserved.
        </motion.p>
      </div>
    </footer>
  );
};

export default Footer;
