import { CareerTraits, tradeoffs, softwareDeveloperPath, contentCreatorPath, calculateCareerScore } from '../lib/simulationEngine';
import { Scale, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface TradeoffEngineProps {
  traits: CareerTraits;
  onContinue: () => void;
}

export function TradeoffEngine({ traits, onContinue }: TradeoffEngineProps) {
  const devScore = calculateCareerScore(traits, softwareDeveloperPath);
  const creatorScore = calculateCareerScore(traits, contentCreatorPath);

  const getBarWidth = (value: number) => Math.round(value * 100);

  const getComparison = (dev: number, creator: number) => {
    const diff = dev - creator;
    if (diff > 20) return { winner: 'dev', label: 'Strong for Dev' };
    if (diff > 5) return { winner: 'dev', label: 'Better for Dev' };
    if (diff < -20) return { winner: 'creator', label: 'Strong for Creator' };
    if (diff < -5) return { winner: 'creator', label: 'Better for Creator' };
    return { winner: 'tie', label: 'Neutral' };
  };

  // Personalized adjustments
  const personalizedTradeoffs = tradeoffs.map(t => {
    let devAdjust = t.dev.value;
    let creatorAdjust = t.creator.value;

    // Adjust based on traits
    if (t.factor === 'Income Stability' && traits.motivation.income_urgency > 0.6) {
      devAdjust += 0.1;
    }
    if (t.factor === 'Risk Level' && traits.behavioral.risk_tolerance < 0.4) {
      devAdjust += 0.15;
      creatorAdjust -= 0.15;
    }
    if (t.factor === 'Time to First Income' && traits.motivation.income_urgency > 0.7) {
      devAdjust += 0.1;
    }
    if (t.factor === 'Skill Compounding' && traits.behavioral.consistency > 0.7) {
      devAdjust += 0.1;
    }

    return {
      ...t,
      dev: { ...t.dev, value: Math.min(1, devAdjust) },
      creator: { ...t.creator, value: Math.min(1, Math.max(0, creatorAdjust)) }
    };
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Scale className="w-6 h-6 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Trade-off Analysis</h1>
          <p className="text-slate-400 max-w-3xl mx-auto">
            A detailed comparison of key factors between both career paths, personalized to your traits.
          </p>
        </div>

        {/* Score Summary */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-400 mb-1">Software Developer</div>
                <div className={`text-4xl font-bold ${devScore >= 60 ? 'text-emerald-400' : devScore >= 40 ? 'text-amber-400' : 'text-rose-400'}`}>
                  {Math.round(devScore)}
                </div>
              </div>
              <div className="text-right text-sm text-slate-500">
                <div>Alignment Score</div>
                <div className="text-cyan-400">{devScore >= creatorScore ? '+' : ''}{Math.round(devScore - creatorScore)} vs Creator</div>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-400 mb-1">Content Creator</div>
                <div className={`text-4xl font-bold ${creatorScore >= 60 ? 'text-emerald-400' : creatorScore >= 40 ? 'text-amber-400' : 'text-rose-400'}`}>
                  {Math.round(creatorScore)}
                </div>
              </div>
              <div className="text-right text-sm text-slate-500">
                <div>Alignment Score</div>
                <div className="text-pink-400">{creatorScore >= devScore ? '+' : ''}{Math.round(creatorScore - devScore)} vs Dev</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tradeoff Table */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden mb-8">
          <div className="grid grid-cols-4 gap-4 p-4 border-b border-slate-700 bg-slate-800/50">
            <div className="font-semibold text-white">Factor</div>
            <div className="font-semibold text-cyan-400 text-center">Software Dev</div>
            <div className="font-semibold text-pink-400 text-center">Content Creator</div>
            <div className="font-semibold text-slate-400 text-center">Comparison</div>
          </div>

          <div className="divide-y divide-slate-700">
            {personalizedTradeoffs.map((t, idx) => {
              const comparison = getComparison(t.dev.value, t.creator.value);

              return (
                <div key={idx} className="grid grid-cols-4 gap-4 p-4 hover:bg-slate-700/20 transition-colors">
                  <div>
                    <div className="font-medium text-white text-sm">{t.factor}</div>
                    <div className="text-xs text-slate-500 mt-1">{t.description}</div>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-1">
                    <div className="w-20 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-cyan-500"
                        style={{ width: `${getBarWidth(t.dev.value)}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-400">{t.dev.label}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-1">
                    <div className="w-20 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-pink-500"
                        style={{ width: `${getBarWidth(t.creator.value)}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-400">{t.creator.label}</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                      comparison.winner === 'dev'
                        ? 'bg-cyan-500/20 text-cyan-400'
                        : comparison.winner === 'creator'
                        ? 'bg-pink-500/20 text-pink-400'
                        : 'bg-slate-700 text-slate-400'
                    }`}>
                      {comparison.winner === 'dev' && <TrendingUp className="w-3 h-3" />}
                      {comparison.winner === 'creator' && <TrendingUp className="w-3 h-3" />}
                      {comparison.winner === 'tie' && <Minus className="w-3 h-3" />}
                      {comparison.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Personalized Insight */}
        <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 mb-8">
          <h3 className="font-semibold text-white mb-4">Personalized Analysis</h3>
          <div className="space-y-4 text-sm text-slate-300">
            {traits.behavioral.consistency > 0.6 && (
              <p className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                Your high consistency score benefits both paths but is especially critical for content creation success.
              </p>
            )}
            {traits.behavioral.risk_tolerance < 0.4 && (
              <p className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                Your preference for stability makes software development more aligned with your risk profile.
              </p>
            )}
            {traits.motivation.income_urgency > 0.7 && (
              <p className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                Your high income urgency strongly favors software development, which has more predictable income timelines.
              </p>
            )}
            {traits.cognitive.creativity > 0.7 && (
              <p className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-pink-400 mt-0.5 flex-shrink-0" />
                Your high creativity is a valuable asset for content creation. Combined with patience, this could lead to success.
              </p>
            )}
          </div>
        </div>

        {/* Continue Button */}
        <div className="text-center">
          <button
            onClick={onContinue}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/25"
          >
            Check for Potential Conflicts
          </button>
        </div>
      </div>
    </div>
  );
}
