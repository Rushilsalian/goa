import React, { useState } from 'react';
import { CHECKLIST_ITEMS } from '../../data/essentials';
import { 
  CheckSquare, 
  Square, 
  Car, 
  Briefcase, 
  FileText, 
  HeartPulse, 
  RotateCcw
} from 'lucide-react';

export const Checklist: React.FC = () => {
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'packing' | 'car' | 'documents' | 'health'>('all');
  const [onlyEssential, setOnlyEssential] = useState<boolean>(false);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleReset = () => {
    setCheckedIds(new Set());
  };

  const filteredItems = CHECKLIST_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesEssential = !onlyEssential || item.essential;
    return matchesCategory && matchesEssential;
  });

  const totalFiltered = filteredItems.length;
  const checkedFiltered = filteredItems.filter((i) => checkedIds.has(i.id)).length;
  const progressPct = totalFiltered > 0 ? Math.round((checkedFiltered / totalFiltered) * 100) : 0;

  const categories = [
    { id: 'all', label: 'All Items', icon: CheckSquare },
    { id: 'packing', label: 'Gear & Clothes', icon: Briefcase },
    { id: 'car', label: 'Car & Highway', icon: Car },
    { id: 'documents', label: 'Documents & IDs', icon: FileText },
    { id: 'health', label: 'Health & First Aid', icon: HeartPulse },
  ];

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
      {/* Header & Progress Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold font-display text-white flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-goa-orange" />
            <span>Interactive Expedition Checklist</span>
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Check off items as you pack. Uses React state in memory — no cookies or local storage.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-xs font-mono font-bold text-goa-tealLight">
              {checkedFiltered} / {totalFiltered} Ready ({progressPct}%)
            </div>
            <div className="w-36 sm:w-44 h-2 bg-white/10 rounded-full mt-1 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-goa-orange to-goa-tealLight rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            title="Clear all checkboxes"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Pills & Essential Filter */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-2 border-t border-white/5">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-goa-orange text-white shadow-glow-orange'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setOnlyEssential(!onlyEssential)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border shrink-0 ${
            onlyEssential
              ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
              : 'bg-white/5 border-white/5 text-slate-400 hover:text-white'
          }`}
        >
          {onlyEssential ? '★ Showing Must-Haves Only' : 'Show All Items'}
        </button>
      </div>

      {/* Checklist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
        {filteredItems.map((item) => {
          const isChecked = checkedIds.has(item.id);
          return (
            <div
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 select-none ${
                isChecked
                  ? 'bg-goa-card/40 border-emerald-500/30 opacity-75'
                  : 'bg-goa-card/80 border-white/10 hover:border-white/20'
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {isChecked ? (
                  <CheckSquare className="w-5 h-5 text-emerald-400" />
                ) : (
                  <Square className="w-5 h-5 text-slate-500" />
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-semibold transition-all ${
                    isChecked ? 'line-through text-slate-400' : 'text-white'
                  }`}>
                    {item.title}
                  </span>
                  {item.essential && (
                    <span className="text-[10px] font-black uppercase tracking-wider text-goa-orange bg-goa-orange/10 px-1.5 py-0.5 rounded shrink-0">
                      Must Have
                    </span>
                  )}
                </div>
                {item.description && (
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
