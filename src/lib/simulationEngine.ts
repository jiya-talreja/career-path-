// Career Trait Types
export interface CareerTraits {
  cognitive: {
    logical_reasoning: number;
    creativity: number;
    structured_learning: number;
  };
  behavioral: {
    consistency: number;
    patience: number;
    risk_tolerance: number;
    delayed_gratification: number;
  };
  motivation: {
    income_urgency: number;
    recognition_need: number;
    independence_preference: number;
  };
  career_signals: {
    dev_affinity: number;
    creator_affinity: number;
  };
}

export interface QuestionAnswer {
  questionId: string;
  category: string;
  answer: string;
  value: number; // normalized 0-1
}

export interface Scenario {
  type: 'best' | 'expected' | 'worst';
  title: string;
  description: string;
  timeline: {
    phase: string;
    duration: string;
    outcome: string;
  }[];
  probability: number;
  metrics: {
    income_stability: number;
    growth_potential: number;
    satisfaction: number;
    risk_level: number;
  };
}

export interface CareerPathModel {
  name: string;
  description: string;
  stages: {
    name: string;
    duration: string;
    description: string;
    requirements: string[];
    milestones: string[];
  }[];
  key_factors: {
    consistency_importance: number;
    logic_ability_importance: number;
    creativity_importance: number;
    patience_requirement: number;
    risk_level: number;
    reward_delay: number;
    income_volatility: number;
  };
  scenarios: {
    best: Scenario;
    expected: Scenario;
    worst: Scenario;
  };
}

// Questions data
export const interviewQuestions = [
  {
    id: 'q1',
    category: 'Work Style',
    question: 'When learning something new, do you prefer structured step-by-step learning or experimenting on your own?',
    options: [
      { label: 'Strongly prefer structured learning', value: 0.9, trait: 'structured_learning' },
      { label: 'Slightly prefer structured learning', value: 0.7, trait: 'structured_learning' },
      { label: 'Neutral - depends on the topic', value: 0.5, trait: 'structured_learning' },
      { label: 'Slightly prefer experimenting', value: 0.3, trait: 'structured_learning' },
      { label: 'Strongly prefer experimenting', value: 0.1, trait: 'structured_learning' }
    ]
  },
  {
    id: 'q2',
    category: 'Work Style',
    question: 'How many hours per day can you consistently work on something without losing motivation?',
    options: [
      { label: '8+ hours - I can work all day', value: 1.0, trait: 'consistency' },
      { label: '6-8 hours - good stamina', value: 0.8, trait: 'consistency' },
      { label: '4-6 hours - moderate focus', value: 0.6, trait: 'consistency' },
      { label: '2-4 hours - need variety', value: 0.4, trait: 'consistency' },
      { label: 'Less than 2 hours - quick bursts only', value: 0.2, trait: 'consistency' }
    ]
  },
  {
    id: 'q3',
    category: 'Work Style',
    question: 'Do you enjoy solving logical problems (like coding puzzles), or creating expressive content (videos, storytelling, ideas)?',
    options: [
      { label: 'Strongly prefer logical problems', value: 0.9, trait: 'logical_reasoning' },
      { label: 'Slightly prefer logical problems', value: 0.7, trait: 'logical_reasoning' },
      { label: 'Enjoy both equally', value: 0.5, trait: 'logical_reasoning' },
      { label: 'Slightly prefer creative content', value: 0.3, trait: 'logical_reasoning' },
      { label: 'Strongly prefer creative content', value: 0.1, trait: 'logical_reasoning' }
    ]
  },
  {
    id: 'q4',
    category: 'Patience & Growth',
    question: 'If you worked on something for 3 months and saw no results, how would you feel?',
    options: [
      { label: 'Completely fine - I trust the process', value: 1.0, trait: 'delayed_gratification' },
      { label: 'Slightly frustrated but continuing', value: 0.75, trait: 'delayed_gratification' },
      { label: 'Frustrated, may pivot strategy', value: 0.5, trait: 'delayed_gratification' },
      { label: 'Very frustrated, considering quitting', value: 0.25, trait: 'delayed_gratification' },
      { label: 'Would have already quit', value: 0.1, trait: 'delayed_gratification' }
    ]
  },
  {
    id: 'q5',
    category: 'Patience & Growth',
    question: 'Do you prefer stable growth or high-risk high-reward outcomes?',
    options: [
      { label: 'Strongly prefer stable growth', value: 0.1 },
      { label: 'Slightly prefer stable growth', value: 0.3 },
      { label: 'Neutral - depends on situation', value: 0.5 },
      { label: 'Slightly prefer high-risk/high-reward', value: 0.7 },
      { label: 'Strongly prefer high-risk/high-reward', value: 0.9 }
    ],
    trait: 'risk_tolerance'
  },
  {
    id: 'q6',
    category: 'Income & Pressure',
    question: 'How important is it for you to start earning within the next 1-2 years?',
    options: [
      { label: 'Critical - I need income ASAP', value: 1.0, trait: 'income_urgency' },
      { label: 'Very important', value: 0.8, trait: 'income_urgency' },
      { label: 'Moderately important', value: 0.6, trait: 'income_urgency' },
      { label: 'Not a priority right now', value: 0.4, trait: 'income_urgency' },
      { label: 'I have time to build long-term', value: 0.2, trait: 'income_urgency' }
    ]
  },
  {
    id: 'q7',
    category: 'Income & Pressure',
    question: 'Would you be comfortable with unpredictable income every month?',
    options: [
      { label: 'Very comfortable with it', value: 0.9, trait: 'risk_tolerance' },
      { label: 'Somewhat comfortable', value: 0.7, trait: 'risk_tolerance' },
      { label: 'Neutral', value: 0.5, trait: 'risk_tolerance' },
      { label: 'Slightly uncomfortable', value: 0.3, trait: 'risk_tolerance' },
      { label: 'Very uncomfortable - need stability', value: 0.1, trait: 'risk_tolerance' }
    ]
  },
  {
    id: 'q8',
    category: 'Skills & Interest',
    question: 'Which excites you more: building systems (apps/tools) or building audience/content?',
    options: [
      { label: 'Building systems excites me much more', value: 0.9, trait: 'dev_affinity' },
      { label: 'Building systems slightly more', value: 0.7, trait: 'dev_affinity' },
      { label: 'Both equally exciting', value: 0.5, trait: 'dev_affinity' },
      { label: 'Building audience slightly more', value: 0.3, trait: 'dev_affinity' },
      { label: 'Building audience much more', value: 0.1, trait: 'dev_affinity' }
    ]
  },
  {
    id: 'q9',
    category: 'Skills & Interest',
    question: 'Do you enjoy long hours of focused solo work or social/visible work (posting, sharing, being seen)?',
    options: [
      { label: 'Strongly prefer solo focused work', value: 0.9, trait: 'dev_affinity' },
      { label: 'Slightly prefer solo work', value: 0.7, trait: 'dev_affinity' },
      { label: 'Enjoy both equally', value: 0.5, trait: 'dev_affinity' },
      { label: 'Slightly prefer social/visible work', value: 0.3, trait: 'dev_affinity' },
      { label: 'Strongly prefer social/visible work', value: 0.1, trait: 'dev_affinity' }
    ]
  },
  {
    id: 'q10',
    category: 'Personality',
    question: 'Do you prefer clear feedback (pass/fail, working/not working) or vague feedback (likes/views/engagement)?',
    options: [
      { label: 'Strongly prefer clear feedback', value: 0.9, trait: 'structured_learning' },
      { label: 'Slightly prefer clear feedback', value: 0.7, trait: 'structured_learning' },
      { label: 'Neutral to both', value: 0.5, trait: 'structured_learning' },
      { label: 'Slightly prefer vague feedback', value: 0.3, trait: 'structured_learning' },
      { label: 'Strongly prefer vague feedback', value: 0.1, trait: 'structured_learning' }
    ]
  }
];

// Extract traits from answers
export function extractTraits(answers: Map<string, number>): CareerTraits {
  const getAnswer = (qid: string) => answers.get(qid) ?? 0.5;

  return {
    cognitive: {
      logical_reasoning: getAnswer('q3'),
      creativity: 1 - getAnswer('q3'),
      structured_learning: (getAnswer('q1') + getAnswer('q10')) / 2
    },
    behavioral: {
      consistency: getAnswer('q2'),
      patience: (getAnswer('q4') + (1 - getAnswer('q6'))) / 2,
      risk_tolerance: (getAnswer('q5') + getAnswer('q7')) / 2,
      delayed_gratification: getAnswer('q4')
    },
    motivation: {
      income_urgency: getAnswer('q6'),
      recognition_need: 1 - getAnswer('q9'),
      independence_preference: getAnswer('q9') < 0.3 ? 0.8 : 0.5
    },
    career_signals: {
      dev_affinity: (getAnswer('q8') + getAnswer('q9') + getAnswer('q3')) / 3,
      creator_affinity: ((1 - getAnswer('q8')) + (1 - getAnswer('q9')) + (1 - getAnswer('q3'))) / 3
    }
  };
}

// Career Path Models
export const softwareDeveloperPath: CareerPathModel = {
  name: 'Software Developer',
  description: 'A career building digital systems, applications, and infrastructure. Software development offers structured progression, clear skill metrics, and compounding knowledge returns.',
  stages: [
    {
      name: 'Learning Phase',
      duration: '0-6 months',
      description: 'Foundation building through self-study, bootcamps, or formal education.',
      requirements: ['Learn programming fundamentals', 'Build GitHub portfolio', 'Complete DSA basics'],
      milestones: ['First working project', 'GitHub contributions begin', 'Technical blog/vlog starts']
    },
    {
      name: 'Entry Phase',
      duration: '6-18 months',
      description: 'Breaking into the industry through internships or junior positions.',
      requirements: ['Apply for internships', 'Ace technical interviews', 'Build real-world experience'],
      milestones: ['First internship/job offer', 'Production code deployed', 'Professional network grows']
    },
    {
      name: 'Growth Phase',
      duration: '2-5 years',
      description: 'Specialization and career advancement.',
      requirements: ['Choose specialization', 'Lead projects', 'Mentor juniors'],
      milestones: ['Senior developer title', 'System design ownership', 'Salary doubles from entry']
    },
    {
      name: 'Senior/Lead Phase',
      duration: '5+ years',
      description: 'Technical leadership and high-value contributions.',
      requirements: ['Architecture decisions', 'Cross-team collaboration', 'Technical vision'],
      milestones: ['Staff/Principal roles', 'Conference speaking', 'High compensation bracket']
    }
  ],
  key_factors: {
    consistency_importance: 0.85,
    logic_ability_importance: 0.9,
    creativity_importance: 0.4,
    patience_requirement: 0.5,
    risk_level: 0.3,
    reward_delay: 0.5,
    income_volatility: 0.1
  },
  scenarios: {
    best: {
      type: 'best',
      title: 'Accelerated Growth',
      description: 'Strong consistency, excellent problem-solving, quick learning ability.',
      timeline: [
        { phase: 'Learning', duration: '3-4 months', outcome: 'Solid fundamentals, portfolio of 5+ projects' },
        { phase: 'Entry', duration: '4-6 months', outcome: 'Internship at tech company, full-time offer within year' },
        { phase: 'Growth', duration: '2-3 years', outcome: 'Senior role, $120-180K salary, stock options' },
        { phase: 'Peak', duration: '5+ years', outcome: 'Staff engineer or VP, $250K+ total compensation' }
      ],
      probability: 0.15,
      metrics: { income_stability: 0.95, growth_potential: 0.85, satisfaction: 0.8, risk_level: 0.2 }
    },
    expected: {
      type: 'expected',
      title: 'Standard Progression',
      description: 'Moderate consistency, typical learning curve, gradual growth.',
      timeline: [
        { phase: 'Learning', duration: '6-12 months', outcome: 'Adequate fundamentals, 2-3 portfolio projects' },
        { phase: 'Entry', duration: '6-18 months', outcome: 'Junior position at mid-size company' },
        { phase: 'Growth', duration: '3-5 years', outcome: 'Mid-level developer, $80-120K salary' },
        { phase: 'Maturity', duration: '5-10 years', outcome: 'Senior/Lead role, $130K-180K total compensation' }
      ],
      probability: 0.55,
      metrics: { income_stability: 0.85, growth_potential: 0.65, satisfaction: 0.7, risk_level: 0.35 }
    },
    worst: {
      type: 'worst',
      title: 'Stalled Progression',
      description: 'Inconsistent effort, interview struggles, market challenges.',
      timeline: [
        { phase: 'Learning', duration: '12-24+ months', outcome: 'Incomplete knowledge, limited projects' },
        { phase: 'Entry', duration: '18-36 months', outcome: 'Difficulty landing first role, many rejections' },
        { phase: 'Struggle', duration: 'Ongoing', outcome: 'Junior role at low-pay company or non-tech' },
        { phase: 'Recovery', duration: 'Varies', outcome: 'May pivot to adjacent roles or upskill later' }
      ],
      probability: 0.3,
      metrics: { income_stability: 0.55, growth_potential: 0.35, satisfaction: 0.4, risk_level: 0.65 }
    }
  }
};

export const contentCreatorPath: CareerPathModel = {
  name: 'Content Creator',
  description: 'Building an audience through consistent content creation across platforms. High variance outcomes with potential for massive reach or extended periods with minimal returns.',
  stages: [
    {
      name: 'Exploration Phase',
      duration: '0-3 months',
      description: 'Finding your voice, format, and niche through experimentation.',
      requirements: ['Choose platform(s)', 'Define niche', 'Create consistently', 'Learn editing tools'],
      milestones: ['First 100 followers', 'Content backlog', 'Identify working format']
    },
    {
      name: 'Growth Phase',
      duration: '3-12 months',
      description: 'Systematic content creation, audience engagement, algorithm optimization.',
      requirements: ['Post schedule', 'Engage with audience', 'Collaborate with peers', 'Analyze metrics'],
      milestones: ['10K followers', 'First viral content', 'Community forms', 'Monetization eligible']
    },
    {
      name: 'Monetization Phase',
      duration: '1-3 years',
      description: 'Diversifying revenue streams, brand partnerships, scaling content.',
      requirements: ['Build income streams', 'Negotiate deals', 'Maintain authenticity', 'Scale production'],
      milestones: ['50K+ followers', 'First brand deal', 'Multi-platform presence', 'Consistent income']
    },
    {
      name: 'Mastery Phase',
      duration: '3+ years',
      description: 'Full-time creator or media company founder.',
      requirements: ['Team building', 'Business operations', 'Personal brand protection', 'Long-term vision'],
      milestones: ['100K+ followers', 'Six-figure income', 'Team of 2-5', 'Book/course deals']
    }
  ],
  key_factors: {
    consistency_importance: 0.95,
    logic_ability_importance: 0.2,
    creativity_importance: 0.85,
    patience_requirement: 0.85,
    risk_level: 0.85,
    reward_delay: 0.8,
    income_volatility: 0.9
  },
  scenarios: {
    best: {
      type: 'best',
      title: 'Viral Success',
      description: 'Right message, right time, consistent quality, algorithm-favored content.',
      timeline: [
        { phase: 'Exploration', duration: '1-2 months', outcome: 'Rapid audience growth to 10K+' },
        { phase: 'Growth', duration: '3-6 months', outcome: 'Multiple viral hits, 100K+ followers' },
        { phase: 'Monetization', duration: '6-12 months', outcome: 'Brand deals, ad revenue, products' },
        { phase: 'Scale', duration: '1-2 years', outcome: 'Full-time creator, $150K-500K+ annual' }
      ],
      probability: 0.05,
      metrics: { income_stability: 0.5, growth_potential: 0.95, satisfaction: 0.9, risk_level: 0.9 }
    },
    expected: {
      type: 'expected',
      title: 'Gradual Growth',
      description: 'Consistent content, slow but steady audience building, modest monetization.',
      timeline: [
        { phase: 'Exploration', duration: '3-6 months', outcome: 'Finding format, 1K-5K followers' },
        { phase: 'Growth', duration: '6-18 months', outcome: '10K-50K followers, small brand deals' },
        { phase: 'Monetization', duration: '1-3 years', outcome: 'Side income of $1K-5K/month' },
        { phase: 'Establishment', duration: '3+ years', outcome: 'Part-time creator income, 50K-100K followers' }
      ],
      probability: 0.45,
      metrics: { income_stability: 0.3, growth_potential: 0.6, satisfaction: 0.65, risk_level: 0.8 }
    },
    worst: {
      type: 'worst',
      title: 'Struggle & Burnout',
      description: 'Low engagement, algorithm suppression, creator burnout.',
      timeline: [
        { phase: 'Exploration', duration: '3-6 months', outcome: 'Slow growth under 1K followers' },
        { phase: 'Plateau', duration: '6-12 months', outcome: 'Inconsistent metrics, waning motivation' },
        { phase: 'Burnout', duration: '12-18 months', outcome: 'Content fatigue, reduced posting' },
        { phase: 'Pause/Pivot', duration: 'Varies', outcome: 'May quit, take break, or pivot niche' }
      ],
      probability: 0.5,
      metrics: { income_stability: 0.1, growth_potential: 0.2, satisfaction: 0.25, risk_level: 0.95 }
    }
  }
};

// Calculate career scores
export function calculateCareerScore(traits: CareerTraits, path: CareerPathModel): number {
  let score = 50; // base score

  // Dev scoring
  if (path.name === 'Software Developer') {
    score += (traits.career_signals.dev_affinity - 0.5) * 30;
    score += (traits.cognitive.logical_reasoning - 0.5) * 20;
    score += (traits.behavioral.consistency - 0.5) * 25;
    score += (traits.cognitive.structured_learning - 0.5) * 15;
    score -= (traits.motivation.income_urgency - 0.5) * 5; // high urgency slightly hurts here
    score += (traits.behavioral.patience - 0.5) * 10;
  }

  // Creator scoring
  if (path.name === 'Content Creator') {
    score += (traits.career_signals.creator_affinity - 0.5) * 30;
    score += (traits.cognitive.creativity - 0.5) * 25;
    score += (traits.behavioral.consistency - 0.5) * 30;
    score += (traits.behavioral.risk_tolerance - 0.5) * 15;
    score += (traits.motivation.recognition_need - 0.5) * 10;
    score -= (traits.behavioral.delayed_gratification < 0.4 ? 15 : 0);
  }

  // Normalize to 0-100
  return Math.max(0, Math.min(100, score));
}

// Detect conflicts between traits and paths
export interface Conflict {
  severity: 'high' | 'medium' | 'low';
  trait: string;
  requirement: string;
  message: string;
  recommendation: string;
}

export function detectConflicts(traits: CareerTraits): { dev: Conflict[]; creator: Conflict[] } {
  const dev: Conflict[] = [];
  const creator: Conflict[] = [];

  // Creator conflicts
  if (traits.behavioral.delayed_gratification < 0.4) {
    creator.push({
      severity: 'high',
      trait: 'Patience with Results',
      requirement: 'High delayed gratification tolerance',
      message: 'Content creation requires sustained effort with delayed and uncertain returns, which may conflict with your preference for seeing results sooner.',
      recommendation: 'Consider setting smaller milestone goals or combine with part-time work while building your audience.'
    });
  }

  if (traits.behavioral.consistency < 0.4) {
    creator.push({
      severity: 'high',
      trait: 'Consistency',
      requirement: 'Extremely high consistency needed',
      message: 'Creator success heavily depends on consistent daily/weekly output. Your lower consistency tolerance may lead to gaps that hurt algorithm performance.',
      recommendation: 'Develop systems and accountability partners, or batch-create content to maintain schedule.'
    });
  }

  if (traits.motivation.income_urgency > 0.7) {
    creator.push({
      severity: 'high',
      trait: 'Income Urgency',
      requirement: 'Ability to wait 1-3 years for monetization',
      message: 'Your strong need for early income conflicts with creator monetization timelines, which can take 1-3 years to generate meaningful revenue.',
      recommendation: 'Pursue content creation as a side project while maintaining another income source.'
    });
  }

  if (traits.behavioral.risk_tolerance < 0.4) {
    creator.push({
      severity: 'medium',
      trait: 'Risk Tolerance',
      requirement: 'High risk tolerance needed',
      message: 'Content creation has high variance outcomes. Lower risk tolerance may lead to stress and premature quitting.',
      recommendation: 'Set clear "stop-loss" points and have a backup plan, or consider a hybrid approach.'
    });
  }

  // Dev conflicts
  if (traits.cognitive.logical_reasoning < 0.35) {
    dev.push({
      severity: 'medium',
      trait: 'Logical Reasoning',
      requirement: 'Strong problem-solving abilities',
      message: 'Software development requires comfort with logical problem-solving. Lower affinity here may make technical interviews and daily work more challenging.',
      recommendation: 'Focus on practical project-based learning, or consider roles like product management that bridge technical and non-technical skills.'
    });
  }

  if (traits.behavioral.consistency < 0.35) {
    dev.push({
      severity: 'medium',
      trait: 'Consistency',
      requirement: 'Sustained learning effort',
      message: 'Learning to code requires consistent daily practice. Inconsistent effort may prolong the path to first job significantly.',
      recommendation: 'Use structured bootcamps or courses with accountability, join study groups, or find a mentor.'
    });
  }

  if (traits.cognitive.structured_learning < 0.3) {
    dev.push({
      severity: 'low',
      trait: 'Structured Learning Preference',
      requirement: 'Comfort with documentation and systematic learning',
      message: 'Software development involves reading documentation, following tutorials, and systematic debugging. Your preference for experimentation is valuable but may need balance.',
      recommendation: 'Combine self-directed projects with structured courses, or focus on hands-on learning platforms.'
    });
  }

  return { dev, creator };
}

// Tradeoff data
export interface TradeoffData {
  factor: string;
  dev: { value: number; label: string };
  creator: { value: number; label: string };
  description: string;
}

export const tradeoffs: TradeoffData[] = [
  {
    factor: 'Income Stability',
    dev: { value: 0.85, label: 'High' },
    creator: { value: 0.25, label: 'Low' },
    description: 'Software development offers predictable monthly income. Creator income can vary wildly month-to-month.'
  },
  {
    factor: 'Entry Barrier',
    dev: { value: 0.55, label: 'Medium' },
    creator: { value: 0.15, label: 'Low' },
    description: 'Anyone can start creating content today. Dev requires months of learning before first job.'
  },
  {
    factor: 'Skill Compounding',
    dev: { value: 0.9, label: 'High' },
    creator: { value: 0.5, label: 'Medium' },
    description: 'Dev skills build on each other predictably. Creator skills depend on platform changes and trends.'
  },
  {
    factor: 'Risk Level',
    dev: { value: 0.35, label: 'Low-Medium' },
    creator: { value: 0.85, label: 'High' },
    description: 'Dev has clearer success markers. Creator success depends on algorithms and market fit.'
  },
  {
    factor: 'Time to First Income',
    dev: { value: 0.5, label: '1-2 years' },
    creator: { value: 0.75, label: 'Uncertain' },
    description: 'Dev path has predictable job timelines. Creator income timing is highly variable.'
  },
  {
    factor: 'Feedback Clarity',
    dev: { value: 0.85, label: 'Clear' },
    creator: { value: 0.3, label: 'Vague' },
    description: 'Dev work either works or doesn\'t. Creator metrics are noisy and platform-dependent.'
  },
  {
    factor: 'Upside Potential',
    dev: { value: 0.6, label: 'Medium' },
    creator: { value: 0.95, label: 'High' },
    description: 'Dev has capped but stable upside. Creator has unlimited but unlikely massive upside.'
  },
  {
    factor: 'Freedom & Autonomy',
    dev: { value: 0.5, label: 'Medium' },
    creator: { value: 0.85, label: 'High' },
    description: 'Dev gives some autonomy in senior roles. Creator has full creative control from day one.'
  }
];

// Scenario simulation based on traits
export function simulateScenario(traits: CareerTraits, path: CareerPathModel): Scenario {
  const consistency = traits.behavioral.consistency;
  const relevantSkill = path.name === 'Software Developer'
    ? traits.cognitive.logical_reasoning
    : traits.cognitive.creativity;

  const patience = traits.behavioral.delayed_gratification;
  const riskTolerance = traits.behavioral.risk_tolerance;

  // Determine which scenario is most likely based on traits
  let bestProb = path.scenarios.best.probability;
  let expectedProb = path.scenarios.expected.probability;
  let worstProb = path.scenarios.worst.probability;

  // Adjust probabilities based on traits
  const traitMultiplier = (consistency + relevantSkill + patience + riskTolerance) / 4;

  if (traits.career_signals.dev_affinity > 0.7 && path.name === 'Software Developer') {
    bestProb *= 1.5;
  }
  if (traits.career_signals.creator_affinity > 0.7 && path.name === 'Content Creator') {
    bestProb *= 1.3;
  }

  if (consistency < 0.4) {
    worstProb *= 1.5;
  }

  // Normalize
  const total = bestProb + expectedProb + worstProb;
  bestProb = bestProb / total;
  expectedProb = expectedProb / total;
  worstProb = worstProb / total;

  // Pick the most likely scenario
  const maxProb = Math.max(bestProb, expectedProb, worstProb);
  if (maxProb === bestProb) return path.scenarios.best;
  if (maxProb === expectedProb) return path.scenarios.expected;
  return path.scenarios.worst;
}

// What-if simulation adjustments
export function adjustTraitsForWhatIf(
  baseTraits: CareerTraits,
  adjustments: { consistency?: number; riskTolerance?: number; dailyHours?: number }
): CareerTraits {
  return {
    ...baseTraits,
    behavioral: {
      ...baseTraits.behavioral,
      consistency: adjustments.consistency ?? baseTraits.behavioral.consistency,
      risk_tolerance: adjustments.riskTolerance ?? baseTraits.behavioral.risk_tolerance
    }
  };
}
