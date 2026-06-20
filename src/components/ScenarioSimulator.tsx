import { CareerTraits, softwareDeveloperPath, contentCreatorPath, calculateCareerScore, simulateScenario } from '../lib/simulationEngine';
import { Code, Video, ArrowRight, Calendar, CheckCircle, AlertTriangle } from 'lucide-react';

interface ScenarioSimulatorProps {
  traits: CareerTraits;
  onContinue: () => void;
}

export function ScenarioSimulator({ traits, onContinue }: ScenarioSimulatorProps) {
  const devScore = calculateCareerScore(traits, softwareDeveloperPath);
  const creatorScore = calculateCareerScore(traits, contentCreatorPath);

  const devScenario = simulateScenario(traits, softwareDeveloperPath);
  const creatorScenario = simulateScenario(traits, contentCreatorPath);

  const paths = [
    {
      path: softwareDeveloperPath,
      score: devScore,
      scenario: devScenario,
      icon: Code,
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      path: contentCreatorPath,
      score: creatorScore,
      scenario: creatorScenario,
      icon: Video,
      gradient: 'from-pink-500 to-orange-500'
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-emerald-400';
    if (score >= 50) return 'text-amber-400';
    return 'text-rose-400';
  };

  const getProbLabel = (prob: number) => {
    if (prob >= 0.5) return 'Most Likely';
    if (prob >= 0.3) return 'Possible';
    return 'Less Likely';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Career Trajectory Simulation</h1>
          <p className="text-slate-400 max-w-3xl mx-auto">
            Based on your profile, we've modeled potential career trajectories. These are not predictions, but structured scenarios showing possible paths and outcomes.
          </p>
        </div>

        {/* Score Comparison */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {paths.map(({ path, score, scenario, icon: Icon, gradient }) => (
            <div
              key={path.name}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${gradient} p-6`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white">{path.name}</h2>
                      <p className="text-white/80 text-sm">{getProbLabel(scenario.probability)} Scenario</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-4xl font-bold ${getScoreColor(score)}`}>{Math.round(score)}</div>
                    <div className="text-white/70 text-sm">Alignment Score</div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="p-6 border-b border-slate-700">
                <p className="text-slate-300 text-sm leading-relaxed">{path.description}</p>
              </div>

              {/* Scenario */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  {scenario.type === 'best' && <CheckCircle className="w-5 h-5 text-emerald-400" />}
                  {scenario.type === 'expected' && <ArrowRight className="w-5 h-5 text-amber-400" />}
                  {scenario.type === 'worst' && <AlertTriangle className="w-5 h-5 text-rose-400" />}
                  <h3 className="font-semibold text-white">{scenario.title}</h3>
                  <span className="text-xs text-slate-500">({Math.round(scenario.probability * 100)}% probability)</span>
                </div>
                <p className="text-slate-400 text-sm mb-6">{scenario.description}</p>

                {/* Timeline */}
                <div className="space-y-3">
                  {scenario.timeline.map((phase, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-slate-400" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between">
                          <span className="font-medium text-white text-sm">{phase.phase}</span>
                          <span className="text-xs text-slate-500">{phase.duration}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">{phase.outcome}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-4 gap-2 mt-6 pt-6 border-t border-slate-700">
                  <div className="text-center">
                    <div className="text-xs text-slate-500 mb-1">Stability</div>
                    <div className="text-sm font-medium text-slate-300">{Math.round(scenario.metrics.income_stability * 100)}%</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-slate-500 mb-1">Growth</div>
                    <div className="text-sm font-medium text-slate-300">{Math.round(scenario.metrics.growth_potential * 100)}%</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-slate-500 mb-1">Satisfaction</div>
                    <div className="text-sm font-medium text-slate-300">{Math.round(scenario.metrics.satisfaction * 100)}%</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-slate-500 mb-1">Risk</div>
                    <div className="text-sm font-medium text-slate-300">{Math.round(scenario.metrics.risk_level * 100)}%</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Continue Button */}
        <div className="text-center">
          <button
            onClick={onContinue}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/25"
          >
            View Detailed Comparison
          </button>
        </div>
      </div>
    </div>
  );
}
