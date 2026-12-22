import { AlertTriangle, CheckCircle2, Package, XCircle } from 'lucide-react';

export default function SummaryCards({ items }) {
  const count = (status) => items.filter((i) => i.status === status).length;
  const cards = [
    ['Total items', items.length, Package, 'text-ink'],
    ['Fresh', count('Fresh'), CheckCircle2, 'text-leaf'],
    ['Expiring soon', count('Expiring Soon'), AlertTriangle, 'text-soon'],
    ['Expired', count('Expired'), XCircle, 'text-expired'],
  ];
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map(([label, value, Icon, tone]) => (
        <div key={label} className="rounded-xl border border-line bg-white p-4">
          <p className={`flex items-center gap-2 text-sm font-semibold ${tone}`}><Icon size={16} /> {label}</p>
          <p className="mt-1 text-3xl font-bold">{value}</p>
        </div>
      ))}
    </div>
  );
}
