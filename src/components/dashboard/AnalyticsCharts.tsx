import React from 'react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, Legend, BarChart, Bar, Cell, 
  PieChart, Pie
} from 'recharts';

export const AnalyticsCharts: React.FC = () => {
  // 1. Transaction Flow Data (Credit vs Debit)
  const txHistoryData = [
    { name: 'Dec', Deposits: 85000, Withdrawals: 62000 },
    { name: 'Jan', Deposits: 92000, Withdrawals: 74000 },
    { name: 'Feb', Deposits: 110000, Withdrawals: 83000 },
    { name: 'Mar', Deposits: 95000, Withdrawals: 78000 },
    { name: 'Apr', Deposits: 104000, Withdrawals: 89000 },
    { name: 'May', Deposits: 97000, Withdrawals: 44020 },
  ];

  // 2. Loan Portfolio Data
  const loanPortfolioData = [
    { name: 'Education Loan', value: 425890, color: '#0B3D91' },
    { name: 'Mutual Funds', value: 150000, color: '#10B981' },
    { name: 'Fixed Deposits', value: 300000, color: '#F59E0B' },
    { name: 'Liquid Savings', value: 145280, color: '#D71920' },
  ];

  const formatCurrencyVal = (val: number) => {
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
    return `₹${val.toLocaleString('en-IN')}`;
  };

  const renderCustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900 text-white p-3 rounded-lg border border-gray-700 shadow text-xs">
          <p className="font-bold border-b border-gray-800 pb-1 mb-1.5">{label} 2026</p>
          {payload.map((item: any, i: number) => (
            <div key={i} className="flex items-center justify-between space-x-4 my-1">
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: item.color }} />
                <span>{item.name}:</span>
              </span>
              <span className="font-bold text-right">
                ₹{item.value.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* 1. Deposits vs Withdrawals (Area chart, takes 2 cols) */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 lg:col-span-2 flex flex-col justify-between">
        <div className="mb-4">
          <h3 className="font-bold text-gray-800 text-sm md:text-base">Asset Dynamics (Last 6 Months)</h3>
          <p className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase mt-0.5">Deposits vs Withdrawals</p>
        </div>

        <div className="h-72 w-full text-xs">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={txHistoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorDeposits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorWithdrawals" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D71920" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#D71920" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} tickLine={false} />
              <YAxis 
                stroke="#94A3B8" 
                fontSize={10} 
                tickLine={false} 
                tickFormatter={(tick) => formatCurrencyVal(tick)}
              />
              <Tooltip content={renderCustomTooltip} />
              <Legend verticalAlign="top" height={36} iconType="circle" iconSize={8} />
              <Area name="Deposits (In)" type="monotone" dataKey="Deposits" stroke="#10B981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorDeposits)" />
              <Area name="Withdrawals (Out)" type="monotone" dataKey="Withdrawals" stroke="#D71920" strokeWidth={2.5} fillOpacity={1} fill="url(#colorWithdrawals)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. Asset Allocation Portfolio (Pie chart, takes 1 col) */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-gray-800 text-sm md:text-base">Portfolio Allocation</h3>
          <p className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase mt-0.5">Asset vs Liability Spread</p>
        </div>

        <div className="h-56 w-full text-xs relative flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={loanPortfolioData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {loanPortfolioData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: any) => [`₹${value.toLocaleString('en-IN')}`, 'Amount']}
                contentStyle={{ background: '#0F172A', color: '#fff', borderRadius: '8px', fontSize: '10px' }}
              />
            </PieChart>
          </ResponsiveContainer>
          
          {/* Central Summary */}
          <div className="absolute text-center">
            <span className="text-[9px] uppercase tracking-wider font-bold text-gray-400">Net Wealth</span>
            <span className="block text-sm font-extrabold text-gray-800">₹10.21 L</span>
          </div>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold border-t pt-3">
          {loanPortfolioData.map((item, idx) => (
            <div key={idx} className="flex items-center space-x-1.5 text-gray-600 truncate">
              <span className="w-2 h-2 rounded-full inline-block flex-shrink-0" style={{ backgroundColor: item.color }} />
              <span className="truncate">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
export default AnalyticsCharts;
