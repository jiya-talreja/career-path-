-- Create sessions table for interview data
CREATE TABLE career_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  
  -- Answers to 10 questions (stored as JSONB)
  answers JSONB DEFAULT '{}',
  
  -- Extracted traits
  traits JSONB DEFAULT '{}',
  
  -- Simulation results
  simulation_results JSONB DEFAULT '{}',
  
  -- Final decision
  final_decision TEXT,
  decision_made_at TIMESTAMPTZ
);

-- Enable RLS
ALTER TABLE career_sessions ENABLE ROW LEVEL SECURITY;

-- Policies for authenticated users (optional - for now allow all for demo)
CREATE POLICY "allow_all_sessions" ON career_sessions
  FOR ALL USING (true) WITH CHECK (true);