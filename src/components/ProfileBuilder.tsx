import { CareerTraits } from '../lib/simulationEngine';
import { Brain, Activity, Zap, TrendingUp } from 'lucide-react';

interface ProfileBuilderProps {
  traits: CareerTraits;
  onContinue: () => void;
}

export function ProfileBuilder({ traits, onContinue }: ProfileBuilderProps) {
  const categories = [
    {
      title: 'Cognitive Traits',
      icon: Brain,
      color: 'cyan',
      items: [
        { label: 'Logical Reasoning', value: traits.cognitive.logical_reasoning },
        { label: 'Creativity', value: traits.cognitive.creativity },
        { label: 'Structured Learning', value: traits.cognitive.structured_learning }
      ]
    },
    {
      title: 'Behavioral Traits',
      icon: Activity,
      color: 'emerald',
      items: [
        { label: 'Consistency', value: traits.behavioral.consistency },
        { label: 'Patience', value: traits.behavioral.patience },
        { label: 'Risk Tolerance', value: traits.behavioral.risk_tolerance },
        { label: 'Delayed Gratification', value: traits.behavioral.delayed_gratification }
      ]
    },
    {
      title: 'Motivation Traits',
      icon: Zap,
      color: 'amber',
      items: [
        { label: 'Income Urgency', value: traits.motivation.income_urgency },
        { label: 'Recognition Need', value: traits.motivation.recognition_need },
        { label: 'Independence Preference', value: traits.motivation.independence_preference }
      ]
    },
    {
      title: 'Career Signals',
      icon: TrendingUp,
      color: 'violet',
      items: [
        { label: 'Developer Affinity', value: traits.career_signals.dev_affinity },
        { label: 'Creator Affinity', value: traits.career_signals.creator_affinity }
      ]
    }
  ];

  const getColorClass = (color: string) => {
    const colors: Record<string, { bg: string; text: string; bar: string }> = {
      cyan: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', bar: 'bg-cyan-500' },
      emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', bar: 'bg-emerald-500' },
      amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', bar: 'bg-amber-500' },
      violet: { bg: 'bg-violet-500/10', text: 'text-violet-400', bar: 'bg-violet-500' }
    };
    return colors[color] || colors.cyan;
  };

  const getValueLabel = (value: number): string => {
    if (value >= 0.8) return 'Very High';
    if (value >= 0.6) return 'High';
    if (value >= 0.4) return 'Medium';
    if (value >= 0.2) return 'Low';
    return 'Very Low';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Your Career Profile</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Based on your responses, we've extracted your core traits. These will be used to simulate your potential career trajectories.
          </p>
        </div>

        {/* Traits Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {categories.map((category) => {
            const colorClass = getColorClass(category.color);
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-xl ${colorClass.bg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${colorClass.text}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.items.map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-400">{item.label}</span>
                        <span className={`font-medium ${colorClass.text}`}>
                          {getValueLabel(item.value)}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${colorClass.bar} transition-all duration-700 ease-out`}
                          style={{ width: `${item.value * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Insight */}
        <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-cyan-400 mb-3">Profile Summary</h3>
          <p className="text-slate-300 leading-relaxed">
            {traits.career_signals.dev_affinity > traits.career_signals.creator_affinity
              ? `Your profile shows a ${traits.cognitive.logical_reasoning > 0.6 ? 'strong' : 'moderate'} inclination toward software development with ${traits.behavioral.consistency > 0.6 ? 'high' : 'moderate'} consistency levels. Your ${traits.cognitive.structured_learning > 0.5 ? 'preference for structured learning' : 'adaptability'} supports a systematic career approach.`
              : `Your profile indicates ${traits.cognitive.creativity > 0.6 ? 'strong' : 'moderate'} creative orientation with ${traits.behavioral.risk_tolerance > 0.5 ? 'good' : 'developing'} risk tolerance. ${traits.behavioral.delayed_gratification > 0.5 ? 'Your patience for delayed results' : 'Your need for quicker feedback'} will be a key factor in your creator journey.`}
          </p>
        </div>

        {/* Continue Button */}
        <div className="text-center">
          <button
            onClick={onContinue}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/25"
          >
            Run Career Simulation
          </button>
        </div>
      </div>
    </div>
  );
}
