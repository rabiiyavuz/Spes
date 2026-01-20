import { FlipWords } from "./FlipWords"
import { motion } from "framer-motion";
const words=["Geleceği", "Potansiyeli", "Başarıyı"];
const variants = {
      hidden :{opacity:0 , x:-50},
      visible : {opacity:1 , x:0},

}
const HeroText = () => {
  return (
    <div className="z-10 mt-20 text-center md:mt-50 md:text-left rounded-3xl bg-clip-text  py-6">
      {/* Desktop View */}
      <div className="flex-col hidden md:flex c-space">
            <motion.h1 
            className="text-4xl font-medium text-white"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{delay:1 }}
            > Biz <span className="text-[#c3111a]">Spes Koçluk</span></motion.h1>
            <div className="flex flex-col items-start">
                  <motion.p className="text-5xl font-medium text-stone-100"
                  variants={variants}
                  initial="hidden"
                  animate="visible"
                  transition={{delay:1.2}}
                  >Modern Çözümlerle <br/>Birlikte </motion.p>
                  <motion.div
                  variants={variants}
                  initial="hidden"
                  animate="visible"
                  transition={{delay:1.5}}
                  >
                  <FlipWords
                              words={words} 
                              className="font-black text-white text-8xl"/>
                              </motion.div>
                  <motion.p className="text-4xl font-medium text-neutral-300"
                  variants={variants}
                  initial="hidden"
                  animate="visible"
                  transition={{delay:1.8}}
                  >İnşa Ediyoruz</motion.p>
            </div>  
            
      </div>
      {/* Mobile View */}
      <div className="flex flex-col space-y-6 md:hidden">
            <motion.p className="text-4xl font-medium"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{delay:1 }}
            >Hi,I'm Rabia YAVUZ </motion.p>
            <div>
            <motion.p className="text-5xl font-black text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{delay:1.2}}
            >Building
            </motion.p>
            <motion.div 
                  variants={variants}
                  initial="hidden"
                  animate="visible"
                  transition={{delay:1.5}}><FlipWords
            words={words}
            className="font-black text-white text-8xl"
            /></motion.div>
            <motion.p className="text-4xl font-black text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{delay:1.8}}
            >Web Applications</motion.p>

            </div>
            
      </div>
</div>
  )
  
}

export default HeroText
