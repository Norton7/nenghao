import React, { useEffect, useState } from 'react';
import { 
  Zap, 
  Sun, 
  BatteryCharging, 
  Activity, 
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Leaf
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, Legend } from 'recharts';
import KPICard from '../components/KPICard';
import { INITIAL_MOCK_DATA, fluctuate, COLORS } from '../constants';
import { SystemState } from '../types';

interface OverviewProps {
  onViewChange: (view: any) => void;
}

const Overview: React.FC<OverviewProps> = ({ onViewChange }) => {
  const [data, setData] = useState<SystemState>(INITIAL_MOCK_DATA);
  const [historyData, setHistoryData] = useState<any[]>([]);

  // Simulate real-time data updates
  useEffect(() => {
    // Generate initial chart data
    const initialChartData = Array.from({ length: 24 }, (_, i) => ({
      time: `${i}:00`,
      pv: Math.max(0, 400 * Math.sin((i - 6) * Math.PI / 12)), // Bell curve for sun
      load: 200 + Math.random() * 150,
      grid: 0 // calculated below
    })).map(d => ({
      ...d,
      grid: Math.max(0, d.load - d.pv) // Simple logic: Grid supplies what PV doesn't
    }));
    setHistoryData(initialChartData);

    const interval = setInterval(() => {
      setData(prev => ({
        ...prev,
        source: {
          pv: { ...prev.source.pv, activePower: fluctuate(prev.source.pv.activePower) },
          grid: { ...prev.source.grid, activePower: fluctuate(prev.source.grid.activePower) }
        },
        load: { ...prev.load, totalPower: fluctuate(prev.load.totalPower) },
        storage: { ...prev.storage, soc: prev.storage.soc > 0 ? prev.storage.soc - 0.01 : 0 } // Slowly drain for demo
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const flowValueClass = "text-sm font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded";

  return (
    <div className="space-y-6">
      {/* 1. Top KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="总用电量 (Total Consumption)" 
          value={data.load.totalPower.toFixed(1)} 
          unit="kW" 
          icon={Activity} 
          colorClass="text-orange-600"
          trend={2.4}
          subValue="当日: 3,450 kWh"
        />
        <KPICard 
          title="光伏发电 (PV Generation)" 
          value={data.source.pv.activePower.toFixed(1)} 
          unit="kW" 
          icon={Sun} 
          colorClass="text-yellow-500"
          trend={-1.2}
          subValue="效率: 19.4%"
        />
        <KPICard 
          title="电网取电 (Grid Import)" 
          value={data.source.grid.activePower.toFixed(1)} 
          unit="kW" 
          icon={Zap} 
          colorClass="text-blue-600"
          subValue="PF: 0.95"
        />
        <KPICard 
          title="储能状态 (ESS Status)" 
          value={`${data.storage.soc.toFixed(1)}%`} 
          unit="SOC" 
          icon={BatteryCharging} 
          colorClass="text-green-600"
          subValue={data.storage.status}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 2. Energy Flow Diagram (Visual Representation) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800">实时能源流向 (Real-time Energy Flow)</h3>
            <button onClick={() => onViewChange('sgls')} className="text-sm text-blue-600 hover:underline">查看详情 (Details)</button>
          </div>
          
          <div className="relative h-64 flex items-center justify-center bg-slate-50 rounded-lg border border-slate-100 p-4">
            {/* Visual Flow Layout */}
            <div className="grid grid-cols-3 w-full h-full gap-8 relative z-10">
              
              {/* Left Column: Sources */}
              <div className="flex flex-col justify-around space-y-4">
                <div className="bg-white p-3 rounded shadow-sm border-l-4 border-yellow-400 flex flex-col items-center">
                  <Sun className="text-yellow-500 mb-1" />
                  <span className="text-xs font-semibold">光伏电源 (PV)</span>
                  <span className={flowValueClass}>{data.source.pv.activePower.toFixed(1)} kW</span>
                </div>
                <div className="bg-white p-3 rounded shadow-sm border-l-4 border-blue-500 flex flex-col items-center">
                  <Zap className="text-blue-500 mb-1" />
                  <span className="text-xs font-semibold">电网电源 (Grid)</span>
                  <span className={flowValueClass}>{data.source.grid.activePower.toFixed(1)} kW</span>
                </div>
              </div>

              {/* Middle: Bus / Distribution */}
              <div className="flex items-center justify-center relative">
                 {/* Connection Lines (Simulated with absolute divs behind) */}
                 <div className="absolute inset-0 flex items-center justify-center -z-10">
                    <div className="w-full h-1 bg-slate-300"></div>
                    <div className="absolute w-1 h-full bg-slate-300"></div>
                 </div>

                 <div className="bg-slate-800 text-white w-24 h-24 rounded-full flex flex-col items-center justify-center shadow-lg z-20">
                    <Activity size={24} className="mb-1" />
                    <span className="text-xs text-slate-300">净负荷 (Net Load)</span>
                    <span className="font-bold">{data.load.totalPower.toFixed(0)} kW</span>
                 </div>
              </div>

              {/* Right Column: Storage & Load */}
              <div className="flex flex-col justify-around space-y-4">
                <div className="bg-white p-3 rounded shadow-sm border-r-4 border-orange-500 flex flex-col items-center">
                   <div className="flex items-center space-x-2 mb-1">
                      <TrendingUp size={16} className="text-orange-500" />
                      <span className="text-xs font-semibold">设施负荷 (Load)</span>
                   </div>
                   <span className={flowValueClass}>{data.load.totalPower.toFixed(1)} kW</span>
                </div>
                 <div className="bg-white p-3 rounded shadow-sm border-r-4 border-green-500 flex flex-col items-center">
                  <BatteryCharging className="text-green-500 mb-1" />
                  <span className="text-xs font-semibold">储能系统 (ESS)</span>
                  <div className="flex items-center space-x-2">
                    <span className={flowValueClass}>{Math.abs(data.storage.power).toFixed(1)} kW</span>
                    <span className="text-[10px] uppercase text-slate-500">{data.storage.status}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Alerts & Carbon Widget */}
        <div className="space-y-6">
           {/* Alerts */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex-1">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-800">实时告警 (Active Alarms)</h3>
              <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full font-bold">{data.alarms.length} New</span>
            </div>
            <div className="space-y-3">
              {data.alarms.map((alarm) => (
                <div key={alarm.id} className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg border border-red-100">
                  <AlertTriangle className="text-red-500 min-w-[20px]" size={20} />
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{alarm.message}</p>
                    <p className="text-xs text-slate-500">{alarm.time} • {alarm.severity.toUpperCase()}</p>
                  </div>
                </div>
              ))}
              {data.alarms.length === 0 && (
                <div className="text-center py-8 text-slate-400 text-sm">暂无告警 (No active alarms).</div>
              )}
            </div>
          </div>

          {/* Carbon Quick View */}
          <div className="bg-emerald-900 text-emerald-50 p-6 rounded-xl shadow-lg relative overflow-hidden">
             <div className="absolute right-[-20px] top-[-20px] opacity-10">
               <Leaf size={120} />
             </div>
             <h3 className="text-lg font-semibold mb-2">碳足迹 (Carbon Footprint)</h3>
             <div className="flex justify-between items-end">
               <div>
                 <p className="text-3xl font-bold">{data.carbon.totalEmissions} <span className="text-sm font-normal opacity-80">tons</span></p>
                 <p className="text-sm opacity-80 mt-1">今日碳排放 (Today's CO₂)</p>
               </div>
               <div className="text-right">
                 <p className="text-xl font-bold">{data.carbon.cleanEnergyRatio}%</p>
                 <p className="text-xs opacity-80">清洁能源占比</p>
               </div>
             </div>
          </div>
        </div>
      </div>

      {/* 4. Trends Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-6">24小时功率趋势 (Power Trends)</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={historyData}>
              <defs>
                <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.pv} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={COLORS.pv} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.load} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={COLORS.load} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Legend iconType="circle" />
              <Area type="monotone" dataKey="pv" stroke={COLORS.pv} fillOpacity={1} fill="url(#colorPv)" name="光伏发电 (PV)" />
              <Area type="monotone" dataKey="load" stroke={COLORS.load} fillOpacity={1} fill="url(#colorLoad)" name="总负荷 (Load)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Overview;