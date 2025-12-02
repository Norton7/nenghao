import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { COLORS } from '../constants';

const dataMonthly = [
  { name: 'Jan', pv: 4000, grid: 2400, load: 6400 },
  { name: 'Feb', pv: 3000, grid: 1398, load: 4398 },
  { name: 'Mar', pv: 2000, grid: 9800, load: 11800 },
  { name: 'Apr', pv: 2780, grid: 3908, load: 6688 },
  { name: 'May', pv: 1890, grid: 4800, load: 6690 },
  { name: 'Jun', pv: 2390, grid: 3800, load: 6190 },
  { name: 'Jul', pv: 3490, grid: 4300, load: 7790 },
];

const dataLoadType = [
  { name: '暖通空调 (HVAC)', value: 45 },
  { name: '照明 (Lighting)', value: 15 },
  { name: '生产设备 (Machines)', value: 30 },
  { name: 'IT/服务器 (IT)', value: 10 },
];

const PIE_COLORS = ['#f97316', '#eab308', '#3b82f6', '#6366f1'];

const Analysis: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Energy Balance */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">月度能耗平衡 (Monthly Energy Balance kWh)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataMonthly}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" fontSize={12} stroke="#94a3b8" />
                <YAxis fontSize={12} stroke="#94a3b8" />
                <Tooltip cursor={{fill: '#f1f5f9'}} />
                <Legend />
                <Bar dataKey="pv" name="光伏发电 (PV)" stackId="a" fill={COLORS.pv} />
                <Bar dataKey="grid" name="电网取电 (Grid)" stackId="a" fill={COLORS.grid} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Load Comparison */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">负荷组成 (Load Composition)</h3>
          <div className="h-[300px] flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={dataLoadType}
                   cx="50%"
                   cy="50%"
                   innerRadius={60}
                   outerRadius={100}
                   paddingAngle={5}
                   dataKey="value"
                 >
                   {dataLoadType.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                   ))}
                 </Pie>
                 <Tooltip />
                 <Legend verticalAlign="bottom" height={36}/>
               </PieChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>

       <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">峰值需量分析 (Peak Demand Analysis - Last 7 Days)</h3>
          <div className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={dataMonthly}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                 <XAxis dataKey="name" fontSize={12} stroke="#94a3b8" />
                 <YAxis fontSize={12} stroke="#94a3b8" />
                 <Tooltip />
                 <Legend />
                 <Line type="monotone" dataKey="load" stroke={COLORS.load} strokeWidth={3} dot={{r: 4}} name="最大需量 (Max Demand kW)" />
               </LineChart>
             </ResponsiveContainer>
          </div>
       </div>
    </div>
  );
};

export default Analysis;