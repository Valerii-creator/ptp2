import React from 'react';
import { BarChart3, Factory, ShieldCheck } from 'lucide-react';
import { StatItem } from '../types';

const stats: StatItem[] = [
  { value: "50 млн м³", label: "Запасы песка" },
  { value: "3 завода", label: "Производственные площадки" },
  { value: "> 90%", label: "Чистота гипса" },
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-surface text-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
          <div>
            <h2 className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-3">О компании</h2>
            <h3 className="text-3xl md:text-4xl font-light tracking-wide text-white leading-tight">
              ЕДИНЫЙ ЦЕНТР <br />
              <span className="font-bold">ЭКСПЕРТИЗЫ</span>
            </h3>
          </div>
          <div className="flex items-end">
            <p className="text-base md:text-lg font-light text-gray-400 leading-relaxed border-l border-white/20 pl-6">
              Мы консолидируем компетенции всей группы ЕвроХим: от инжиниринга до продаж продуктов переработки. 
              Наши площадки — это симбиоз технологий и географического преимущества в Белореченске, Невинномысске и Кингисеппе.
            </p>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {stats.map((stat, index) => (
              <div key={index} className="group py-8 md:px-8 first:pl-0 transition-colors hover:bg-white/5">
                <div className="flex items-baseline gap-4 mb-2">
                  <span className="text-3xl md:text-4xl font-extralight text-white tracking-tight group-hover:text-primary transition-colors duration-300">
                    {stat.value}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{stat.label}</p>
                  {index === 0 && <BarChart3 className="h-4 w-4 text-primary opacity-50 group-hover:opacity-100" />}
                  {index === 1 && <Factory className="h-4 w-4 text-primary opacity-50 group-hover:opacity-100" />}
                  {index === 2 && <ShieldCheck className="h-4 w-4 text-primary opacity-50 group-hover:opacity-100" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;