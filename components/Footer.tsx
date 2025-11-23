import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-500 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-xs uppercase tracking-widest font-medium mb-1 text-white">ПроТех Переработка</p>
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-60">Входит в Группу ЕвроХим</p>
          </div>
          
          <div className="flex space-x-8">
            <a href="#" className="text-xs uppercase tracking-widest hover:text-white transition-colors duration-300">
              Политика конфиденциальности
            </a>
            <span className="text-xs text-gray-700">|</span>
            <a href="#" className="text-xs uppercase tracking-widest hover:text-white transition-colors duration-300">
              © {currentYear}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;