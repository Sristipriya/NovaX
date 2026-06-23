export function formatCurrency(amount: number, asset: string, opts?: { compact?: boolean }): string {
  const f = opts?.compact && amount >= 1000 ? (amount/1000).toFixed(1)+'K' : amount.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  return `${f} ${asset}`;
}
export function formatDate(d: string|null|undefined): string {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric'});
}
export function formatRelativeDate(d: string): string {
  const diff = Math.floor((Date.now()-new Date(d).getTime())/(1000*60*60*24));
  if (diff===0) return 'Today'; if (diff===1) return 'Yesterday';
  if (diff<7) return `${diff} days ago`; if (diff<30) return `${Math.floor(diff/7)} weeks ago`;
  return formatDate(d);
}
export function isOverdue(d: string|null): boolean { return !!d && new Date(d) < new Date(); }
export function generateInvoiceId(id: string): string { return 'INV-'+id.slice(0,8).toUpperCase(); }
export function generateMockStellarTxHash(): string { return Array.from({length:64},()=>'abcdef0123456789'[Math.floor(Math.random()*16)]).join(''); }
export function exportToCSV(rows: Record<string, unknown>[], filename: string): void {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [headers.join(','), ...rows.map(r => headers.map(h => { const v = r[h]==null?'':String(r[h]); return v.includes(',')||v.includes('"')||v.includes('\n')?`"${v.replace(/"/g,'""')}"`:v; }).join(','))].join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv],{type:'text/csv'})); a.download = filename; a.click();
}
