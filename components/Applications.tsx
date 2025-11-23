import React, { useState } from 'react';
import { TabItem } from '../types';
import { ArrowRight } from 'lucide-react';

const tabs: TabItem[] = [
  {
    id: 'construction',
    label: 'Строительство',
    title: 'Инфраструктурные Решения',
    content: ['Высокопрочные бетоны', 'Автомагистрали', 'Цементное производство'],
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 'oilgas',
    label: 'Нефтегаз',
    title: 'Энергетический Сектор',
    content: ['Тампонажные смеси', 'Буровые растворы', 'Термоизоляция'],
    imageUrl: 'https://images.unsplash.com/photo-1516937941344-00b4ec73303b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 'industry',
    label: 'Промышленность',
    title: 'Индустриальное Сырье',
    content: ['Полимеры и пластмассы', 'Лакокрасочные материалы', 'Керамика'],
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80'
  },
];

const Applications: React.FC = () => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const currentTab = tabs.find(t => t.id === activeTab) || tabs[0];

  return (
    <section id="applications" className="py-24 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <h2 className="text-3xl font-light tracking-tight text-secondary uppercase">Сферы применения</h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-0 shadow-2xl bg-white">
          {/* Tabs Navigation */}
          <div className="lg:w-1/3 flex flex-col bg-surface text-white">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-8 py-8 text-left transition-all duration-300 border-b border-white/10 last:border-0 hover:bg-white/5 ${
                  activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-gray-400'
                }`}
              >
                <span className="text-xs font-bold uppercase tracking-widest block mb-1 opacity-50">0{tabs.indexOf(tab) + 1}</span>
                <span className="text-xl font-light tracking-wide block">{tab.label}</span>
                
                {activeTab === tab.id && (
                  <ArrowRight className="absolute right-8 top-1/2 transform -translate-y-1/2 w-5 h-5" />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="lg:w-2/3 relative h-[500px] overflow-hidden group">
             {/* Background Image */}
             <div className="absolute inset-0">
               <img 
                 key={currentTab.imageUrl}
                 src={currentTab.imageUrl} 
                 alt={currentTab.title} 
                 className="w-full h-full object-cover transition-transform duration-1000 transform group-hover:scale-105 animate-[fadeIn_0.5s_ease-out]"
               />
               <div className="absolute inset-0 bg-black/40"></div>
             </div>
             
             {/* Content Overlay */}
             <div className="absolute bottom-0 left-0 p-12 w-full bg-gradient-to-t from-black via-black/80 to-transparent">
               <h3 className="text-3xl font-light text-white mb-6 tracking-wide animate-[slideUp_0.5s_ease-out]">
                 {currentTab.title}
               </h3>
               <div className="flex flex-wrap gap-4">
                 {currentTab.content.map((item, idx) => (
                   <span 
                    key={idx} 
                    className="px-4 py-2 border border-white/30 text-white text-sm uppercase tracking-wider backdrop-blur-sm"
                   >
                     {item}
                   </span>
                 ))}
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Applications;