import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Product } from '../types';

const products: Product[] = [
  {
    id: '1',
    title: 'Микросфера Алюмосиликатная',
    description: 'Инновационный наполнитель. Фракция 0–500 мкм. Идеален для нефтегазовой отрасли и ЛКМ.',
    imageUrl: 'https://images.unsplash.com/photo-1622544248037-c7126d0d7378?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    title: 'ПроТехГипс',
    description: 'Фосфогипс с содержанием гипса >90%. Основа для цементной промышленности и дорог.',
    imageUrl: 'https://images.unsplash.com/photo-1585825425887-6b08c7f63372?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    title: 'Песок Строительный',
    description: 'Намывной песок высокой очистки. Модуль крупности 1.0-1.4 и 2.0-2.5.',
    imageUrl: 'https://images.unsplash.com/photo-1605118785642-6f3d84ce7525?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '4',
    title: 'Зола-уноса',
    description: 'Тонкодисперсный материал премиум класса для бетонов и сухих смесей.',
    imageUrl: 'https://images.unsplash.com/photo-1518655048521-f130df041f66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '5',
    title: 'Минеральное сырье',
    description: 'Флогопит, Форстерит, Кальцит. Редкие минералы для металлургии и керамики.',
    imageUrl: 'https://images.unsplash.com/photo-1617798291355-3c296189e2c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

const Products: React.FC = () => {
  return (
    <section id="products" className="pt-6 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b border-gray-100 pb-6">
          <div>
            <span className="block text-primary text-xs font-bold uppercase tracking-widest mb-2">Каталог</span>
            <h2 className="text-3xl md:text-4xl font-light text-black tracking-tight">НАША ПРОДУКЦИЯ</h2>
          </div>
          <a href="#" className="hidden md:block text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-primary hover:border-primary transition-colors">
            Смотреть весь каталог
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="group flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 mb-5">
                <img 
                  src={product.imageUrl} 
                  alt={product.title} 
                  className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500"></div>
                <div className="absolute bottom-4 right-4 bg-white p-3 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5 text-primary" />
                </div>
              </div>
              
              <div className="flex flex-col flex-grow">
                <h3 className="text-lg md:text-xl font-medium text-black mb-2 group-hover:text-primary transition-colors">
                  {product.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed font-light mb-4 flex-grow">
                  {product.description}
                </p>
                <div className="w-full h-[1px] bg-gray-200 group-hover:bg-primary transition-colors duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;