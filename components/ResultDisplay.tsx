
import React from 'react';
import { InventionResult } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { Zap, Info, ArrowUpRight, HelpCircle, Package, HardDrive, Cpu } from 'lucide-react';

interface ResultDisplayProps {
  result: InventionResult;
  itemName: string;
  blueprint: any; // Using any for brevity, should be Blueprint type
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, itemName, blueprint }) => {
  const chartData = [
    { name: 'Success', value: result.successProbability },
    { name: 'Failure', value: 1 - result.successProbability },
  ];

  const COLORS = ['#3b82f6', '#1e293b'];

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-slate-900/80 rounded-xl p-6 border border-slate-700 backdrop-blur-sm">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Zap className="text-yellow-400" /> Invention Projection
          </h2>
          <div className="group relative">
            <HelpCircle size={18} className="text-slate-500 cursor-help hover:text-slate-300 transition-colors" />
            <div className="absolute right-0 top-full mt-2 w-64 p-3 bg-slate-800 border border-slate-700 rounded-lg shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 text-xs leading-relaxed text-slate-300">
              <span className="font-bold text-white block mb-1">Invention Base Stats:</span>
              All T2 inventions have a base penalty of <span className="text-red-400 font-bold">-2% ME</span> and <span className="text-red-400 font-bold">-2% TE</span>. Decryptors modify these values up or down from that -2% starting point.
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col items-center justify-center relative">
            <div className="h-48 w-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    startAngle={90}
                    endAngle={450}
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-4">
              <span className="text-3xl font-black text-white">{(result.successProbability * 100).toFixed(1)}%</span>
              <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Success Rate</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
              <div className="flex justify-between items-center mb-1">
                <span className="text-slate-400 text-sm">Target Blueprint</span>
                <span className="text-blue-400 font-bold text-sm">T2 BPC</span>
              </div>
              <div className="text-lg font-bold text-slate-100">{itemName}</div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50 relative overflow-hidden group">
                <div className="text-xs text-slate-500 uppercase font-bold mb-1">Material Eff.</div>
                <div className={`text-xl font-mono ${result.resultingME >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {result.resultingME > 0 ? `+${result.resultingME}` : result.resultingME}%
                </div>
              </div>
              <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50 relative overflow-hidden">
                <div className="text-xs text-slate-500 uppercase font-bold mb-1">Time Eff.</div>
                <div className={`text-xl font-mono ${result.resultingTE >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {result.resultingTE > 0 ? `+${result.resultingTE}` : result.resultingTE}%
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50 flex justify-between items-center">
              <div>
                <div className="text-xs text-slate-500 uppercase font-bold">Max Runs</div>
                <div className="text-2xl font-black text-slate-100">{Math.floor(result.resultingRuns)}</div>
              </div>
              <div className="bg-blue-600/20 text-blue-400 p-2 rounded">
                <ArrowUpRight size={24} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Materials Requirements Section */}
      <div className="bg-slate-900/80 rounded-xl p-6 border border-slate-800">
        <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
          <Package size={14} className="text-blue-500" /> Materials Per Attempt
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/50 flex items-center gap-4">
            <div className="bg-slate-700 p-2 rounded">
              <HardDrive size={20} className="text-blue-300" />
            </div>
            <div>
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Required Interface</div>
              <div className="text-sm font-semibold text-slate-200">{blueprint.interface}</div>
              <div className="text-[10px] text-slate-400 italic">Not consumed</div>
            </div>
          </div>
          <div className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/50 flex items-center gap-4">
            <div className="bg-slate-700 p-2 rounded">
              <Cpu size={20} className="text-purple-300" />
            </div>
            <div>
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Datacore 1</div>
              <div className="text-sm font-semibold text-slate-200">2x {blueprint.datacore1}</div>
              <div className="text-[10px] text-red-400 uppercase font-bold">Consumed</div>
            </div>
          </div>
          <div className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/50 flex items-center gap-4">
            <div className="bg-slate-700 p-2 rounded">
              <Cpu size={20} className="text-purple-300" />
            </div>
            <div>
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Datacore 2</div>
              <div className="text-sm font-semibold text-slate-200">2x {blueprint.datacore2}</div>
              <div className="text-[10px] text-red-400 uppercase font-bold">Consumed</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3 bg-blue-900/20 p-3 rounded border border-blue-800/30">
        <Info className="text-blue-400 shrink-0 mt-0.5" size={16} />
        <p className="text-xs text-blue-200 leading-relaxed">
          The <span className="font-bold">-2% base penalty</span> is applied to all invented BPCs. Use Decryptors to improve these values. Standard invention consumes datacores even on failure.
        </p>
      </div>
    </div>
  );
};
