// TODO: replace mock rules engine with real LLM API (OpenAI, Anthropic, etc.)
import type { Invoice, Client } from '@/lib/types/domain';
export interface AIContext { invoice?: Invoice; client?: Client; date_range?: { from: string; to: string }; org_name?: string; }
export interface AIMessage { role: 'user' | 'assistant'; content: string; timestamp: string; }
export interface AIAssistantAdapter {
  chat(prompt: string, context: AIContext, history: AIMessage[]): Promise<string>;
  getSuggestedPrompts(context: AIContext): string[];
}
function fmtAmt(amount: number, asset: string) { return `${amount.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})} ${asset}`; }
function fmtDate(d: string|null) { if(!d) return 'N/A'; return new Date(d).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}); }
export class AIAssistantAdapterMock implements AIAssistantAdapter {
  async chat(prompt: string, context: AIContext): Promise<string> {
    // TODO: replace with real LLM API call
    const l = prompt.toLowerCase();
    if (l.includes('reminder')||l.includes('follow up')||l.includes('follow-up')) {
      if (context.invoice && context.client) return this.reminder(context.invoice, context.client);
      return 'Please select an invoice and client from the context panel to generate a payment reminder.';
    }
    if (l.includes('summary')||l.includes('summarize')||l.includes('overview')) {
      if (context.invoice) return this.invoiceSummary(context.invoice, context.client);
      return this.genericSummary(context);
    }
    if (l.includes('cashflow')||l.includes('cash flow')||l.includes('revenue')) return this.cashflow(context);
    if (l.includes('milestone')||l.includes('escrow')) {
      if (context.invoice?.milestones?.length) return this.milestoneSummary(context.invoice);
      return 'Select an invoice with milestones to get a milestone status report.';
    }
    if (l.includes('help')||l.includes('what can you')) {
      return `I can help you with:\n\n• **Payment reminders** — "Draft a payment reminder for [client]"\n• **Invoice summaries** — "Summarize invoice #INV-001"\n• **Cashflow overview** — "What's my cashflow for last month?"\n• **Milestone status** — "What's the milestone status for this invoice?"\n\nSelect context from the left panel for more specific answers.`;
    }
    return `I understand you're asking about: "${prompt}"\n\nTo give you the most accurate answer, please:\n1. Select a specific invoice or client from the context panel\n2. Try one of the suggested prompts below\n\nI'm a rules-based assistant for now — real AI integration coming soon.`;
  }
  private reminder(inv: Invoice, client: Client) {
    const overdue = inv.due_date && new Date(inv.due_date) < new Date();
    return `**Payment Reminder Draft**\n\n---\n\nSubject: ${overdue?'[OVERDUE] ':''}Payment Reminder — ${inv.title}\n\nHi ${client.name},\n\nI hope this message finds you well. I'm writing to follow up on invoice **${inv.title}** for **${fmtAmt(inv.amount, inv.asset)}**${overdue?', which was due on '+fmtDate(inv.due_date)+' and is now overdue':', which is due on '+fmtDate(inv.due_date)}.\n\n${overdue?'I would appreciate your prompt attention to this outstanding payment.':"If you have any questions, please don't hesitate to reach out."}\n\nPayment details:\n• Invoice: ${inv.title}\n• Amount: ${fmtAmt(inv.amount, inv.asset)}\n• Due date: ${fmtDate(inv.due_date)}\n• Status: ${inv.status}\n\nThank you for your continued partnership.\n\nBest regards`;
  }
  private invoiceSummary(inv: Invoice, client?: Client) {
    const ms = inv.milestones??[]; const released = ms.filter(m=>m.status==='released').length;
    return `**Invoice Summary: ${inv.title}**\n\n• **Client:** ${client?.name??'Unknown'}\n• **Amount:** ${fmtAmt(inv.amount, inv.asset)}\n• **Status:** ${inv.status.replace('_',' ').toUpperCase()}\n• **Due date:** ${fmtDate(inv.due_date)}\n${inv.amount_home_currency?`• **Home currency:** ${inv.amount_home_currency.toLocaleString()} ${inv.home_currency}\n`:''}${ms.length?`• **Milestones:** ${released}/${ms.length} released\n`:''}\n**Recommendation:** ${inv.status==='draft'?'This invoice is still in draft. Consider sending it to the client.':inv.status==='sent'?'Invoice has been sent. Follow up if payment is not received by the due date.':inv.status==='funded'?'Funds are in escrow. Release milestones as work is completed.':inv.status==='paid'?'This invoice is fully paid. Great work!':'Review the current status and take appropriate action.'}`;
  }
  private genericSummary(context: AIContext) {
    return `**NovaX Workspace Summary**\n\nOrganization: ${context.org_name??'Your organization'}\n\nTo get a detailed summary, please:\n• Select a specific invoice from the context panel\n• Or ask about your cashflow for a specific period\n\nTry: "Summarize my cashflow for last month" or select an invoice first.`;
  }
  private cashflow(context: AIContext) {
    const range = context.date_range;
    const period = range ? `${fmtDate(range.from)} to ${fmtDate(range.to)}` : 'the last 30 days';
    return `**Cashflow Summary — ${period}**\n\nBased on your NovaX workspace data:\n\n• **Total invoiced:** Review your Analytics page for exact figures\n• **Total collected:** Check the Invoices page for paid invoices\n• **Outstanding:** Filter invoices by 'sent' or 'funded' status\n\n**Tip:** Head to the Analytics page for a full breakdown by client, asset, and time period. You can also export a CSV for your accountant from there.\n\n_Real-time AI cashflow analysis coming soon with full LLM integration._`;
  }
  private milestoneSummary(inv: Invoice) {
    const ms = inv.milestones??[];
    const lines = ms.map((m,i)=>`${i+1}. **${m.label}** — ${m.status.toUpperCase()}${m.amount?` (${fmtAmt(m.amount,inv.asset)})`:''}${m.due_date?` — due ${fmtDate(m.due_date)}`:''}`);
    const released=ms.filter(m=>m.status==='released').length, pending=ms.filter(m=>m.status==='pending').length, completed=ms.filter(m=>m.status==='completed').length;
    return `**Milestone Status: ${inv.title}**\n\n${lines.join('\n')}\n\n**Summary:** ${released} released, ${completed} completed (awaiting release), ${pending} pending.\n\n${completed>0?'⚠️ You have completed milestones ready to release from escrow.':''}${pending>0?`⏳ ${pending} milestone(s) still in progress.`:''}`;
  }
  getSuggestedPrompts(context: AIContext): string[] {
    const p: string[] = [];
    if (context.invoice && context.client) { p.push(`Draft a payment reminder for ${context.client.name}`); p.push(`Summarize invoice: ${context.invoice.title}`); }
    if (context.invoice?.milestones?.length) p.push('What is the milestone status for this invoice?');
    p.push('Summarize my cashflow for last month'); p.push('What can you help me with?');
    return p;
  }
}
export const aiAssistantAdapter: AIAssistantAdapter = new AIAssistantAdapterMock();
