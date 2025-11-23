import React, { useState } from 'react';
import { Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    company: '',
    productType: 'Микросфера алюмосиликатная',
    consent: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted', formData);
    alert('Спасибо! Ваша заявка принята. Менеджер свяжется с вами в ближайшее время.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, consent: e.target.checked }));
  };

  const inputClasses = "w-full bg-transparent border-b border-gray-600 px-0 py-4 text-white placeholder-gray-500 focus:border-primary focus:ring-0 focus:outline-none transition-colors duration-300";
  const labelClasses = "block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2";

  return (
    <section id="contact" className="py-24 bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h2 className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-6">Контакты</h2>
            <h3 className="text-4xl font-light mb-8 leading-tight">НАЧНИТЕ СОТРУДНИЧЕСТВО</h3>
            <p className="text-gray-400 mb-12 font-light leading-relaxed">
              Персональный менеджер ЕвроХим подберет оптимальное решение для вашей задачи в течение 24 часов.
            </p>

            <div className="space-y-12">
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Адрес офиса</p>
                <p className="text-xl font-light">Москва, ул. Дубининская, 53, стр. 6</p>
                <p className="text-sm text-gray-500 mt-1">115054</p>
              </div>

              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Связь</p>
                <div className="flex flex-col gap-2">
                  <a href="tel:+74953632788" className="text-xl font-light hover:text-primary transition-colors">
                    +7 (495) 363-27-88
                  </a>
                  <a href="mailto:ptp@eurochem.ru" className="text-xl font-light hover:text-primary transition-colors">
                    ptp@eurochem.ru
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-8 bg-surface p-8 md:p-12 border border-white/5">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label htmlFor="name" className={labelClasses}>Ваше имя</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className={inputClasses}
                    placeholder="Иван Иванов"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClasses}>Телефон</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className={inputClasses}
                    placeholder="+7 (___) ___-__-__"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label htmlFor="company" className={labelClasses}>Компания</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className={inputClasses}
                    placeholder="Название организации"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label htmlFor="productType" className={labelClasses}>Интересующая продукция</label>
                  <select
                    id="productType"
                    name="productType"
                    className={`${inputClasses} appearance-none cursor-pointer`}
                    value={formData.productType}
                    onChange={handleChange}
                  >
                    <option className="bg-surface text-white">Микросфера алюмосиликатная</option>
                    <option className="bg-surface text-white">ПроТехГипс (Фосфогипс)</option>
                    <option className="bg-surface text-white">Песок строительный</option>
                    <option className="bg-surface text-white">Зола-уноса</option>
                    <option className="bg-surface text-white">Минеральное сырье</option>
                  </select>
                </div>
              </div>

              <div className="pt-4">
                <label className="flex items-center cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={formData.consent}
                      onChange={handleCheckbox}
                      required
                    />
                    <div className={`w-5 h-5 border border-gray-500 transition-colors ${formData.consent ? 'bg-primary border-primary' : 'bg-transparent group-hover:border-white'}`}></div>
                    {formData.consent && (
                      <svg className="w-3 h-3 text-white absolute top-1 left-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="ml-3 text-sm text-gray-400 group-hover:text-white transition-colors">
                    Я согласен на обработку персональных данных
                  </span>
                </label>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full md:w-auto px-12 py-4 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-center gap-3"
                >
                  Отправить запрос
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;