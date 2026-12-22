import { useState } from 'react';
import Modal from './Modal';
import api, { errorMessage } from '../api';

export const CATEGORIES = ['Dairy', 'Produce', 'Groceries', 'Medicine', 'Snacks'];
const BLANK = { name: '', category: 'Groceries', quantity: 1, unit: 'pcs', expiryDate: '', lowStockThreshold: 1, alertDaysBefore: 3 };
const FIELDS = [
  ['name', 'Name', { maxLength: 100 }],
  ['category', 'Category'],
  ['quantity', 'Quantity', { type: 'number', min: 0, step: 'any' }],
  ['unit', 'Unit', { maxLength: 20 }],
  ['expiryDate', 'Expiry date', { type: 'date' }],
  ['lowStockThreshold', 'Restock at or below', { type: 'number', min: 0, step: 'any' }],
  ['alertDaysBefore', 'Warn days before expiry', { type: 'number', min: 0, step: 1 }],
];

export default function ItemModal({ item, onClose, onSaved }) {
  const [form, setForm] = useState(() =>
    item ? { ...item, expiryDate: item.expiryDate.slice(0, 10) } : BLANK
  );
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    // Send only changed fields so an edit doesn't undo someone else's quantity click
    const body = Object.fromEntries(
      FIELDS.map(([key]) => key)
        .filter((key) => !item || String(form[key]) !== String(key === 'expiryDate' ? item[key].slice(0, 10) : item[key]))
        .map((key) => [key, form[key]])
    );
    try {
      if (item) await api.put(`/pantry/${item._id}`, body);
      else await api.post('/pantry', body);
      onSaved();
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  };

  return (
    <Modal title={item ? 'Edit item' : 'Add item'} onClose={onClose}>
      <form onSubmit={submit} className="grid grid-cols-2 gap-3">
        {FIELDS.map(([key, label, props]) => {
          const shared = { className: 'input mt-1 font-normal', required: true, value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) };
          return (
            <label key={key} className={`text-sm font-medium ${key === 'name' ? 'col-span-2' : ''}`}>
              {label}
              {key === 'category'
                ? <select {...shared}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
                : <input {...shared} {...props} />}
            </label>
          );
        })}
        {error && <p role="alert" className="col-span-2 text-sm text-expired">{error}</p>}
        <button className="btn col-span-2" disabled={busy}>{item ? 'Save changes' : 'Add item'}</button>
      </form>
    </Modal>
  );
}
