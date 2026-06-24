import type { Invoice, Client } from '@/lib/types/domain';

export interface AIContext { invoice?: Invoice; client?: Client; date_range?: { from: string; to: string }; org_name?: string; }
export interface AIMessage { role: 'user' | 'assistant'; content: string; timestamp: string; }

export interface AIAssistantAdapter {
  chat(prompt: string, context: AIContext, history: AIMessage[]): Promise<string>;
  getSuggestedPrompts(context: AIContext): string[];
}

import OpenAI from 'openai';

export class AIAssistantAdapterImpl implements AIAssistantAdapter {
  private openai: OpenAI;
  private model = 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning';

  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.NVIDIA_API_KEY || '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',
      baseURL: 'https://integrate.api.nvidia.com/v1',
      dangerouslyAllowBrowser: true // if executed on client
    });
  }

  async chat(prompt: string, context: AIContext, history: AIMessage[] = []): Promise<string> {
    try {
      const systemPrompt = `You are the NovaX AI Financial Ops Assistant, powered by NVIDIA. You help freelancers and businesses manage their payments, invoices, cashflow, and clients.
      
CURRENT CONTEXT:
${context.org_name ? `Organization: ${context.org_name}` : ''}
${context.client ? `Selected Client: ${JSON.stringify(context.client, null, 2)}` : ''}
${context.invoice ? `Selected Invoice: ${JSON.stringify(context.invoice, null, 2)}` : ''}

Your job is to answer user queries based on this context. 
If they ask for a payment reminder, draft a professional email. 
If they ask for a summary, summarize the invoice or cashflow.
Keep answers professional, concise, and formatted in markdown.`;

      const messages: any[] = [
        { role: 'system', content: systemPrompt },
        ...history.map(msg => ({
          role: msg.role === 'assistant' ? 'assistant' : 'user',
          content: msg.content
        })),
        { role: 'user', content: prompt }
      ];

      const completion = await this.openai.chat.completions.create({
        model: this.model,
        messages: messages,
        temperature: 0.6,
        top_p: 0.95,
        max_tokens: 65536,
        // @ts-ignore
        reasoning_budget: 16384,
        chat_template_kwargs: { "enable_thinking": true },
        stream: false,
      } as any);

      const reasoning = (completion.choices[0]?.message as any)?.reasoning_content;
      const content = completion.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response.";
      
      if (reasoning) {
        return `> **Reasoning:**\n> ${reasoning.split('\\n').join('\\n> ')}\n\n${content}`;
      }
      return content;
    } catch (err: any) {
      console.error("AI Error:", err);
      return `⚠️ **AI Error:** ${err.message || 'Unknown error occurred.'}`;
    }
  }

  getSuggestedPrompts(context: AIContext): string[] {
    const p: string[] = [];
    if (context.invoice && context.client) { 
      p.push(`Draft a payment reminder for ${context.client.name}`); 
      p.push(`Summarize invoice: ${context.invoice.title}`); 
    }
    if (context.invoice?.milestones?.length) {
      p.push('What is the milestone status for this invoice?');
    }
    p.push('Summarize my cashflow for last month'); 
    p.push('Draft a thank-you email for my client');
    return p;
  }
}

export const aiAssistantAdapter: AIAssistantAdapter = new AIAssistantAdapterImpl();
