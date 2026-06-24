import { createClient } from '@/lib/supabase/client';
import { aiAssistantAdapter } from '@/lib/adapters/ai-assistant';
import type { AIContext, AIMessage } from '@/lib/adapters/ai-assistant';
import type { AIAssistantLog } from '@/lib/types/domain';

export async function sendAssistantMessage(orgId: string, userId: string, prompt: string, context: AIContext, history: AIMessage[]): Promise<string> {
  const response = await aiAssistantAdapter.chat(prompt, context, history);
  const sb = createClient();
  await sb.from('ai_assistant_logs').insert({ org_id: orgId, user_id: userId, context: context as Record<string,unknown>, prompt, response } as any);
  return response;
}
export async function getAssistantLogs(orgId: string): Promise<AIAssistantLog[]> {
  const sb = createClient();
  const { data, error } = await sb.from('ai_assistant_logs').select('*').eq('org_id', orgId).order('created_at', { ascending: false }).limit(50);
  if (error) throw error; return (data??[]) as AIAssistantLog[];
}
export function getSuggestedPrompts(context: AIContext): string[] { return aiAssistantAdapter.getSuggestedPrompts(context); }
