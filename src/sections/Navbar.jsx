import React, { useState } from 'react'
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from "@mui/icons-material/Close";
import { motion } from "framer-motion";
import spes from "../assets/spes.png";
import SocialIcons from "../components/socialIcons"; // Importu buraya aldım

function Navigation(){
      return (
      <ul className='nav-ul flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-10'> 
            <li className='nav-li'>
                  <a className="nav-link font-bold text-[#3F0808]" href="#home">Hakkımızda</a>
            </li>   
            <li className='nav-li'>
                  <a className="nav-link font-bold text-[#3F0808]" href="#about">
Koçlarımız</a>
            </li>
            <li className='nav-li'>
                  <a className="nav-link font-bold text-[#3F0808]" href="#portfolio">Baslayalim</a>
            </li>
            {/* Masaüstünde yan yana ikonlar */}
            
            {/* Giriş Yap Butonu - En Sonda */}
            <li className='nav-li'>
                  <button className="group relative px-6 py-2 rounded-full border border-[#3F0808] overflow-hidden transition-all duration-300">
                        <span className="relative z-10 text-xs font-bold text-[#3F0808] group-hover:text-white transition-colors duration-300 uppercase">
                              Giriş Yap
                        </span>
                        <div className="absolute inset-0 bg-[#3F0808] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </button>
            </li>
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
                  <nav className="hidden sm:flex items-center">
                        <Navigation />
                  </nav>
            </div> 
      </div>
      
      {isOpen && (
      <motion.div
            className="block overflow-hidden text-center sm:hidden bg-white"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ maxHeight: "100vh" }}
            transition={{ duration: 1 }}
          >
            <nav className='pb-5 flex flex-col items-center gap-4'>
                  <Navigation />
                  {/* Mobilde ikonları Navigation altına ayrıca ekliyoruz */}
                  <div className="sm:hidden">
                    <SocialIcons />
                  </div>
            </nav>
      </motion.div>
      )}
    </div>
  );
};

export default Navbar;