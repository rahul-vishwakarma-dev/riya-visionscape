import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth';
import { collection, getDocs, limit, orderBy, query, Timestamp, where } from 'firebase/firestore';
import { Loader2, LogOut, RefreshCw, type LucideIcon } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { auth, db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Only this account can read the data (enforced again by firestore.rules).
const ADMIN_UID = 'cDb3iEeF8cPA2jBPugVUQxB3nDz2';
const MAX_DOCS = 5000;

export const RANGES = [
  { label: 'Today', days: 1 },
  { label: '7 days', days: 7 },
  { label: '30 days', days: 30 },
  { label: '90 days', days: 90 },
  { label: '1 year', days: 365 },
] as const;

export interface Session { id: string; vid: string; returning?: boolean; startedAt: Date; landing: string; source: string; referrer?: string | null; device: string; os: string; browser: string; screen?: string; language?: string; timezone?: string }
export interface PageView { sid: string; vid: string; path: string; title?: string; enteredAt: Date; durationMs: number; maxScroll: number }
export interface EventDoc { sid: string; vid: string; name: string; label?: string | null; path: string; at: Date }
export interface Contact { id: string; name: string; email: string; subject?: string; message: string; timestamp: Date }

const toDate = (v: unknown) => (v instanceof Timestamp ? v.toDate() : v instanceof Date ? v : new Date(0));

export const fmtDuration = (ms: number) => {
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  return m < 60 ? `${m}m ${s % 60}s` : `${Math.floor(m / 60)}h ${m % 60}m`;
};
export const fmtDateTime = (d: Date) => d.toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export function countBy<T>(items: T[], key: (t: T) => string): [string, number][] {
  const m = new Map<string, number>();
  items.forEach((i) => m.set(key(i), (m.get(key(i)) ?? 0) + 1));
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

async function load<T>(name: string, field: string, since: Date, map: (id: string, d: Record<string, unknown>) => T): Promise<T[]> {
  const snap = await getDocs(query(collection(db, name), where(field, '>=', Timestamp.fromDate(since)), orderBy(field, 'desc'), limit(MAX_DOCS)));
  return snap.docs.map((d) => map(d.id, d.data()));
}

/** Loads every admin collection for the chosen range (contact messages: all time). */
export function useAdminData(days: number) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sessions, setSessions] = useState<Session[]>([]);
  const [views, setViews] = useState<PageView[]>([]);
  const [events, setEvents] = useState<EventDoc[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError('');
    const since = new Date(Date.now() - days * 86400000);
    if (days === 1) since.setHours(0, 0, 0, 0);
    try {
      const [s, v, e, c] = await Promise.all([
        load('sessions', 'startedAt', since, (id, d) => ({ id, ...d, startedAt: toDate(d.startedAt) }) as Session),
        load('pageviews', 'enteredAt', since, (_, d) => ({ ...d, enteredAt: toDate(d.enteredAt), durationMs: Number(d.durationMs) || 0, maxScroll: Number(d.maxScroll) || 0 }) as PageView),
        load('events', 'at', since, (_, d) => ({ ...d, at: toDate(d.at) }) as EventDoc),
        load('contactSubmissions', 'timestamp', new Date(0), (id, d) => ({ id, ...d, timestamp: toDate(d.timestamp) }) as Contact),
      ]);
      setSessions(s);
      setViews(v);
      setEvents(e.filter((x) => x.name !== 'setup_test'));
      setContacts(c);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load data.');
    } finally {
      setLoading(false);
    }
  }, [days]);

  useEffect(() => { void refresh(); }, [refresh]);
  return { loading, error, sessions, views, events, contacts, refresh };
}

// --- UI ----------------------------------------------------------------------

function Login() {
  const [email, setEmail] = useState('karmarahul67@gmail.com');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg('');
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch {
      setMsg('Wrong email or password.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <form onSubmit={submit} className="glass w-full max-w-sm rounded-3xl border border-border/60 p-6 sm:p-8 space-y-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-primary">// admin.access</div>
          <h1 className="mt-2 font-heading text-2xl font-bold">Sign in</h1>
          <p className="mt-1 text-sm text-muted-foreground">Contact messages and visitor insights.</p>
        </div>
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" autoComplete="username" className="h-11 rounded-xl" />
        <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" autoComplete="current-password" className="h-11 rounded-xl" />
        <Button type="submit" disabled={busy || !password} className="btn-primary-premium w-full h-11 rounded-xl">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sign in'}
        </Button>
        {msg && <p className="text-sm text-center text-muted-foreground">{msg}</p>}
      </form>
    </div>
  );
}

/** Renders children only for the signed-in admin account. */
export function AdminGate({ title, children }: { title: string; children: (user: User) => React.ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  useEffect(() => onAuthStateChanged(auth, setUser), []);

  return (
    <>
      <Helmet>
        <title>{title} | Riya Tiwari</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      {user === undefined ? (
        <div className="min-h-[70vh] flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
      ) : user && user.uid === ADMIN_UID ? (
        children(user)
      ) : (
        <div className="pt-16">
          {user && <p className="text-center text-sm text-muted-foreground">This account doesn't have admin access. <button className="underline" onClick={() => void signOut(auth)}>Sign out</button></p>}
          <Login />
        </div>
      )}
    </>
  );
}

export function AdminHeader({ title, user, days, setDays, loading, onRefresh, children }: {
  title: string; user: User; days?: number; setDays?: (d: number) => void; loading: boolean; onRefresh: () => void; children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-primary">// admin.access</div>
        <h1 className="mt-1 font-heading text-3xl font-bold">{title}</h1>
        <p className="text-sm text-muted-foreground">{user.email}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {children}
        {setDays && RANGES.map((r) => (
          <button key={r.days} onClick={() => setDays(r.days)} className={`h-9 px-3 rounded-full text-sm border transition-colors ${days === r.days ? 'bg-primary text-primary-foreground border-primary' : 'border-border/60 hover:bg-muted/40'}`}>{r.label}</button>
        ))}
        <Button variant="outline" size="icon" className="rounded-full" onClick={onRefresh} aria-label="Refresh"><RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /></Button>
        <Button variant="outline" size="icon" className="rounded-full" onClick={() => void signOut(auth)} aria-label="Sign out"><LogOut className="h-4 w-4" /></Button>
      </div>
    </div>
  );
}

export function Stat({ icon: Icon, label, value, hint }: { icon: LucideIcon; label: string; value: string | number; hint?: string }) {
  return (
    <div className="glass rounded-2xl border border-border/60 p-4">
      <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
        <Icon className="h-3.5 w-3.5 text-primary" /> {label}
      </div>
      <div className="mt-2 font-heading text-2xl font-bold">{value}</div>
      {hint && <div className="text-xs text-muted-foreground mt-0.5">{hint}</div>}
    </div>
  );
}

export function Panel({ title, children, className = '' }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`glass rounded-2xl border border-border/60 p-4 sm:p-5 ${className}`}>
      <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3">{title}</h2>
      {children}
    </section>
  );
}

export function BarList({ rows, total, max = 8 }: { rows: [string, number][]; total: number; max?: number }) {
  if (!rows.length) return <p className="text-sm text-muted-foreground">No data yet.</p>;
  return (
    <ul className="space-y-2">
      {rows.slice(0, max).map(([k, v]) => (
        <li key={k} className="text-sm">
          <div className="flex justify-between gap-3"><span className="truncate">{k}</span><span className="text-muted-foreground tabular-nums">{v} · {Math.round((v / Math.max(total, 1)) * 100)}%</span></div>
          <div className="mt-1 h-1.5 rounded-full bg-muted/40 overflow-hidden"><div className="h-full bg-primary/70" style={{ width: `${(v / Math.max(total, 1)) * 100}%` }} /></div>
        </li>
      ))}
    </ul>
  );
}
