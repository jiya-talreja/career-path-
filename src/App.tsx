import { useState, useEffect } from 'react';
import { InterviewEngine } from './components/InterviewEngine';
import { ProfileBuilder } from './components/ProfileBuilder';
import { ScenarioSimulator } from './components/ScenarioSimulator';
import { TradeoffEngine } from './components/TradeoffEngine';
import { ConflictDetector } from './components/ConflictDetector';
import { WhatIfSimulator } from './components/WhatIfSimulator';
import { DecisionScreen } from './components/DecisionScreen';
import { extractTraits, CareerTraits } from './lib/simulationEngine';
import { createSession, saveAnswers, saveTraits, saveDecision } from './lib/supabase';

type AppStage = 'interview' | 'profile' | 'scenario' | 'tradeoff' | 'conflict' | 'whatif' | 'decision';

function App() {
  const [stage, setStage] = useState<AppStage>('interview');
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Map<string, number>>(new Map());
  const [traits, setTraits] = useState<CareerTraits | null>(null);

  useEffect(() => {
    createSession().then(({ id }) => setSessionId(id));
  }, []);

  const handleInterviewComplete = async (completedAnswers: Map<string, number>) => {
    setAnswers(completedAnswers);
    const extractedTraits = extractTraits(completedAnswers);
    setTraits(extractedTraits);

    if (sessionId) {
      const answersObj = Object.fromEntries(completedAnswers);
      await saveAnswers(sessionId, answersObj);
      await saveTraits(sessionId, extractedTraits);
    }

    setStage('profile');
  };

  const handleDecision = async (decision: string) => {
    if (sessionId) {
      await saveDecision(sessionId, decision);
    }
  };

  const renderStage = () => {
    switch (stage) {
      case 'interview':
        return <InterviewEngine onComplete={handleInterviewComplete} />;

      case 'profile':
        if (!traits) return null;
        return (
          <ProfileBuilder
            traits={traits}
            onContinue={() => {
              setStage('scenario');
            }}
          />
        );

      case 'scenario':
        if (!traits) return null;
        return (
          <ScenarioSimulator
            traits={traits}
            onContinue={() => setStage('tradeoff')}
          />
        );

      case 'tradeoff':
        if (!traits) return null;
        return (
          <TradeoffEngine
            traits={traits}
            onContinue={() => setStage('conflict')}
          />
        );

      case 'conflict':
        if (!traits) return null;
        return (
          <ConflictDetector
            traits={traits}
            onContinue={() => setStage('whatif')}
          />
        );

      case 'whatif':
        if (!traits) return null;
        return (
          <WhatIfSimulator
            traits={traits}
            onContinue={() => setStage('decision')}
          />
        );

      case 'decision':
        if (!traits) return null;
        return (
          <DecisionScreen
            traits={traits}
            onComplete={handleDecision}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="font-sans antialiased">
      {renderStage()}
    </div>
  );
}

export default App;
