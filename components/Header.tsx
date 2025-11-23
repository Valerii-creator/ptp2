import React, { useState, useEffect } from 'react';
import { Menu, X, Lock, ArrowRight, Euro } from 'lucide-react';

interface HeaderProps {
  onNavigate?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Auth Modal State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'О компании', href: '#about' },
    { name: 'Продукция', href: '#products' },
    { name: 'Сферы применения', href: '#applications' },
    { name: 'Контакты', href: '#contact' },
  ];

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsAuthModalOpen(true);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '12345') {
      setIsAuthModalOpen(false);
      setPassword('');
      setError('');
      if (onNavigate) onNavigate();
    } else {
      setError('Неверный пароль доступа');
    }
  };

  return (
    <>
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
          isScrolled 
            ? 'bg-black/95 backdrop-blur-sm py-3 border-white/10 shadow-lg' 
            : 'bg-transparent py-6 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3 group cursor-pointer" onClick={handleLogoClick}>
            <div className={`p-2 rounded-sm transition-colors duration-300 ${isScrolled ? 'bg-primary' : 'bg-white/10 group-hover:bg-primary'}`}>
               <Euro className={`w-6 h-6 ${isScrolled ? 'text-white' : 'text-white'}`} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight text-white uppercase leading-none">
                ПроТех <span className="text-eurochem-yellow">Переработка</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 group-hover:text-white transition-colors">
                Группа ЕвроХим
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-xs font-bold uppercase tracking-widest text-gray-300 hover:text-white transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a 
              href="#contact" 
              className="px-6 py-3 bg-transparent border border-white/30 text-white text-xs font-bold uppercase tracking-widest hover:bg-primary hover:border-primary transition-all duration-300 rounded-sm"
            >
              Связаться
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-black border-t border-white/10 py-6 px-6 flex flex-col gap-4 lg:hidden">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-bold uppercase tracking-widest text-gray-300 hover:text-primary py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
             <a 
              href="#contact" 
              className="mt-4 w-full px-6 py-4 bg-primary text-white text-center text-xs font-bold uppercase tracking-widest"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Связаться с нами
            </a>
          </div>
        )}
      </header>

      {/* Auth Modal */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsAuthModalOpen(false)}></div>
          <div className="relative bg-[#1a1a1a] border border-white/10 p-8 w-full max-w-md rounded-lg shadow-2xl animate-[fadeIn_0.3s_ease-out]">
            <button 
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
            
            <div className="mb-6 text-center">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                <Lock size={24} />
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-wide">Доступ ограничен</h3>
              <p className="text-gray-400 text-sm mt-2">Вход только для сотрудников Группы ЕвроХим</p>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Введите код доступа"
                  className="w-full bg-black/50 border border-white/10 text-white px-4 py-3 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors text-center tracking-widest placeholder:tracking-normal"
                  autoFocus
                />
                {error && <p className="text-primary text-xs mt-2 text-center">{error}</p>}
              </div>
              <button 
                type="submit"
                className="w-full bg-primary hover:bg-red-700 text-white font-bold uppercase tracking-widest py-3 transition-colors flex items-center justify-center gap-2"
              >
                Войти в систему <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;