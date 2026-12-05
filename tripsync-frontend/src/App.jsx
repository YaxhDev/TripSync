import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { api, getToken, setToken, myEmail } from './api.js';
import TripPage from './TripPage.jsx';
import { useForm, Err } from './ui.jsx';

function Guard({ children }) {
  const loc = useLocation();
  return getToken() ? children : <Navigate to="/login" state={{ from: loc.pathname + loc.search }} replace />;
}

function Layout({ children }) {
  const nav = useNavigate();
  const [n, setN] = useState(0);
  useEffect(() => { api('/api/notifications').then((l) => setN(l.filter((x) => !x.read).length)).catch(() => {}); }, [children]);
  return (
    <>
      <header className="nav">
        <Link to="/" className="brand">✈ TripSync</Link>
        <span className="grow" />
        <Link to="/notifications">Notifications{n > 0 && <b className="badge">{n}</b>}</Link>
        <span className="muted">{myEmail()}</span>
        <button className="ghost" onClick={() => { setToken(null); nav('/login'); }}>Logout</button>
      </header>
      <main>{children}</main>
    </>
  );
}

function Auth({ mode }) {
  const nav = useNavigate(); const loc = useLocation();
  const reg = mode === 'register';
  const [f, ch] = useForm({ fullName: '', email: '', password: '' });
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true);
    try {
      if (reg) await api('/auth/register', { method: 'POST', body: f });
      const r = await api('/auth/login', { method: 'POST', body: { email: f.email, password: f.password } });
      setToken(r.accessToken); nav(loc.state?.from || '/', { replace: true });
    } catch (x) { setErr(x.message); } finally { setBusy(false); }
  };
  return (
    <div className="auth card">
      <h1>✈ TripSync</h1><p className="muted">{reg ? 'Create your account' : 'Plan trips together'}</p>
      <form onSubmit={submit}>
        {reg && <input name="fullName" placeholder="Full name" value={f.fullName} onChange={ch} required maxLength={100} />}
        <input name="email" type="email" placeholder="Email" value={f.email} onChange={ch} required />
        <input name="password" type="password" placeholder="Password (min 8)" value={f.password} onChange={ch} required minLength={8} maxLength={72} />
        <Err e={err} />
        <button disabled={busy}>{busy ? '...' : reg ? 'Register' : 'Login'}</button>
      </form>
      <p className="muted">{reg ? <>Have an account? <Link to="/login">Login</Link></> : <>New here? <Link to="/register">Register</Link></>}</p>
    </div>
  );
}

function Trips() {
  const [trips, setTrips] = useState([]); const [err, setErr] = useState(''); const [open, setOpen] = useState(false);
  const [f, ch, setF] = useForm({ title: '', destination: '', description: '', startDate: '', endDate: '' });
  const load = () => api('/api/trips').then(setTrips).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);
  const create = async (e) => {
    e.preventDefault(); setErr('');
    try { await api('/api/trips', { method: 'POST', body: f }); setOpen(false); setF({ title: '', destination: '', description: '', startDate: '', endDate: '' }); load(); }
    catch (x) { setErr(x.message); }
  };
  return (
    <Layout>
      <div className="row"><h2>My Trips</h2><span className="grow" /><button onClick={() => setOpen(!open)}>{open ? 'Cancel' : '+ New trip'}</button></div>
      <Err e={err} />
      {open && (
        <form className="card grid" onSubmit={create}>
          <input name="title" placeholder="Trip title" value={f.title} onChange={ch} required maxLength={150} />
          <input name="destination" placeholder="Destination" value={f.destination} onChange={ch} required />
          <label>Start<input name="startDate" type="date" value={f.startDate} onChange={ch} required /></label>
          <label>End<input name="endDate" type="date" min={f.startDate} value={f.endDate} onChange={ch} required /></label>
          <textarea name="description" placeholder="Description (optional)" value={f.description} onChange={ch} maxLength={1000} />
          <button>Create trip</button>
        </form>
      )}
      <div className="cards">
        {trips.map((t) => (
          <Link key={t.id} to={`/trips/${t.id}`} className="card trip">
            <h3>{t.title}</h3><p>📍 {t.destination}</p>
            <p className="muted">{t.startDate} → {t.endDate}</p><p className="muted">Owner: {t.ownerName}</p>
          </Link>
        ))}
      </div>
      {!trips.length && !err && <p className="muted">No trips yet. Create your first one!</p>}
    </Layout>
  );
}

function Notifications() {
  const [l, setL] = useState([]); const [err, setErr] = useState('');
  const load = () => api('/api/notifications').then(setL).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);
  const read = (id) => api(`/api/notifications/${id}/read`, { method: 'PATCH' }).then(load).catch((e) => setErr(e.message));
  return (
    <Layout>
      <h2>Notifications</h2><Err e={err} />
      {l.map((n) => (
        <div key={n.id} className={'card note' + (n.read ? '' : ' unread')}>
          <div><b>{n.title}</b><p>{n.message}</p><small className="muted">{new Date(n.createdAt).toLocaleString()}</small></div>
          <div className="col">
            {n.tripId && <Link to={`/trips/${n.tripId}`}>Open trip</Link>}
            {!n.read && <button className="ghost" onClick={() => read(n.id)}>Mark read</button>}
          </div>
        </div>
      ))}
      {!l.length && <p className="muted">Nothing here.</p>}
    </Layout>
  );
}

// Email link: /invitations/accept?token=...  (add &tripId=... in the backend email for one-click; else pick the trip below)
function Accept() {
  const [q] = useSearchParams(); const token = q.get('token'); const nav = useNavigate();
  const [tripId, setTripId] = useState(q.get('tripId') || ''); const [opts, setOpts] = useState([]);
  const [err, setErr] = useState(''); const [done, setDone] = useState('');
  useEffect(() => { if (!tripId) api('/api/notifications').then((l) => setOpts([...new Set(l.filter((n) => n.type === 'INVITATION_RECEIVED' && n.tripId).map((n) => n.tripId))])).catch(() => {}); }, [tripId]);
  const act = async (what) => {
    setErr('');
    try { const r = await api(`/api/trips/${tripId}/invitations/${what}?token=${encodeURIComponent(token)}`, { method: 'POST' }); setDone(r.status); if (what === 'accept') setTimeout(() => nav(`/trips/${tripId}`), 800); }
    catch (x) { setErr(x.message); }
  };
  return (
    <Layout>
      <div className="card auth"><h2>Trip invitation</h2>
        {!token && <Err e="Missing invitation token" />}
        {!tripId && <><p className="muted">Select the trip this invitation is for:</p>
          <select value={tripId} onChange={(e) => setTripId(e.target.value)}><option value="">Choose trip ID</option>{opts.map((o) => <option key={o} value={o}>Trip #{o}</option>)}</select></>}
        <Err e={err} />{done && <p className="ok">Invitation {done}</p>}
        {tripId && token && !done && <div className="row"><button onClick={() => act('accept')}>Accept</button><button className="ghost" onClick={() => act('reject')}>Reject</button></div>}
      </div>
    </Layout>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Auth mode="login" />} />
      <Route path="/register" element={<Auth mode="register" />} />
      <Route path="/" element={<Guard><Trips /></Guard>} />
      <Route path="/notifications" element={<Guard><Notifications /></Guard>} />
      <Route path="/invitations/accept" element={<Guard><Accept /></Guard>} />
      <Route path="/trips/:id" element={<Guard><Layout><TripPage /></Layout></Guard>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
