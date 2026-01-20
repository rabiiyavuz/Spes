import React from 'react';
import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa";

// 1. Fonksiyon ismini BÜYÜK harf yapıyoruz
const socialIcons = () => {
  const socialLinks = [
    { id: 1, icon: <FaWhatsapp size={22} />, href: "https://wa.me/numaraniz" },
    { id: 2, icon: <FaInstagram size={22} />, href: "https://www.instagram.com/speskocluk/" },
    { id: 3, icon: <FaTiktok size={22} />, href: "https://www.tiktok.com/@speskocluk" },
  ];

  return (
    /* fixed, bottom-10 ve right-10 sınıfları sağ altta sabit tutar */
    <div className="fixed bottom-10 right-10 z-[999] flex flex-col items-center">
      <div className="flex flex-col-reverse -space-y-reverse -space-y-4">
        {socialLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full flex items-center justify-center text-white border-2 border-[#3F0808] shadow-lg transition-all duration-300 hover:-translate-x-2 hover:z-50 bg-[#3F0808]"
          >
            {link.icon}
          </a>
        ))}
      </div>
      <span className="text-[10px] font-bold text-[#3F0808] uppercase tracking-tighter mt-2 bg-white/80 px-2 py-0.5 rounded-md backdrop-blur-sm">
        Bize Ulaşın
      </span>
    </div>
  );
};

// 2. Export ismini de BÜYÜK harf yapıyoruz
export default socialIcons;