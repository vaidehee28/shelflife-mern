import { useCallback, useEffect, useRef, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import api, { errorMessage } from '../api';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import HouseholdSetup from '../components/HouseholdSetup';
import SummaryCards from '../components/SummaryCards';
import PantryTable from '../components/PantryTable';
import ItemModal, { CATEGORIES } from '../components/ItemModal';
import ShoppingList from '../components/ShoppingList';

export default function Dashboard() {
  const { user, setUser, logout } = useAuth();
  const [data, setData] = useState(null); // { household, items, shopping }
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(undefined); // undefined: closed, null: new item
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const latest = useRef(0);

  const load = useCallback(async () => {
    const id = ++latest.current;
    try {
      const [h, p, s] = await Promise.all([api.get('/households/me'), api.get('/pantry'), api.get('/shopping')]);
      if (id !== latest.current) return; // a newer request has started
      setData({ household: h.data.household, items: p.data.items, shopping: s.data.items });
      setError('');
    } catch (err) {
      if (id === latest.current) setError(errorMessage(err));
    }
  }, []);

  // Refresh every 30s and on tab focus to pick up other members' changes
  useEffect(() => {
    if (!user.householdId) return;
    load();
    const timer = setInterval(load, 30000);
    window.addEventListener('focus', load);
    return () => {
      clearInterval(timer);
      window.removeEventListener('focus', load);
    };
  }, [user.householdId, load]);

  // Runs a change, then reloads. Returns true on success.
  const run = async (action) => {
    setNotice('');
    try {
      await action();
      await load();
      return true;
    } catch (err) {
      await load();
      setError(errorMessage(err));
      return false;
    }
  };

  const onStep = async (item, direction) => {
    setBusyId(item._id);
    let added = false;
    const ok = await run(async () => {
      const res = await api.patch(`/pantry/${item._id}/${direction}`);
      added = res.data.addedToShoppingList;
    });
    if (ok && added) setNotice(`${item.name} is running low and was added to the shopping list.`);
    setBusyId(null);
  };

  const onDelete = (item) => {
    if (window.confirm(`Delete ${item.name}?`)) run(() => api.delete(`/pantry/${item._id}`));
  };

  const visible = data?.items.filter(
    (i) => (category === 'All' || i.category === category) && i.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <Navbar household={data?.household} onLogout={() => logout().catch(() => {})} />
      {!user.householdId ? (
        <main className="px-4"><HouseholdSetup onJoined={(h) => setUser({ ...user, householdId: h._id })} /></main>
      ) : (
        <main className="mx-auto max-w-7xl space-y-4 px-4 py-6">
          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-expired">{error}</p>}
          <p role="status" className={notice ? 'rounded-lg bg-leaf-soft p-3 text-sm text-leaf' : 'sr-only'}>{notice}</p>
          {!data ? (
            <p className="text-muted">{error ? <button className="btn" onClick={load}>Try again</button> : 'Loading your pantry…'}</p>
          ) : (
            <>
              <SummaryCards items={data.items} />
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
                <section className="space-y-3">
                  <div className="flex flex-wrap gap-1">
                    {['All', ...CATEGORIES].map((c) => (
                      <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c}
                        className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${category === c ? 'bg-leaf text-white' : 'text-muted hover:bg-leaf-soft'}`}>{c}</button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <label className="relative flex-1">
                      <Search size={16} className="absolute left-3 top-3.5 text-muted" />
                      <input className="input !pl-9" type="search" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search items" placeholder="Search items" />
                    </label>
                    <button className="btn" onClick={() => setEditing(null)}><Plus size={18} /> Add Item</button>
                  </div>
                  {visible.length ? (
                    <PantryTable items={visible} busyId={busyId} onStep={onStep} onEdit={setEditing} onDelete={onDelete} />
                  ) : (
                    <p className="rounded-xl border border-dashed border-line p-8 text-center text-muted">
                      {data.items.length ? 'No items match. Try another category or search.' : 'Your pantry is empty. Add your first item.'}
                    </p>
                  )}
                </section>
                <ShoppingList items={data.shopping} run={run} />
              </div>
            </>
          )}
        </main>
      )}
      {editing !== undefined && (
        <ItemModal item={editing} onClose={() => setEditing(undefined)} onSaved={() => { setEditing(undefined); load(); }} />
      )}
    </div>
  );
}
