import React, { useEffect, useMemo, useState } from 'react';
import api from './services/api';

const navItems = ['Dashboard', 'Leads', 'Demo Bookings', 'Chat Simulator', 'Invoices', 'Settings'];

export default function App() {
  const [active, setActive] = useState('Dashboard');
  const [dashboard, setDashboard] = useState({ stats: {}, recentLeads: [] });
  const [leads, setLeads] = useState([]);
  const [demos, setDemos] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [settings, setSettings] = useState({ courses: [] });
  const [chat, setChat] = useState([{ role: 'assistant', text: 'Namaste! FREE demo ke liye class bataiye 😊' }]);
  const [query, setQuery] = useState('');

  const load = async () => {
    const [d, l, b, i, s] = await Promise.all([
      api.get('/dashboard'), api.get('/leads'), api.get('/demos'), api.get('/invoices'), api.get('/settings')
    ]);
    setDashboard(d.data); setLeads(l.data); setDemos(b.data); setInvoices(i.data); setSettings(s.data);
  };
  useEffect(() => { load(); }, []);

  const filteredLeads = useMemo(() => leads, [leads]);

  const sendChat = async () => {
    if (!query.trim()) return;
    const next = [...chat, { role: 'user', text: query }];
    setChat(next);
    const { data } = await api.post('/chat/simulate', { message: query, history: next.map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.text })) });
    setChat([...next, { role: 'assistant', text: data.reply }]);
    setQuery('');
  };

  return <div className='app'>
    <aside className='sidebar glass'><h2>Vidyartha</h2>{navItems.map(n => <button key={n} className={active===n?'active':''} onClick={()=>setActive(n)}>{n}</button>)}</aside>
    <main className='content'>
      {active==='Dashboard' && <section><h1>AI Coaching Center Command Hub</h1><div className='cards'>{Object.entries(dashboard.stats||{}).map(([k,v]) => <div className='card glass' key={k}><p>{k}</p><h3>{v}</h3></div>)}</div><h3>Recent Leads</h3>{dashboard.recentLeads?.map(l => <div className='row glass' key={l.id}>{l.studentName} • {l.interestedCourse} • {l.leadType}</div>)}</section>}
      {active==='Leads' && <section><h2>Lead Management</h2>{filteredLeads.map(l=><div className='row glass' key={l.id}>{l.studentName} ({l.class}) - {l.phone} - {l.status} - {l.leadType}</div>)}</section>}
      {active==='Demo Bookings' && <section><h2>Demo Scheduler</h2>{demos.map(d=><div className='row glass' key={d.id}>{d.studentName} | {d.course} | {d.preferredDate} {d.preferredTime}</div>)}</section>}
      {active==='Chat Simulator' && <section><h2>AI Chat Simulator</h2><div className='chat glass'>{chat.map((m,idx)=><div key={idx} className={`msg ${m.role}`}>{m.text}</div>)}</div><div className='composer'><input value={query} onChange={e=>setQuery(e.target.value)} placeholder='Type student/parent message...' /><button onClick={sendChat}>Send</button></div></section>}
      {active==='Invoices' && <section><h2>Invoices</h2>{invoices.map(i=><div key={i.id} className='row glass'>{i.invoiceNumber} | {i.studentName} | ₹{i.amount}</div>)}<button onClick={()=>window.print()}>Print Receipts</button></section>}
      {active==='Settings' && <section><h2>Settings</h2><div className='glass panel'><p>{settings.instituteName}</p><p>{settings.location}</p><p>{settings.timings}</p><p>{settings.contact}</p>{settings.courses?.map(c=><div key={c.name}>{c.name} - {c.fees}</div>)}</div></section>}
    </main>
  </div>;
}
