import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Loader2, Package } from 'lucide-react';
import { errorMessage } from '../api';

const SHELF = [
  ['Milk', 'Expired yesterday', 'border-expired text-expired'],
  ['Spinach', '2 days left', 'border-soon text-soon'],
  ['Rice', 'Fresh', 'border-leaf text-leaf'],
];

export default function AuthForm({ title, fields, action, onSubmit, footer }) {
  const { state } = useLocation();
  const [values, setValues] = useState({});
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await onSubmit(values);
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  };

  return (
    <main className="grid min-h-screen md:grid-cols-2">
      <aside className="hidden flex-col justify-center bg-leaf-soft p-12 md:flex">
        <div className="mx-auto w-full max-w-sm">
          <h2 className="text-3xl font-bold leading-tight">Use it before you lose it.</h2>
          <p className="mt-3 text-muted">One shared pantry for everyone at home.</p>
          <ul className="mt-10 flex items-end gap-3 border-b-4 border-ink/80 px-2">
            {SHELF.map(([name, note, tone]) => (
              <li key={name} className={`flex-1 rounded-t-lg border-t-4 bg-white p-3 ${tone}`}>
                <p className="font-semibold text-ink">{name}</p>
                <p className="text-sm">{note}</p>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <section className="flex items-center justify-center p-6">
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
          <p className="flex items-center gap-2 font-bold text-leaf">
            <Package size={22} aria-hidden="true" /> ShelfLife
          </p>
          <h1 className="text-2xl font-bold">{title}</h1>

          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-expired">{error}</p>}

          {fields.map(({ name, label, type, ...rest }) => (
            <label key={name} className="block text-sm font-medium">
              {label}
              <span className="relative mt-1 block">
                <input
                  {...rest}
                  required
                  name={name}
                  type={type === 'password' && show ? 'text' : type}
                  value={values[name] || ''}
                  onChange={(e) => setValues({ ...values, [name]: e.target.value })}
                  className={`input text-base font-normal ${type === 'password' ? 'pr-11' : ''}`}
                />
                {type === 'password' && (
                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                    aria-label={show ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 px-3 text-muted"
                  >
                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                )}
              </span>
            </label>
          ))}

          <button className="btn w-full" disabled={busy}>
            {busy && <Loader2 size={18} className="animate-spin" />}
            {action}
          </button>
          <p className="text-center text-sm text-muted">
            {footer.text}{' '}
            <Link to={footer.to} state={state} className="font-semibold text-leaf hover:underline">
              {footer.link}
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
