import React from 'react';
import { FaUserGraduate, FaChartLine, FaCalendarCheck, FaStethoscope } from 'react-icons/fa';

const servicesData = [ // Karışıklık olmaması için ismini değiştirdik
  {
    title: "Birebir Mentorluk",
    description: "Cerrahpaşa ve Çapa vizyonuyla birebir süreç yönetimi ve motivasyon takibi.",
    icon: <FaUserGraduate className="text-2xl" />,
  },
  {
    title: "Deneme Analizi",
    description: "Veriye dayalı analizlerle eksiklerini belirliyor, net artışını planlıyoruz.",
    icon: <FaChartLine className="text-2xl" />,
  },
  {
    title: "Haftalık Plan",
    description: "Yaşam ritmine ve hedeflerine göre her hafta güncellenen dinamik programlar.",
    icon: <FaCalendarCheck className="text-2xl" />,
  },
  {
    title: "Sınav Psikolojisi",
    description: "Tıp fakültesi öğrencilerinden stres yönetimi ve çalışma disiplini.",
    icon: <FaStethoscope className="text-2xl" />,
  }
];

const Services = () => {
  return (
    <section className="w-full py-20 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h3 className="text-[#3F0808] text-xs font-bold tracking-widest uppercase mb-2">Hizmetlerimiz</h3>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
            Seni hedefine götürecek <span className="text-[#c2131c]">stratejik dokunuşlar.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((item, index) => (
            <div 
              key={index} 
              className="group p-6 border border-neutral-100 bg-neutral-50 rounded-xl hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-white text-[#3F0808] group-hover:bg-[#3F0808] group-hover:text-white transition-colors mb-4 shadow-sm">
                {item.icon}
              </div>
              <h4 className="text-md font-bold text-[#3F0808] mb-2 uppercase">{item.title}</h4>
              <p className="text-neutral-500 text-xs leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;