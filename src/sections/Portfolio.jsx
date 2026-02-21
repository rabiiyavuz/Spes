import React from 'react';
import { motion } from 'framer-motion';

// Assets klasöründeki resimleri import ediyoruz
import umutImg from '../assets/arif.jpeg';
import oguzImg from '../assets/oğuzözkan.jpeg';
import veyselImg from '../assets/veys.jpeg';
import zeynepImg from '../assets/zeynep.jpeg';
import beyzaImg from '../assets/beyz.jpeg';
import Services from "../components/Services";

const coaches = [
  { id: 1, name: 'Arif Umut Yavuz', role: 'YKS Derece Koçu', image: umutImg, university: 'Cerrahpaşa Tıp Fakültesi' },
  { id: 2, name: 'Oğuz Özkan', role: 'YKS Derece Koçu', image: oguzImg, university: 'Cerrahpaşa Tıp Fakültesi' },
  { id: 3, name: 'Veysel Umut Gözyan', role: 'YKS Derece Koçu', image: veyselImg, university: 'İstanbul Tıp Fakültesi' },
  { id: 4, name: 'Zeynep Şahin', role: 'YKS Derece Koçu', image: zeynepImg, university: 'Cerrahpaşa Tıp Fakültesi' },
  { id: 5, name: 'Beyza Şahin', role: 'YKS Derece Koçu', image: beyzaImg, university: 'Cerrahpaşa Tıp Fakültesi' },
];

const Portfolio = () => {
  // Sonsuz döngü için listeyi kopyalıyoruz
  const duplicatedCoaches = [...coaches, ...coaches];

  return (
    <>
      {/* 1. Önce Servisler Bölümü */}
      <div id="koçluk" className="w-full bg-white">
        <Services />
      </div>

      {/* 2. Koç Portfolyosu */}
      <section id="portfolio" className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-6 mb-12">
          <h2 className="text-4xl font-bold text-[#3F0808] text-center mb-4">Koç Kadromuz</h2>
          <p className="text-center text-gray-500 max-w-2xl mx-auto subtext italic">
            Geleceğin doktorlarından, sınav yolculuğunda tam destek.
          </p>
        </div>

        {/* Kaydırma Konteynırı */}
        <div className="relative flex items-center">
          <motion.div
            className="flex gap-8"
            animate={{
              x: ['0%', '-50%'], 
            }}
            transition={{
              duration: 25, 
              ease: 'linear',
              repeat: Infinity,
            }}
            style={{ width: 'fit-content' }}
          >
            {duplicatedCoaches.map((coach, index) => (
              <div 
                key={index} 
                className="w-[280px] md:w-[320px] flex-shrink-0 p-5 rounded-3xl bg-[#FDFDFD] border border-gray-100 shadow-sm transition-all duration-500 hover:shadow-xl group cursor-pointer"
              >
                {/* Resim Alanı */}
                <div className="relative h-80 md:h-[400px] w-full overflow-hidden rounded-2xl mb-6">
                  <img 
                    src={coach.image} 
                    alt={coach.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3F0808]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Bilgi Alanı */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-[#3F0808] mb-1">{coach.name}</h3>
                  <p className="text-[#3F0808]/80 font-bold text-xs mb-2 uppercase tracking-tighter">{coach.role}</p>
                  <div className="inline-block px-3 py-1 rounded-full bg-[#3F0808]/5 text-[#3F0808] text-[10px] font-bold border border-[#3F0808]/10">
                    {coach.university}
                  </div>
                  
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-6 w-full py-3 rounded-xl border border-[#3F0808] text-[#3F0808] font-bold text-xs hover:bg-[#3F0808] hover:text-white transition-all duration-300 uppercase"
                  >
                    Koçunu Tanı
                  </motion.button>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Kenar Yumuşatma Maskeleri */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        </div>
      </section>
    </>
  );
};

export default Portfolio;