import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api, myEmail, money } from './api.js';
import { useForm, Err } from './ui.jsx';

const CATS = ['ACCOMODATION', 'TRANSPORT', 'FOOD', 'ACTIVITIES', 'SHOPPING', 'OTHER']; // spelling matches backend enum
const TABS = ['Overview', 'Members', 'Itinerary', 'Expenses', 'Documents'];

export default function TripPage() {
  const { id } = useParams(); const nav = useNavigate();
  const [trip, setTrip] = useState(null); const [members, setMembers] = useState([]);
  const [tab, setTab] = useState('Overview'); const [err, setErr] = useState('');
  const load = useCallback(() => {
    Promise.all([api(`/api/trips/${id}`), api(`/api/trips/${id}/members`)]).then(([t, m]) => { setTrip(t); setMembers(m); }).catch((e) => setErr(e.message));
  }, [id]);
  useEffect(() => { load(); }, [load]);
  if (err) return <Err e={err} />;
  if (!trip) return <p className="muted">Loading…</p>;
  const meM = members.find((m) => m.email === myEmail());
  const canEdit = meM && (meM.role === 'OWNER' || meM.role === 'EDITOR');
  const isOwner = meM?.role === 'OWNER';
  const p = { id, trip, members, me: meM, canEdit, isOwner, reload: load };
  return (
    <>
      <div className="row"><h2>{trip.title}</h2><span className="pill">{meM?.role}</span></div>
      <p className="muted">📍 {trip.destination} · {trip.startDate} → {trip.endDate}</p>
      <div className="tabs">{TABS.map((t) => <button key={t} className={t === tab ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>
      {tab === 'Overview' && <Overview {...p} nav={nav} />}
      {tab === 'Members' && <Members {...p} />}
      {tab === 'Itinerary' && <Itinerary {...p} />}
      {tab === 'Expenses' && <Expenses {...p} />}
      {tab === 'Documents' && <Documents {...p} />}
    </>
  );
}

function Overview({ id, trip, isOwner, reload, nav }) {
  const [f, ch] = useForm({ title: trip.title, destination: trip.destination, description: trip.description || '', startDate: trip.startDate, endDate: trip.endDate });
  const [err, setErr] = useState(''); const [ok, setOk] = useState('');
  const save = async (e) => { e.preventDefault(); setErr(''); setOk(''); try { await api(`/api/trips/${id}`, { method: 'PATCH', body: f }); setOk('Saved'); reload(); } catch (x) { setErr(x.message); } };
  const del = async () => { if (!confirm('Delete this trip?')) return; try { await api(`/api/trips/${id}`, { method: 'DELETE' }); nav('/'); } catch (x) { setErr(x.message); } };
  return (
    <form className="card grid" onSubmit={save}>
      <input name="title" value={f.title} onChange={ch} required disabled={!isOwner} />
      <input name="destination" value={f.destination} onChange={ch} required disabled={!isOwner} />
      <label>Start<input name="startDate" type="date" value={f.startDate} onChange={ch} required disabled={!isOwner} /></label>
      <label>End<input name="endDate" type="date" value={f.endDate} onChange={ch} required disabled={!isOwner} /></label>
      <textarea name="description" value={f.description} onChange={ch} disabled={!isOwner} />
      <Err e={err} />{ok && <p className="ok">{ok}</p>}
      {isOwner && <div className="row"><button>Save changes</button><button type="button" className="danger" onClick={del}>Delete trip</button></div>}
    </form>
  );
}

function Members({ id, members, me, isOwner, reload }) {
  const [f, ch, setF] = useForm({ email: '', role: 'VIEWER' }); const [err, setErr] = useState(''); const [ok, setOk] = useState('');
  const run = (fn) => async () => { setErr(''); try { await fn(); reload(); } catch (x) { setErr(x.message); } };
  const invite = async (e) => { e.preventDefault(); setErr(''); setOk(''); try { await api(`/api/trips/${id}/invitations`, { method: 'POST', body: f }); setOk('Invitation sent to ' + f.email); setF({ email: '', role: 'VIEWER' }); } catch (x) { setErr(x.message); } };
  return (
    <>
      <div className="card">
        {members.map((m) => (
          <div key={m.userId} className="row item">
            <div><b>{m.fullName}</b><br /><small className="muted">{m.email}</small></div><span className="grow" />
            {isOwner && m.role !== 'OWNER'
              ? <select value={m.role} onChange={(e) => run(() => api(`/api/trips/${id}/members/${m.userId}/role`, { method: 'PATCH', body: { role: e.target.value } }))()}><option>EDITOR</option><option>VIEWER</option></select>
              : <span className="pill">{m.role}</span>}
            {(isOwner && m.role !== 'OWNER' || m.userId === me?.userId && m.role !== 'OWNER') && <button className="ghost" onClick={run(() => api(`/api/trips/${id}/members/${m.userId}`, { method: 'DELETE' }))}>{m.userId === me?.userId ? 'Leave' : 'Remove'}</button>}
          </div>
        ))}
      </div>
      {(isOwner || me?.role === 'EDITOR') && (
        <form className="card row" onSubmit={invite}>
          <input name="email" type="email" placeholder="Invite by email" value={f.email} onChange={ch} required />
          <select name="role" value={f.role} onChange={ch}><option>VIEWER</option><option>EDITOR</option></select><button>Invite</button>
        </form>
      )}
      <Err e={err} />{ok && <p className="ok">{ok}</p>}
    </>
  );
}

function Itinerary({ id, canEdit }) {
  const [list, setList] = useState([]); const [err, setErr] = useState('');
  const [d, chd, setD] = useForm({ date: '', note: '' });
  const load = () => api(`/api/trips/${id}/itineraries`).then((l) => setList([...l].sort((a, b) => a.date.localeCompare(b.date)))).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, [id]);
  const run = async (fn) => { setErr(''); try { await fn(); load(); } catch (x) { setErr(x.message); } };
  return (
    <>
      <Err e={err} />
      {canEdit && <form className="card row" onSubmit={(e) => { e.preventDefault(); run(async () => { await api(`/api/trips/${id}/itineraries`, { method: 'POST', body: d }); setD({ date: '', note: '' }); }); }}>
        <input name="date" type="date" value={d.date} onChange={chd} required /><input name="note" placeholder="Day note" value={d.note} onChange={chd} className="grow" /><button>Add day</button></form>}
      {list.map((it) => <Day key={it.id} it={it} id={id} canEdit={canEdit} run={run} />)}
      {!list.length && <p className="muted">No itinerary yet.</p>}
    </>
  );
}

function Day({ it, id, canEdit, run }) {
  const base = `/api/trips/${id}/itineraries/${it.id}`;
  const [f, ch, setF] = useForm({ title: '', location: '', startTime: '09:00', endTime: '10:00', estimatedCost: '' });
  const add = (e) => { e.preventDefault(); run(async () => { await api(base + '/activities', { method: 'POST', body: { ...f, estimatedCost: f.estimatedCost === '' ? null : Number(f.estimatedCost), displayOrder: (it.activities?.length || 0) } }); setF({ ...f, title: '', location: '', estimatedCost: '' }); }); };
  const acts = [...(it.activities || [])].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0) || a.startTime.localeCompare(b.startTime));
  return (
    <div className="card">
      <div className="row"><h3>{it.date}</h3><small className="muted">{it.notes}</small><span className="grow" />
        {canEdit && <button className="ghost" onClick={() => confirm('Delete this day?') && run(() => api(base, { method: 'DELETE' }))}>Delete day</button>}</div>
      {acts.map((a) => (
        <div key={a.id} className="row item">
          <b>{a.startTime?.slice(0, 5)}–{a.endTime?.slice(0, 5)}</b><div className="grow">{a.title}{a.location && <small className="muted"> · 📍 {a.location}</small>}</div>
          {a.estimatedCost != null && <span className="pill">{money(a.estimatedCost)}</span>}
          {canEdit && <button className="ghost" onClick={() => run(() => api(`${base}/activities/${a.id}`, { method: 'DELETE' }))}>✕</button>}
        </div>
      ))}
      {canEdit && <form className="row wrap" onSubmit={add}>
        <input name="title" placeholder="Activity" value={f.title} onChange={ch} required className="grow" />
        <input name="location" placeholder="Location" value={f.location} onChange={ch} />
        <input name="startTime" type="time" value={f.startTime} onChange={ch} required /><input name="endTime" type="time" value={f.endTime} onChange={ch} required />
        <input name="estimatedCost" type="number" min="0" step="0.01" placeholder="Cost" value={f.estimatedCost} onChange={ch} style={{ width: 90 }} /><button>Add</button></form>}
    </div>
  );
}

function Expenses({ id, members, me }) {
  const [bal, setBal] = useState([]); const [err, setErr] = useState(''); const [ok, setOk] = useState('');
  const [f, ch, setF] = useForm({ title: '', description: '', category: 'FOOD', amount: '', expenseDate: new Date().toISOString().slice(0, 10) });
  const [who, setWho] = useState(() => members.map((m) => m.userId));
  const [s, chs, setS] = useForm({ payeeId: '', amount: '', note: '' });
  const load = () => api(`/api/trips/${id}/balances`).then(setBal).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, [id]);
  const add = async (e) => {
    e.preventDefault(); setErr(''); setOk('');
    if (!who.length) return setErr('Select at least one member to split with');
    const cents = Math.round(Number(f.amount) * 100); const base = Math.floor(cents / who.length); const rem = cents - base * who.length;
    const splits = who.map((userId, i) => ({ userId, shareAmount: (base + (i < rem ? 1 : 0)) / 100 })); // equal split, remainder spread by paise
    try { await api(`/api/trips/${id}/expenses`, { method: 'POST', body: { ...f, amount: Number(f.amount), splits } }); setOk('Expense added (you paid)'); setF({ ...f, title: '', description: '', amount: '' }); load(); }
    catch (x) { setErr(x.message); }
  };
  const settle = async (e) => {
    e.preventDefault(); setErr(''); setOk('');
    try { await api(`/api/trips/${id}/settlements/settlements`, { method: 'POST', body: { payeeId: Number(s.payeeId), amount: Number(s.amount), note: s.note } }); setOk('Settlement recorded'); setS({ payeeId: '', amount: '', note: '' }); load(); }
    catch (x) { setErr(x.message); }
  };
  return (
    <>
      <Err e={err} />{ok && <p className="ok">{ok}</p>}
      <div className="card"><h3>Balances</h3>
        <table><thead><tr><th>Member</th><th>Paid</th><th>Share</th><th>Sent</th><th>Received</th><th>Net</th></tr></thead>
          <tbody>{bal.map((b) => <tr key={b.userId}><td>{b.fullName}</td><td>{money(b.totalPaid)}</td><td>{money(b.totalShare)}</td><td>{money(b.settlementsSent)}</td><td>{money(b.settlementsReceived)}</td>
            <td className={b.netBalance >= 0 ? 'pos' : 'neg'}>{b.netBalance >= 0 ? '+' : ''}{money(b.netBalance)}</td></tr>)}</tbody></table>
        <small className="muted">Positive = gets money back, negative = owes.</small></div>
      <form className="card grid" onSubmit={add}><h3>Add expense (you paid)</h3>
        <input name="title" placeholder="Title" value={f.title} onChange={ch} required />
        <select name="category" value={f.category} onChange={ch}>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
        <input name="amount" type="number" min="0.01" step="0.01" placeholder="Amount" value={f.amount} onChange={ch} required />
        <input name="expenseDate" type="date" value={f.expenseDate} onChange={ch} required />
        <input name="description" placeholder="Note (optional)" value={f.description} onChange={ch} />
        <div className="chips">Split equally between: {members.map((m) => <label key={m.userId}><input type="checkbox" checked={who.includes(m.userId)} onChange={() => setWho(who.includes(m.userId) ? who.filter((x) => x !== m.userId) : [...who, m.userId])} /> {m.fullName}</label>)}</div>
        <button>Add expense</button></form>
      <form className="card row wrap" onSubmit={settle}><h3 style={{ width: '100%' }}>Settle up (you pay someone)</h3>
        <select name="payeeId" value={s.payeeId} onChange={chs} required><option value="">Pay to…</option>{members.filter((m) => m.userId !== me?.userId).map((m) => <option key={m.userId} value={m.userId}>{m.fullName}</option>)}</select>
        <input name="amount" type="number" min="0.01" step="0.01" placeholder="Amount" value={s.amount} onChange={chs} required />
        <input name="note" placeholder="Note" value={s.note} onChange={chs} className="grow" /><button>Record</button></form>
    </>
  );
}

function Documents({ id, canEdit }) {
  const [docs, setDocs] = useState([]); const [err, setErr] = useState('');
  const load = () => api(`/api/trips/${id}/documents`).then(setDocs).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, [id]);
  const upload = async (e) => { const file = e.target.files[0]; if (!file) return; setErr(''); const fd = new FormData(); fd.append('file', file); try { await api(`/api/trips/${id}/documents`, { method: 'POST', form: fd }); load(); } catch (x) { setErr(x.message); } e.target.value = ''; };
  const download = async (d) => { try { const r = await api(`/api/trips/${id}/documents/${d.id}/download`, { raw: true }); const u = URL.createObjectURL(await r.blob()); const a = document.createElement('a'); a.href = u; a.download = d.orgininalFileName; a.click(); URL.revokeObjectURL(u); } catch (x) { setErr(x.message); } };
  const del = async (d) => { if (!confirm('Delete file?')) return; try { await api(`/api/trips/${id}/documents/${d.id}`, { method: 'DELETE' }); load(); } catch (x) { setErr(x.message); } };
  return (
    <>
      <Err e={err} />
      {canEdit && <div className="card"><label>Upload document (max 10 MB)<input type="file" onChange={upload} /></label></div>}
      <div className="card">{docs.map((d) => (
        <div key={d.id} className="row item"><span className="grow">📄 {d.orgininalFileName}<small className="muted"> · {(d.fileSize / 1024).toFixed(1)} KB</small></span>
          <button className="ghost" onClick={() => download(d)}>Download</button>{canEdit && <button className="ghost" onClick={() => del(d)}>Delete</button>}</div>))}
        {!docs.length && <p className="muted">No documents.</p>}</div>
    </>
  );
}
