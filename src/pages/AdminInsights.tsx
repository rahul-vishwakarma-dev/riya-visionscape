import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { User } from 'firebase/auth';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowLeft, ChevronDown, Clock, Download, Eye, LogIn, MessageSquare, MousePointerClick, Repeat, Search, Users } from 'lucide-react';
import { AdminGate, AdminHeader, BarList, Panel, Stat, countBy, fmtDateTime, fmtDuration, useAdminData, type PageView, type Session } from '@/components/admin/shared';

const chartTooltip = { background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12, fontSize: 12 };
const axis = { tick: { fontSize: 11 }, stroke: 'hsl(var(--muted-foreground))' };
const EVENT_LABELS: Record<string, string> = {
  chat_open: 'Opened chatbot',
  chat_message: 'Asked chatbot',
  resume_download: 'Downloaded resume',
  form_submit: 'Sent contact form',
  form_error: 'Contact form failed',
};
const cleanPath = (p: string) => p.split('?')[0];

function Insights({ user }: { user: User }) {
  const [days, setDays] = useState(30);
  const { loading, error, sessions, views, events, refresh } = useAdminData(days);
  const [openSession, setOpenSession] = useState<string | null>(null);
  const [filter, setFilter] = useState('');

  const d = useMemo(() => {
    const visitorIds = new Set(sessions.map((s) => s.vid));
    const returningIds = new Set(sessions.filter((s) => s.returning).map((s) => s.vid));
    const totalMs = views.reduce((a, v) => a + v.durationMs, 0);

    // Page views grouped per visit, in the order they happened.
    const bySession = new Map<string, PageView[]>();
    [...views].sort((a, b) => +a.enteredAt - +b.enteredAt).forEach((v) => bySession.set(v.sid, [...(bySession.get(v.sid) ?? []), v]));
    const visitTimes = [...bySession.values()].map((pv) => pv.reduce((a, v) => a + v.durationMs, 0));
    const avgVisit = visitTimes.length ? totalMs / visitTimes.length : 0;
    const bounces = [...bySession.values()].filter((pv) => pv.length === 1).length;

    const pages = new Map<string, { views: number; ms: number; scroll: number; visitors: Set<string> }>();
    views.forEach((v) => {
      const p = pages.get(cleanPath(v.path)) ?? { views: 0, ms: 0, scroll: 0, visitors: new Set<string>() };
      p.views += 1; p.ms += v.durationMs; p.scroll += v.maxScroll; p.visitors.add(v.vid);
      pages.set(cleanPath(v.path), p);
    });

    const exits = countBy([...bySession.values()].map((pv) => pv[pv.length - 1]), (v) => cleanPath(v.path));

    // Daily series covering the whole range.
    const span = Math.min(days, 365);
    const daily = new Map<string, { day: string; visits: number; views: number; visitors: Set<string> }>();
    for (let i = span - 1; i >= 0; i--) {
      const date = new Date(Date.now() - i * 86400000);
      const key = date.toISOString().slice(0, 10);
      daily.set(key, { day: date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), visits: 0, views: 0, visitors: new Set() });
    }
    sessions.forEach((s) => { const k = daily.get(s.startedAt.toISOString().slice(0, 10)); if (k) { k.visits += 1; k.visitors.add(s.vid); } });
    views.forEach((v) => { const k = daily.get(v.enteredAt.toISOString().slice(0, 10)); if (k) k.views += 1; });

    const hours = Array.from({ length: 24 }, (_, h) => ({ hour: `${h}:00`, visits: 0 }));
    sessions.forEach((s) => { hours[s.startedAt.getHours()].visits += 1; });

    // Visitors (people), newest first.
    const people = new Map<string, { vid: string; visits: number; pages: number; ms: number; first: Date; last: Date; source: string; device: string; tz?: string }>();
    sessions.forEach((s) => {
      const p = people.get(s.vid) ?? { vid: s.vid, visits: 0, pages: 0, ms: 0, first: s.startedAt, last: s.startedAt, source: s.source, device: `${s.device} · ${s.browser}`, tz: s.timezone };
      p.visits += 1;
      if (s.startedAt < p.first) { p.first = s.startedAt; p.source = s.source; }
      if (s.startedAt > p.last) p.last = s.startedAt;
      people.set(s.vid, p);
    });
    views.forEach((v) => { const p = people.get(v.vid); if (p) { p.pages += 1; p.ms += v.durationMs; } });

    return {
      visitors: visitorIds.size,
      returning: returningIds.size,
      totalMs,
      avgVisit,
      bounceRate: bySession.size ? Math.round((bounces / bySession.size) * 100) : 0,
      bySession,
      pages: [...pages.entries()].sort((a, b) => b[1].views - a[1].views),
      landings: countBy(sessions, (s) => cleanPath(s.landing)),
      exits,
      sources: countBy(sessions, (s) => s.source || 'direct'),
      referrers: countBy(sessions.filter((s) => s.referrer), (s) => { try { return new URL(s.referrer as string).hostname; } catch { return 'unknown'; } }),
      devices: countBy(sessions, (s) => s.device),
      browsers: countBy(sessions, (s) => s.browser),
      os: countBy(sessions, (s) => s.os),
      screens: countBy(sessions.filter((s) => s.screen), (s) => s.screen as string),
      languages: countBy(sessions.filter((s) => s.language), (s) => s.language as string),
      timezones: countBy(sessions.filter((s) => s.timezone), (s) => s.timezone as string),
      newVsReturning: [['New visitors', visitorIds.size - returningIds.size], ['Returning visitors', returningIds.size]] as [string, number][],
      events: countBy(events, (e) => EVENT_LABELS[e.name] ?? e.name),
      chats: events.filter((e) => e.name === 'chat_message'),
      downloads: events.filter((e) => e.name === 'resume_download').length,
      daily: [...daily.values()].map((x) => ({ day: x.day, visits: x.visits, views: x.views, visitors: x.visitors.size })),
      hours,
      people: [...people.values()].sort((a, b) => +b.last - +a.last),
    };
  }, [sessions, views, events, days]);

  const shownSessions = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return sessions;
    return sessions.filter((s: Session) =>
      [s.source, s.device, s.browser, s.os, s.landing, s.timezone, s.language].some((x) => x?.toLowerCase().includes(q))
      || (d.bySession.get(s.id) ?? []).some((v) => v.path.toLowerCase().includes(q)));
  }, [filter, sessions, d.bySession]);

  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-32 space-y-5">
      <AdminHeader title="Website insights" user={user} days={days} setDays={setDays} loading={loading} onRefresh={() => void refresh()}>
        <Link to="/admin/access" className="h-9 px-3 rounded-full inline-flex items-center gap-1.5 text-sm border border-border/60 hover:bg-muted/40">
          <ArrowLeft className="h-4 w-4" /> Messages
        </Link>
      </AdminHeader>

      {error && <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm">{error}</div>}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat icon={Users} label="Visitors" value={d.visitors} hint={`${d.returning} came back`} />
        <Stat icon={LogIn} label="Visits" value={sessions.length} hint={`${d.bounceRate}% saw one page`} />
        <Stat icon={Eye} label="Page views" value={views.length} hint={sessions.length ? `${(views.length / sessions.length).toFixed(1)} per visit` : undefined} />
        <Stat icon={Clock} label="Avg visit" value={fmtDuration(d.avgVisit)} hint={`${fmtDuration(d.totalMs)} total`} />
        <Stat icon={Download} label="Resume downloads" value={d.downloads} />
        <Stat icon={MessageSquare} label="Chatbot questions" value={d.chats.length} />
        <Stat icon={Repeat} label="Returning" value={`${d.visitors ? Math.round((d.returning / d.visitors) * 100) : 0}%`} hint="of visitors" />
        <Stat icon={MousePointerClick} label="Events" value={events.length} hint="chat, downloads, forms" />
      </div>

      <Panel title="Visitors and page views per day">
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={d.daily}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.4} />
              <XAxis dataKey="day" interval="preserveStartEnd" {...axis} />
              <YAxis allowDecimals={false} width={30} {...axis} />
              <Tooltip contentStyle={chartTooltip} />
              <Area type="monotone" dataKey="views" name="Page views" stroke="hsl(var(--secondary))" fill="hsl(var(--secondary) / 0.15)" />
              <Area type="monotone" dataKey="visitors" name="Visitors" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.25)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <div className="grid lg:grid-cols-[2fr_1fr] gap-3">
        <Panel title="Pages">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-muted-foreground text-xs"><th className="py-2 pr-3 font-medium">Page</th><th className="py-2 px-2 font-medium text-right">Views</th><th className="py-2 px-2 font-medium text-right">Visitors</th><th className="py-2 px-2 font-medium text-right">Avg time</th><th className="py-2 px-2 font-medium text-right">Total time</th><th className="py-2 pl-2 font-medium text-right">Scroll</th></tr></thead>
              <tbody>
                {d.pages.map(([path, p]) => (
                  <tr key={path} className="border-t border-border/40">
                    <td className="py-2 pr-3 font-mono text-xs break-all">{path}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{p.views}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{p.visitors.size}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtDuration(p.ms / p.views)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtDuration(p.ms)}</td>
                    <td className="py-2 pl-2 text-right tabular-nums">{Math.round(p.scroll / p.views)}%</td>
                  </tr>
                ))}
                {!d.pages.length && <tr><td colSpan={6} className="py-3 text-muted-foreground">No page views yet.</td></tr>}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Time of day (visits)">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={d.hours}>
                <XAxis dataKey="hour" interval={5} {...axis} />
                <YAxis allowDecimals={false} width={24} {...axis} />
                <Tooltip contentStyle={chartTooltip} cursor={{ fill: 'hsl(var(--muted) / 0.3)' }} />
                <Bar dataKey="visits" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        <Panel title="Where visitors came from"><BarList rows={d.sources} total={sessions.length} /></Panel>
        <Panel title="Referring sites"><BarList rows={d.referrers} total={sessions.length} /></Panel>
        <Panel title="New vs returning"><BarList rows={d.newVsReturning} total={d.visitors} /></Panel>
        <Panel title="First page seen"><BarList rows={d.landings} total={sessions.length} /></Panel>
        <Panel title="Last page before leaving"><BarList rows={d.exits} total={d.bySession.size} /></Panel>
        <Panel title="Actions"><BarList rows={d.events} total={events.length} /></Panel>
        <Panel title="Devices"><BarList rows={d.devices} total={sessions.length} /></Panel>
        <Panel title="Browsers"><BarList rows={d.browsers} total={sessions.length} /></Panel>
        <Panel title="Operating systems"><BarList rows={d.os} total={sessions.length} /></Panel>
        <Panel title="Timezones (location)"><BarList rows={d.timezones} total={sessions.length} /></Panel>
        <Panel title="Languages"><BarList rows={d.languages} total={sessions.length} /></Panel>
        <Panel title="Screen sizes"><BarList rows={d.screens} total={sessions.length} /></Panel>
      </div>

      <Panel title={`Visitors (${d.people.length})`}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-muted-foreground text-xs"><th className="py-2 pr-3 font-medium">Visitor</th><th className="py-2 px-2 font-medium">First came from</th><th className="py-2 px-2 font-medium">Device</th><th className="py-2 px-2 font-medium text-right">Visits</th><th className="py-2 px-2 font-medium text-right">Pages</th><th className="py-2 px-2 font-medium text-right">Time</th><th className="py-2 pl-2 font-medium text-right">Last seen</th></tr></thead>
            <tbody>
              {d.people.slice(0, 200).map((p) => (
                <tr key={p.vid} className="border-t border-border/40">
                  <td className="py-2 pr-3 font-mono text-xs">#{p.vid.slice(0, 6)}<div className="text-[10px] text-muted-foreground font-sans">{p.tz}</div></td>
                  <td className="py-2 px-2">{p.source}</td>
                  <td className="py-2 px-2 text-xs">{p.device}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{p.visits}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{p.pages}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtDuration(p.ms)}</td>
                  <td className="py-2 pl-2 text-right text-xs whitespace-nowrap">{fmtDateTime(p.last)}</td>
                </tr>
              ))}
              {!d.people.length && <tr><td colSpan={7} className="py-3 text-muted-foreground">No visitors yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="Every visit, step by step">
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter by page, source, device, browser, timezone…" className="w-full h-10 pl-9 pr-3 rounded-xl bg-background/40 border border-border/60 text-sm outline-none focus:border-primary/50" />
        </div>
        <ul className="divide-y divide-border/40">
          {shownSessions.slice(0, 300).map((s) => {
            const pages = d.bySession.get(s.id) ?? [];
            const total = pages.reduce((a, v) => a + v.durationMs, 0);
            const visitEvents = events.filter((e) => e.sid === s.id);
            const open = openSession === s.id;
            return (
              <li key={s.id} className="py-2.5">
                <button onClick={() => setOpenSession(open ? null : s.id)} className="w-full flex flex-wrap items-center gap-x-2 gap-y-1 text-left text-sm">
                  <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${open ? 'rotate-180' : ''}`} />
                  <span className="font-medium">{fmtDateTime(s.startedAt)}</span>
                  <span className="text-muted-foreground">·</span><span>{s.source}</span>
                  <span className="text-muted-foreground">·</span><span>{s.device}, {s.browser}</span>
                  <span className="text-muted-foreground">·</span><span>{pages.length} pages, {fmtDuration(total)}</span>
                  {s.returning && <span className="px-1.5 py-0.5 rounded-md bg-tertiary/15 text-tertiary text-[10px] font-semibold">returning</span>}
                  {visitEvents.length > 0 && <span className="px-1.5 py-0.5 rounded-md bg-primary/15 text-primary text-[10px] font-semibold">{visitEvents.length} actions</span>}
                </button>
                {open && (
                  <div className="mt-2 ml-6 space-y-1.5 text-sm">
                    <div className="text-xs text-muted-foreground">Visitor #{s.vid.slice(0, 6)} · {s.os} · {s.screen} · {s.language} · {s.timezone}{s.referrer ? ` · from ${s.referrer}` : ''}</div>
                    {pages.map((v, i) => (
                      <div key={i} className="flex flex-wrap items-center gap-2">
                        <span className="w-5 text-right text-xs text-muted-foreground">{i + 1}.</span>
                        <span className="font-mono text-xs">{v.path}</span>
                        <span className="text-xs text-muted-foreground">{fmtDuration(v.durationMs)} · scrolled {v.maxScroll}% · {v.enteredAt.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    ))}
                    {!pages.length && <div className="text-xs text-muted-foreground">Landed on {s.landing}; left before the page view was recorded.</div>}
                    {visitEvents.map((e, i) => (
                      <div key={`e${i}`} className="flex gap-2 text-xs"><MousePointerClick className="h-3.5 w-3.5 text-primary" /><span>{EVENT_LABELS[e.name] ?? e.name}{e.label ? `: ${e.label}` : ''}</span></div>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
          {!shownSessions.length && <li className="py-3 text-sm text-muted-foreground">{loading ? 'Loading…' : 'No visits match.'}</li>}
        </ul>
      </Panel>

      <Panel title={`Chatbot questions (${d.chats.length})`}>
        <ul className="space-y-2 max-h-[28rem] overflow-auto pr-1">
          {d.chats.map((e, i) => (
            <li key={i} className="text-sm flex gap-2"><MessageSquare className="h-4 w-4 mt-0.5 shrink-0 text-primary" /><span className="flex-1">{e.label}</span><span className="text-xs text-muted-foreground whitespace-nowrap">{fmtDateTime(e.at)}</span></li>
          ))}
          {!d.chats.length && <li className="text-sm text-muted-foreground">No chatbot questions yet.</li>}
        </ul>
      </Panel>

      <p className="text-xs text-muted-foreground">Bots, admin pages and localhost aren't counted. Location is approximate (browser timezone).</p>
    </div>
  );
}

const AdminInsights = () => <AdminGate title="Insights">{(user) => <Insights user={user} />}</AdminGate>;

export default AdminInsights;
