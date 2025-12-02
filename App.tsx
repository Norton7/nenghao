import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  FileText, 
  BrainCircuit, 
  Settings, 
  Bell, 
  Leaf, 
  Zap, 
  Menu,
  X
} from 'lucide-react';
import Overview from './pages/Overview';
import SGLS from './pages/SGLS';
import Analysis from './pages/Analysis';
import Forecast from './pages/Forecast';
import Carbon from './pages/Carbon';

// Define the available views
type View = 'overview' | 'analysis' | 'reports' | 'forecast' | 'settings' | 'alarms' | 'carbon' | 'sgls';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Navigation Items
  const navItems = [
    { id: 'overview', label: '能耗概览 (Overview)', icon: LayoutDashboard },
    { id: 'sgls', label: '源网荷储 (Source-Grid)', icon: Zap },
    { id: 'analysis', label: '能耗分析 (Analysis)', icon: Activity },
    { id: 'forecast', label: '能源预测 (AI Forecast)', icon: BrainCircuit },
    { id: 'carbon', label: '能碳管理 (Carbon)', icon: Leaf },
    { id: 'alarms', label: '报警中心 (Alarms)', icon: Bell },
    { id: 'settings', label: '系统设置 (Settings)', icon: Settings },
  ];

  const renderContent = () => {
    switch (currentView) {
      case 'overview':
        return <Overview onViewChange={setCurrentView} />;
      case 'sgls':
        return <SGLS />;
      case 'analysis':
        return <Analysis />;
      case 'forecast':
        return <Forecast />;
      case 'carbon':
        return <Carbon />;
      default:
        return (
          <div className="flex items-center justify-center h-full text-slate-400">
            <div className="text-center">
              <Settings className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <h2 className="text-xl font-semibold">功能建设中 (Module Under Construction)</h2>
              <p>该模块正在开发中 (This module is currently being implemented).</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-slate-900 text-white transition-all duration-300 flex flex-col shadow-xl z-20`}
      >
        <div className="p-4 flex items-center justify-between border-b border-slate-700 h-16">
          {isSidebarOpen ? (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <Zap className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-lg tracking-tight">EcoGrid AI</span>
            </div>
          ) : (
             <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mx-auto">
                <Zap className="text-white w-5 h-5" />
              </div>
          )}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-slate-400 hover:text-white">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentView(item.id as View)}
                  className={`flex items-center w-full p-3 rounded-lg transition-colors ${
                    currentView === item.id
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <item.icon size={22} className="min-w-[22px]" />
                  {isSidebarOpen && (
                    <span className="ml-3 text-sm font-medium whitespace-nowrap truncate">{item.label}</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center space-x-3">
            <img 
              src="https://picsum.photos/40/40" 
              alt="User" 
              className="w-8 h-8 rounded-full ring-2 ring-slate-600" 
            />
            {isSidebarOpen && (
              <div className="overflow-hidden">
                <p className="text-sm font-semibold truncate">管理员 (Admin)</p>
                <p className="text-xs text-slate-500 truncate">系统工程师 (System Eng)</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm z-10">
          <h1 className="text-xl font-bold text-slate-800">
            {navItems.find(i => i.id === currentView)?.label}
          </h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center bg-slate-100 px-3 py-1.5 rounded-full">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mr-2"></div>
              <span className="text-xs font-medium text-slate-600">系统正常 (System Normal)</span>
            </div>
            <div className="text-sm text-slate-500">
              {new Date().toLocaleDateString()}
            </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto bg-slate-50 p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;