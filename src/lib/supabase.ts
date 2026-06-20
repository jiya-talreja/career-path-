import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found. Running in demo mode.');
}

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function createSession() {
  if (!supabase) {
    return { id: 'demo-' + Date.now() };
  }

  const { data, error } = await supabase
    .from('career_sessions')
    .insert({})
    .select('id')
    .single();

  if (error) {
    console.error('Error creating session:', error);
    return { id: 'demo-' + Date.now() };
  }

  return data;
}

export async function saveAnswers(sessionId: string, answers: Record<string, number>) {
  if (!supabase || sessionId.startsWith('demo-')) return;

  const { error } = await supabase
    .from('career_sessions')
    .update({ answers })
    .eq('id', sessionId);

  if (error) console.error('Error saving answers:', error);
}

export async function saveTraits(sessionId: string, traits: object) {
  if (!supabase || sessionId.startsWith('demo-')) return;

  const { error } = await supabase
    .from('career_sessions')
    .update({ traits })
    .eq('id', sessionId);

  if (error) console.error('Error saving traits:', error);
}

export async function saveSimulationResults(sessionId: string, results: object) {
  if (!supabase || sessionId.startsWith('demo-')) return;

  const { error } = await supabase
    .from('career_sessions')
    .update({ simulation_results: results })
    .eq('id', sessionId);

  if (error) console.error('Error saving results:', error);
}

export async function saveDecision(sessionId: string, decision: string) {
  if (!supabase || sessionId.startsWith('demo-')) return;

  const { error } = await supabase
    .from('career_sessions')
    .update({
      final_decision: decision,
      decision_made_at: new Date().toISOString()
    })
    .eq('id', sessionId);

  if (error) console.error('Error saving decision:', error);
}
