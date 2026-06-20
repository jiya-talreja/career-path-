import { useState } from 'react';
import { CareerTraits, softwareDeveloperPath, contentCreatorPath, calculateCareerScore } from '../lib/simulationEngine';
import { CheckCircle, Code, Video, HelpCircle, ArrowRight, Trophy, BarChart3 } from 'lucide-react';

interface DecisionScreenProps {
  traits: CareerTraits;
  onComplete: (decision: string) => void;
}

export function DecisionScreen({ traits, onComplete }: DecisionScreenProps) {
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const devScore = calculateCareerScore(traits, softwareDeveloperPath);
  const creatorScore = calculateCareerScore(traits, contentCreatorPath);

  const choices = [
    {
      id: 'software-developer',
      label: 'Software Developer',
      description: 'Building digital systems and applications',
      score: devScore,
      icon: Code,
      gradient: 'from-cyan-500 to-blue-600',
      summary: 'You want stable growth, clear feedback, and compounding skills with predictable outcomes.'
    },
    {
      id: 'content-creator',
      label: 'Content Creator',
      description: 'Building audience through creative content',
      score: creatorScore,
      icon: Video,
      gradient: 'from-pink-500 to-orange-500',
      summary: 'You embrace uncertainty, value autonomy, and are willing to persevere through delayed rewards.'
    },
    {
      id: 'not-sure',
      label: 'Not Sure Yet',
      description: 'Need more time to explore',
      score: null,
      icon: HelpCircle,
      gradient: 'from-slate-500 to-slate-600',
      summary: 'That is okay. Consider starting both as experiments and see which one naturally pulls you in.'
    }
  ];

  const handleSelect = (choiceId: string) => {
    setSelectedChoice(choiceId);
  };

  const handleConfirm = () => {
    if (selectedChoice) {
      setShowResult(true);
      onComplete(selectedChoice);
    }
  };

  if (showResult) {
    const choice = choices.find(c => c.id === selectedChoice);
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-lg w-full text-center">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-8 animate-pulse">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Decision Recorded</h1>
          <p className="text-slate-400 mb-8">
            You chose <span className="text-white font-medium">{choice?.label}</span>.
          </p>
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 mb-8">
            <p className="text-slate-300 text-sm leading-relaxed">
              {choice?.id === 'software-developer' &&
                'Software development offers a structured path with clear milestones. Focus on consistent practice, build projects, and the compound effect of your skills will create opportunities over time.'}
              {choice?.id === 'content-creator' &&
                'Content creation requires patience and persistence. Start with consistency, find your unique voice, and remember that many successful creators took years before meaningful monetization.'}
              {choice?.id === 'not-sure' &&
                'Exploration is valid. Try both paths on a small scale, track your engagement and progress, and let your real-world experience guide your eventual choice.'}
            </p>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
            <Trophy className="w-4 h-4" />
            <span>Session saved to your profile</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Your Decision</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Now it's time to make your own decision. Remember, we can only show possibilities, not make predictions. Your choice determines your path.
          </p>
        </div>

        {/* Score Summary */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 mb-8">
          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              <span className="text-sm text-slate-400">Final Alignment Scores</span>
            </div>
          </div>
          <div className="flex justify-center items-end gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-1">{Math.round(devScore)}</div>
              <div className="text-sm text-slate-500">Software Dev</div>
            </div>
            <div className="w-px h-16 bg-slate-700" />
            <div className="text-center">
              <div className="text-4xl font-bold text-pink-400 mb-1">{Math.round(creatorScore)}</div>
              <div className="text-sm text-slate-500">Content Creator</div>
            </div>
          </div>
        </div>

        {/* Choice Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {choices.map((choice) => {
            const isSelected = selectedChoice === choice.id;
            const Icon = choice.icon;

            return (
              <button
                key={choice.id}
                onClick={() => handleSelect(choice.id)}
                className={`relative text-left p-6 rounded-xl transition-all duration-300 ${
                  isSelected
                    ? 'bg-gradient-to-br ' + choice.gradient + ' text-white shadow-lg scale-105'
                    : 'bg-slate-800/50 border border-slate-700 hover:border-slate-500'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                )}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-white/20' : 'bg-slate-700'
                  }`}>
                    <Icon className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                  </div>
                  {choice.score !== null && (
                    <div className={`text-2xl font-bold ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                      {Math.round(choice.score)}
                    </div>
                  )}
                </div>
                <h3 className={`font-semibold mb-1 ${isSelected ? 'text-white' : 'text-white'}`}>
                  {choice.label}
                </h3>
                <p className={`text-sm mb-4 ${isSelected ? 'text-white/80' : 'text-slate-500'}`}>
                  {choice.description}
                </p>
                <p className={`text-xs ${isSelected ? 'text-white/90' : 'text-slate-400'}`}>
                  {choice.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Disclaimer */}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-5 mb-8">
          <div className="flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-slate-300">
              <span className="font-medium text-amber-400">Remember: </span>
              This simulator shows possibilities, not predictions. Your actual outcomes depend on effort, timing, market conditions, and countless other factors. The score only measures alignment with your traits, not likelihood of success.
            </div>
          </div>
        </div>

        {/* Confirm Button */}
        <div className="text-center">
          <button
            onClick={handleConfirm}
            disabled={!selectedChoice}
            className={`px-8 py-4 rounded-xl font-semibold flex items-center gap-2 mx-auto transition-all duration-300 ${
              selectedChoice
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-400 hover:to-teal-500 shadow-lg shadow-emerald-500/25'
                : 'bg-slate-700 text-slate-500 cursor-not-allowed'
            }`}
          >
            <span>Confirm Decision</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
