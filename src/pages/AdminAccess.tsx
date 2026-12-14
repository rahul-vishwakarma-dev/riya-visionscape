import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Clock, Download, Eye, Mail, MessageSquare, Users } from 'lucide-react';
import { AdminGate, AdminHeader, Panel, Stat, fmtDateTime, fmtDuration, useAdminData } from '@/components/admin/shared';
import type { User } from 'firebase/auth';

function Messages({ user }: { user: User }) {
  const { loading, error, sessions, views, events, contacts, refresh } = useAdminData(30);

  const quick = useMemo(() => ({
    visitors: new Set(sessions.map((s) => s.vid)).size,
    avg: (() => {
      const total = views.reduce((a, v) => a + v.durationMs, 0);
      const visits = new Set(views.map((v) => v.sid)).size;
      return visits ? total / visits : 0;
    })(),
    chats: events.filter((e) => e.name === 'chat_message'),
    downloads: events.filter((e) => e.name === 'resume_download').length,
  }), [sessions, views, events]);

  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-32 space-y-5">
      <AdminHeader title="Messages" user={user} loading={loading} onRefresh={() => void refresh()}>
        <Link to="/admin/access/insights" className="btn-primary-premium h-9 px-4 rounded-full inline-flex items-center gap-2 text-sm">
          <BarChart3 className="h-4 w-4" /> Insights
        </Link>
      </AdminHeader>

      {error && <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm">{error}</div>}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat icon={Mail} label="Messages" value={contacts.length} hint="all time" />
        <Stat icon={Users} label="Visitors" value={quick.visitors} hint="last 30 days" />
        <Stat icon={Clock} label="Avg visit" value={fmtDuration(quick.avg)} hint={`${views.length} page views`} />
        <Stat icon={Download} label="Resume downloads" value={quick.downloads} hint={`${quick.chats.length} chatbot questions`} />
      </div>

      <Panel title={`Contact messages (${contacts.length})`}>
        <div className="space-y-3">
          {contacts.map((c) => (
            <article key={c.id} className="rounded-xl border border-border/50 bg-muted/20 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-semibold">{c.name} <a href={`mailto:${c.email}`} className="ml-1 text-sm font-normal text-primary">{c.email}</a></div>
                <div className="text-xs text-muted-foreground">{fmtDateTime(c.timestamp)}</div>
              </div>
              {c.subject && <div className="mt-1 text-xs font-mono uppercase tracking-wider text-muted-foreground">{c.subject.replace(/-/g, ' ')}</div>}
              <p className="mt-1.5 text-sm whitespace-pre-wrap">{c.message}</p>
            </article>
          ))}
          {!contacts.length && <p className="text-sm text-muted-foreground">{loading ? 'Loading…' : 'No messages yet.'}</p>}
        </div>
      </Panel>

      <Panel title="Latest chatbot questions">
        <ul className="space-y-2">
          {quick.chats.slice(0, 15).map((e, i) => (
            <li key={i} className="text-sm flex gap-2"><MessageSquare className="h-4 w-4 mt-0.5 shrink-0 text-primary" /><span className="flex-1">{e.label}</span><span className="text-xs text-muted-foreground whitespace-nowrap">{fmtDateTime(e.at)}</span></li>
          ))}
          {!quick.chats.length && <li className="text-sm text-muted-foreground">No chatbot questions yet.</li>}
        </ul>
        <Link to="/admin/access/insights" className="mt-4 inline-flex items-center gap-1.5 text-sm text-primary"><Eye className="h-4 w-4" /> See full insights</Link>
      </Panel>
    </div>
  );
}

const AdminAccess = () => <AdminGate title="Admin">{(user) => <Messages user={user} />}</AdminGate>;

export default AdminAccess;
