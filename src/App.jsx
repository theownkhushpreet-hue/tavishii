import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Menu, X, Instagram, Send, Lock, Plus, Trash2, LogOut, Sparkles, MoveUpRight } from 'lucide-react';
import LuxuryScene from './LuxuryScene.jsx';

const nav = ['Home', 'About', 'Fashion', 'Dance', 'Journal', 'Contact'];
const initialNotes = [
  { title: 'Movement as a language', category: 'DANCE', date: 'A NOTE ON EXPRESSION' },
  { title: 'A softer point of view', category: 'STYLE', date: 'PERSONAL STYLE JOURNAL' },
  { title: 'The art of showing up', category: 'LIFESTYLE', date: 'CREATIVE NOTES' }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [dashboard, setDashboard] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [notes, setNotes] = useState(initialNotes);
  const [sent, setSent] = useState(false);
  const goTo = (id) => { setMenuOpen(false); document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' }); };
  const login = (e) => { e.preventDefault(); setLoginError('Secure creator authentication has not been configured yet.'); };
  if (dashboard) return <Dashboard notes={notes} setNotes={setNotes} onExit={() => setDashboard(false)} />;

  return <div className="site-shell">
    <header className="topbar">
      <a className="wordmark" href="#home" onClick={() => goTo('home')}>THE PINK <i>EDIT.</i></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{nav.map(item => <button key={item} onClick={() => goTo(item)}>{item}</button>)}</nav>
      <div className="header-actions"><button className="admin-link" onClick={() => setShowLogin(true)}><Lock size={14}/> CREATOR LOGIN</button><button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></div>
    </header>
    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="hero-kicker"><span/> THE WORLD, THROUGH HER EYES</div>
          <p className="hero-overline">A DIGITAL STYLE JOURNAL BY TAVISHIA ANAND</p>
          <h1>THE ART OF<br/><em>being</em> HER.</h1>
          <div className="hero-bottom"><p>Fashion with feeling.<br/>Movement with meaning.</p><button className="round-link" onClick={() => goTo('about')} aria-label="Explore"><ArrowDownRight/></button><span className="hero-index">STYLE · DANCE · LIFE</span></div>
        </div>
        <div className="hero-visual"><div className="visual-glow"/><LuxuryScene variant="hero"/><div className="hero-caption"><span>FIG. 01</span><span>AN EXPRESSION IN FORM</span></div><div className="hero-side-note">CURATED WITH FEELING — 2026</div></div>
        <div className="hero-bottom-mobile">SCROLL TO DISCOVER <ArrowDownRight size={15}/></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="section-label">01 / HER POINT OF VIEW</div>
        <div className="intro-copy"><p className="eyebrow">A LITTLE ABOUT THIS SPACE</p><h2>More than a mood.<br/><em>A whole universe.</em></h2><p className="body-copy">THE PINK EDIT is a personal creative universe exploring fashion, dance and lifestyle. A place for self-expression, visual stories and the beautiful details that make every day feel like your own.</p><div className="signature">Tavishia Anand <span>— creator & muse</span></div></div>
      </section>

      <section className="disciplines section-pad" id="fashion">
        <div className="section-heading"><div><div className="section-label">02 / THE UNIVERSE</div><h2>Enter her<br/><em>different worlds.</em></h2></div><p>Three creative languages.<br/>One unmistakable point of view.</p></div>
        <div className="discipline-grid">
          <article className="discipline-card"><div className="card-art art-fashion"><LuxuryScene variant="fashion"/><span className="art-index">01 — STYLE</span><span className="art-word">THE<br/>SILHOUETTE</span></div><div className="card-foot"><div><small>THE STYLE FILE</small><h3>Fashion</h3></div><ArrowUpRight/></div></article>
          <article className="discipline-card" id="dance"><div className="card-art art-dance"><LuxuryScene variant="dance"/><span className="art-index">02 — MOTION</span><span className="art-word">FEEL<br/>THE FLOW</span></div><div className="card-foot"><div><small>THE MOVEMENT DIARY</small><h3>Dance</h3></div><ArrowUpRight/></div></article>
          <article className="discipline-card"><div className="card-art art-life"><LuxuryScene variant="life"/><span className="art-index">03 — MOMENTS</span><span className="art-word">LIFE IN<br/>LITTLE DETAILS</span></div><div className="card-foot"><div><small>THE EVERYDAY EDIT</small><h3>Lifestyle</h3></div><ArrowUpRight/></div></article>
        </div>
      </section>

      <section className="statement"><div className="statement-orb"><LuxuryScene variant="statement"/></div><div className="statement-copy"><span className="eyebrow">A NOTE TO SELF — 001</span><p>There is beauty in<br/><em>becoming.</em></p><span className="statement-sign">THE PINK EDIT · TAVISHIA ANAND</span></div></section>

      <section className="journal section-pad" id="journal"><div className="section-heading"><div><div className="section-label">03 / THE JOURNAL</div><h2>Little things.<br/><em>Big feelings.</em></h2></div><p>Thoughts, inspirations and<br/>stories worth keeping.</p></div><div className="journal-list">{notes.map((n,i)=><article className="journal-row" key={n.title+i}><span className="journal-no">0{i+1}</span><div><small>{n.category} · {n.date}</small><h3>{n.title}</h3></div><ArrowUpRight/></article>)}</div></section>

      <section className="contact section-pad" id="contact"><div className="section-label">04 / THE CONVERSATION</div><div className="contact-content"><p className="eyebrow">COLLABORATIONS · CREATIVE PROJECTS · HELLO</p><h2>Let's make<br/><em>something lovely.</em></h2><p>For thoughtful collaborations, creative projects and enquiries, send a note.</p>{sent ? <div className="success-note">Thank you for reaching out. This demo form is not connected to an inbox yet.</div> : <form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true);}}><input required aria-label="Your name" placeholder="YOUR NAME"/><input required type="email" aria-label="Email address" placeholder="YOUR EMAIL"/><textarea required aria-label="Message" placeholder="TELL ME ABOUT YOUR IDEA..."/><button type="submit">SEND YOUR NOTE <Send size={15}/></button></form>}</div></section>
    </main>
    <footer><a className="wordmark" href="#home">THE PINK <i>EDIT.</i></a><span>AN EDITORIAL UNIVERSE BY TAVISHIA ANAND</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18}/></a><small>© 2026 THE PINK EDIT. ALL RIGHTS RESERVED.</small></footer>
    {showLogin && <div className="modal-backdrop" onClick={()=>setShowLogin(false)}><div className="login-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowLogin(false)}><X/></button><Lock size={22}/><p className="eyebrow">PRIVATE CREATOR AREA</p><h2>Welcome <em>back.</em></h2><p className="muted">Creator access is not activated yet.</p><form onSubmit={login}><input type="password" placeholder="PASSWORD" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="submit">CONTINUE <ArrowUpRight size={15}/></button></form>{loginError && <p className="form-error">{loginError}</p>}</div></div>}
  </div>;
}

function Dashboard({notes,setNotes,onExit}) {
  const [title,setTitle] = useState('');
  const [category,setCategory] = useState('STYLE');
  return <div className="dashboard"><header><a className="wordmark" href="#home">THE PINK <i>EDIT.</i></a><button onClick={onExit}><LogOut size={16}/> EXIT</button></header><div className="dashboard-inner"><div className="section-label">CREATOR WORKSPACE / LOCAL PREVIEW</div><h1>Your <em>edit.</em></h1><p className="muted">Preview only: changes are kept in this browser session. Secure sign-in and persistent publishing still need configuration.</p><form className="dash-form" onSubmit={e=>{e.preventDefault();if(title.trim()){setNotes([{title:title.trim(),category,date:'NEW EDITORIAL NOTE'},...notes]);setTitle('');}}}><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="New journal title" required/><select value={category} onChange={e=>setCategory(e.target.value)}><option>STYLE</option><option>DANCE</option><option>LIFESTYLE</option></select><button><Plus size={16}/> ADD NOTE</button></form><div className="dash-list">{notes.map((n,i)=><div key={n.title+i}><span><small>{n.category}</small><b>{n.title}</b></span><button aria-label="Delete note" onClick={()=>setNotes(notes.filter((_,j)=>j!==i))}><Trash2 size={16}/></button></div>)}</div></div></div>;
}