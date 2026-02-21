import React from 'react'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import About from './sections/About';
import Portfolio from './sections/Portfolio';
import socialIcons from './components/socialIcons';
import Countdown from './components/Countdown';
const App = () => {
  return (
    <>
    <socialIcons />

    <div className='container mx-auto max-w-7xl'>
      

      <Navbar />
      <Hero />
      <Portfolio />
      <Countdown />
      <About />
      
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
