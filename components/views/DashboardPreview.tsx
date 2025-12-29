import React from 'react';
import { DesignElementProps } from '../../types';
import { Card, ButtonPrimary, ButtonSecondary, Badge } from '../ui-elements';
import { BarChart, Activity, Users, DollarSign, Search, Bell, Menu } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import clsx from 'clsx';

const data = [
  { name: 'Mon', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Tue', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Wed', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Thu', uv: 2780, pv: 3908, amt: 2000 },
  { name: 'Fri', uv: 1890, pv: 4800, amt: 2181 },
  { name: 'Sat', uv: 2390, pv: 3800, amt: 2500 },
  { name: 'Sun', uv: 3490, pv: 4300, amt: 2100 },
];

export const DashboardPreview: React.FC<DesignElementProps> = ({ theme }) => {
  return (
    <div className={clsx("w-full h-full overflow-hidden flex", theme.styles.font, theme.styles.textMain)}>
      {/* Sidebar Mockup */}
      <div className={clsx("w-64 hidden md:flex flex-col p-6 border-r", theme.styles.bgPanel, theme.styles.border)}>
        <div className="flex items-center gap-2 mb-10">
          <div className={clsx("w-8 h-8 flex items-center justify-center", theme.styles.accentBg, theme.styles.rounded)}>
            <Activity size={20} className={theme.styles.accentText} />
          </div>
          <span className="font-bold text-xl">DashUI</span>
        </div>
        
        <div className="space-y-2 flex-1">
          {['Overview', 'Analytics', 'Customers', 'Products', 'Settings'].map((item, i) => (
            <div key={item} className={clsx("p-3 flex items-center gap-3 cursor-pointer", theme.styles.rounded, i === 0 ? theme.styles.accentBg + ' ' + theme.styles.accentText : 'hover:' + theme.styles.bgCard + ' ' + theme.styles.textMuted)}>
               <div className="w-5 h-5 bg-current opacity-20 rounded" />
               <span className="font-medium">{item}</span>
            </div>
          ))}
        </div>
        
        <Card theme={theme} className="mt-auto p-4 bg-opacity-50">
           <div className="text-sm font-semibold mb-1">Pro Plan</div>
           <div className={clsx("text-xs mb-3", theme.styles.textMuted)}>Your trial ends in 3 days.</div>
           <ButtonPrimary theme={theme} className="w-full text-xs py-1">Upgrade</ButtonPrimary>
        </Card>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className={clsx("h-16 flex items-center justify-between px-8 border-b", theme.styles.bgPanel, theme.styles.border)}>
          <div className="md:hidden"><Menu /></div>
          <div className="text-lg font-bold hidden md:block">Overview</div>
          <div className="flex items-center gap-4">
             <div className={clsx("flex items-center px-3 py-1.5 gap-2", theme.styles.bgCard, theme.styles.border, theme.styles.rounded)}>
                <Search size={16} className={theme.styles.textMuted} />
                <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-sm w-32 md:w-48" />
             </div>
             <div className="relative">
                <Bell size={20} className={theme.styles.textMuted} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
             </div>
             <div className={clsx("w-8 h-8 rounded-full overflow-hidden border", theme.styles.border)}>
                <img src="https://picsum.photos/100/100" alt="Profile" />
             </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
           {/* Stats Row */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { label: 'Total Revenue', val: '$45,231', icon: DollarSign, trend: '+20.1%' },
                { label: 'Active Users', val: '2,345', icon: Users, trend: '+15.2%' },
                { label: 'Bounce Rate', val: '42.3%', icon: Activity, trend: '-4.5%' },
                { label: 'Active Sales', val: '+573', icon: BarChart, trend: '+12.5%' }
              ].map((stat, i) => (
                <Card key={i} theme={theme} className="flex flex-col">
                   <div className="flex items-center justify-between mb-4">
                      <span className={clsx("text-sm", theme.styles.textMuted)}>{stat.label}</span>
                      <stat.icon size={16} className={theme.styles.textMuted} />
                   </div>
                   <div className="text-2xl font-bold mb-1">{stat.val}</div>
                   <span className="text-xs text-green-500 font-medium">{stat.trend} from last month</span>
                </Card>
              ))}
           </div>

           {/* Chart Section */}
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
             <Card theme={theme} className="lg:col-span-2 min-h-[400px]">
                <div className="flex items-center justify-between mb-6">
                   <h3 className="font-bold text-lg">Revenue Overview</h3>
                   <div className="flex gap-2">
                      <Badge theme={theme}>Daily</Badge>
                      <span className={clsx("text-xs cursor-pointer px-2 py-1", theme.styles.textMuted)}>Weekly</span>
                   </div>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={theme.id === 'neobrutalism' ? '#FF90E8' : '#8884d8'} stopOpacity={0.8}/>
                          <stop offset="95%" stopColor={theme.id === 'neobrutalism' ? '#FF90E8' : '#8884d8'} stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={theme.id === 'linear' ? '#333' : '#eee'} vertical={false} />
                      <XAxis dataKey="name" stroke={theme.id === 'linear' ? '#888' : '#666'} tick={{fontSize: 12}} />
                      <YAxis stroke={theme.id === 'linear' ? '#888' : '#666'} tick={{fontSize: 12}} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: theme.id === 'linear' ? '#1F2937' : '#fff', 
                          border: theme.id === 'neobrutalism' ? '2px solid black' : 'none',
                          borderRadius: '8px',
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }} 
                      />
                      <Area 
                        type={theme.id === 'neobrutalism' ? 'step' : 'monotone'} 
                        dataKey="uv" 
                        stroke={theme.id === 'neobrutalism' ? '#000' : '#8884d8'} 
                        strokeWidth={theme.id === 'neobrutalism' ? 3 : 2}
                        fillOpacity={1} 
                        fill="url(#colorUv)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
             </Card>

             <Card theme={theme} className="flex flex-col">
                <h3 className="font-bold text-lg mb-6">Recent Sales</h3>
                <div className="space-y-4">
                   {[1,2,3,4,5].map((i) => (
                      <div key={i} className="flex items-center gap-3">
                         <div className={clsx("w-10 h-10 rounded-full flex items-center justify-center font-bold", theme.styles.bgPanel, theme.styles.border)}>
                           {String.fromCharCode(64 + i)}
                         </div>
                         <div className="flex-1">
                            <div className="text-sm font-medium">Customer {String.fromCharCode(64 + i)}</div>
                            <div className={clsx("text-xs", theme.styles.textMuted)}>user{i}@example.com</div>
                         </div>
                         <div className="font-bold text-sm">+$240.00</div>
                      </div>
                   ))}
                </div>
                <ButtonSecondary theme={theme} className="w-full mt-auto text-sm">View All Transactions</ButtonSecondary>
             </Card>
           </div>
        </div>
      </div>
    </div>
  );
};