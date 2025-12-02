import React from 'react';
import { Leaf, Factory, TreeDeciduous } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const carbonData = [
  { name: 'Mon', emissions: 12.5, limit: 15 },
  { name: 'Tue', emissions: 13.2, limit: 15 },
  { name: 'Wed', emissions: 11.8, limit: 15 },
  { name: 'Thu', emissions: 14.5, limit: 15 },
  { name: 'Fri', emissions: 10.2, limit: 15 },
  { name: 'Sat', emissions: 8.5, limit: 15 },
  { name: 'Sun', emissions: 7.2, limit: 15 },
];

const Carbon: React.FC = () => {
  return (
    <div className="space-y-6">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl flex items-center space-x-4">
           <div className="bg-emerald-100 p-4 rounded-full">
             <Leaf className="text-emerald-600" size={32} />
           </div>
           <div>
             <p className="text-emerald-800 font-medium">碳排放总量 (Total Emissions)</p>
             <h3 className="text-3xl font-bold text-emerald-900">77.9 <span className="text-lg font-normal">tons</span></h3>
           </div>
         </div>
         <div className="bg-slate-50 border border-slate-100 p-6 rounded-xl flex items-center space-x-4">
           <div className="bg-slate-200 p-4 rounded-full">
             <Factory className="text-slate-600" size={32} />
           </div>
           <div>
             <p className="text-slate-600 font-medium">碳排放强度 (Carbon Intensity)</p>
             <h3 className="text-3xl font-bold text-slate-900">0.45 <span className="text-lg font-normal">kg/kWh</span></h3>
           </div>
         </div>
         <div className="bg-green-50 border border-green-100 p-6 rounded-xl flex items-center space-x-4">
           <div className="bg-green-100 p-4 rounded-full">
             <TreeDeciduous className="text-green-600" size={32} />
           </div>
           <div>
             <p className="text-green-800 font-medium">等效植树 (Trees Planted)</p>
             <h3 className="text-3xl font-bold text-green-900">1,240</h3>
           </div>
         </div>
       </div>

       <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
         <h3 className="text-lg font-bold text-slate-800 mb-6">周碳排放 vs 限额 (Weekly Emissions vs Limit)</h3>
         <div className="h-[400px]">
           <ResponsiveContainer width="100%" height="100%">
             <BarChart data={carbonData}>
               <CartesianGrid strokeDasharray="3 3" vertical={false} />
               <XAxis dataKey="name" />
               <YAxis />
               <Tooltip />
               <Bar dataKey="emissions" fill="#059669" name="实际排放 (Actual t)" radius={[4, 4, 0, 0]} />
               <Bar dataKey="limit" fill="#e2e8f0" name="限额 (Limit)" radius={[4, 4, 0, 0]} />
             </BarChart>
           </ResponsiveContainer>
         </div>
       </div>
    </div>
  );
};

export default Carbon;