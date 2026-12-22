import { Minus, Pencil, Plus, Trash2 } from 'lucide-react';

const BADGE = { Fresh: 'bg-leaf-soft text-leaf', 'Expiring Soon': 'bg-amber-50 text-soon', Expired: 'bg-red-50 text-expired' };
const formatDate = (d) => new Date(d).toLocaleDateString(undefined, { dateStyle: 'medium', timeZone: 'UTC' });
const step = 'rounded-md border border-line p-1 hover:bg-leaf-soft disabled:opacity-40';

export default function PantryTable({ items, busyId, onStep, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-white">
      <table className="w-full whitespace-nowrap text-left text-sm">
        <thead className="border-b border-line text-muted">
          <tr>{['Item', 'Category', 'Quantity', 'Expiry date', 'Days left', 'Status', 'Actions'].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-line">
          {items.map((item) => (
            <tr key={item._id}>
              <td className="px-4 py-3 font-semibold">{item.name}</td>
              <td className="px-4 py-3">{item.category}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <button className={step} disabled={busyId === item._id || item.quantity <= 0} onClick={() => onStep(item, 'decrement')} aria-label={`Decrease ${item.name}`}><Minus size={14} /></button>
                  <span className="min-w-16 text-center">{item.quantity} {item.unit}</span>
                  <button className={step} disabled={busyId === item._id} onClick={() => onStep(item, 'increment')} aria-label={`Increase ${item.name}`}><Plus size={14} /></button>
                </div>
              </td>
              <td className="px-4 py-3">{formatDate(item.expiryDate)}</td>
              <td className="px-4 py-3">{item.daysLeft}</td>
              <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${BADGE[item.status]}`}>{item.status}</span></td>
              <td className="px-4 py-3">
                <button className="mr-3 text-muted hover:text-leaf" onClick={() => onEdit(item)} aria-label={`Edit ${item.name}`}><Pencil size={16} /></button>
                <button className="text-muted hover:text-expired" onClick={() => onDelete(item)} aria-label={`Delete ${item.name}`}><Trash2 size={16} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
