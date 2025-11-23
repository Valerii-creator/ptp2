import React from 'react';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[80vh] min-h-[550px] flex items-center justify-center overflow-hidden bg-secondary">
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Промышленный завод ЕвроХим" 
          className="w-full h-full object-cover scale-105"
        />
        {/* Complex gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-20">
        <div className="max-w-4xl">
          <div className="inline-block mb-6 px-3 py-1 border border-white/20 text-[10px] uppercase tracking-[0.2em] text-white/80 bg-black/30 backdrop-blur-md">
            Эксперты ЕвроХим
          </div>
          
          <h1 className="text-5xl md:text-[5.5rem] lg:text-[6.5rem] font-light text-white tracking-tight leading-[0.95] mb-8">
            ПРОМЫШЛЕННАЯ <br />
            <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              ЭВОЛЮЦИЯ
            </span>
          </h1>
          
          <p className="max-w-xl text-lg md:text-xl text-gray-300 mb-10 font-light leading-relaxed tracking-wide border-l-2 border-primary pl-6">
            Алюмосиликатная микросфера, фосфогипс и минеральные концентраты. 
            Превращаем экологические задачи в безупречную эффективность.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5">
            <a 
              href="#products"
              className="group relative inline-flex items-center justify-center px-8 py-3.5 bg-primary text-white text-xs font-bold uppercase tracking-widest overflow-hidden transition-all hover:bg-red-700 rounded-sm"
            >
              <span className="relative z-10">Скачать каталог</span>
              <div className="absolute inset-0 bg-black transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out opacity-20"></div>
            </a>
            
            <a 
              href="#contact"
              className="group inline-flex items-center justify-center px-8 py-3.5 border border-white text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 rounded-sm"
            >
              <span>Консультация</span>
              <ChevronRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white to-transparent opacity-50"></div>
      </div>
    </section>
  );
};

export default Hero;