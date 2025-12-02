import React, { useState } from 'react';
import { BrainCircuit, Sparkles } from 'lucide-react';
import { getEnergyOptimizationAdvice } from '../services/geminiService';
import { INITIAL_MOCK_DATA } from '../constants';
import ReactMarkdown from 'react-markdown';

const Forecast: React.FC = () => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerateAdvice = async () => {
    setLoading(true);
    setAdvice(null);
    try {
      const result = await getEnergyOptimizationAdvice(INITIAL_MOCK_DATA);
      setAdvice(result);
    } catch (e) {
      setAdvice("Error generating advice.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-900 to-purple-900 text-white p-8 rounded-2xl shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 p-10 opacity-10">
          <BrainCircuit size={200} />
        </div>
        
        <h2 className="text-3xl font-bold mb-4 flex items-center">
          <Sparkles className="mr-3 text-yellow-400" /> AI 能源预测与优化 (AI Energy Forecast)
        </h2>
        <p className="text-indigo-200 max-w-2xl text-lg mb-8">
          利用 Gemini AI 的强大功能，根据实时遥测数据预测负荷尖峰、优化电池调度策略并降低碳排放强度。
          (Leverage Gemini AI to predict load spikes and optimize battery scheduling.)
        </p>

        {!loading && !advice && (
          <button 
            onClick={handleGenerateAdvice}
            className="bg-white text-indigo-900 px-6 py-3 rounded-lg font-bold shadow-lg hover:bg-indigo-50 transition-colors flex items-center"
          >
            <BrainCircuit className="mr-2" /> 生成 AI 策略报告 (Generate Report)
          </button>
        )}
        
        {loading && (
           <div className="flex items-center space-x-3 text-white">
             <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
             <span>正在分析数据 (Analyzing telemetry data)...</span>
           </div>
        )}
      </div>

      {advice && (
        <div className="bg-white p-8 rounded-xl shadow-md border border-slate-100 prose prose-slate max-w-none">
          <h3 className="text-xl font-bold text-slate-900 border-b pb-4 mb-4">优化策略建议 (Optimization Strategy)</h3>
          <div className="text-slate-700 whitespace-pre-wrap font-sans text-sm">
             <ReactMarkdown>{advice}</ReactMarkdown>
          </div>
        </div>
      )}

      {/* Mock Forecast Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
           <h3 className="font-bold text-slate-800 mb-2">负荷预测 - 未来24小时 (Predicted Load)</h3>
           <div className="h-48 bg-slate-50 rounded flex items-center justify-center text-slate-400">
             图表占位符: AI 预测曲线 vs 实际曲线
           </div>
         </div>
         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
           <h3 className="font-bold text-slate-800 mb-2">电池调度建议 (Battery Schedule)</h3>
            <div className="h-48 bg-slate-50 rounded flex items-center justify-center text-slate-400">
             图表占位符: 充放电调度计划
           </div>
         </div>
      </div>
    </div>
  );
};

export default Forecast;