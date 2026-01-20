import React from 'react';

// Proje verilerini tutacak örnek bir dizi oluşturalım.
// Gerçek projelerinizi buraya ekleyebilirsiniz.
const projects = [
  { id: 1, name: 'Proje 1', image: 'https://via.placeholder.com/400x300/1E3A8A/FFFFFF?text=Proje+1', description: 'Bu ilk projemin kısa açıklaması.' },
  { id: 2, name: 'Proje 2', image: 'https://via.placeholder.com/400x300/3B82F6/FFFFFF?text=Proje+2', description: 'Bu ikinci projemin kısa açıklaması.' },
  { id: 3, name: 'Proje 3', image: 'https://via.placeholder.com/400x300/2563EB/FFFFFF?text=Proje+3', description: 'Bu üçüncü projemin kısa açıklaması.' },
  { id: 4, name: 'Proje 4', image: 'https://via.placeholder.com/400x300/1D4ED8/FFFFFF?text=Proje+4', description: 'Bu dördüncü projemin kısa açıklaması.' },
  { id: 5, name: 'Proje 5', image: 'https://via.placeholder.com/400x300/60A5FA/FFFFFF?text=Proje+5', description: 'Bu beşinci projemin kısa açıklaması.' },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="c-space section-spacing ">
      <h2 className="text-heading text-center mb-10 md:mb-16">My Portfolio</h2>
      
      {/* Projelerin yer alacağı responsive grid yapısı */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="p-4 rounded-xl shadow-lg 
                       bg-gradient-to-b from-storm to-indigo 
                       transition-transform duration-300 hover:scale-105 cursor-pointer"
          >
            <img 
              src={project.image} 
              alt={project.name} 
              className="w-full h-48 object-cover rounded-md mb-4" 
            />
            <h3 className="text-xl font-bold mb-2">{project.name}</h3>
            <p className="subtext">{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;