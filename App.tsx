
import React, { useState, useMemo } from 'react';
import { BLUEPRINTS, DECRYPTORS } from './constants';
import { Blueprint, Decryptor, InventionSkills } from './types';
import { calculateInvention } from './utils/calculations';
import { BlueprintCard } from './components/BlueprintCard';
import { SkillInput } from './components/SkillInput';
import { ResultDisplay } from './components/ResultDisplay';
import { Search, ShieldAlert, Cpu, Database, Microscope } from 'lucide-react';

const App: React.FC = () => {
  const [selectedBlueprint, setSelectedBlueprint] = useState<Blueprint>(BLUEPRINTS[0]);
  const [skills, setSkills] = useState<InventionSkills>({
    encryptionLevel: 4,
    science1Level: 4,
    science2Level: 4
  });
  const [selectedDecryptor, setSelectedDecryptor] = useState<Decryptor>(DECRYPTORS[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const inventionResult = useMemo(() => 
    calculateInvention(selectedBlueprint, skills, selectedDecryptor),
    [selectedBlueprint, skills, selectedDecryptor]
  );

  const filteredBlueprints = BLUEPRINTS.filter(bp => 
    bp.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 py-6 mb-8 sticky top-0 z-50 shadow-lg shadow-black/40 backdrop-blur-md bg-opacity-90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Microscope className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight uppercase">ISK-ventor</h1>
              <p className="text-xs text-blue-400 font-bold tracking-widest uppercase">EVE Industry Calculation Suite</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-slate-800/50 p-2 rounded-lg border border-slate-700">
            <Search className="text-slate-500 ml-2" size={18} />
            <input 
              type="text" 
              placeholder="Search Blueprints..." 
              className="bg-transparent border-none focus:ring-0 text-sm text-slate-100 w-48 lg:w-64"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Blueprint Selector */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800">
              <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Database size={14} /> Blueprint Database
              </h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {filteredBlueprints.length > 0 ? (
                  filteredBlueprints.map(bp => (
                    <BlueprintCard 
                      key={bp.id} 
                      blueprint={bp} 
                      isSelected={selectedBlueprint.id === bp.id}
                      onSelect={setSelectedBlueprint}
                    />
                  ))
                ) : (
                  <div className="text-slate-600 text-center py-8 bg-slate-800/20 rounded-lg border border-dashed border-slate-700">
                    No blueprints found
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Calculator & Analysis */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            
            {/* Top Section: Skills & Decryptors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Skills Card */}
              <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-800 flex flex-col gap-6">
                <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Cpu size={14} /> Character Skills
                </h2>
                <SkillInput 
                  label={selectedBlueprint.interface}
                  value={skills.encryptionLevel}
                  onChange={(val) => setSkills(s => ({...s, encryptionLevel: val}))}
                />
                <SkillInput 
                  label={selectedBlueprint.datacore1}
                  value={skills.science1Level}
                  onChange={(val) => setSkills(s => ({...s, science1Level: val}))}
                />
                <SkillInput 
                  label={selectedBlueprint.datacore2}
                  value={skills.science2Level}
                  onChange={(val) => setSkills(s => ({...s, science2Level: val}))}
                />
              </div>

              {/* Decryptors Card */}
              <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-800">
                <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <ShieldAlert size={14} /> Optional Decryptor
                </h2>
                <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2">
                  {DECRYPTORS.map((d) => (
                    <button
                      key={d.name}
                      onClick={() => setSelectedDecryptor(d)}
                      className={`w-full text-left p-3 rounded text-sm transition-colors border ${
                        selectedDecryptor.name === d.name 
                          ? 'bg-blue-600/20 border-blue-500/50 text-blue-100' 
                          : 'bg-slate-800/40 border-slate-700/50 text-slate-400 hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold">{d.name}</span>
                        <span className="text-[10px] bg-slate-700 px-1.5 py-0.5 rounded">
                          {d.probabilityMod > 1 ? `+${((d.probabilityMod - 1) * 100).toFixed(0)}%` : 
                           d.probabilityMod < 1 ? `-${((1 - d.probabilityMod) * 100).toFixed(0)}%` : 'Base'}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Results Display */}
            <ResultDisplay 
              result={inventionResult} 
              itemName={selectedBlueprint.name} 
              blueprint={selectedBlueprint}
            />
          </div>
        </div>
      </main>

      {/* Persistent CTA / Status */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 px-6 py-4 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="hidden md:block">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest block">Invention Probability</span>
              <span className="text-lg font-black text-blue-400">{(inventionResult.successProbability * 100).toFixed(1)}%</span>
            </div>
            <div className="hidden md:block">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest block">Expected ME/TE</span>
              <span className="text-lg font-black text-slate-100">{inventionResult.resultingME}% / {inventionResult.resultingTE}%</span>
            </div>
          </div>
          <button 
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-8 rounded-full transition-all shadow-lg shadow-blue-900/40 active:scale-95 text-sm uppercase tracking-widest"
            onClick={() => window.print()}
          >
            Export Sheet
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
