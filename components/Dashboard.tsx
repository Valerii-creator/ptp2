
import React from 'react';
import { 
  LayoutDashboard, 
  PieChart, 
  TrendingUp, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  Package,
  Settings,
  LogOut,
  Bell,
  Search,
  Briefcase
} from 'lucide-react';

interface DashboardProps {
  onBack: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onBack }) => {
  return (
    <div className="flex h-screen bg-[#f3f4f6] font-sans text-gray-800 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1a1a1a] text-white flex flex-col flex-shrink-0 transition-all duration-300">
        <div className="p-6 border-b border-white/10 flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center font-bold text-white">
            P
          </div>
          <div>
             <h1 className="text-sm font-bold uppercase tracking-wider">ProTech</h1>
             <p className="text-[10px] text-gray-400 uppercase tracking-widest">Finance Soft</p>
          </div>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1">
          <NavItem icon={<LayoutDashboard size={18} />} label="Обзор" active />
          <NavItem icon={<PieChart size={18} />} label="Аналитика" />
          <NavItem icon={<DollarSign size={18} />} label="Продажи" />
          <NavItem icon={<Package size={18} />} label="Склад" />
          <NavItem icon={<Briefcase size={18} />} label="Проекты" />
        </nav>

        <div className="p-4 border-t border-white/10">
          <NavItem icon={<Settings size={18} />} label="Настройки" />
          <button 
            onClick={onBack}
            className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/10 rounded-md transition-colors mt-1"
          >
            <LogOut size={18} />
            <span>Вернуться на сайт</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold text-gray-800">Финансовая Панель</h2>
            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded uppercase">Live</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400" />
            </div>
            <div className="relative">
              <Bell className="w-5 h-5 text-gray-600 cursor-pointer hover:text-primary transition-colors" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full"></span>
            </div>
            <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
              <div className="text-right hidden md:block">
                <p className="text-sm font-bold text-gray-900">П. Машкауцан</p>
                <p className="text-xs text-gray-500">Admin</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border border-gray-300">
                <img src="/pavel-mashkautsan.jpg" alt="User" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
            <StatCard 
              title="Общая Выручка" 
              value="₽ 1.24 Млрд" 
              trend="+12.5%" 
              positive 
              icon={<DollarSign className="text-white" size={20} />}
              color="bg-blue-600"
            />
            <StatCard 
              title="Объем Переработки" 
              value="450,200 т" 
              trend="+5.2%" 
              positive 
              icon={<Package className="text-white" size={20} />}
              color="bg-primary"
            />
            <StatCard 
              title="EBITDA" 
              value="28.4%" 
              trend="-1.1%" 
              positive={false} 
              icon={<TrendingUp className="text-white" size={20} />}
              color="bg-purple-600"
            />
            <StatCard 
              title="Чистая Прибыль" 
              value="₽ 340 Млн" 
              trend="+8.3%" 
              positive 
              icon={<PieChart className="text-white" size={20} />}
              color="bg-emerald-600"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Main Chart */}
            <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-800">Динамика Выручки (2024)</h3>
                <select className="text-sm border-gray-300 rounded-md text-gray-500 bg-gray-50 px-2 py-1">
                  <option>Последние 6 мес</option>
                  <option>Год</option>
                </select>
              </div>
              
              <div className="h-64 w-full flex items-end justify-between gap-2 px-2 pb-2 border-b border-gray-200 relative">
                 {/* Y-Axis lines simulation */}
                 <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                    {[100, 75, 50, 25, 0].map(v => (
                        <div key={v} className="w-full h-[1px] bg-gray-100 flex items-center">
                            <span className="text-[10px] text-gray-400 -ml-6 absolute">{v}%</span>
                        </div>
                    ))}
                 </div>
                 
                 {/* Bars */}
                 {[45, 60, 55, 70, 65, 80, 75, 90, 85, 95, 90, 100].map((h, i) => (
                    <div key={i} className="relative z-10 w-full flex flex-col items-center group">
                        <div 
                            className="w-full max-w-[40px] bg-primary opacity-80 group-hover:opacity-100 transition-all rounded-t-sm" 
                            style={{ height: `${h}%` }}
                        ></div>
                        <span className="text-[10px] text-gray-400 mt-2">{i + 1} мес</span>
                        
                        {/* Tooltip */}
                        <div className="absolute -top-10 bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                           ₽ {(h * 1.2).toFixed(1)}M
                        </div>
                    </div>
                 ))}
              </div>
            </div>

            {/* Breakdown Chart */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
               <h3 className="text-lg font-bold text-gray-800 mb-6">Структура Продаж</h3>
               <div className="relative h-48 w-48 mx-auto mb-6">
                  {/* CSS Conic Gradient Pie Chart Simulation */}
                  <div 
                    className="w-full h-full rounded-full relative"
                    style={{
                        background: 'conic-gradient(#E31E24 0% 35%, #2D2D2D 35% 60%, #FCC800 60% 85%, #E5E5E5 85% 100%)'
                    }}
                  >
                    <div className="absolute inset-0 m-auto w-32 h-32 bg-white rounded-full flex items-center justify-center flex-col">
                       <span className="text-sm text-gray-400">Всего</span>
                       <span className="text-xl font-bold">100%</span>
                    </div>
                  </div>
               </div>
               
               <div className="space-y-3">
                 <LegendItem color="bg-primary" label="Микросфера" value="35%" />
                 <LegendItem color="bg-[#2D2D2D]" label="Фосфогипс" value="25%" />
                 <LegendItem color="bg-eurochem-yellow" label="Песок" value="25%" />
                 <LegendItem color="bg-gray-200" label="Прочее" value="15%" />
               </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-gray-800">Последние Операции</h3>
                <button className="text-primary text-sm font-bold uppercase tracking-wider hover:underline">Все операции</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4">ID Транзакции</th>
                            <th className="px-6 py-4">Контрагент</th>
                            <th className="px-6 py-4">Продукт</th>
                            <th className="px-6 py-4">Дата</th>
                            <th className="px-6 py-4">Сумма</th>
                            <th className="px-6 py-4">Статус</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        <TableRow id="#TR-7829" client="Газпром Строй" product="Микросфера АС" date="23.11.2025" amount="₽ 4,500,000" status="completed" />
                        <TableRow id="#TR-7830" client="Кнауф Гипс" product="Фосфогипс" date="23.11.2025" amount="₽ 1,250,000" status="pending" />
                        <TableRow id="#TR-7831" client="РосАвтоДор" product="Песок стр." date="22.11.2025" amount="₽ 890,000" status="completed" />
                        <TableRow id="#TR-7832" client="Северсталь" product="Флогопит" date="21.11.2025" amount="₽ 2,100,000" status="processing" />
                    </tbody>
                </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

// Subcomponents
const NavItem = ({ icon, label, active }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <a 
    href="#" 
    className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
        active 
        ? 'bg-primary text-white' 
        : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`}
  >
    {icon}
    <span>{label}</span>
  </a>
);

const StatCard = ({ title, value, trend, positive, icon, color }: any) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
    <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
            {icon}
        </div>
        <div className={`flex items-center text-xs font-bold px-2 py-1 rounded ${
            positive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
            {positive ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
            {trend}
        </div>
    </div>
    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">{title}</p>
    <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
  </div>
);

const LegendItem = ({ color, label, value }: any) => (
    <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${color}`}></div>
            <span className="text-gray-600">{label}</span>
        </div>
        <span className="font-bold text-gray-800">{value}</span>
    </div>
);

const TableRow = ({ id, client, product, date, amount, status }: any) => {
    const statusStyles: any = {
        completed: 'bg-green-100 text-green-700',
        pending: 'bg-yellow-100 text-yellow-700',
        processing: 'bg-blue-100 text-blue-700'
    };
    const statusLabels: any = {
        completed: 'Выполнен',
        pending: 'Ожидание',
        processing: 'В работе'
    };

    return (
        <tr className="hover:bg-gray-50 transition-colors">
            <td className="px-6 py-4 font-medium text-gray-900">{id}</td>
            <td className="px-6 py-4">{client}</td>
            <td className="px-6 py-4 text-gray-500">{product}</td>
            <td className="px-6 py-4 text-gray-500">{date}</td>
            <td className="px-6 py-4 font-bold text-gray-900">{amount}</td>
            <td className="px-6 py-4">
                <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wide ${statusStyles[status]}`}>
                    {statusLabels[status]}
                </span>
            </td>
        </tr>
    );
};

export default Dashboard;
