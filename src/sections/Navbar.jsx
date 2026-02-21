import React, { useState } from 'react'
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from "@mui/icons-material/Close";
import { motion } from "framer-motion";
import spes from "../assets/spes.png";
import SocialIcons from "../components/socialIcons"; // Importu buraya aldım

function Navigation() {
  return (
    <ul className="nav-ul flex flex-col sm:flex-row items-center w-full gap-4 sm:gap-0">
      
      {/* 1. GRUP: ORTADA DURAN LİNKLER */}
      {/* sm:mx-auto sayesinde bu grup masaüstünde tam ortaya yerleşir */}
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-10 sm:mx-auto">
        <li className="nav-li">
          <a className="nav-link text-base font-bold text-[#3F0808]" href="#koçluk">
            Koçluk
          </a>
        </li>
        <li className="nav-li">
          <a className="nav-link text-base font-bold text-[#3F0808]" href="#koçluk">
            YKS 2026
          </a>
        </li>
        <li className="nav-li">
          <a className="nav-link text-base font-bold text-[#3F0808]" href="#koçluk">
            LGS 2026
          </a>
        </li>
      </div>

      {/* 2. GRUP: SAĞDA DURAN BUTONLAR */}
      {/* gap-3 ile aralarındaki boşluğu azalttık */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <li className="nav-li">
          <button className="group relative px-6 py-2 rounded-full border border-[#3F0808] overflow-hidden transition-all duration-300">
            <span className="relative z-10 text-xs font-bold text-[#3F0808] group-hover:text-white transition-colors duration-300 uppercase">
              Giriş Yap
            </span>
            <div className="absolute inset-0 bg-[#3F0808] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </li>
        <li className="nav-li">
          <button className="group relative px-6 py-2 rounded-full border border-[#3F0808] overflow-hidden transition-all duration-300">
            <span className="relative z-10 text-xs font-bold text-[#3F0808] group-hover:text-white transition-colors duration-300 uppercase">
              Satın Al
            </span>
            <div className="absolute inset-0 bg-[#3F0808] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </li>
      </div>
    </ul>
  );
}

const Navbar = () => {

      const [isOpen ,setIsOpen] = useState(false);
  return (
    <div className='fixed inset-x-0 z-20 w-full bg-white py-4 shadow-sm'>
      <div className='mx-auto c-space max-w-7xl px-6'>
            <div className='flex items-center justify-between py-2 sm:py-0'>
                  <a 
                  href='/'
                  className='transition-colors'>
                        <img src={spes} alt="Logo" className="h-12 w-auto" />
                  </a>
                  <button onClick={() => setIsOpen(!isOpen)}
                  className="flex cursor-pointer text-[#3F0808] hover:text-black focus:outline-none sm:hidden">
                        {
                        isOpen 
                        ? <CloseIcon className='w-6 h-6'/>
                        : <MenuIcon className='w-6 h-6'/>}
                  </button>  
                  <nav className="hidden sm:flex items-center flex-1">
                        <Navigation />
                  </nav>
            </div> 
      </div>
      
      {isOpen && (
      <motion.div
          className="fixed inset-0 h-screen w-full bg-white sm:hidden flex flex-col items-center justify-center"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <nav className='flex flex-col items-center gap-8 w-full'>
            <Navigation />
            <div className="mt-4">
              <SocialIcons />
            </div>
          </nav>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;