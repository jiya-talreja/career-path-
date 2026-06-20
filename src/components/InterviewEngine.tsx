import { useState } from 'react';
import { ChevronRight, ChevronLeft, User, Target } from 'lucide-react';
import { interviewQuestions } from '../lib/simulationEngine';

interface InterviewEngineProps {
  onComplete: (answers: Map<string, number>) => void;
}

export function InterviewEngine({ onComplete }: InterviewEngineProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Map<string, number>>(new Map());
  const [isAnimating, setIsAnimating] = useState(false);

  const question = interviewQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / interviewQuestions.length) * 100;

  const handleAnswer = (value: number) => {
    const newAnswers = new Map(answers);
    newAnswers.set(question.id, value);
    setAnswers(newAnswers);

    if (currentQuestion < interviewQuestions.length - 1) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
        setIsAnimating(false);
      }, 150);
    } else {
      onComplete(newAnswers);
    }
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentQuestion(currentQuestion - 1);
        setIsAnimating(false);
      }, 150);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white">CareerPath</h1>
          </div>
          <p className="text-slate-400">Discover your ideal career path through intelligent simulation</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-slate-400 mb-2">
            <span>Question {currentQuestion + 1} of {interviewQuestions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div
          className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 transition-all duration-150 ${
            isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          }`}
        >
          {/* Category Badge */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center">
              <User className="w-4 h-4 text-cyan-400" />
            </div>
            <span className="text-sm font-medium text-cyan-400">{question.category}</span>
          </div>

          {/* Question */}
          <h2 className="text-xl md:text-2xl font-semibold text-white mb-8 leading-relaxed">
            {question.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option.value)}
                className="w-full text-left p-4 rounded-xl border border-slate-600 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 group-hover:text-white transition-colors">
                    {option.label}
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 transition-colors opacity-0 group-hover:opacity-100" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Back Button */}
        {currentQuestion > 0 && (
          <button
            onClick={goBack}
            className="mt-6 flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Question</span>
          </button>
        )}
      </div>
    </div>
  );
}
