import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import api from '../api';

export default function ShoppingList({ items, run }) {
  const [name, setName] = useState('');

  const add = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (await run(() => api.post('/shopping', { name: name.trim() }))) setName('');
  };

  return (
    <aside className="h-fit rounded-xl border border-line bg-white p-4">
      <h2 className="font-bold">Shopping list</h2>
      <form onSubmit={add} className="mt-3 flex gap-2">
        <input className="input" value={name} maxLength={100} onChange={(e) => setName(e.target.value)} aria-label="Add to shopping list" placeholder="Add an item" />
        <button className="btn !px-3" aria-label="Add"><Plus size={18} /></button>
      </form>
      {!items.length && <p className="mt-4 text-sm text-muted">Nothing to buy. Low-stock items appear here when you use them up.</p>}
      <ul className="mt-2 divide-y divide-line">
        {items.map((i) => (
          <li key={i._id} className="flex items-center gap-3 py-2.5">
            <label className="flex flex-1 items-center gap-3">
              <input type="checkbox" className="h-4 w-4 accent-leaf" checked={i.purchased}
                onChange={() => run(() => api.patch(`/shopping/${i._id}`, { purchased: !i.purchased }))} />
              <span className={i.purchased ? 'text-muted line-through' : ''}>{i.name}</span>
            </label>
            <button className="text-muted hover:text-expired" aria-label={`Remove ${i.name}`}
              onClick={() => run(() => api.delete(`/shopping/${i._id}`))}><Trash2 size={15} /></button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
