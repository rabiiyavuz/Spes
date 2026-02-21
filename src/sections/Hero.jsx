import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HeroText from "../components/HeroText";
import SocialIcons from "../components/socialIcons";
import Text from "../components/Text";
import Services from "../components/Services";

import umutImg from "../assets/umut.png";
import veyselImg from "../assets/veysel.png";
import beyzaImg from "../assets/beyza.png";

const coachImages = [umutImg, veyselImg, beyzaImg];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % coachImages.length);
    }, 5000); 
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="w-full bg-white flex flex-col items-center">
      
      {/* KAPSAYICI ALAN: 
          - Mobilde h-[auto] yaparak içeriğin sığmasını sağladık.
          - md:h-[75vh] ile masaüstünde o havalı bordo alanı koruduk.
      */}
      <div className="w-screen min-h-[550px] md:h-[77vh] bg-[#3F0808] relative flex items-center justify-center mt-16 overflow-hidden">
        
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/5" /> 
        </div>

        {/* ANA İÇERİK: Grid yapısı ile metin ve resim alanını ayırdık */}
        <div className="w-full max-w-7xl z-10 px-6 grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
          
          {/* SOL TARAF: Metin 
              Mobilde ortalı, masaüstünde sola yaslı.
          */}
          <div className="flex flex-col justify-center items-center md:items-start pt-12 md:pt-0">
            <Text />
          </div>

          {/* SAĞ TARAF: Hareketli PNG Alanı 
              - items-end kullanarak resimlerin tabana oturmasını sağladık.
          */}
          <div className="relative flex justify-center items-end h-full min-h-[350px] md:min-h-full">
            <AnimatePresence mode="wait">
              <motion.img
                key={coachImages[index]}
                src={coachImages[index]}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 1.3, ease: "easeInOut" }}
                
                /* EKRAN UYUMLU ÖLÇEKLENDİRME:
                   - max-h-[400px]: Mobilde resmin devasa olup yazıyı ezmesini engeller.
                   - md:max-h-none: Masaüstünde kısıtlamayı kaldırır.
                   - md:h-[130%]: Masaüstünde o istediğin taşma efektini verir.
                   - md:translate-y-32: Sadece büyük ekranlarda aşağı kaydırır.
                */
                className="absolute bottom-0 h-auto max-h-[450px] md:max-h-none md:h-[130%] w-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] md:translate-y-32 pointer-events-none"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>

      
      
    </section>
  );
};

export default Hero;