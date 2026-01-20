import React from 'react'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import About from './sections/About';
import Portfolio from './sections/Portfolio';
import socialIcons from './components/socialIcons';

const App = () => {
  return (
    <>
    <socialIcons />

    <div className='container mx-auto max-w-7xl'>
      

      <Navbar />
      <Hero />
      <About />
      <Portfolio />
      {/* projects */}
      {/* eperience */}
      {/* testimonial */}
      {/* contact */}
      {/* footer */}

      
    </div>
    </>
  )
}

export default App
