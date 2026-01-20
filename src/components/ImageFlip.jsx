import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = ["/umut.png", "/veysel.png", "/beyza.png"];

const ImageFlip = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000); // 3 saniyede bir değişir
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[300px] w-[300px] md:h-[450px] md:w-[450px] overflow-hidden flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.img
          key={images[index]}
          src={images[index]}
          initial={{ opacity: 0, x: 50 }} // Sağdan gelir
          animate={{ opacity: 1, x: 0 }}   // Merkeze oturur
          exit={{ opacity: 0, x: -50 }}    // Sola gider
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute h-full w-auto object-contain drop-shadow-2xl"
        />
      </AnimatePresence>
    </div>
  );
};

export default ImageFlip;