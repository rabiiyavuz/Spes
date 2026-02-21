import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Countdown = () => {
  // Sınav tarihlerini buraya giriyoruz (YKS genellikle Haziran ortası, LGS Haziran başı)
  const examDates = {
    yks: new Date('June 21, 2026 10:15:00').getTime(),
    lgs: new Date('June 1, 2026 09:30:00').getTime()
  };

  const calculateTimeLeft = (targetDate) => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) return { gun: 0, saat: 0, dk: 0 };

    return {
      gun: Math.floor(difference / (1000 * 60 * 60 * 24)),
      saat: Math.floor((difference / (1000 * 60 * 60)) % 24),
      dk: Math.floor((difference / 1000 / 60) % 60),
    };
  };

  const [yksTime, setYksTime] = useState(calculateTimeLeft(examDates.yks));
  const [lgsTime, setLgsTime] = useState(calculateTimeLeft(examDates.lgs));

  useEffect(() => {
    const timer = setInterval(() => {
      setYksTime(calculateTimeLeft(examDates.yks));
      setLgsTime(calculateTimeLeft(examDates.lgs));
    }, 60000); // Dakikada bir güncelle
    return () => clearInterval(timer);
  }, []);

  const CountdownBox = ({ title, time, subtitle }) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-[#FDFDFD] border border-gray-100 rounded-3xl p-8 shadow-sm flex flex-col items-center w-full max-w-md group hover:shadow-md transition-all duration-300"
    >
      <h3 className="text-[#3F0808] text-2xl font-bold mb-6 tracking-tight uppercase">{title}</h3>
      <div className="flex gap-4 md:gap-8">
        {[
          { label: 'GÜN', value: time.gun },
          { label: 'SAAT', value: time.saat },
          { label: 'DAKİKA', value: time.dk }
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center">
            <span className="text-4xl md:text-5xl font-black text-[#3F0808] group-hover:scale-110 transition-transform duration-500">
              {item.value}
            </span>
            <span className="text-[10px] font-bold text-gray-400 tracking-widest mt-2">{item.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-8 text-sm text-gray-500 italic font-light">{subtitle}</p>
    </motion.div>
  );

  return (
    <section id="countdown" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#3F0808] mb-4">Sınav Maratonu</h2>
          <div className="w-16 h-1 bg-[#3F0808] mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row justify-center items-center gap-12">
          <CountdownBox 
            title="YKS 2026" 
            time={yksTime} 
            subtitle="Hayallerindeki üniversite için geri sayım başladı." 
          />
          <CountdownBox 
            title="LGS 2026" 
            time={lgsTime} 
            subtitle="En iyi liseler için stratejik hazırlık zamanı." 
          />
        </div>
      </div>
    </section>
  );
};

export default Countdown;