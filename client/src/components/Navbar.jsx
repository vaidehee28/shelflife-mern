import { useState } from 'react';
import { Check, Copy, LogOut, Package } from 'lucide-react';

export default function Navbar({ household, onLogout }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(household.inviteCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the code stays visible to copy by hand
    }
  };

  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
        <p className="flex items-center gap-2 text-lg font-bold text-leaf"><Package size={22} /> ShelfLife</p>
        {household && (
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold">{household.name}</span>
            <button onClick={copy} title="Copy invite code" className="flex items-center gap-1.5 rounded-lg bg-leaf-soft px-2.5 py-1 font-semibold text-leaf">
              {household.inviteCode}
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
            <span role="status" className="text-muted">{copied ? 'Copied' : ''}</span>
          </div>
        )}
        <button onClick={onLogout} className="ml-auto flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink">
          <LogOut size={16} /> Log out
        </button>
      </div>
    </header>
  );
}
