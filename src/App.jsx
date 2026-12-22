import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Menu, X, Instagram, Sparkles, Send, Lock, Plus, Trash2, LogOut } from 'lucide-react';

const nav = ['Home', 'About', 'Fashion', 'Dance', 'Journal', 'Contact'];
const initialNotes = [
  { title: 'Movement as a language', category: 'DANCE', date: 'A NOTE ON EXPRESSION' },
  { title: 'A softer point of view', category: 'STYLE', date: 'PERSONAL STYLE JOURNAL' },
  { title: 'The art of showing up', category: 'LIFESTYLE', date: 'CREATIVE NOTES' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [dashboard, setDashboard] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [notes, setNotes] = useState(initialNotes);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('STYLE');
  const [sent, setSent] = useState(false);

  const goTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  const login = (e) => {
    e.preventDefault();
    setLoginError('Dashboard sign-in is not connected yet. Configure a secure authentication provider before publishing private access.');
  };

  const addNote = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setNotes([{ title: newTitle.trim(), category: newCategory, date: 'NEW EDITORIAL NOTE' }, ...notes]);
    setNewTitle('');
  };

  if (dashboard) return <Dashboard notes={notes} setNotes={setNotes} onExit={() => setDashboard(false)} />;

  return <div className="site-shell">
    <header className="topbar">
      <a className="wordmark" href="#home" onClick={() => goTo('home')}>THE PINK <i>EDIT.</i></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {nav.map(item => <button key={item} onClick={() => goTo(item)}>{item}</button>)}
      </nav>
      <div className="header-actions">
        <button className="admin-link" onClick={() => setShowLogin(true)}><Lock size={14}/> CREATOR LOGIN</button>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div>
        <div className="hero-kicker"><span></span> A CREATIVE SPACE BY TAVISHIA ANAND</div>
        <h1>STYLE IN<br/><em>every</em> STEP.</h1>
        <div className="hero-bottom">
          <p>Where fashion finds movement,<br/>and everyday life becomes an edit.</p>
          <button className="round-link" onClick={() => goTo('about')} aria-label="Explore"><ArrowDownRight/></button>
          <span className="hero-index">EST. 2026&nbsp; / &nbsp;INDIA</span>
        </div>
        <div className="hero-stamp">THE<br/>PINK<br/><b>EDIT</b></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="section-label">01 / THE POINT OF VIEW</div>
        <div className="intro-copy"><p className="eyebrow">A LITTLE ABOUT THIS SPACE</p><h2>Not just a look.<br/><em>A feeling.</em></h2>
          <p className="body-copy">THE PINK EDIT is a personal creative space exploring fashion, dance and lifestyle. A place for movement, expression, inspiration and the details that make a moment memorable.</p>
          <div className="signature">Tavishia Anand <span>— creator</span></div>
        </div>
      </section>

      <section className="disciplines section-pad" id="fashion">
        <div className="section-heading"><div><div className="section-label">02 / THE EDITS</div><h2>Three ways<br/><em>to express.</em></h2></div><p>Different moods. One creative point of view.</p></div>
        <div className="discipline-grid">
          <article className="discipline-card fashion-card"><span className="card-no">01</span><div className="abstract-art fashion-art"><div className="art-oval"></div><div className="art-line"></div><span>FORM<br/> & FEEL</span></div><div className="card-foot"><div><small>THE STYLE FILE</small><h3>Fashion</h3></div><ArrowUpRight/></div></article>
          <article className="discipline-card dance-card" id="dance"><span className="card-no">02</span><div className="abstract-art dance-art"><div className="dance-ring"></div><div className="dance-swoosh"></div><span>MOVE<br/>WITH MEANING</span></div><div className="card-foot"><div><small>THE MOVEMENT DIARY</small><h3>Dance</h3></div><ArrowUpRight/></div></article>
          <article className="discipline-card life-card"><span className="card-no">03</span><div className="abstract-art life-art"><div className="life-sun"></div><div className="life-window"></div><span>THE LITTLE<br/>THINGS</span></div><div className="card-foot"><div><small>THE EVERYDAY EDIT</small><h3>Lifestyle</h3></div><ArrowUpRight/></div></article>
        </div>
      </section>

      <section className="manifesto"><div className="manifesto-mark">“</div><p>Make room for<br/><em>your own kind</em><br/>of beautiful.</p><span>THE PINK EDIT — A CREATIVE NOTE</span></section>

      <section className="journal section-pad" id="journal"><div className="section-heading"><div><div className="section-label">03 / THE JOURNAL</div><h2>Notes from<br/><em>the edit.</em></h2></div><p>Thoughts, ideas and little pieces of inspiration.</p></div>
        <div className="journal-list">{notes.map((n,i)=><article className="journal-row" key={n.title+i}><span className="journal-no">0{i+1}</span><div><small>{n.category} · {n.date}</small><h3>{n.title}</h3></div><ArrowUpRight/></article>)}</div>
      </section>

      <section className="contact section-pad" id="contact"><div className="section-label">04 / SAY HELLO</div><div className="contact-content"><p className="eyebrow">FOR COLLABORATIONS & CREATIVE CONVERSATIONS</p><h2>Have a good<br/><em>feeling?</em></h2><p>For thoughtful collaborations, projects and enquiries, leave a note below.</p>
        {sent ? <div className="success-note">Thank you — your message has been prepared. Connect a form service to receive submissions.</div> : <form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true);}}><input required aria-label="Your name" placeholder="YOUR NAME"/><input required type="email" aria-label="Email address" placeholder="YOUR EMAIL"/><textarea required aria-label="Message" placeholder="TELL ME A LITTLE ABOUT IT..."></textarea><button type="submit">SEND YOUR NOTE <Send size={15}/></button></form>}
      </div></section>
    </main>
    <footer><a className="wordmark" href="#home">THE PINK <i>EDIT.</i></a><span>FASHION · DANCE · LIFESTYLE</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18}/></a><small>© 2026 THE PINK EDIT. ALL RIGHTS RESERVED.</small></footer>

    {showLogin && <div className="modal-backdrop" onClick={()=>setShowLogin(false)}><div className="login-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowLogin(false)}><X/></button><Lock size={22}/><p className="eyebrow">PRIVATE CREATOR AREA</p><h2>Welcome <em>back.</em></h2><p className="muted">Creator access is not activated yet.</p><form onSubmit={login}><input type="password" placeholder="PASSWORD" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="submit">CONTINUE <ArrowUpRight size={15}/></button></form>{loginError && <p className="form-error">{loginError}</p>}</div></div>}
  </div>;
}

function Dashboard({notes,setNotes,onExit}) {
  const [title,setTitle] = useState('');
  const [category,setCategory] = useState('STYLE');
  return <div className="dashboard"><header><a className="wordmark" href="#home">THE PINK <i>EDIT.</i></a><button onClick={onExit}><LogOut size={16}/> EXIT</button></header><div className="dashboard-inner"><div className="section-label">CREATOR WORKSPACE / LOCAL PREVIEW</div><h1>Your <em>edit.</em></h1><p className="muted">This preview workspace stores changes only in the current browser session. Secure sign-in and persistent publishing need to be configured.</p><form className="dash-form" onSubmit={e=>{e.preventDefault();if(title.trim()){setNotes([{title:title.trim(),category,date:'NEW EDITORIAL NOTE'},...notes]);setTitle('');}}}><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="New journal title" required/><select value={category} onChange={e=>setCategory(e.target.value)}><option>STYLE</option><option>DANCE</option><option>LIFESTYLE</option></select><button><Plus size={16}/> ADD NOTE</button></form><div className="dash-list">{notes.map((n,i)=><div key={n.title+i}><span><small>{n.category}</small><b>{n.title}</b></span><button aria-label="Delete note" onClick={()=>setNotes(notes.filter((_,j)=>j!==i))}><Trash2 size={16}/></button></div>)}</div></div></div>;
}

export default App;