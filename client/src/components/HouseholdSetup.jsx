import { useState } from 'react';
import api, { errorMessage } from '../api';

export default function HouseholdSetup({ onJoined }) {
  const [mode, setMode] = useState('create');
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const creating = mode === 'create';

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { data } = creating
        ? await api.post('/households', { name: value.trim() })
        : await api.post('/households/join', { inviteCode: value.trim() });
      onJoined(data.household);
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  };

  return (
    <section className="mx-auto mt-16 max-w-md rounded-2xl border border-line bg-white p-6">
      <h1 className="text-xl font-bold">Set up your household</h1>
      <p className="mt-1 text-muted">Everyone in a household shares one pantry and shopping list.</p>
      <div className="my-4 flex gap-2">
        {[['create', 'Create new'], ['join', 'Join with code']].map(([key, label]) => (
          <button key={key} onClick={() => { setMode(key); setValue(''); setError(''); }}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${mode === key ? 'bg-leaf-soft text-leaf' : 'text-muted'}`}>
            {label}
          </button>
        ))}
      </div>
      <form onSubmit={submit} className="space-y-3">
        <input className="input" required maxLength={creating ? 60 : 8} value={value} onChange={(e) => setValue(e.target.value)}
          aria-label={creating ? 'Household name' : 'Invite code'} placeholder={creating ? 'Household name' : 'Invite code'} />
        {error && <p role="alert" className="text-sm text-expired">{error}</p>}
        <button className="btn w-full" disabled={busy}>{creating ? 'Create household' : 'Join household'}</button>
      </form>
    </section>
  );
}
