import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HeroText from "../components/HeroText";
import SocialIcons from "../components/socialIcons";
import Text from "../components/Text";
import screen from "../assets/screen.webp";
import Services from "../components/Services";

import umutImg from "../assets/umut.png";
import veyselImg from "../assets/veysel.png";
import beyzaImg from "../assets/beyza.png";

const coachImages = [umutImg, veyselImg, beyzaImg];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // 5 saniyede bir değişecek (Daha fazla beklemesi için artırıldı)
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % coachImages.length);
    }, 5000); 
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="w-full bg-white py-8 md:py-1 flex flex-col items-center">
      
      {/* Yüksekliği 80vh'e çıkardık ki PNG'lere daha çok alan kalsın */}
      <div className="w-screen h-[70vh] bg-[#3F0808] relative flex flex-col items-center justify-center mt-15 overflow-hidden">
        
        {/* Arka Plan Görseli */}
        <div className="absolute inset-0 z-0">
         
          <div className="absolute inset-0 bg-black/10" /> 
        </div>

        {/* ANA İÇERİK ALANI */}
        <div className="w-full max-w-7xl z-10 px-6 flex flex-col md:flex-row items-center justify-between h-full">
          
          {/* SOL TARAF: Metin + Sosyal İkonlar */}
          <div className="w-full md:w-1/2 flex flex-col items-start">
            <Text />
            
          
          </div>

          {/* SAĞ TARAF: Hareketli PNG Alanı */}
          <div className="w-full md:w-1/2 flex justify-center items-end h-full relative">
            <AnimatePresence mode="wait">
              <motion.img
                key={coachImages[index]}
                src={coachImages[index]}
                // Animasyonu yavaşlattık (duration: 1.2) ve geliş mesafesini artırdık
                initial={{ opacity: 0, x: 150 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -150 }}
                transition={{ duration: 1.3, ease: "easeInOut" }}
                // scale-110 ve h-[110%] ile görselleri çerçeveden taşacak kadar büyüttük
                className="absolute bottom-0 h-[135%] w-auto object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.6)] scale-110 origin-bottom md:translate-y-33"
              />
            </AnimatePresence>
          </div>
          
          

        </div>
      </div>
      <div className="w-full bg-white">
        <Services />
      </div>
      
    </section>
  );
};

export default Hero;