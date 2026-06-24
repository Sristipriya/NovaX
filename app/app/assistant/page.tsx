'use client';
import { useEffect, useState, useRef, useCallback } from 'react';
import { useApp } from '@/lib/context/app-context';
import { Topbar } from '@/components/app/Topbar';
import { Button } from '@/components/ui/button';
import { PageLoader } from '@/components/ui/Spinner';
import { getInvoices, getClients } from '@/lib/services/invoice-service';
import { sendAssistantMessage, getSuggestedPrompts } from '@/lib/services/ai-service';
import type { AIContext, AIMessage } from '@/lib/adapters/ai-assistant';
import type { Invoice, Client } from '@/lib/types/domain';
import { formatCurrency, formatDate, generateInvoiceId } from '@/lib/utils/format';
import { Bot, Send, User, Sparkles, FileText, Users, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

function MarkdownText({ text }: { text: string }) {
  // Simple markdown: **bold**, bullet points, line breaks
  const lines = text.split('\n');
  return (
    <div className="space-y-1 text-sm leading-relaxed">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-2" />;
        const parts = line.split(/\*\*(.*?)\*\*/g);
        return (
          <p key={i}>
            {parts.map((part, j) =>
              j % 2 === 1
                ? <strong key={j} className="text-white font-semibold">{part}</strong>
                : <span key={j}>{part}</span>
            )}
          </p>
        );
      })}
    </div>
  );
}

export default function AssistantPage() {
  const { currentOrg, user, isLoading } = useApp();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  // Context selection
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  // Chat state
  const [messages, setMessages] = useState<AIMessage[]>([{
    role: 'assistant',
    content: "Hi! I'm your NovaX AI Ops Assistant. I can help you draft payment reminders, summarize invoices, review cashflow, and more.\n\nSelect context from the left panel, then ask me anything.",
    timestamp: new Date().toISOString(),
  }]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    if (!currentOrg) return;
    setLoading(true);
    const [inv, cls] = await Promise.all([getInvoices(currentOrg.id), getClients(currentOrg.id)]);
    setInvoices(inv); setClients(cls);
    setLoading(false);
  }, [currentOrg]);

  useEffect(() => { if (!isLoading) load(); }, [isLoading, load]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  // Update selected client when invoice changes
  useEffect(() => {
    if (selectedInvoice?.client_id) {
      const c = clients.find(c => c.id === selectedInvoice.client_id);
      if (c) setSelectedClient(c);
    }
  }, [selectedInvoice, clients]);

  const context: AIContext = {
    invoice: selectedInvoice ?? undefined,
    client: selectedClient ?? undefined,
    org_name: currentOrg?.name,
  };

  const suggestedPrompts = getSuggestedPrompts(context);

  const handleSend = async (prompt?: string) => {
    const text = prompt ?? input.trim();
    if (!text || !currentOrg || !user) return;
    setInput('');
    setSending(true);

    const userMsg: AIMessage = { role: 'user', content: text, timestamp: new Date().toISOString() };
    setMessages(m => [...m, userMsg]);

    try {
      // Import the server action dynamically or just call it if we update the import
      const { sendAssistantMessageServer } = await import('@/lib/actions/chat');
      const response = await sendAssistantMessageServer(currentOrg.id, user.id, text, context, messages);
      setMessages(m => [...m, { role: 'assistant', content: response, timestamp: new Date().toISOString() }]);
    } catch (e: any) {
      console.error(e);
      setMessages(m => [...m, { role: 'assistant', content: `Sorry, something went wrong. ${e.message}`, timestamp: new Date().toISOString() }]);
    } finally {
      setSending(false);
    }
  };

  if (isLoading || loading) return <PageLoader />;

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="AI Ops Assistant" />
      <div className="flex flex-1 overflow-hidden">

        {/* Left panel — context */}
        <aside className="w-72 shrink-0 border-r border-white/8 bg-navy-900/40 flex flex-col overflow-y-auto">
          <div className="p-4 border-b border-white/8">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles size={14} className="text-cyan-400" />
              <p className="text-xs font-semibold text-white/60 uppercase tracking-wider">Context</p>
            </div>
            <p className="text-xs text-white/30">Select context to get more specific answers.</p>
          </div>

          {/* Invoice selector */}
          <div className="p-4 border-b border-white/8">
            <div className="flex items-center gap-2 mb-3">
              <FileText size={13} className="text-white/40" />
              <p className="text-xs font-medium text-white/50">Invoice</p>
            </div>
            <select
              value={selectedInvoice?.id ?? ''}
              onChange={e => {
                const inv = invoices.find(i => i.id === e.target.value) ?? null;
                setSelectedInvoice(inv);
              }}
              className="w-full bg-navy-800/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            >
              <option value="">No invoice selected</option>
              {invoices.map(inv => (
                <option key={inv.id} value={inv.id}>
                  {generateInvoiceId(inv.id)} — {inv.title}
                </option>
              ))}
            </select>

            {selectedInvoice && (
              <div className="mt-3 p-3 rounded-xl bg-white/3 border border-white/8 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-xs text-white/40">Amount</span>
                  <span className="text-xs font-medium text-white">{formatCurrency(selectedInvoice.amount, selectedInvoice.asset)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-white/40">Status</span>
                  <span className="text-xs font-medium text-cyan-400">{selectedInvoice.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-white/40">Due</span>
                  <span className="text-xs font-medium text-white">{formatDate(selectedInvoice.due_date)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Client selector */}
          <div className="p-4 border-b border-white/8">
            <div className="flex items-center gap-2 mb-3">
              <Users size={13} className="text-white/40" />
              <p className="text-xs font-medium text-white/50">Client</p>
            </div>
            <select
              value={selectedClient?.id ?? ''}
              onChange={e => setSelectedClient(clients.find(c => c.id === e.target.value) ?? null)}
              className="w-full bg-navy-800/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            >
              <option value="">No client selected</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          {/* Suggested prompts */}
          <div className="p-4 flex-1">
            <div className="flex items-center gap-2 mb-3">
              <Calendar size={13} className="text-white/40" />
              <p className="text-xs font-medium text-white/50">Suggested prompts</p>
            </div>
            <div className="space-y-2">
              {suggestedPrompts.map(p => (
                <button key={p} onClick={() => handleSend(p)}
                  className="w-full text-left px-3 py-2.5 rounded-xl bg-white/3 border border-white/8 text-xs text-white/60 hover:text-white hover:bg-white/6 hover:border-white/15 transition-all">
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Mock note */}
          <div className="p-4 border-t border-white/8">
            <p className="text-xs text-white/20 leading-relaxed">
              {/* TODO: replace with real LLM API */}
              Rules-based assistant. Real AI integration coming soon.
            </p>
          </div>
        </aside>

        {/* Chat area */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {messages.map((msg, i) => (
              <div key={i} className={cn('flex gap-3', msg.role === 'user' ? 'flex-row-reverse' : 'flex-row')}>
                {/* Avatar */}
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5',
                  msg.role === 'assistant' ? 'bg-cyan-500/15 text-cyan-400' : 'bg-violet-500/15 text-violet-400'
                )}>
                  {msg.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
                </div>

                {/* Bubble */}
                <div className={cn(
                  'max-w-[75%] rounded-2xl px-4 py-3',
                  msg.role === 'assistant'
                    ? 'bg-navy-800/80 border border-white/8 text-white/80'
                    : 'bg-cyan-500/15 border border-cyan-500/20 text-white'
                )}>
                  <MarkdownText text={msg.content} />
                  <p className="text-xs text-white/20 mt-2">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {sending && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-cyan-500/15 flex items-center justify-center">
                  <Bot size={16} className="text-cyan-400" />
                </div>
                <div className="bg-navy-800/80 border border-white/8 rounded-2xl px-4 py-3">
                  <div className="flex gap-1.5 items-center h-4">
                    {[0,1,2].map(i => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="border-t border-white/8 p-4">
            <form onSubmit={e => { e.preventDefault(); handleSend(); }} className="flex gap-3">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask anything about your invoices, cashflow, or clients…"
                disabled={sending}
                className="flex-1 bg-navy-800/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 disabled:opacity-50"
              />
              <Button type="submit" loading={sending} disabled={!input.trim()} leftIcon={<Send size={15} />}>
                Send
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
