import React, { useState, useMemo } from 'react';
import { BUDGET_CATEGORIES, DEFAULT_GROUP_SIZE } from '../../data/budget';
import { formatINR } from '../../lib/utils';
import { SectionHeading } from '../common/SectionHeading';
import { 
  Users, 
  Train, 
  CreditCard, 
  Home, 
  Utensils, 
  Beer, 
  Music, 
  Waves, 
  Sparkles,
  RotateCcw,
  Sliders,
  TrendingDown,
  TrendingUp
} from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Train,
  CreditCard,
  Home,
  Utensils,
  Beer,
  Music,
  Waves,
  Sparkles,
};

export const BudgetCalculator: React.FC = () => {
  const [groupSize, setGroupSize] = useState<number>(DEFAULT_GROUP_SIZE);
  const [estimates, setEstimates] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    BUDGET_CATEGORIES.forEach((cat) => {
      initial[cat.id] = cat.defaultEstimated;
    });
    return initial;
  });

  const [actuals, setActuals] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    BUDGET_CATEGORIES.forEach((cat) => {
      initial[cat.id] = cat.defaultActual;
    });
    return initial;
  });

  const [compareMode, setCompareMode] = useState<boolean>(false);

  // Calculations
  const totalEstimated = useMemo(() => {
    return Object.values(estimates).reduce((sum, val) => sum + (Number(val) || 0), 0);
  }, [estimates]);

  const totalActual = useMemo(() => {
    return Object.values(actuals).reduce((sum, val) => sum + (Number(val) || 0), 0);
  }, [actuals]);

  const perPersonEstimated = useMemo(() => {
    return groupSize > 0 ? Math.round(totalEstimated / groupSize) : 0;
  }, [totalEstimated, groupSize]);

  const perPersonActual = useMemo(() => {
    return groupSize > 0 ? Math.round(totalActual / groupSize) : 0;
  }, [totalActual, groupSize]);

  const perPersonPerDay = useMemo(() => {
    return Math.round(perPersonEstimated / 5);
  }, [perPersonEstimated]);

  const budgetDifference = totalActual - totalEstimated;

  const handleEstimateChange = (id: string, value: number) => {
    setEstimates((prev) => ({
      ...prev,
      [id]: Math.max(0, value),
    }));
  };

  const handleActualChange = (id: string, value: number) => {
    setActuals((prev) => ({
      ...prev,
      [id]: Math.max(0, value),
    }));
  };

  const handleReset = () => {
    const resetEstimates: Record<string, number> = {};
    const resetActuals: Record<string, number> = {};
    BUDGET_CATEGORIES.forEach((cat) => {
      resetEstimates[cat.id] = cat.defaultEstimated;
      resetActuals[cat.id] = cat.defaultActual;
    });
    setEstimates(resetEstimates);
    setActuals(resetActuals);
    setGroupSize(DEFAULT_GROUP_SIZE);
  };

  return (
    <div className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        badge="Finance & Expense Planner"
        title="Interactive"
        highlight="Trip Budget Calculator"
        subtitle="Real-time expense projection: adjust group size, modify category budgets, compare estimated vs actual costs, and view automatic per-person splits."
      />

      {/* Top Stat Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
        {/* Card 1: Total Trip Cost */}
        <div className="glass-card rounded-3xl p-6 border border-white/10 relative overflow-hidden group">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Total Trip Budget
          </div>
          <div className="text-3xl sm:text-4xl font-black font-display text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-amber-300 mt-2">
            {formatINR(compareMode ? totalActual : totalEstimated)}
          </div>
          <div className="text-xs text-slate-300 mt-2 flex items-center gap-1.5">
            <span className="text-goa-orange font-semibold">Entire Crew ({groupSize} Boys)</span>
            <span>• 5 Days</span>
          </div>
        </div>

        {/* Card 2: Per Boy Share */}
        <div className="glass-card rounded-3xl p-6 border border-goa-orange/40 relative overflow-hidden shadow-glow-orange group">
          <div className="text-xs font-bold uppercase tracking-wider text-goa-orange">
            Per Boy Share
          </div>
          <div className="text-3xl sm:text-4xl font-black font-display text-white mt-2">
            {formatINR(compareMode ? perPersonActual : perPersonEstimated)}
          </div>
          <div className="text-xs text-slate-300 mt-2 flex items-center gap-1.5">
            <span className="text-goa-tealLight font-semibold">Equal Split</span>
            <span>among {groupSize} members</span>
          </div>
        </div>

        {/* Card 3: Daily Rate Per Boy */}
        <div className="glass-card rounded-3xl p-6 border border-white/10 relative overflow-hidden group">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Cost Per Day / Member
          </div>
          <div className="text-3xl sm:text-4xl font-black font-display text-teal-300 mt-2">
            {formatINR(perPersonPerDay)}
          </div>
          <div className="text-xs text-slate-300 mt-2">
            5 Days / 4 Nights duration
          </div>
        </div>

        {/* Card 4: Variance or Group Controller */}
        <div className="glass-card rounded-3xl p-6 border border-white/10 relative overflow-hidden group">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {compareMode ? 'Budget Variance' : 'Group Crew Size'}
          </div>
          {compareMode ? (
            <div>
              <div className={`text-3xl sm:text-4xl font-black font-display mt-2 flex items-center gap-1 ${
                budgetDifference > 0 ? 'text-rose-400' : 'text-emerald-400'
              }`}>
                {budgetDifference > 0 ? (
                  <>
                    <TrendingUp className="w-7 h-7" />
                    <span>+{formatINR(budgetDifference)}</span>
                  </>
                ) : (
                  <>
                    <TrendingDown className="w-7 h-7" />
                    <span>{formatINR(budgetDifference)}</span>
                  </>
                )}
              </div>
              <div className="text-xs text-slate-300 mt-2">
                {budgetDifference > 0 ? 'Over estimated budget' : 'Under estimated budget!'}
              </div>
            </div>
          ) : (
            <div>
              <div className="text-3xl sm:text-4xl font-black font-display text-white mt-2 flex items-center gap-2">
                <Users className="w-7 h-7 text-goa-tealLight" />
                <span>{groupSize} Boys</span>
              </div>
              <div className="text-xs text-emerald-400 font-semibold mt-2">
                Cost dynamically rebalanced
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Controller Toolbar */}
      <div className="glass-panel rounded-3xl p-6 border border-white/10 mb-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Group Size Stepper */}
          <div className="w-full md:w-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-goa-orange" />
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                Crew Members:
              </span>
            </div>

            <div className="flex items-center gap-2 bg-goa-dark/80 p-1.5 rounded-2xl border border-white/10">
              {[3, 4, 5, 6, 7, 8].map((size) => (
                <button
                  key={size}
                  onClick={() => setGroupSize(size)}
                  className={`w-9 h-9 rounded-xl text-xs font-black transition-all ${
                    groupSize === size
                      ? 'bg-gradient-to-r from-goa-orange to-amber-500 text-white shadow-glow-orange scale-105'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Mode Toggle & Reset */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <button
              onClick={() => setCompareMode(!compareMode)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all border ${
                compareMode
                  ? 'bg-indigo-600/30 border-indigo-500/50 text-indigo-300'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              <Sliders className="w-4 h-4 text-goa-tealLight" />
              <span>{compareMode ? 'Comparing: Est. vs Actual' : 'Enable Est. vs Actual View'}</span>
            </button>

            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 transition-colors"
              title="Reset all to initial defaults"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Visual Category Distribution Bar */}
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold uppercase tracking-wider text-[11px]">
              Budget Allocation Breakdown
            </span>
            <span>Total: {formatINR(totalEstimated)}</span>
          </div>

          <div className="w-full h-3 rounded-full overflow-hidden flex bg-white/5 p-0.5 gap-0.5">
            {BUDGET_CATEGORIES.map((cat, idx) => {
              const amount = estimates[cat.id] || 0;
              const pct = totalEstimated > 0 ? (amount / totalEstimated) * 100 : 0;
              const barColors = [
                'bg-orange-500',
                'bg-amber-500',
                'bg-teal-500',
                'bg-cyan-500',
                'bg-emerald-500',
                'bg-indigo-500',
                'bg-purple-500',
                'bg-pink-500',
              ];
              return (
                <div
                  key={cat.id}
                  style={{ width: `${pct}%` }}
                  className={`h-full rounded-sm ${barColors[idx % barColors.length]} transition-all`}
                  title={`${cat.name}: ${formatINR(amount)} (${pct.toFixed(1)}%)`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Category Expense Input Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {BUDGET_CATEGORIES.map((cat) => {
          const Icon = iconMap[cat.icon] || Sparkles;
          const estValue = estimates[cat.id] || 0;
          const actValue = actuals[cat.id] || 0;
          const perPersonCat = groupSize > 0 ? Math.round(estValue / groupSize) : 0;
          const catPct = totalEstimated > 0 ? ((estValue / totalEstimated) * 100).toFixed(1) : '0';

          return (
            <div
              key={cat.id}
              className="glass-card rounded-3xl p-5 sm:p-6 border border-white/10 hover:border-goa-orange/40 transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 text-goa-orange flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white font-display">
                        {cat.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-goa-tealLight shrink-0">
                    {catPct}% of total
                  </span>
                </div>

                {/* Per Boy Calculation Pill */}
                <div className="mt-4 px-3 py-1.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Share per Boy:</span>
                  <span className="font-bold text-goa-orange font-mono">
                    {formatINR(perPersonCat)}
                  </span>
                </div>
              </div>

              {/* Inputs */}
              <div className="space-y-3 pt-2">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center justify-between">
                    <span>Estimated Total (₹)</span>
                    <span className="text-slate-400 font-mono text-[10px]">Group Total</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">
                      ₹
                    </span>
                    <input
                      type="number"
                      min={0}
                      step={500}
                      value={estValue}
                      onChange={(e) => handleEstimateChange(cat.id, Number(e.target.value))}
                      className="w-full pl-8 pr-4 py-2 rounded-2xl bg-goa-dark/80 border border-white/10 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-goa-orange/50 transition-all"
                    />
                  </div>
                </div>

                {/* Actual Input (Shown in Compare Mode) */}
                {compareMode && (
                  <div className="space-y-1 pt-2 border-t border-white/5 animate-fadeIn">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-indigo-300 flex items-center justify-between">
                      <span>Actual Expenses Incurred (₹)</span>
                      <span className={`text-[10px] font-mono ${actValue > estValue ? 'text-rose-400' : 'text-emerald-400'}`}>
                        {actValue > estValue ? `+${formatINR(actValue - estValue)}` : formatINR(actValue - estValue)}
                      </span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-400 font-bold text-xs">
                        ₹
                      </span>
                      <input
                        type="number"
                        min={0}
                        step={500}
                        value={actValue}
                        onChange={(e) => handleActualChange(cat.id, Number(e.target.value))}
                        className="w-full pl-8 pr-4 py-2 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400/50 transition-all"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-4 rounded-2xl bg-white/5 border border-white/5 text-center text-xs text-slate-400">
        💡 Pure frontend React state. All numbers calculate instantaneously in memory with zero backend or storage persistence.
      </div>
    </div>
  );
};
