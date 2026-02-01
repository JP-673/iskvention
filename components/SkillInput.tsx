
import React from 'react';

interface SkillInputProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
}

export const SkillInput: React.FC<SkillInputProps> = ({ label, value, onChange }) => {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-slate-400 uppercase tracking-tight">{label}</label>
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((level) => (
          <button
            key={level}
            onClick={() => onChange(level)}
            className={`w-8 h-8 rounded-sm font-bold flex items-center justify-center transition-all ${
              value >= level 
                ? 'bg-blue-600 text-white border-blue-400 shadow-[0_0_8px_rgba(37,99,235,0.4)]' 
                : 'bg-slate-800 text-slate-500 border border-slate-700 hover:border-slate-500'
            }`}
          >
            {level}
          </button>
        ))}
      </div>
    </div>
  );
};
