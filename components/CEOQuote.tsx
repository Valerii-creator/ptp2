import React from 'react';

interface QuoteBlockProps {
  imageSrc: string;
  fallbackImage: string;
  quote: string;
  name: string;
  title: React.ReactNode;
}

const QuoteBlock: React.FC<QuoteBlockProps> = ({ imageSrc, fallbackImage, quote, name, title }) => (
  <div className="flex flex-col lg:flex-row gap-6 xl:gap-8 items-start h-full group">
    {/* Image Area - Compact size for laptops */}
    <div className="w-40 md:w-44 lg:w-36 xl:w-44 flex-shrink-0 mb-4 lg:mb-0">
       <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100 shadow-lg rounded-sm">
          <img 
            src={imageSrc} 
            alt={name} 
            className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105 grayscale-[20%] group-hover:grayscale-0"
            onError={(e) => {
              e.currentTarget.src = fallbackImage;
            }}
          />
          {/* Premium border overlay */}
          <div className="absolute inset-0 border border-black/10 pointer-events-none"></div>
       </div>
    </div>
    
    {/* Text Area */}
    <div className="flex-1 flex flex-col h-full min-h-[180px]">
       <div className="relative flex-1 mb-3">
         <blockquote className="relative z-10">
           {/* Slightly adjusted font size for better wrapping on laptops */}
           <p className="text-base md:text-lg lg:text-[1.1rem] xl:text-xl text-black leading-relaxed font-handwriting text-gray-800">
             {quote}
           </p>
         </blockquote>
       </div>
       
       <div className="mt-auto pt-3 border-t border-gray-200 w-full">
         <div className="flex flex-col">
           <p className="text-xs md:text-sm font-bold text-black uppercase tracking-widest">
             {name}
           </p>
           <p className="text-[9px] md:text-[10px] text-gray-500 uppercase tracking-[0.2em] leading-relaxed mt-1">
             {title}
           </p>
         </div>
       </div>
    </div>
  </div>
);

const CEOQuote: React.FC = () => {
  return (
    <section className="pt-16 pb-4 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Two Columns Layout - Executives Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 xl:gap-20">
          {/* Павел Машкауцан */}
          <QuoteBlock 
            imageSrc="/pavel-mashkautsan.jpg"
            fallbackImage="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            quote="«ПроТех Переработка — центр компетенций Группы „ЕвроХим“ в сфере обращения с отходами. Мы соединяем проектный опыт, инженерные подходы и технологическое развитие, снижая экологические риски и формируя экономически устойчивые решения. Мы показываем, что ответственность и эффективность способны работать в одной модели»."
            name="Павел Машкауцан"
            title={<>генеральный директор <br/> ПроТех Переработка</>}
          />

          {/* Артем Шевченко */}
          <QuoteBlock 
            imageSrc="/artem-shevchenko.jpg"
            fallbackImage="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            quote="«В ПроТех Переработка мы создаём технологические решения, которые помогают Группе „ЕвроХим“ снижать экологические риски и эффективнее управлять ресурсами. Научная проработка и инженерная точность позволяют нам превращать сложные отходы в управляемые технологические потоки. Мы доказываем, что инновации в переработке — это инструмент устойчивого роста, а не только экологическая необходимость»."
            name="Артем Шевченко"
            title={<>заместитель <br/> генерального директора</>}
          />
        </div>
      </div>
    </section>
  );
};

export default CEOQuote;