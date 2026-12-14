import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth';
import { collection, getDocs, limit, orderBy, query, Timestamp, where } from 'firebase/firestore';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Clock, Download, Eye, Loader2, LogOut, Mail, MessageSquare, MousePointerClick, RefreshCw, Users } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { auth, db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const ADMIN_UID = 'cDb3iEeF8cPA2jBPugVUQxB3nDz2';
const RANGES = [
  { label: 'Today', days: 1 },
  { label: '7 days', days: 7 },
  { label: '30 days', days: 30 },
  { label: '90 days', days: 90 },
] as const;
const MAX_DOCS = 3000;

interface Session { id: string; vid: string; returning?: boolean; startedAt: Date; landing: string; source: string; device: string; os: string; browser: string; timezone?: string }
interface PageView { sid: string; vid: string; path: string; title?: string; enteredAt: Date; durationMs: number; maxScroll: number }
interface EventDoc { sid: string; name: string; label?: string | null; path: string; at: Date }
interface Contact { id: string; name: string; email: string; subject?: string; message: string; timestamp: Date }

const toDate = (v: unknown) => (v instanceof Timestamp ? v.toDate() : v instanceof Date ? v : new Date(0));

const fmtDuration = (ms: number) => {
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  return m < 60 ? `${m}m ${s % 60}s` : `${Math.floor(m / 60)}h ${m % 60}m`;
};
const fmtDateTime = (d: Date) => d.toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

async function load<T>(name: string, field: string, since: Date, map: (id: string, d: Record<string, unknown>) => T): Promise<T[]> {
  const snap = await getDocs(query(collection(db, name), where(field, '>=', Timestamp.fromDate(since)), orderBy(field, 'desc'), limit(MAX_DOCS)));
  return snap.docs.map((d) => map(d.id, d.data()));
}

function countBy<T>(items: T[], key: (t: T) => string) {
  const m = new Map<string, number>();
  items.forEach((i) => m.set(key(i), (m.get(key(i)) ?? 0) + 1));
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

// ---------------------------------------------------------------------------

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

  const reset = async () => {
    if (!email.trim()) return setMsg('Enter your email first.');
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setMsg('Password reset link sent. Check your inbox.');
    } catch {
      setMsg('Could not send the reset email.');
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
        <button type="button" onClick={reset} className="w-full text-xs text-muted-foreground hover:text-foreground">Forgot or never set your password?</button>
        {msg && <p className="text-sm text-center text-muted-foreground">{msg}</p>}
      </form>
    </div>
  );
}

function Stat({ icon: Icon, label, value, hint }: { icon: typeof Users; label: string; value: string | number; hint?: string }) {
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

function Panel({ title, children, className = '' }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`glass rounded-2xl border border-border/60 p-4 sm:p-5 ${className}`}>
      <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3">{title}</h2>
      {children}
    </section>
  );
}

function BarList({ rows, total }: { rows: [string, number][]; total: number }) {
  if (!rows.length) return <p className="text-sm text-muted-foreground">No data yet.</p>;
  return (
    <ul className="space-y-2">
      {rows.slice(0, 8).map(([k, v]) => (
        <li key={k} className="text-sm">
          <div className="flex justify-between gap-3"><span className="truncate">{k}</span><span className="text-muted-foreground tabular-nums">{v}</span></div>
          <div className="mt-1 h-1.5 rounded-full bg-muted/40 overflow-hidden"><div className="h-full bg-primary/70" style={{ width: `${(v / Math.max(total, 1)) * 100}%` }} /></div>
        </li>
      ))}
    </ul>
  );
}

function Dashboard({ user }: { user: User }) {
  const [days, setDays] = useState<number>(30);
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
      setEvents(e);
      setContacts(c);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load data.');
    } finally {
      setLoading(false);
    }
  }, [days]);

  useEffect(() => { void refresh(); }, [refresh]);

  const stats = useMemo(() => {
    const visitors = new Set(sessions.map((s) => s.vid)).size;
    const returning = new Set(sessions.filter((s) => s.returning).map((s) => s.vid)).size;
    const totalMs = views.reduce((a, v) => a + v.durationMs, 0);
    const bySession = new Map<string, number>();
    views.forEach((v) => bySession.set(v.sid, (bySession.get(v.sid) ?? 0) + v.durationMs));
    const avgSession = bySession.size ? totalMs / bySession.size : 0;

    const pages = new Map<string, { views: number; ms: number; scroll: number }>();
    views.forEach((v) => {
      const path = v.path.split('?')[0];
      const p = pages.get(path) ?? { views: 0, ms: 0, scroll: 0 };
      p.views += 1; p.ms += v.durationMs; p.scroll += v.maxScroll;
      pages.set(path, p);
    });
    const topPages = [...pages.entries()].sort((a, b) => b[1].ms - a[1].ms);

    const daily = new Map<string, number>();
    for (let i = Math.min(days, 90) - 1; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000);
      daily.set(d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), 0);
    }
    sessions.forEach((s) => {
      const k = s.startedAt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
      if (daily.has(k)) daily.set(k, (daily.get(k) ?? 0) + 1);
    });

    const journeys = new Map<string, PageView[]>();
    [...views].reverse().forEach((v) => journeys.set(v.sid, [...(journeys.get(v.sid) ?? []), v]));

    return {
      visitors, returning, totalMs, avgSession, topPages,
      daily: [...daily.entries()].map(([day, visits]) => ({ day, visits })),
      sources: countBy(sessions, (s) => s.source || 'direct'),
      devices: countBy(sessions, (s) => s.device),
      browsers: countBy(sessions, (s) => `${s.browser} · ${s.os}`),
      timezones: countBy(sessions, (s) => s.timezone || 'unknown'),
      chats: events.filter((e) => e.name === 'chat_message'),
      downloads: events.filter((e) => e.name === 'resume_download').length,
      journeys,
    };
  }, [sessions, views, events, days]);

  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-32 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-primary">// admin.access</div>
          <h1 className="mt-1 font-heading text-3xl font-bold">Website insights</h1>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {RANGES.map((r) => (
            <button key={r.days} onClick={() => setDays(r.days)} className={`h-9 px-3 rounded-full text-sm border transition-colors ${days === r.days ? 'bg-primary text-primary-foreground border-primary' : 'border-border/60 hover:bg-muted/40'}`}>{r.label}</button>
          ))}
          <Button variant="outline" size="icon" className="rounded-full" onClick={() => void refresh()} aria-label="Refresh"><RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /></Button>
          <Button variant="outline" size="icon" className="rounded-full" onClick={() => void signOut(auth)} aria-label="Sign out"><LogOut className="h-4 w-4" /></Button>
        </div>
      </div>

      {error && <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm">{error}</div>}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat icon={Users} label="Visitors" value={stats.visitors} hint={`${stats.returning} returning · ${sessions.length} visits`} />
        <Stat icon={Eye} label="Page views" value={views.length} hint={sessions.length ? `${(views.length / sessions.length).toFixed(1)} per visit` : undefined} />
        <Stat icon={Clock} label="Avg visit" value={fmtDuration(stats.avgSession)} hint={`${fmtDuration(stats.totalMs)} total time`} />
        <Stat icon={Mail} label="Messages" value={contacts.length} hint={`${stats.downloads} resume downloads · ${stats.chats.length} chat questions`} />
      </div>

      <Panel title="Visits per day">
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.daily}>
              <XAxis dataKey="day" tick={{ fontSize: 11 }} interval="preserveStartEnd" stroke="hsl(var(--muted-foreground))" />
              <YAxis allowDecimals={false} width={28} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip cursor={{ fill: 'hsl(var(--muted) / 0.3)' }} contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12 }} />
              <Bar dataKey="visits" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel title="Pages: where people spend time">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-muted-foreground text-xs"><th className="py-2 pr-3 font-medium">Page</th><th className="py-2 px-3 font-medium text-right">Views</th><th className="py-2 px-3 font-medium text-right">Avg time</th><th className="py-2 px-3 font-medium text-right">Total time</th><th className="py-2 pl-3 font-medium text-right">Avg scroll</th></tr></thead>
            <tbody>
              {stats.topPages.map(([path, p]) => (
                <tr key={path} className="border-t border-border/40">
                  <td className="py-2 pr-3 font-mono text-xs">{path}</td>
                  <td className="py-2 px-3 text-right tabular-nums">{p.views}</td>
                  <td className="py-2 px-3 text-right tabular-nums">{fmtDuration(p.ms / p.views)}</td>
                  <td className="py-2 px-3 text-right tabular-nums">{fmtDuration(p.ms)}</td>
                  <td className="py-2 pl-3 text-right tabular-nums">{Math.round(p.scroll / p.views)}%</td>
                </tr>
              ))}
              {!stats.topPages.length && <tr><td colSpan={5} className="py-3 text-muted-foreground">No page views yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </Panel>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
        <Panel title="Sources"><BarList rows={stats.sources} total={sessions.length} /></Panel>
        <Panel title="Devices"><BarList rows={stats.devices} total={sessions.length} /></Panel>
        <Panel title="Browser · OS"><BarList rows={stats.browsers} total={sessions.length} /></Panel>
        <Panel title="Timezones"><BarList rows={stats.timezones} total={sessions.length} /></Panel>
      </div>

      <Panel title={`Contact messages (${contacts.length}, all time)`}>
        <div className="space-y-3">
          {contacts.map((c) => (
            <article key={c.id} className="rounded-xl border border-border/50 bg-muted/20 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-semibold">{c.name} <a href={`mailto:${c.email}`} className="ml-1 text-sm font-normal text-primary">{c.email}</a></div>
                <div className="text-xs text-muted-foreground">{fmtDateTime(c.timestamp)}</div>
              </div>
              {c.subject && <div className="mt-1 text-xs font-mono uppercase tracking-wider text-muted-foreground">{c.subject}</div>}
              <p className="mt-1.5 text-sm whitespace-pre-wrap">{c.message}</p>
            </article>
          ))}
          {!contacts.length && <p className="text-sm text-muted-foreground">No messages yet.</p>}
        </div>
      </Panel>

      <div className="grid lg:grid-cols-2 gap-3">
        <Panel title="Chatbot questions">
          <ul className="space-y-2 max-h-96 overflow-auto pr-1">
            {stats.chats.map((e, i) => (
              <li key={i} className="text-sm flex gap-2"><MessageSquare className="h-4 w-4 mt-0.5 shrink-0 text-primary" /><span className="flex-1">{e.label}</span><span className="text-xs text-muted-foreground whitespace-nowrap">{fmtDateTime(e.at)}</span></li>
            ))}
            {!stats.chats.length && <li className="text-sm text-muted-foreground">No chatbot questions yet.</li>}
          </ul>
        </Panel>
        <Panel title="Recent visits">
          <ul className="space-y-3 max-h-96 overflow-auto pr-1">
            {sessions.slice(0, 40).map((s) => {
              const pages = stats.journeys.get(s.id) ?? [];
              return (
                <li key={s.id} className="text-sm">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
                    <MousePointerClick className="h-3.5 w-3.5 text-primary" />
                    <span>{fmtDateTime(s.startedAt)}</span>·<span>{s.source}</span>·<span>{s.device}</span>{s.returning && <span className="text-tertiary">returning</span>}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {pages.length ? pages.map((p, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-md bg-muted/40 font-mono text-[11px]">{p.path.split('?')[0]} <span className="text-muted-foreground">{fmtDuration(p.durationMs)}</span></span>
                    )) : <span className="font-mono text-[11px] text-muted-foreground">{s.landing}</span>}
                  </div>
                </li>
              );
            })}
            {!sessions.length && <li className="text-sm text-muted-foreground">No visits yet.</li>}
          </ul>
        </Panel>
      </div>

      <p className="text-xs text-muted-foreground flex items-center gap-1.5"><Download className="h-3.5 w-3.5" /> Visits from bots, this admin page and localhost aren't counted.</p>
    </div>
  );
}

const AdminAccess = () => {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  useEffect(() => onAuthStateChanged(auth, setUser), []);

  return (
    <>
      <Helmet>
        <title>Admin | Riya Tiwari</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      {user === undefined ? (
        <div className="min-h-[70vh] flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
      ) : user && user.uid === ADMIN_UID ? (
        <Dashboard user={user} />
      ) : (
        <div className="pt-16">
          {user && <p className="text-center text-sm text-muted-foreground">This account doesn't have admin access. <button className="underline" onClick={() => void signOut(auth)}>Sign out</button></p>}
          <Login />
        </div>
      )}
    </>
  );
};

export default AdminAccess;
