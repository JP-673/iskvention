
import React from 'react';
import { Blueprint } from '../types';
import { Box, Target, Layers } from 'lucide-react';

interface BlueprintCardProps {
  blueprint: Blueprint;
  isSelected: boolean;
  onSelect: (blueprint: Blueprint) => void;
}

export const BlueprintCard: React.FC<BlueprintCardProps> = ({ blueprint, isSelected, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(blueprint)}
      className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
        isSelected 
          ? 'bg-blue-900/30 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]' 
          : 'bg-slate-800/50 border-slate-700 hover:border-slate-500'
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-lg text-slate-100">{blueprint.name}</h3>
        <span className="text-xs px-2 py-1 bg-slate-700 rounded text-slate-300 uppercase tracking-wider">
          {blueprint.category}
        </span>
      </div>
      <div className="space-y-1 text-sm text-slate-400">
        <div className="flex items-center gap-2">
          <Target size={14} className="text-blue-400" />
          <span>Base Prob: {(blueprint.baseProbability * 100).toFixed(0)}%</span>
        </div>
        <div className="flex items-center gap-2">
          <Layers size={14} className="text-purple-400" />
          <span>Runs: {blueprint.baseMaxRuns}</span>
        </div>
      </div>
    </div>
  );
};
