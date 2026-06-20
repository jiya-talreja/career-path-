import { CareerTraits, detectConflicts } from '../lib/simulationEngine';
import { AlertTriangle, AlertCircle, Info, ArrowRight } from 'lucide-react';

interface ConflictDetectorProps {
  traits: CareerTraits;
  onContinue: () => void;
}

export function ConflictDetector({ traits, onContinue }: ConflictDetectorProps) {
  const conflicts = detectConflicts(traits);

  const getSeverityStyles = (severity: 'high' | 'medium' | 'low') => {
    switch (severity) {
      case 'high':
        return {
          bg: 'bg-rose-500/10',
          border: 'border-rose-500/30',
          icon: AlertTriangle,
          iconColor: 'text-rose-400',
          badge: 'bg-rose-500/20 text-rose-400'
        };
      case 'medium':
        return {
          bg: 'bg-amber-500/10',
          border: 'border-amber-500/30',
          icon: AlertCircle,
          iconColor: 'text-amber-400',
          badge: 'bg-amber-500/20 text-amber-400'
        };
      case 'low':
        return {
          bg: 'bg-sky-500/10',
          border: 'border-sky-500/30',
          icon: Info,
          iconColor: 'text-sky-400',
          badge: 'bg-sky-500/20 text-sky-400'
        };
    }
  };

  const hasConflicts = conflicts.dev.length > 0 || conflicts.creator.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Conflict Detection</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            {hasConflicts
              ? 'We found some potential mismatches between your traits and career requirements. Understanding these helps you make informed decisions.'
              : 'Great news! No significant conflicts detected between your traits and either career path.'}
          </p>
        </div>

        {/* Developer Conflicts */}
        {conflicts.dev.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                <span className="font-bold text-cyan-400 text-sm">Dev</span>
              </div>
              <h2 className="text-xl font-semibold text-white">Software Developer Conflicts</h2>
            </div>
            <div className="space-y-4">
              {conflicts.dev.map((conflict, idx) => {
                const styles = getSeverityStyles(conflict.severity);
                const Icon = styles.icon;

                return (
                  <div
                    key={idx}
                    className={`${styles.bg} ${styles.border} border rounded-xl p-5`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`flex-shrink-0 mt-1`}>
                        <Icon className={`w-5 h-5 ${styles.iconColor}`} />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${styles.badge}`}>
                            {conflict.severity.toUpperCase()}
                          </span>
                          <span className="text-white font-medium">{conflict.trait}</span>
                        </div>
                        <p className="text-slate-300 text-sm mb-3">{conflict.message}</p>
                        <div className="flex items-start gap-2 text-sm">
                          <ArrowRight className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <p className="text-emerald-400">{conflict.recommendation}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Creator Conflicts */}
        {conflicts.creator.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center">
                <span className="font-bold text-pink-400 text-sm">CC</span>
              </div>
              <h2 className="text-xl font-semibold text-white">Content Creator Conflicts</h2>
            </div>
            <div className="space-y-4">
              {conflicts.creator.map((conflict, idx) => {
                const styles = getSeverityStyles(conflict.severity);
                const Icon = styles.icon;

                return (
                  <div
                    key={idx}
                    className={`${styles.bg} ${styles.border} border rounded-xl p-5`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`flex-shrink-0 mt-1`}>
                        <Icon className={`w-5 h-5 ${styles.iconColor}`} />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${styles.badge}`}>
                            {conflict.severity.toUpperCase()}
                          </span>
                          <span className="text-white font-medium">{conflict.trait}</span>
                        </div>
                        <p className="text-slate-300 text-sm mb-3">{conflict.message}</p>
                        <div className="flex items-start gap-2 text-sm">
                          <ArrowRight className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <p className="text-emerald-400">{conflict.recommendation}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* No Conflicts */}
        {!hasConflicts && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-6 text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
              <ArrowRight className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Strong Alignment</h3>
            <p className="text-slate-300 text-sm">
              Your traits align well with the requirements of both paths. This doesn't guarantee success, but it removes structural barriers that could hinder your progress.
            </p>
          </div>
        )}

        {/* Summary */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 mb-8">
          <h3 className="font-semibold text-white mb-3">Understanding These Findings</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Conflicts don't mean you can't pursue a path, they mean there will be specific challenges to overcome. Many successful people have thrived by addressing their mismatch areas with deliberate practice and systems. Use the What-If Simulator next to explore how changing certain traits might affect outcomes.
          </p>
        </div>

        {/* Continue Button */}
        <div className="text-center">
          <button
            onClick={onContinue}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/25"
          >
            Run What-If Scenarios
          </button>
        </div>
      </div>
    </div>
  );
}
