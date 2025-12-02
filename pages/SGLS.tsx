import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Sun, 
  Battery, 
  ArrowDownCircle, 
  Thermometer, 
  Gauge, 
  Cpu,
  Activity
} from 'lucide-react';
import { INITIAL_MOCK_DATA, fluctuate } from '../constants';
import { SystemState } from '../types';

const TelemetryItem: React.FC<{ label: string; value: string | number; unit?: string; alert?: boolean }> = ({ label, value, unit, alert }) => (
  <div className={`p-3 rounded-lg border ${alert ? 'bg-red-50 border-red-200' : 'bg-slate-50 border-slate-100'} flex justify-between items-center`}>
    <span className="text-sm text-slate-500 font-medium">{label}</span>
    <span className={`font-mono font-bold ${alert ? 'text-red-600' : 'text-slate-800'}`}>
      {value} <span className="text-xs text-slate-400 font-normal ml-1">{unit}</span>
    </span>
  </div>
);

const SectionHeader: React.FC<{ title: string; icon: any }> = ({ title, icon: Icon }) => (
  <div className="flex items-center space-x-2 mb-4 border-b border-slate-100 pb-2">
    <Icon className="text-blue-600" size={20} />
    <h3 className="text-lg font-bold text-slate-800">{title}</h3>
  </div>
);

const SGLS: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'source' | 'grid' | 'load' | 'storage'>('source');
  const [data, setData] = useState<SystemState>(INITIAL_MOCK_DATA);

  // Simple simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        ...prev,
        source: {
          pv: {
            ...prev.source.pv,
            voltage: { a: fluctuate(220), b: fluctuate(220), c: fluctuate(220) },
            activePower: fluctuate(prev.source.pv.activePower),
            current: { a: fluctuate(45), b: fluctuate(45), c: fluctuate(45) }
          },
          grid: prev.source.grid 
        },
        storage: {
          ...prev.storage,
          voltage: fluctuate(prev.storage.voltage, 0.001)
        }
      }));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const tabs = [
    { id: 'source', label: '电源侧 (Source)', icon: Sun },
    { id: 'grid', label: '电网侧 (Grid)', icon: Zap },
    { id: 'load', label: '负荷侧 (Load)', icon: ArrowDownCircle },
    { id: 'storage', label: '储能侧 (Storage)', icon: Battery },
  ];

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex bg-white p-1 rounded-lg border border-slate-200 shadow-sm w-fit">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <tab.icon size={16} className="mr-2" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Telemetry Panel */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* SOURCE VIEW */}
          {activeTab === 'source' && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 animate-fade-in">
              <SectionHeader title="光伏逆变器参数 (PV Inverter)" icon={Sun} />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                 {/* 3-Phase Voltage */}
                 <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <h4 className="text-sm font-bold text-slate-700 mb-3 flex items-center"><Zap size={14} className="mr-1"/> 相电压 (Phase Voltage)</h4>
                    <div className="space-y-2">
                       <TelemetryItem label="Ua" value={data.source.pv.voltage.a} unit="V" />
                       <TelemetryItem label="Ub" value={data.source.pv.voltage.b} unit="V" />
                       <TelemetryItem label="Uc" value={data.source.pv.voltage.c} unit="V" />
                    </div>
                 </div>
                 {/* 3-Phase Current */}
                 <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <h4 className="text-sm font-bold text-slate-700 mb-3 flex items-center"><Activity size={14} className="mr-1"/> 相电流 (Phase Current)</h4>
                    <div className="space-y-2">
                       <TelemetryItem label="Ia" value={data.source.pv.current.a} unit="A" />
                       <TelemetryItem label="Ib" value={data.source.pv.current.b} unit="A" />
                       <TelemetryItem label="Ic" value={data.source.pv.current.c} unit="A" />
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 <TelemetryItem label="总有功功率 (Total P)" value={data.source.pv.activePower} unit="kW" />
                 <TelemetryItem label="无功功率 (Total Q)" value={data.source.pv.reactivePower} unit="kVar" />
                 <TelemetryItem label="功率因数 (PF)" value={data.source.pv.powerFactor} />
                 <TelemetryItem label="频率 (Freq)" value={data.source.pv.frequency} unit="Hz" />
              </div>

              <SectionHeader title="环境数据 (Environmental)" icon={Thermometer} />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 <TelemetryItem label="辐照度 (Irradiance)" value={data.source.pv.irradiance} unit="W/m²" />
                 <TelemetryItem label="组件温度 (Temp)" value={data.source.pv.temperature} unit="°C" />
                 <TelemetryItem label="日发电量 (Daily Yield)" value={data.source.pv.dailyGeneration} unit="kWh" />
                 <TelemetryItem label="效率 (Efficiency)" value={19.2} unit="%" />
              </div>
            </div>
          )}

          {/* GRID VIEW */}
          {activeTab === 'grid' && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 animate-fade-in">
              <SectionHeader title="并网点 (PCC / Grid Connection)" icon={Zap} />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                 {/* High Voltage Side */}
                 <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <h4 className="text-sm font-bold text-blue-800 mb-3">10kV 进线 (Incoming)</h4>
                    <div className="space-y-2">
                       <TelemetryItem label="Ua" value={data.source.grid.voltage.a} unit="V" />
                       <TelemetryItem label="Ub" value={data.source.grid.voltage.b} unit="V" />
                       <TelemetryItem label="Uc" value={data.source.grid.voltage.c} unit="V" />
                    </div>
                 </div>
                 
                 <div className="col-span-2 grid grid-cols-2 gap-4">
                    <TelemetryItem label="总有功功率 (Active P)" value={data.source.grid.activePower} unit="kW" />
                    <TelemetryItem label="视在功率 (Apparent S)" value={data.source.grid.apparentPower} unit="kVA" />
                    <TelemetryItem label="频率 (Freq)" value={data.source.grid.frequency} unit="Hz" />
                    <TelemetryItem label="功率因数 (PF)" value={data.source.grid.powerFactor} />
                    <TelemetryItem label="不平衡率 (Unbalance)" value={0.8} unit="%" />
                    <TelemetryItem label="变压器负载 (Load %)" value={65.2} unit="%" />
                 </div>
              </div>
            </div>
          )}

           {/* LOAD VIEW */}
           {activeTab === 'load' && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 animate-fade-in">
              <SectionHeader title="负荷分项 (Load Breakdown)" icon={ArrowDownCircle} />
              <div className="space-y-4">
                 <div className="bg-orange-50 p-4 rounded-lg border border-orange-100 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-orange-800 font-bold uppercase">工厂总负荷 (Total Facility Load)</p>
                      <p className="text-3xl font-bold text-orange-900">{data.load.totalPower} <span className="text-base font-normal">kW</span></p>
                    </div>
                    <Gauge size={48} className="text-orange-300" />
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {data.load.breakdown.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                        <span className="font-medium text-slate-700">{item.name}</span>
                        <div className="text-right">
                          <span className="block font-bold text-slate-900">{item.value} kW</span>
                          <div className="w-24 h-1.5 bg-slate-200 rounded-full mt-1 overflow-hidden">
                             <div className="h-full bg-blue-500" style={{ width: `${(item.value / data.load.totalPower) * 100}%` }}></div>
                          </div>
                        </div>
                      </div>
                   ))}
                 </div>
              </div>
            </div>
          )}

          {/* STORAGE VIEW */}
          {activeTab === 'storage' && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 animate-fade-in">
              <SectionHeader title="BMS & PCS 状态 (Status)" icon={Battery} />
              
              <div className="flex items-center justify-center p-8 bg-slate-50 rounded-xl mb-6 border border-slate-100">
                 <div className="relative w-48 h-24">
                   {/* Simplified Battery Graphic */}
                   <div className="border-4 border-slate-400 rounded-lg h-full w-full p-2 relative flex items-center">
                      <div 
                        className={`h-full rounded transition-all duration-500 ${data.storage.soc > 20 ? 'bg-green-500' : 'bg-red-500'}`} 
                        style={{ width: `${data.storage.soc}%` }}
                      ></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                         <span className="text-2xl font-bold text-slate-900 bg-white/80 px-2 rounded backdrop-blur-sm">{data.storage.soc.toFixed(1)}% SOC</span>
                      </div>
                   </div>
                   <div className="absolute right-[-12px] top-[20%] w-[12px] h-[60%] bg-slate-400 rounded-r-md"></div>
                 </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                 <TelemetryItem label="状态 (Status)" value={data.storage.status} />
                 <TelemetryItem label="SOH (健康度)" value={data.storage.soh} unit="%" />
                 <TelemetryItem label="电池组电压 (Voltage)" value={data.storage.voltage} unit="V" />
                 <TelemetryItem label="电流 (Current)" value={data.storage.current} unit="A" />
                 <TelemetryItem label="有功功率 (Active Power)" value={Math.abs(data.storage.power)} unit="kW" />
                 <TelemetryItem label="最高单体温度 (Max Cell Temp)" value={data.storage.temperature} unit="°C" />
              </div>
            </div>
          )}

        </div>

        {/* Side Panel: Events & Status */}
        <div className="space-y-6">
           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
             <h3 className="font-bold text-slate-800 mb-4">设备状态 (Device Status)</h3>
             <ul className="space-y-3">
               {[
                 { name: 'PV Inverter 01', status: '在线 (Online)', color: 'bg-green-500' },
                 { name: 'PV Inverter 02', status: '在线 (Online)', color: 'bg-green-500' },
                 { name: 'Grid Meter', status: '在线 (Online)', color: 'bg-green-500' },
                 { name: 'ESS PCS', status: '待机 (Standby)', color: 'bg-yellow-500' },
                 { name: 'HVAC Controller', status: '在线 (Online)', color: 'bg-green-500' },
               ].map((dev, i) => (
                 <li key={i} className="flex items-center justify-between text-sm">
                   <span className="text-slate-600">{dev.name}</span>
                   <div className="flex items-center">
                     <span className={`w-2 h-2 rounded-full ${dev.color} mr-2`}></span>
                     <span className="font-medium">{dev.status}</span>
                   </div>
                 </li>
               ))}
             </ul>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SGLS;