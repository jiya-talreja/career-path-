import { useState, useEffect } from 'react';
import { CareerTraits, softwareDeveloperPath, contentCreatorPath, calculateCareerScore, adjustTraitsForWhatIf } from '../lib/simulationEngine';
import { Sliders, Code, Video, RotateCcw, Play } from 'lucide-react';

interface WhatIfSimulatorProps {
  traits: CareerTraits;
  onContinue: () => void;
}

export function WhatIfSimulator({ traits, onContinue }: WhatIfSimulatorProps) {
  const [adjustments, setAdjustments] = useState({
    consistency: traits.behavioral.consistency,
    riskTolerance: traits.behavioral.risk_tolerance
  });

  const [activeTraits, setActiveTraits] = useState(traits);
  const [hasChanged, setHasChanged] = useState(false);

  useEffect(() => {
    const newTraits = adjustTraitsForWhatIf(traits, {
      consistency: adjustments.consistency,
      riskTolerance: adjustments.riskTolerance
    });
    setActiveTraits(newTraits);
    setHasChanged(
      adjustments.consistency !== traits.behavioral.consistency ||
      adjustments.riskTolerance !== traits.behavioral.risk_tolerance
    );
  }, [adjustments, traits]);

  const devScore = calculateCareerScore(activeTraits, softwareDeveloperPath);
  const creatorScore = calculateCareerScore(activeTraits, contentCreatorPath);

  const originalDevScore = calculateCareerScore(traits, softwareDeveloperPath);
  const originalCreatorScore = calculateCareerScore(traits, contentCreatorPath);

  const getScoreChange = (current: number, original: number) => {
    const diff = Math.round(current - original);
    if (diff === 0) return null;
    return diff > 0 ? `+${diff}` : `${diff}`;
  };

  const resetSliders = () => {
    setAdjustments({
      consistency: traits.behavioral.consistency,
      riskTolerance: traits.behavioral.risk_tolerance
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <Sliders className="w-6 h-6 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">What-If Simulator</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Explore how changing your behavioral traits would affect your career alignment scores. This helps you understand what factors matter most.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Sliders Panel */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 sticky top-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white">Adjustable Traits</h2>
                {hasChanged && (
                  <button
                    onClick={resetSliders}
                    className="flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Reset
                  </button>
                )}
              </div>

              <div className="space-y-8">
                {/* Consistency Slider */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-400">Consistency</span>
                    <span className="text-white font-medium">
                      {Math.round(adjustments.consistency * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={adjustments.consistency * 100}
                    onChange={(e) => setAdjustments({ ...adjustments, consistency: parseInt(e.target.value) / 100 })}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider-thumb"
                    style={{
                      background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${adjustments.consistency * 100}%, #334155 ${adjustments.consistency * 100}%, #334155 100%)`
                    }}
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>Inconsistent</span>
                    <span>Very Consistent</span>
                  </div>
                </div>

                {/* Risk Tolerance Slider */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-400">Risk Tolerance</span>
                    <span className="text-white font-medium">
                      {Math.round(adjustments.riskTolerance * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={adjustments.riskTolerance * 100}
                    onChange={(e) => setAdjustments({ ...adjustments, riskTolerance: parseInt(e.target.value) / 100 })}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #f472b6 0%, #f472b6 ${adjustments.riskTolerance * 100}%, #334155 ${adjustments.riskTolerance * 100}%, #334155 100%)`
                    }}
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>Risk Averse</span>
                    <span>Risk Seeking</span>
                  </div>
                </div>
              </div>

              {/* Impact Summary */}
              <div className="mt-8 pt-6 border-t border-slate-700">
                <div className="text-sm text-slate-400 mb-4">
                  Changing these traits has the following effects:
                </div>
                <div className="space-y-2 text-xs">
                  {adjustments.consistency > traits.behavioral.consistency &&
                    adjustments.consistency - traits.behavioral.consistency > 0.1 && (
                    <div className="flex items-start gap-2 text-emerald-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5" />
                      Higher consistency benefits both paths, especially content creation
                    </div>
                  )}
                  {adjustments.consistency < traits.behavioral.consistency &&
                    traits.behavioral.consistency - adjustments.consistency > 0.1 && (
                    <div className="flex items-start gap-2 text-rose-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5" />
                      Lower consistency hurts both paths, with creator scores dropping more
                    </div>
                  )}
                  {adjustments.riskTolerance > traits.behavioral.risk_tolerance &&
                    adjustments.riskTolerance - traits.behavioral.risk_tolerance > 0.1 && (
                    <div className="flex items-start gap-2 text-pink-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-pink-400 mt-1.5" />
                      Higher risk tolerance primarily benefits content creation
                    </div>
                  )}
                  {adjustments.riskTolerance < traits.behavioral.risk_tolerance &&
                    traits.behavioral.risk_tolerance - adjustments.riskTolerance > 0.1 && (
                    <div className="flex items-start gap-2 text-cyan-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5" />
                      Lower risk tolerance favors software development path
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-3 space-y-6">
            {/* Scores */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Dev Score */}
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                    <Code className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Software Developer</h3>
                    <p className="text-xs text-slate-500">Alignment Score</p>
                  </div>
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <div className={`text-5xl font-bold ${devScore >= 60 ? 'text-emerald-400' : devScore >= 40 ? 'text-amber-400' : 'text-rose-400'}`}>
                      {Math.round(devScore)}
                    </div>
                    {getScoreChange(devScore, originalDevScore) && (
                      <div className={`text-sm mt-1 ${parseFloat(getScoreChange(devScore, originalDevScore)!) > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {getScoreChange(devScore, originalDevScore)} from baseline
                      </div>
                    )}
                  </div>
                  <div className="w-24 h-24 relative">
                    <svg viewBox="0 0 100 100" className="transform -rotate-90">
                      <circle
                        cx="50" cy="50" r="40"
                        fill="none"
                        stroke="#334155"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50" cy="50" r="40"
                        fill="none"
                        stroke="#06b6d4"
                        strokeWidth="8"
                        strokeDasharray={`${devScore * 2.51} 251`}
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs text-slate-400">{devScore >= 70 ? 'Strong' : devScore >= 50 ? 'Moderate' : 'Weak'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Creator Score */}
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/20 flex items-center justify-center">
                    <Video className="w-5 h-5 text-pink-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Content Creator</h3>
                    <p className="text-xs text-slate-500">Alignment Score</p>
                  </div>
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <div className={`text-5xl font-bold ${creatorScore >= 60 ? 'text-emerald-400' : creatorScore >= 40 ? 'text-amber-400' : 'text-rose-400'}`}>
                      {Math.round(creatorScore)}
                    </div>
                    {getScoreChange(creatorScore, originalCreatorScore) && (
                      <div className={`text-sm mt-1 ${parseFloat(getScoreChange(creatorScore, originalCreatorScore)!) > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {getScoreChange(creatorScore, originalCreatorScore)} from baseline
                      </div>
                    )}
                  </div>
                  <div className="w-24 h-24 relative">
                    <svg viewBox="0 0 100 100" className="transform -rotate-90">
                      <circle
                        cx="50" cy="50" r="40"
                        fill="none"
                        stroke="#334155"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50" cy="50" r="40"
                        fill="none"
                        stroke="#ec4899"
                        strokeWidth="8"
                        strokeDasharray={`${creatorScore * 2.51} 251`}
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs text-slate-400">{creatorScore >= 70 ? 'Strong' : creatorScore >= 50 ? 'Moderate' : 'Weak'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
              <div className="text-center mb-4">
                <div className="text-sm text-slate-400 mb-2">Score Comparison</div>
                <div className="text-3xl font-bold text-white">
                  {devScore > creatorScore ? (
                    <>
                      Dev leads by <span className="text-cyan-400">{Math.round(devScore - creatorScore)}</span>
                    </>
                  ) : creatorScore > devScore ? (
                    <>
                      Creator leads by <span className="text-pink-400">{Math.round(creatorScore - devScore)}</span>
                    </>
                  ) : (
                    <>
                      <span className="text-amber-400">Tied</span> at {Math.round(devScore)}
                    </>
                  )}
                </div>
              </div>

              {/* Bar Comparison */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-cyan-400 w-16">Dev</span>
                  <div className="flex-grow h-3 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
                      style={{ width: `${devScore}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-white w-8">{Math.round(devScore)}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-pink-400 w-16">Creator</span>
                  <div className="flex-grow h-3 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink-500 to-orange-500 transition-all duration-500"
                      style={{ width: `${creatorScore}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-white w-8">{Math.round(creatorScore)}</span>
                </div>
              </div>
            </div>

            {/* Insight */}
            {hasChanged && (
              <div className="bg-violet-500/10 border border-violet-500/30 rounded-xl p-5 text-sm">
                <div className="flex items-start gap-3">
                  <Play className="w-5 h-5 text-violet-400 mt-0.5 flex-shrink-0" />
                  <p className="text-slate-300">
                    {Math.abs(devScore - originalDevScore) > Math.abs(creatorScore - originalCreatorScore)
                      ? 'Software development alignment is more sensitive to the changes you made. Small improvements in consistency can significantly boost your readiness for this path.'
                      : 'Content creation alignment responds strongly to behavioral trait changes. This highlights the importance of mindset and habits in creative success.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Continue Button */}
        <div className="text-center mt-12">
          <button
            onClick={onContinue}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/25"
          >
            Make Your Decision
          </button>
        </div>
      </div>
    </div>
  );
}
