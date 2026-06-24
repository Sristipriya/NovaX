'use server';
import { aiAssistantAdapter } from '@/lib/adapters/ai-assistant';
import type { AIContext, AIMessage } from '@/lib/adapters/ai-assistant';
import { createClient } from '@/lib/supabase/server';

export async function sendAssistantMessageServer(orgId: string, userId: string, prompt: string, context: AIContext, history: AIMessage[]): Promise<string> {
  const response = await aiAssistantAdapter.chat(prompt, context, history);
  const sb = await createClient();
  await sb.from('ai_assistant_logs').insert({ org_id: orgId, user_id: userId, context: context as Record<string,unknown>, prompt, response } as any);
  return response;
}
