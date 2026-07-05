import React, { useState, useEffect, useRef } from 'react';
import './index.css';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart as RPieChart, Pie, Cell } from 'recharts';
import {
  TrendingUp, TrendingDown, Search, Bell, ChevronRight, ChevronDown,
  Zap, Shield, BarChart2, Globe, ArrowUpRight, ArrowDownRight,
  Star, Target, Brain, Activity, PieChart, Briefcase,
  X, CheckCircle, Minus, Home, Newspaper, LogIn,
  MapPin, Phone, Mail, Clock, RefreshCw, Lock,
  UserCheck, Cpu, Calculator, BookOpen, Layers,
  TrendingUp as TUp, DollarSign, BarChart, FileText,
  Users, Award, Percent, Building2, ChevronLeft
} from 'lucide-react';
import { STOCKS, INDICES, CHART_DATA, PORTFOLIO, NEWS, HEATMAP_DATA, AI_SIGNALS, SECTOR_DATA, TOP_GAINERS, TOP_LOSERS } from './data/mockData';

/* ════ TICKER ═══════════════════════════════════════════════════ */
function TickerBar() {
  const items = [...INDICES, ...INDICES];
  return (
    <div className="ticker-wrap">
      <div className="ticker-inner">
        {items.map((idx, i) => (
          <span key={i} style={{ display:'inline-flex', alignItems:'center', gap:8, fontSize:12, fontFamily:'var(--font-mono)' }}>
            <span style={{ color:'rgba(255,255,255,0.6)', fontWeight:600 }}>{idx.name}</span>
            <span style={{ color:'#fff', fontWeight:700 }}>{idx.value}</span>
            <span style={{ color: idx.up ? '#86EFAC' : '#FCA5A5', fontWeight:600 }}>
              {idx.up ? '▲' : '▼'} {idx.change} ({idx.changeP})
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ════ SPARKLINE ════════════════════════════════════════════════ */
function Sparkline({ data, up }) {
  const min = Math.min(...data), max = Math.max(...data);
  const w = 80, h = 32;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min || 1)) * h;
    return `${x},${y}`;
  }).join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={pts} fill="none" stroke={up ? '#16A34A' : '#DC2626'} strokeWidth={1.8} strokeLinejoin="round" />
    </svg>
  );
}

/* ════ SEARCH BAR ═══════════════════════════════════════════════ */
function SearchBar() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const results = STOCKS.filter(s =>
    query && (s.symbol.toLowerCase().includes(query.toLowerCase()) || s.name.toLowerCase().includes(query.toLowerCase()))
  ).slice(0, 5);
  return (
    <div style={{ position:'relative' }}>
      <div className="search-wrap">
        <Search size={14} color="var(--text-muted)" />
        <input className="search-input" placeholder="Search stocks, funds…" value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)} />
        {query && <X size={12} color="var(--text-muted)" style={{ cursor:'pointer' }} onClick={() => setQuery('')} />}
      </div>
      {open && results.length > 0 && (
        <div className="search-dropdown">
          {results.map(s => (
            <div key={s.id} className="search-result">
              <div>
                <div style={{ fontSize:13, fontWeight:700, fontFamily:'var(--font-mono)', color:'var(--text-primary)' }}>{s.symbol}</div>
                <div style={{ fontSize:11, color:'var(--text-muted)' }}>{s.name}</div>
              </div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontSize:13, fontWeight:700, color:'var(--text-primary)' }}>₹{s.price.toLocaleString('en-IN')}</div>
                <div className={s.change>0?'up':'down'} style={{ fontSize:11, fontWeight:600 }}>{s.change>0?'+':''}{s.changeP.toFixed(2)}%</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ════ NAVBAR ═══════════════════════════════════════════════════ */
function Navbar({ activeTab, setActiveTab, goHome, showLanding, mobileMenuOpen, setMobileMenuOpen }) {
  const [megaOpen, setMegaOpen] = useState(false);
  const navItems = [
    { id:'dashboard',   label:'Dashboard',    icon:Home },
    { id:'products',    label:'Products',     icon:Layers,    hasMega:true },
    { id:'markets',     label:'Markets',      icon:BarChart2 },
    { id:'portfolio',   label:'Portfolio',    icon:Briefcase },
    { id:'calculators', label:'Calculators',  icon:Calculator },
    { id:'news',        label:'News',         icon:Newspaper },
    { id:'ipo',         label:'IPO',          icon:Star },
    { id:'profile',     label:'Profile',      icon:UserCheck },
  ];
  const productItems = [
    { id:'mtf',   label:'MTF',          sub:'Margin Trading Facility', icon:TrendingUp },
    { id:'pms',   label:'PMS',          sub:'Portfolio Management',    icon:Briefcase },
    { id:'algo',  label:'Algo Trading', sub:'Automated Strategies',    icon:Cpu },
    { id:'mf',    label:'Mutual Funds', sub:'5000+ Schemes',           icon:PieChart },
    { id:'slb',   label:'SLB',          sub:'Securities Lending',      icon:FileText },
    { id:'dp',    label:'Self DP',      sub:'Depository Services',     icon:Building2 },
    { id:'brok',  label:'Brokerage',    sub:'Charges & Plans',         icon:Percent },
    { id:'ra',    label:'Research',     sub:'RA Reports & Calls',      icon:BookOpen },
  ];
  return (
    <>
      <nav className="navbar-root" onMouseLeave={() => setMegaOpen(false)}>
        <div onClick={goHome} className="navbar-logo">
          <div className="navbar-logo-icon"><TrendingUp size={18} color="#fff" /></div>
          <div>
            <div className="navbar-brand">Marfatia<span style={{ color:'var(--accent)' }}>.</span></div>
            <div className="navbar-sub">Since 2002 · Vadodara</div>
          </div>
        </div>

        <div className="navbar-links">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = !showLanding && activeTab === item.id;
            return (
              <button key={item.id}
                onClick={() => { if(item.hasMega){ setMegaOpen(!megaOpen); } else { setActiveTab(item.id); setMegaOpen(false); }}}
                onMouseEnter={() => item.hasMega ? setMegaOpen(true) : setMegaOpen(false)}
                className={'navbar-link' + (isActive?' active':'')}>
                <Icon size={13} /><span>{item.label}</span>
                {item.hasMega && <ChevronDown size={11} style={{ opacity:0.6 }} />}
              </button>
            );
          })}
        </div>

        <div className="navbar-right">
          <div className="navbar-search-wrap"><SearchBar /></div>
          <button className="navbar-bell"><Bell size={16} /><span className="navbar-bell-dot" /></button>
          <button className="btn-primary navbar-cta" onClick={() => setActiveTab('profile')}>
            <LogIn size={14} /><span>Open Account</span>
          </button>
          <button className="hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <span className="ham-line" /><span className="ham-line" /><span className="ham-line" />
          </button>
        </div>

        {/* Mega Menu */}
        {megaOpen && (
          <div className="mega-menu" onMouseLeave={() => setMegaOpen(false)}>
            {productItems.map(p => {
              const Icon = p.icon;
              return (
                <div key={p.id} className="mega-item" onClick={() => { setActiveTab('products'); setMegaOpen(false); }}>
                  <div className="mega-item-icon"><Icon size={16} color="var(--accent)" /></div>
                  <div>
                    <div style={{ fontSize:13, fontWeight:700, color:'var(--text-primary)' }}>{p.label}</div>
                    <div style={{ fontSize:11, color:'var(--text-muted)', marginTop:2 }}>{p.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </nav>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <div className="mobile-drawer-inner">
            <button className="mobile-home-btn" onClick={goHome}><Home size={16} /> Home</button>
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = !showLanding && activeTab === item.id;
              return (
                <button key={item.id} onClick={() => setActiveTab(item.id)}
                  className={'mobile-nav-item' + (isActive?' active':'')}>
                  <Icon size={16} /><span>{item.label}</span>
                </button>
              );
            })}
            <button className="btn-primary" style={{ width:'100%', padding:'13px', marginTop:8, fontSize:14, borderRadius:12 }}
              onClick={() => setActiveTab('profile')}>
              <span style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}><LogIn size={15} />Open Free Account</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/* ════ HERO / LANDING ═══════════════════════════════════════════ */
function HeroSection({ onGetStarted }) {
  const [count, setCount]           = useState({ clients:0, years:0, cr:0, trades:0 });
  const [activeProduct, setActiveP] = useState(0);
  const [activeTab, setActiveTab]   = useState(0);
  const [scrollY, setScrollY]       = useState(0);

  useEffect(() => {
    const tgt={clients:50000,years:22,cr:1200,trades:2500000};
    const steps=80; let i=0;
    const t=setInterval(()=>{
      i++;
      setCount({clients:Math.round(tgt.clients*i/steps),years:Math.round(tgt.years*i/steps),cr:Math.round(tgt.cr*i/steps),trades:Math.round(tgt.trades*i/steps)});
      if(i>=steps) clearInterval(t);
    },18);
    return ()=>clearInterval(t);
  },[]);

  useEffect(()=>{
    const t=setInterval(()=>setActiveP(p=>(p+1)%9),2800);
    return ()=>clearInterval(t);
  },[]);

  useEffect(()=>{
    const onScroll=()=>setScrollY(window.scrollY);
    window.addEventListener('scroll',onScroll,{passive:true});
    return ()=>window.removeEventListener('scroll',onScroll);
  },[]);

  const products=[
    {icon:'📈',name:'Equity & F&O',  color:'#16A34A',desc:'NSE+BSE stocks, futures & options with research-backed calls'},
    {icon:'🤖',name:'Algo Trading',  color:'#7C3AED',desc:'Automated strategies — backtest & deploy live, no coding needed',badge:'NEW'},
    {icon:'🏦',name:'MTF',           color:'#0369A1',desc:'Margin Trading Facility — up to 4x leverage on eligible stocks'},
    {icon:'💼',name:'PMS',           color:'#B45309',desc:'Portfolio Management Services for HNIs (min. ₹50 Lakhs)'},
    {icon:'📊',name:'Mutual Funds',  color:'#0891B2',desc:'5000+ schemes — SIP, lumpsum, SWP, STP in one place'},
    {icon:'🚀',name:'IPO',           color:'#DC2626',desc:'ASBA apply, GMP tracking, subscription & allotment status'},
    {icon:'🔁',name:'SLB',           color:'#059669',desc:'Securities Lending — earn 1–10% pa from idle demat holdings'},
    {icon:'📋',name:'Securities RA', color:'#7C3AED',desc:'SEBI-registered research analyst — daily calls & sector reports'},
    {icon:'🛡️',name:'Self DP',       color:'#0369A1',desc:'Demat services — pledge, DIS, nomination, transmission online'},
  ];

  const testimonials=[
    {name:'Rajesh M.',city:'Vadodara',stars:5,text:'Marfatia has been my broker since 2008. Personal service that no app-only broker can match.'},
    {name:'Priya S.',city:'Surat',stars:5,text:'The new Algo Trading desk is brilliant. Set up my SIP strategy in minutes, no coding needed!'},
    {name:'Amit K.',city:'Ahmedabad',stars:5,text:'MTF helped me double my position size. Transparent interest billing — no surprises.'},
    {name:'Meena R.',city:'Vadodara',stars:5,text:'RA research calls are accurate. I follow them for short-term F&O plays. Excellent team.'},
  ];

  const faqs=[
    {q:'Is account opening free?',a:'Yes — ₹0 Demat + Trading account opening. Annual Demat maintenance is ₹400/yr and Trading account is ₹250/yr.'},
    {q:'What is Algo Trading?',a:'Algo Trading means your buy/sell orders are placed automatically by a computer following rules you set — like "buy when price crosses 200-day average." No manual clicking needed.'},
    {q:'What is MTF?',a:'Margin Trading Facility lets you buy stocks worth 4x your money. If you have ₹25,000, you can buy stocks worth ₹1 Lakh. Interest is charged only on the extra amount.'},
    {q:'What is SLB?',a:'SLB (Securities Lending & Borrowing) lets you lend your idle shares to others and earn a fee — typically 1 to 10% per year — without selling them.'},
    {q:'Is my money safe?',a:'Yes. Client funds are held separately from company funds. Shares are in your own CDSL demat account. We are SEBI regulated since 2002.'},
  ];

  const [openFaq, setOpenFaq]=useState(null);

  return (
    <div style={{background:'#fff',overflow:'hidden'}}>

      {/* ══════════════════════════════════════════════════════════
          SECTION 1 — HERO
      ══════════════════════════════════════════════════════════ */}
      <div style={{
        background:'linear-gradient(160deg,#F0FDF4 0%,#fff 40%,#EFF6FF 100%)',
        borderBottom:'1px solid #E5E7EB',
        position:'relative',
        overflow:'hidden',
        minHeight:600
      }}>
        {/* Dot grid */}
        <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(#d1fae5 1.2px,transparent 1.2px)',backgroundSize:'30px 30px',opacity:0.6,pointerEvents:'none'}}/>
        {/* Large circle decoration */}
        <div style={{position:'absolute',top:-200,right:-200,width:700,height:700,borderRadius:'50%',border:'1px solid rgba(22,163,74,0.12)',pointerEvents:'none'}}/>
        <div style={{position:'absolute',top:-140,right:-140,width:560,height:560,borderRadius:'50%',border:'1px solid rgba(22,163,74,0.08)',pointerEvents:'none'}}/>

        <div style={{maxWidth:1280,margin:'0 auto',padding:'80px 48px 80px',display:'grid',gridTemplateColumns:'1fr 1fr',gap:64,alignItems:'center',position:'relative',zIndex:1}}>

          {/* LEFT */}
          <div style={{animation:'fadeUp 0.7s ease both'}}>
            {/* Trust pill */}
            <div style={{display:'inline-flex',alignItems:'center',gap:10,background:'white',border:'1.5px solid #D1FAE5',borderRadius:100,padding:'7px 16px 7px 10px',marginBottom:28,boxShadow:'0 2px 12px rgba(22,163,74,0.1)'}}>
              <span style={{width:8,height:8,borderRadius:'50%',background:'#22C55E',display:'inline-block',animation:'pulse 2s infinite'}}/>
              <span style={{fontSize:12,fontWeight:700,color:'#15803D',letterSpacing:'0.04em'}}>SEBI · NSE · BSE · MCX · CDSL Registered</span>
            </div>

            {/* H1 */}
            <h1 style={{fontFamily:'var(--font-display)',fontSize:'clamp(38px,4.5vw,60px)',fontWeight:800,letterSpacing:'-0.04em',lineHeight:1.05,color:'#0D2016',marginBottom:20}}>
              Vadodara's<br/>
              <span style={{position:'relative',display:'inline-block'}}>
                <span style={{background:'linear-gradient(135deg,#16A34A,#22C55E)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>Most Trusted</span>
              </span>
              <br/>Stock Broker
            </h1>
            <div style={{width:80,height:4,background:'linear-gradient(90deg,#16A34A,#22C55E)',borderRadius:4,marginBottom:22}}/>

            <p style={{fontSize:17,color:'#4B5563',lineHeight:1.8,marginBottom:32,maxWidth:500}}>
              Founded by <strong style={{color:'#0D2016'}}>Mr. Nishil Marfatia</strong> in 2002 — offering Equity, Algo Trading, MTF, PMS, Mutual Funds, IPO, SLB, Research & Self DP with personal advisory.
            </p>

            {/* CTAs */}
            <div style={{display:'flex',gap:14,flexWrap:'wrap',marginBottom:40}}>
              <button onClick={onGetStarted} style={{padding:'15px 32px',fontSize:15,borderRadius:12,background:'linear-gradient(135deg,#14532D,#16A34A)',border:'none',color:'#fff',fontFamily:'var(--font-body)',fontWeight:700,cursor:'pointer',display:'flex',alignItems:'center',gap:8,boxShadow:'0 6px 20px rgba(22,163,74,0.35)',transition:'all 0.2s'}}
                onMouseEnter={e=>e.currentTarget.style.transform='translateY(-2px)'}
                onMouseLeave={e=>e.currentTarget.style.transform='none'}>
                Open Free Account <ArrowUpRight size={16}/>
              </button>
              <button onClick={onGetStarted} style={{padding:'15px 28px',fontSize:15,borderRadius:12,background:'white',border:'1.5px solid #D1FAE5',color:'#16A34A',fontFamily:'var(--font-body)',fontWeight:700,cursor:'pointer',boxShadow:'0 2px 8px rgba(0,0,0,0.06)',transition:'all 0.2s'}}
                onMouseEnter={e=>e.currentTarget.style.borderColor='#16A34A'}
                onMouseLeave={e=>e.currentTarget.style.borderColor='#D1FAE5'}>
                View Dashboard →
              </button>
            </div>

            {/* Mini stats */}
            <div style={{display:'flex',gap:28,flexWrap:'wrap'}}>
              {[{v:'₹0',l:'Account Opening'},{v:'22+',l:'Years Experience'},{v:'50K+',l:'Clients'},{v:'4x',l:'MTF Leverage'}].map((s,i)=>(
                <div key={i}>
                  <div style={{fontFamily:'var(--font-mono)',fontSize:24,fontWeight:800,color:'#16A34A'}}>{s.v}</div>
                  <div style={{fontSize:11,color:'#9CA3AF',fontWeight:600,marginTop:2,textTransform:'uppercase',letterSpacing:'0.05em'}}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — dashboard preview */}
          <div style={{display:'flex',flexDirection:'column',gap:12,animation:'fadeUp 0.9s ease both'}}>
            {/* Main chart card */}
            <div style={{background:'white',borderRadius:20,padding:'20px 24px',boxShadow:'0 12px 40px rgba(0,0,0,0.1)',border:'1px solid rgba(0,0,0,0.06)'}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}>
                <div>
                  <div style={{fontFamily:'var(--font-mono)',fontWeight:800,fontSize:17,color:'#0D2016'}}>NIFTY 50</div>
                  <div style={{fontSize:11,color:'#9CA3AF',marginTop:1}}>NSE · Live · Today</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontFamily:'var(--font-mono)',fontWeight:800,fontSize:24,color:'#0D2016'}}>25,124.00</div>
                  <div style={{fontSize:13,color:'#16A34A',fontWeight:700}}>▲ +98.45 (+0.39%)</div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={100}>
                <AreaChart data={CHART_DATA} margin={{top:4,right:0,left:0,bottom:0}}>
                  <defs>
                    <linearGradient id="hg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#16A34A" stopOpacity={0.2}/>
                      <stop offset="100%" stopColor="#16A34A" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="price" stroke="#16A34A" strokeWidth={2.5} fill="url(#hg)" dot={false}/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
            {/* 4 index tiles */}
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
              {INDICES.slice(0,4).map((idx,i)=>(
                <div key={i} style={{background:'white',borderRadius:14,padding:'13px 16px',boxShadow:'0 2px 10px rgba(0,0,0,0.06)',border:`1.5px solid ${idx.up?'#D1FAE5':'#FEE2E2'}`,transition:'transform 0.2s'}}
                  onMouseEnter={e=>e.currentTarget.style.transform='translateY(-2px)'}
                  onMouseLeave={e=>e.currentTarget.style.transform='none'}>
                  <div style={{fontSize:10,color:'#9CA3AF',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.06em'}}>{idx.name}</div>
                  <div style={{fontFamily:'var(--font-mono)',fontWeight:800,fontSize:16,color:'#0D2016',marginTop:4}}>{idx.value}</div>
                  <div style={{fontSize:12,fontWeight:700,marginTop:2,color:idx.up?'#16A34A':'#DC2626'}}>{idx.up?'▲':'▼'} {idx.changeP}</div>
                </div>
              ))}
            </div>
            {/* Algo promo */}
            <div style={{background:'linear-gradient(135deg,#1E1B4B,#312E81)',borderRadius:14,padding:'15px 20px',display:'flex',alignItems:'center',gap:14,cursor:'pointer',transition:'all 0.2s'}}
              onClick={onGetStarted}
              onMouseEnter={e=>e.currentTarget.style.transform='translateY(-2px)'}
              onMouseLeave={e=>e.currentTarget.style.transform='none'}>
              <div style={{width:42,height:42,borderRadius:12,background:'rgba(167,139,250,0.2)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,fontSize:20}}>🤖</div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:800,color:'#fff'}}>NEW: Retail Algo Trading</div>
                <div style={{fontSize:11,color:'rgba(255,255,255,0.55)',marginTop:2}}>Automate your strategy — backtest on 10 years of NSE data</div>
              </div>
              <ChevronRight size={16} color="rgba(255,255,255,0.4)"/>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          SECTION 2 — MARQUEE TRUST BAR
      ══════════════════════════════════════════════════════════ */}
      <div style={{background:'#F9FAFB',borderTop:'1px solid #E5E7EB',borderBottom:'1px solid #E5E7EB',padding:'16px 0',overflow:'hidden',whiteSpace:'nowrap'}}>
        <div style={{display:'inline-flex',gap:48,animation:'ticker 30s linear infinite'}}>
          {[...Array(2)].flatMap(()=>['✅ NSE Member','✅ BSE Member','✅ MCX Member','✅ NCDEX Member','✅ CDSL DP','✅ SEBI Registered','✅ 22+ Years','✅ 50,000+ Clients','✅ AMFI ARN Holder','✅ Research Analyst Reg.']).map((item,i)=>(
            <span key={i} style={{fontSize:13,fontWeight:600,color:'#4B5563',display:'inline-flex',alignItems:'center',gap:6}}>{item}</span>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          SECTION 3 — 9 PRODUCTS GRID
      ══════════════════════════════════════════════════════════ */}
      <div style={{background:'white',padding:'80px 48px',borderBottom:'1px solid #E5E7EB'}}>
        <div style={{maxWidth:1280,margin:'0 auto'}}>
          <div style={{textAlign:'center',marginBottom:52}}>
            <div style={{display:'inline-block',background:'#F0FDF4',border:'1px solid #BBF7D0',borderRadius:20,padding:'5px 14px',marginBottom:12}}>
              <span style={{fontSize:11,fontWeight:700,color:'#15803D',letterSpacing:'0.08em',textTransform:'uppercase'}}>Complete Product Suite</span>
            </div>
            <div style={{fontFamily:'var(--font-display)',fontSize:'clamp(28px,3vw,42px)',fontWeight:800,letterSpacing:'-0.03em',color:'#0D2016'}}>
              9 Products. <span style={{color:'#16A34A'}}>1 Account.</span>
            </div>
            <div style={{color:'#6B7280',fontSize:15,marginTop:10}}>From retail equity to institutional-grade Algo Trading — all on one unified platform</div>
          </div>

          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:20}}>
            {products.map((p,i)=>(
              <div key={i}
                onMouseEnter={()=>setActiveP(i)}
                onClick={onGetStarted}
                style={{
                  background:activeProduct===i?`${p.color}06`:'white',
                  border:`1.5px solid ${activeProduct===i?p.color+'35':'#E5E7EB'}`,
                  borderRadius:18,padding:'24px 22px',cursor:'pointer',
                  transition:'all 0.3s cubic-bezier(0.4,0,0.2,1)',
                  boxShadow:activeProduct===i?`0 8px 32px ${p.color}18`:'0 1px 4px rgba(0,0,0,0.04)',
                  transform:activeProduct===i?'translateY(-3px)':'none',
                  position:'relative',overflow:'hidden'
                }}>
                {/* Top accent bar */}
                <div style={{position:'absolute',top:0,left:0,right:0,height:3,background:activeProduct===i?p.color:'transparent',borderRadius:'18px 18px 0 0',transition:'background 0.3s'}}/>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:14}}>
                  <div style={{width:48,height:48,borderRadius:14,background:activeProduct===i?`${p.color}18`:'#F9FAFB',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,transition:'background 0.3s'}}>{p.icon}</div>
                  {p.badge&&<span style={{fontSize:9,padding:'3px 8px',borderRadius:20,background:`${p.color}18`,color:p.color,fontWeight:800,letterSpacing:'0.08em'}}>{p.badge}</span>}
                </div>
                <div style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:16,color:'#0D2016',marginBottom:6}}>{p.name}</div>
                <div style={{fontSize:13,color:'#6B7280',lineHeight:1.6}}>{p.desc}</div>
                <div style={{display:'flex',alignItems:'center',gap:4,marginTop:14,color:p.color,fontSize:12,fontWeight:700,opacity:activeProduct===i?1:0,transform:activeProduct===i?'translateX(0)':'translateX(-6px)',transition:'all 0.25s'}}>
                  Learn more <ChevronRight size={13}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          SECTION 4 — ALGO TRADING DARK SPOTLIGHT
      ══════════════════════════════════════════════════════════ */}
      <div style={{background:'linear-gradient(135deg,#0F172A 0%,#1E1B4B 55%,#0F172A 100%)',padding:'88px 48px',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(rgba(167,139,250,0.12) 1px,transparent 1px)',backgroundSize:'26px 26px',pointerEvents:'none'}}/>
        <div style={{position:'absolute',top:-100,right:-100,width:500,height:500,borderRadius:'50%',background:'radial-gradient(circle,rgba(124,58,237,0.25) 0%,transparent 70%)',pointerEvents:'none'}}/>
        <div style={{position:'absolute',bottom:-80,left:-80,width:400,height:400,borderRadius:'50%',background:'radial-gradient(circle,rgba(16,185,129,0.12) 0%,transparent 70%)',pointerEvents:'none'}}/>

        <div style={{maxWidth:1280,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:64,alignItems:'center',position:'relative',zIndex:1}}>
          <div>
            <div style={{display:'inline-flex',alignItems:'center',gap:8,background:'rgba(167,139,250,0.15)',border:'1px solid rgba(167,139,250,0.3)',borderRadius:20,padding:'6px 14px',marginBottom:24}}>
              <Cpu size={13} color="#A78BFA"/>
              <span style={{fontSize:11,fontWeight:700,color:'#A78BFA',letterSpacing:'0.08em',textTransform:'uppercase'}}>New · Exclusive · Retail Algo Trading</span>
            </div>
            <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(28px,3vw,46px)',fontWeight:800,letterSpacing:'-0.03em',color:'#fff',lineHeight:1.1,marginBottom:20}}>
              Trade smarter with<br/>
              <span style={{background:'linear-gradient(135deg,#A78BFA,#818CF8)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>automated strategies</span>
            </h2>
            <p style={{color:'rgba(255,255,255,0.6)',fontSize:15,lineHeight:1.8,marginBottom:32}}>
              Marfatia new Retail Algo Trading desk brings institutional-grade automation to individual investors. Build, backtest on 10 years of NSE data, and deploy — no coding required.
            </p>
            {[
              {label:'Strategy Builder',desc:'50+ pre-built templates or create your own rules'},
              {label:'Live Backtesting',desc:'Simulate on 10 years data — Sharpe, drawdown, win rate'},
              {label:'One-click Deploy',desc:'Go live with automated risk controls and kill-switch'},
              {label:'Multi-segment',desc:'Equity, F&O, and Commodity — all segments supported'},
            ].map((f,i)=>(
              <div key={i} style={{display:'flex',gap:12,marginBottom:16,alignItems:'flex-start'}}>
                <div style={{width:20,height:20,borderRadius:6,background:'rgba(167,139,250,0.2)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginTop:2}}>
                  <CheckCircle size={12} color="#A78BFA"/>
                </div>
                <div>
                  <span style={{fontSize:13,fontWeight:700,color:'#fff'}}>{f.label}</span>
                  <span style={{fontSize:12,color:'rgba(255,255,255,0.5)',marginLeft:6}}>— {f.desc}</span>
                </div>
              </div>
            ))}
            <button onClick={onGetStarted} style={{marginTop:12,padding:'13px 28px',borderRadius:12,border:'none',background:'linear-gradient(135deg,#7C3AED,#A78BFA)',color:'#fff',fontFamily:'var(--font-body)',fontWeight:700,fontSize:14,cursor:'pointer',display:'flex',alignItems:'center',gap:8,boxShadow:'0 6px 20px rgba(124,58,237,0.4)',transition:'all 0.2s'}}
              onMouseEnter={e=>e.currentTarget.style.transform='translateY(-2px)'}
              onMouseLeave={e=>e.currentTarget.style.transform='none'}>
              <Cpu size={15}/> Explore Algo Trading
            </button>
          </div>
          {/* Right: 4 step cards */}
          <div style={{display:'flex',flexDirection:'column',gap:14}}>
            {[
              {n:'01',t:'Select Strategy',d:'Momentum, Mean Reversion, Arbitrage or your own rules',c:'#A78BFA',s:'Done'},
              {n:'02',t:'Backtest',d:'NSE 2014–2024 · Win Rate 68% · Sharpe 1.4 · Max DD 12%',c:'#34D399',s:'Done'},
              {n:'03',t:'Paper Trade',d:'Simulated ₹10L portfolio — live market, no real money yet',c:'#60A5FA',s:'Running'},
              {n:'04',t:'Go Live',d:'₹50,000 deployed · Auto risk-off at -5% daily',c:'#FBBF24',s:'Ready'},
            ].map((step,i)=>(
              <div key={i} style={{background:'rgba(255,255,255,0.05)',backdropFilter:'blur(8px)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:14,padding:'16px 20px',display:'flex',gap:16,alignItems:'flex-start',transition:'all 0.2s'}}
                onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,255,255,0.08)';e.currentTarget.style.transform='translateX(4px)';}}
                onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.05)';e.currentTarget.style.transform='none';}}>
                <div style={{width:38,height:38,borderRadius:10,background:`${step.c}22`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                  <span style={{fontFamily:'var(--font-mono)',fontSize:12,fontWeight:800,color:step.c}}>{step.n}</span>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:700,color:'#fff'}}>{step.t}</div>
                  <div style={{fontSize:11,color:'rgba(255,255,255,0.45)',marginTop:3}}>{step.d}</div>
                </div>
                <span style={{fontSize:10,padding:'3px 10px',borderRadius:20,fontWeight:700,background:`${step.c}22`,color:step.c,flexShrink:0,alignSelf:'center'}}>{step.s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          SECTION 5 — ANIMATED STATS
      ══════════════════════════════════════════════════════════ */}
      <div style={{background:'linear-gradient(135deg,#F0FDF4,#ECFDF5)',padding:'72px 48px',borderBottom:'1px solid #D1FAE5'}}>
        <div style={{maxWidth:1280,margin:'0 auto'}}>
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:1,background:'#D1FAE5',borderRadius:24,overflow:'hidden',boxShadow:'0 4px 24px rgba(22,163,74,0.1)'}}>
            {[
              {val:`${count.clients.toLocaleString('en-IN')}+`,lbl:'Satisfied Clients',icon:'👥',sub:'Across Gujarat & India'},
              {val:`${count.years}+`,lbl:'Years of Trust',icon:'🏛️',sub:'Established 2002'},
              {val:`₹${count.cr}+Cr`,lbl:'Assets Managed',icon:'💰',sub:'Growing every day'},
              {val:`${(count.trades/100000).toFixed(1)}L+`,lbl:'Trades Executed',icon:'⚡',sub:'NSE + BSE + MCX'},
            ].map((s,i)=>(
              <div key={i} style={{background:'white',padding:'32px 24px',textAlign:'center',transition:'background 0.2s'}}
                onMouseEnter={e=>e.currentTarget.style.background='#F0FDF4'}
                onMouseLeave={e=>e.currentTarget.style.background='white'}>
                <div style={{fontSize:32,marginBottom:10}}>{s.icon}</div>
                <div style={{fontFamily:'var(--font-display)',fontSize:36,fontWeight:800,color:'#16A34A',letterSpacing:'-0.03em'}}>{s.val}</div>
                <div style={{fontSize:14,fontWeight:700,color:'#0D2016',marginTop:4}}>{s.lbl}</div>
                <div style={{fontSize:12,color:'#9CA3AF',marginTop:3}}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          SECTION 6 — WHY MARFATIA USP
      ══════════════════════════════════════════════════════════ */}
      <div style={{background:'white',padding:'80px 48px',borderBottom:'1px solid #E5E7EB'}}>
        <div style={{maxWidth:1280,margin:'0 auto'}}>
          <div style={{textAlign:'center',marginBottom:52}}>
            <div style={{display:'inline-block',background:'#F0FDF4',border:'1px solid #BBF7D0',borderRadius:20,padding:'5px 14px',marginBottom:12}}>
              <span style={{fontSize:11,fontWeight:700,color:'#15803D',letterSpacing:'0.08em',textTransform:'uppercase'}}>Why Marfatia</span>
            </div>
            <div style={{fontFamily:'var(--font-display)',fontSize:'clamp(26px,3vw,40px)',fontWeight:800,letterSpacing:'-0.03em',color:'#0D2016'}}>
              Full-service. <span style={{color:'#16A34A'}}>Personal touch.</span>
            </div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:20}}>
            {[
              {icon:'🔓',title:'Free Account Opening',desc:'₹0 Demat + Trading account. AMC just ₹400/yr for Demat. No hidden charges.',color:'#16A34A'},
              {icon:'🤖',title:'Retail Algo Trading',desc:'India rare full-service broker offering retail-level algo trading to individual clients.',color:'#7C3AED'},
              {icon:'📊',title:'Research Analyst (RA)',desc:'SEBI-registered RA provides daily equity calls, F&O views, and sector reports.',color:'#0369A1'},
              {icon:'🏦',title:'Margin Trading (MTF)',desc:'4x leverage on NSE/BSE eligible stocks with transparent daily interest billing.',color:'#B45309'},
              {icon:'🔁',title:'SLB Passive Income',desc:'Lend idle shares via NSE SLB platform. Earn 1–10% annualized without selling.',color:'#059669'},
              {icon:'🛡️',title:'Self DP Services',desc:'Manage your demat online — pledge, unpledge, DIS, transmission — 24x7.',color:'#DC2626'},
            ].map((f,i)=>(
              <div key={i} style={{background:'#F9FAFB',border:'1.5px solid #E5E7EB',borderRadius:18,padding:'24px 22px',transition:'all 0.25s',cursor:'default'}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=f.color+'60';e.currentTarget.style.boxShadow=`0 8px 28px ${f.color}12`;e.currentTarget.style.background='white';e.currentTarget.style.transform='translateY(-3px)';}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='#E5E7EB';e.currentTarget.style.boxShadow='none';e.currentTarget.style.background='#F9FAFB';e.currentTarget.style.transform='none';}}>
                <div style={{width:48,height:48,borderRadius:14,background:`${f.color}12`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,marginBottom:14}}>{f.icon}</div>
                <div style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:15,color:'#0D2016',marginBottom:6}}>{f.title}</div>
                <div style={{fontSize:13,color:'#6B7280',lineHeight:1.65}}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          SECTION 7 — BROKERAGE PLANS
      ══════════════════════════════════════════════════════════ */}
      <div style={{background:'#F9FAFB',padding:'80px 48px',borderBottom:'1px solid #E5E7EB'}}>
        <div style={{maxWidth:1000,margin:'0 auto'}}>
          <div style={{textAlign:'center',marginBottom:48}}>
            <div style={{display:'inline-block',background:'#F0FDF4',border:'1px solid #BBF7D0',borderRadius:20,padding:'5px 14px',marginBottom:12}}>
              <span style={{fontSize:11,fontWeight:700,color:'#15803D',letterSpacing:'0.08em',textTransform:'uppercase'}}>Transparent Pricing</span>
            </div>
            <div style={{fontFamily:'var(--font-display)',fontSize:'clamp(26px,3vw,38px)',fontWeight:800,letterSpacing:'-0.03em',color:'#0D2016'}}>Simple Brokerage Plans</div>
            <div style={{color:'#6B7280',fontSize:14,marginTop:10}}>No hidden fees. No surprises. Pay only what you see.</div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:24,alignItems:'start'}}>
            {[
              {plan:'Starter',price:'₹0',sub:'Account Opening',dark:false,badge:null,features:['Equity Delivery: 0.25%','Intraday: 0.05%','F&O: ₹20/lot','Mutual Funds: FREE','Demat AMC: ₹400/yr']},
              {plan:'Active Trader',price:'₹999',sub:'per year',dark:true,badge:'MOST POPULAR',features:['Equity Delivery: 0.15%','Intraday: 0.025%','F&O: ₹15/lot','MTF + Algo Access','Priority RM + RA Calls']},
              {plan:'Pro',price:'₹2,499',sub:'per year',dark:false,badge:null,features:['Equity Delivery: 0.10%','Intraday: 0.02%','F&O: ₹10/lot','Full Algo Trading Suite','Real-time RA Research Calls']},
            ].map((plan,i)=>(
              <div key={i} style={{background:plan.dark?'linear-gradient(160deg,#14532D,#166534)':'white',border:plan.dark?'none':'1.5px solid #E5E7EB',borderRadius:20,padding:'28px 24px',boxShadow:plan.dark?'0 16px 48px rgba(22,163,74,0.3)':'0 2px 8px rgba(0,0,0,0.04)',position:'relative',transform:plan.dark?'scale(1.04)':'none'}}>
                {plan.badge&&<div style={{position:'absolute',top:-13,left:'50%',transform:'translateX(-50%)',background:'#D97706',color:'white',fontSize:10,fontWeight:800,padding:'4px 14px',borderRadius:20,whiteSpace:'nowrap',letterSpacing:'0.06em'}}>{plan.badge}</div>}
                <div style={{fontSize:11,fontWeight:800,color:plan.dark?'rgba(255,255,255,0.5)':'#9CA3AF',textTransform:'uppercase',letterSpacing:'0.08em',marginBottom:10}}>{plan.plan}</div>
                <div style={{fontFamily:'var(--font-display)',fontSize:42,fontWeight:800,color:plan.dark?'#fff':'#0D2016'}}>{plan.price}</div>
                <div style={{fontSize:12,color:plan.dark?'rgba(255,255,255,0.45)':'#9CA3AF',marginBottom:24}}>{plan.sub}</div>
                {plan.features.map((f,j)=>(
                  <div key={j} style={{display:'flex',alignItems:'center',gap:10,marginBottom:12}}>
                    <CheckCircle size={14} color={plan.dark?'#86EFAC':'#16A34A'}/>
                    <span style={{fontSize:13,color:plan.dark?'rgba(255,255,255,0.85)':'#374151'}}>{f}</span>
                  </div>
                ))}
                <button onClick={onGetStarted} style={{width:'100%',padding:'12px',borderRadius:12,border:plan.dark?'none':'1.5px solid #D1FAE5',background:plan.dark?'rgba(255,255,255,0.12)':'transparent',color:plan.dark?'#fff':'#16A34A',fontFamily:'var(--font-body)',fontSize:14,fontWeight:700,cursor:'pointer',marginTop:12,transition:'all 0.2s'}}
                  onMouseEnter={e=>e.currentTarget.style.background=plan.dark?'rgba(255,255,255,0.2)':'#F0FDF4'}
                  onMouseLeave={e=>e.currentTarget.style.background=plan.dark?'rgba(255,255,255,0.12)':'transparent'}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          SECTION 8 — TESTIMONIALS
      ══════════════════════════════════════════════════════════ */}
      <div style={{background:'white',padding:'80px 48px',borderBottom:'1px solid #E5E7EB'}}>
        <div style={{maxWidth:1280,margin:'0 auto'}}>
          <div style={{textAlign:'center',marginBottom:48}}>
            <div style={{display:'inline-block',background:'#F0FDF4',border:'1px solid #BBF7D0',borderRadius:20,padding:'5px 14px',marginBottom:12}}>
              <span style={{fontSize:11,fontWeight:700,color:'#15803D',letterSpacing:'0.08em',textTransform:'uppercase'}}>Client Stories</span>
            </div>
            <div style={{fontFamily:'var(--font-display)',fontSize:'clamp(26px,3vw,38px)',fontWeight:800,letterSpacing:'-0.03em',color:'#0D2016'}}>What our clients say</div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:20}}>
            {testimonials.map((t,i)=>(
              <div key={i} style={{background:'#F9FAFB',border:'1.5px solid #E5E7EB',borderRadius:18,padding:'24px 20px',transition:'all 0.25s',cursor:'default'}}
                onMouseEnter={e=>{e.currentTarget.style.boxShadow='0 8px 28px rgba(0,0,0,0.08)';e.currentTarget.style.transform='translateY(-3px)';e.currentTarget.style.borderColor='#D1FAE5';}}
                onMouseLeave={e=>{e.currentTarget.style.boxShadow='none';e.currentTarget.style.transform='none';e.currentTarget.style.borderColor='#E5E7EB';}}>
                <div style={{color:'#FCD34D',fontSize:15,marginBottom:12}}>{'★'.repeat(t.stars)}</div>
                <p style={{fontSize:13,color:'#4B5563',lineHeight:1.7,marginBottom:16,fontStyle:'italic'}}>"{t.text}"</p>
                <div style={{display:'flex',alignItems:'center',gap:10}}>
                  <div style={{width:36,height:36,borderRadius:'50%',background:'linear-gradient(135deg,#D1FAE5,#A7F3D0)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,fontWeight:800,color:'#14532D'}}>{t.name[0]}</div>
                  <div>
                    <div style={{fontSize:13,fontWeight:700,color:'#0D2016'}}>{t.name}</div>
                    <div style={{fontSize:11,color:'#9CA3AF'}}>{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          SECTION 9 — FAQ
      ══════════════════════════════════════════════════════════ */}
      <div style={{background:'#F9FAFB',padding:'80px 48px',borderBottom:'1px solid #E5E7EB'}}>
        <div style={{maxWidth:800,margin:'0 auto'}}>
          <div style={{textAlign:'center',marginBottom:48}}>
            <div style={{display:'inline-block',background:'#F0FDF4',border:'1px solid #BBF7D0',borderRadius:20,padding:'5px 14px',marginBottom:12}}>
              <span style={{fontSize:11,fontWeight:700,color:'#15803D',letterSpacing:'0.08em',textTransform:'uppercase'}}>FAQs</span>
            </div>
            <div style={{fontFamily:'var(--font-display)',fontSize:'clamp(24px,3vw,36px)',fontWeight:800,letterSpacing:'-0.03em',color:'#0D2016'}}>Common Questions</div>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:12}}>
            {faqs.map((faq,i)=>(
              <div key={i} style={{background:'white',border:'1.5px solid #E5E7EB',borderRadius:14,overflow:'hidden',transition:'all 0.2s'}}>
                <button onClick={()=>setOpenFaq(openFaq===i?null:i)} style={{width:'100%',padding:'18px 22px',display:'flex',justifyContent:'space-between',alignItems:'center',border:'none',background:'transparent',cursor:'pointer',fontFamily:'var(--font-body)',fontSize:14,fontWeight:700,color:'#0D2016',textAlign:'left'}}>
                  <span>{faq.q}</span>
                  <ChevronDown size={18} color="#9CA3AF" style={{transform:openFaq===i?'rotate(180deg)':'none',transition:'transform 0.2s',flexShrink:0}}/>
                </button>
                {openFaq===i&&(
                  <div style={{padding:'0 22px 18px',fontSize:13,color:'#4B5563',lineHeight:1.75,borderTop:'1px solid #F3F4F6',paddingTop:14,animation:'fadeUp 0.2s ease'}}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          SECTION 10 — CTA BANNER
      ══════════════════════════════════════════════════════════ */}
      <div style={{background:'linear-gradient(135deg,#14532D,#16A34A,#15803D)',padding:'72px 48px',position:'relative',overflow:'hidden',textAlign:'center'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(rgba(255,255,255,0.08) 1px,transparent 1px)',backgroundSize:'24px 24px',pointerEvents:'none'}}/>
        <div style={{position:'relative',zIndex:1,maxWidth:600,margin:'0 auto'}}>
          <div style={{fontFamily:'var(--font-display)',fontSize:'clamp(28px,3.5vw,44px)',fontWeight:800,color:'#fff',letterSpacing:'-0.03em',marginBottom:16}}>
            Start investing today
          </div>
          <p style={{fontSize:16,color:'rgba(255,255,255,0.8)',lineHeight:1.7,marginBottom:36}}>
            Open a free demat + trading account in under 10 minutes. SEBI regulated, CDSL-backed, 22 years of trust.
          </p>
          <div style={{display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap'}}>
            <button onClick={onGetStarted} style={{padding:'15px 36px',fontSize:16,borderRadius:12,background:'white',border:'none',color:'#16A34A',fontFamily:'var(--font-body)',fontWeight:800,cursor:'pointer',boxShadow:'0 6px 20px rgba(0,0,0,0.2)',transition:'all 0.2s'}}
              onMouseEnter={e=>e.currentTarget.style.transform='translateY(-2px)'}
              onMouseLeave={e=>e.currentTarget.style.transform='none'}>
              Open Free Account →
            </button>
            <button onClick={onGetStarted} style={{padding:'15px 32px',fontSize:16,borderRadius:12,background:'transparent',border:'2px solid rgba(255,255,255,0.4)',color:'#fff',fontFamily:'var(--font-body)',fontWeight:700,cursor:'pointer',transition:'all 0.2s'}}
              onMouseEnter={e=>e.currentTarget.style.borderColor='rgba(255,255,255,0.8)'}
              onMouseLeave={e=>e.currentTarget.style.borderColor='rgba(255,255,255,0.4)'}>
              Call Us: +91 265 XXXXXXX
            </button>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          SECTION 11 — FOOTER
      ══════════════════════════════════════════════════════════ */}
      <div style={{background:'#0D2016',padding:'56px 48px 32px'}}>
        <div style={{maxWidth:1280,margin:'0 auto'}}>
          <div style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr 1fr',gap:48,marginBottom:48}}>
            {/* Brand col */}
            <div>
              <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:20}}>
                <div style={{width:36,height:36,borderRadius:10,background:'linear-gradient(135deg,#14532D,#16A34A)',display:'flex',alignItems:'center',justifyContent:'center'}}>
                  <TrendingUp size={18} color="#fff"/>
                </div>
                <span style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:18,color:'#fff'}}>Marfatia<span style={{color:'#22C55E'}}>.</span></span>
              </div>
              <p style={{fontSize:13,color:'rgba(255,255,255,0.5)',lineHeight:1.8,marginBottom:20}}>Marfatia Stock Broking Pvt. Ltd. — SEBI registered full-service broker since 2002. Headquartered in Vadodara, Gujarat.</p>
              <div style={{display:'flex',gap:10}}>
                {[{icon:MapPin,text:'Vadodara'},{icon:Phone,text:'+91 265 XXX'},{icon:Mail,text:'info@marfatia.net'}].map((c,i)=>{const Icon=c.icon;return(
                  <div key={i} style={{display:'flex',alignItems:'center',gap:6,fontSize:12,color:'rgba(255,255,255,0.4)'}}>
                    <Icon size={13}/>{c.text}
                  </div>
                );})}
              </div>
            </div>
            {/* Products */}
            <div>
              <div style={{fontSize:12,fontWeight:800,color:'rgba(255,255,255,0.4)',textTransform:'uppercase',letterSpacing:'0.08em',marginBottom:16}}>Products</div>
              {['Equity & F&O','Algo Trading','MTF','PMS','Mutual Funds','IPO','SLB','Securities RA','Self DP'].map(item=>(
                <div key={item} style={{fontSize:13,color:'rgba(255,255,255,0.6)',marginBottom:10,cursor:'pointer',transition:'color 0.15s'}}
                  onMouseEnter={e=>e.currentTarget.style.color='#4ADE80'}
                  onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.6)'}>{item}</div>
              ))}
            </div>
            {/* Tools */}
            <div>
              <div style={{fontSize:12,fontWeight:800,color:'rgba(255,255,255,0.4)',textTransform:'uppercase',letterSpacing:'0.08em',marginBottom:16}}>Tools</div>
              {['SIP Calculator','Lumpsum Calc','Loan EMI Calc','Brokerage Calc','PPF Calculator','FD Calculator','Market Heatmap','IPO GMP Tracker','AI Signals'].map(item=>(
                <div key={item} style={{fontSize:13,color:'rgba(255,255,255,0.6)',marginBottom:10,cursor:'pointer',transition:'color 0.15s'}}
                  onMouseEnter={e=>e.currentTarget.style.color='#4ADE80'}
                  onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.6)'}>{item}</div>
              ))}
            </div>
            {/* Compliance */}
            <div>
              <div style={{fontSize:12,fontWeight:800,color:'rgba(255,255,255,0.4)',textTransform:'uppercase',letterSpacing:'0.08em',marginBottom:16}}>Compliance</div>
              {[['SEBI Reg.','Registered'],['NSE','INB261192536'],['BSE','INB011192532'],['CDSL DP','Partner'],['CIN','U67120GJ2002...'],['Est.','2002, Vadodara']].map(([k,v],i)=>(
                <div key={i} style={{display:'flex',justifyContent:'space-between',fontSize:12,marginBottom:10,gap:8}}>
                  <span style={{color:'rgba(255,255,255,0.35)',fontWeight:600}}>{k}</span>
                  <span style={{color:'rgba(255,255,255,0.6)',textAlign:'right'}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Bottom bar */}
          <div style={{borderTop:'1px solid rgba(255,255,255,0.08)',paddingTop:24,display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:24,flexWrap:'wrap'}}>
            <div style={{fontSize:12,color:'rgba(255,255,255,0.3)'}}>© 2025 Marfatia Stock Broking Pvt. Ltd. All rights reserved.</div>
            <div style={{fontSize:11,color:'rgba(255,255,255,0.25)',maxWidth:600,lineHeight:1.6}}>
              Investments in securities market are subject to market risks. Read all scheme-related documents carefully. SEBI registration does not guarantee returns.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


/* ════ PRODUCTS PAGE ════════════════════════════════════════════ */
function ProductsView() {
  const [selected, setSelected] = useState('algo');
  const products = {
    algo: {
      title:'Algo Trading', icon:'🤖', badge:'New · Exclusive',
      headline:'Automate Your Trading Strategy',
      desc:'Marfatia new Algo Trading desk lets you build, backtest, and deploy automated trading strategies on NSE and BSE — without needing to write code.',
      features:['Strategy builder with 50+ pre-built templates','Backtest on 10 years of NSE data','Live deployment with real-time P&L monitoring','Risk controls: max loss, position limits, kill switch','Supports equity, F&O, and commodity segments','API access for custom Python/C++ strategies'],
      steps:[{n:'1',t:'Choose Strategy',d:'Pick from pre-built strategies (momentum, mean reversion, arbitrage) or upload your own'},{n:'2',t:'Backtest',d:'Run historical simulations on 10 years of data. See drawdowns, Sharpe ratio, win rate'},{n:'3',t:'Paper Trade',d:'Test in live market without real money. Validate performance before going live'},{n:'4',t:'Go Live',d:'Deploy with one click. Real-time monitoring and automated risk controls active'}],
    },
    mtf: {
      title:'MTF — Margin Trading Facility', icon:'📈', badge:'Leverage',
      headline:'Buy More With Less Capital',
      desc:'MTF allows you to buy stocks by paying only a fraction of the total value. Marfatia provides funding for the rest — you pay interest only on the amount borrowed, only for the days used.',
      features:['Up to 4x leverage on NSE/BSE eligible stocks','Interest charged only on utilized margin (daily basis)','750+ stocks eligible under SEBI MTF guidelines','Maintain position up to 365 days','Auto square-off alert at 80% margin utilization','Transparent interest rates from 12% p.a.'],
      steps:[{n:'1',t:'Enable MTF',d:'Apply for MTF from your profile. One-time activation, instant approval'},{n:'2',t:'Pick Eligible Stock',d:'Choose from 750+ SEBI-approved MTF stocks in your trading platform'},{n:'3',t:'Place Order',d:'Select MTF as funding source. Pay just 25% of total trade value'},{n:'4',t:'Hold & Repay',d:'Hold as long as needed. Repay anytime. Interest accrues daily on borrowed amount'}],
    },
    pms: {
      title:'PMS — Portfolio Management Services', icon:'💼', badge:'HNI · ₹50L Min',
      headline:'Customized Wealth Management for HNIs',
      desc:'Portfolio Management Services is a professional investment management solution for High Net-worth Individuals. Your portfolio is managed by SEBI-registered portfolio managers with a proven track record.',
      features:['Minimum investment: ₹50 Lakhs','Dedicated SEBI-registered Portfolio Manager','Customized strategy based on risk appetite','Monthly performance reports with full transparency','Direct securities held in your own demat account','Outperformance benchmarked against NIFTY 50'],
      steps:[{n:'1',t:'Risk Profiling',d:'One-on-one meeting to understand goals, risk tolerance, and time horizon'},{n:'2',t:'Strategy Design',d:'Custom portfolio crafted — equity, hybrid, or sector-focused approach'},{n:'3',t:'Execution',d:'PM executes trades in your own demat account. You remain full owner'},{n:'4',t:'Review',d:'Monthly portfolio review, quarterly rebalancing, anytime access to reporting'}],
    },
    slb: {
      title:'SLB — Securities Lending & Borrowing', icon:'🔁', badge:'Passive Income',
      headline:'Earn Income From Your Idle Shares',
      desc:'If you hold shares in your demat account and do not plan to sell them soon, SLB lets you lend those shares to borrowers (typically short-sellers) and earn a lending fee — without transferring ownership.',
      features:['Earn 1–10% annualized fee on idle shares','Shares remain in your demat — 100% ownership retained','NSE SLB platform — SEBI regulated and safe','Lending period: 1 month to 12 months','Early recall option — get shares back before contract ends','No capital gain tax event on lending (only on eventual sale)'],
      steps:[{n:'1',t:'Check Eligibility',d:'View your demat holdings. SLB-eligible shares are highlighted in our platform'},{n:'2',t:'Offer Shares',d:'Set the quantity and tenure for lending. Platform shows current lending rates'},{n:'3',t:'Get Matched',d:'NSE SLB matches your offer with a borrower. Contract executed on NSE'},{n:'4',t:'Earn Fees',d:'Lending fee credited to your account at contract end. Shares returned automatically'}],
    },
    ra: {
      title:'Securities RA — Research Analyst', icon:'📋', badge:'SEBI Registered',
      headline:'Expert Research. Actionable Calls.',
      desc:'Marfatia SEBI-registered Research Analyst team covers 200+ stocks and provides daily equity calls, F&O views, sector reports, and portfolio guidance — available to all clients.',
      features:['SEBI RA registration — fully compliant recommendations','Daily equity BUY/SELL/HOLD calls with target price & stop loss','F&O option strategy recommendations (weekly & monthly)','Sector deep-dives and quarterly results analysis','WhatsApp + app delivery of research reports','Historical accuracy tracking — full transparency'],
      steps:[{n:'1',t:'Subscribe',d:'Activate Research Analyst service from your client portal — free for Active plan & above'},{n:'2',t:'Receive Calls',d:'Get morning market outlook + intraday calls + positional recommendations via WhatsApp/App'},{n:'3',t:'Review Reports',d:'Access full PDF research reports with fundamental analysis, charts, and price targets'},{n:'4',t:'Track Performance',d:'All calls are logged with entry/exit dates, actual returns vs. target — full audit trail'}],
    },
    dp: {
      title:'Self DP — Depository Services', icon:'🛡️', badge:'CDSL Partner',
      headline:'Complete Control of Your Demat',
      desc:'As a CDSL Depository Participant, Marfatia gives you full online control of your demat account — pledging, unpledging, DIS generation, transmission, and nomination — all without visiting the office.',
      features:['CDSL-registered Depository Participant since 2002','Online pledge & unpledge for MTF and collateral margin','Digital DIS (Delivery Instruction Slip) — no paper forms','Transmission of securities in case of death of holder','Online nomination update — add/change nominee anytime','View all holdings, transactions, and ISIN details in real-time'],
      steps:[{n:'1',t:'Open Demat',d:'Linked automatically when you open a trading account with Marfatia — zero paperwork'},{n:'2',t:'Transfer Holdings',d:'DIS slips generated digitally — transfer shares off-market in minutes'},{n:'3',t:'Pledge for Margin',d:'Pledge shares as collateral for trading margin or MTF funding with one click'},{n:'4',t:'Manage Anytime',d:'Update nominee, view statement, download holding certificates — 24x7 self-service'}],
    },
  };
  const p = products[selected];
  const tabOrder = ['algo','mtf','pms','slb','ra','dp'];
  return (
    <div style={{ padding:24,display:'flex',flexDirection:'column',gap:24 }}>
      {/* Tab selector */}
      <div style={{ display:'flex',gap:10,flexWrap:'wrap' }}>
        {tabOrder.map(key => { const val = products[key]; return (
          <button key={key} onClick={()=>setSelected(key)} style={{ padding:'10px 18px',borderRadius:10,border:`1.5px solid ${selected===key?'var(--accent)':'var(--border)'}`,background:selected===key?'rgba(22,163,74,0.08)':'white',color:selected===key?'var(--accent)':'var(--text-secondary)',fontFamily:'var(--font-body)',fontSize:13,fontWeight:selected===key?700:500,cursor:'pointer',transition:'all 0.15s',display:'flex',alignItems:'center',gap:8 }}>
                <span>{val.icon}</span>{val.title}
            </button>
          ); })}
      </div>
      {/* Content */}
      <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:24 }}>
        <div style={{ background:'white',border:'1.5px solid var(--border)',borderRadius:16,padding:28,boxShadow:'var(--shadow-sm)' }}>
          <div style={{ display:'flex',alignItems:'center',gap:12,marginBottom:20 }}>
            <span style={{ fontSize:36 }}>{p.icon}</span>
            <div>
              <span style={{ fontSize:10,padding:'3px 10px',borderRadius:20,background:'rgba(22,163,74,0.1)',color:'var(--accent)',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.05em' }}>{p.badge}</span>
              <div style={{ fontFamily:'var(--font-display)',fontSize:22,fontWeight:700,marginTop:6,color:'var(--text-primary)' }}>{p.headline}</div>
            </div>
          </div>
          <p style={{ fontSize:14,color:'var(--text-secondary)',lineHeight:1.75,marginBottom:20 }}>{p.desc}</p>
          <div style={{ fontWeight:700,fontSize:13,color:'var(--text-primary)',marginBottom:12 }}>Key Features</div>
          {p.features.map((f,i)=>(
            <div key={i} style={{ display:'flex',gap:8,alignItems:'center',marginBottom:10 }}>
              <CheckCircle size={14} color="var(--accent)" />
              <span style={{ fontSize:13,color:'var(--text-secondary)' }}>{f}</span>
            </div>
          ))}
          <button className="btn-primary" style={{ width:'100%',padding:'13px',marginTop:20,fontSize:14,borderRadius:10 }}>Get Started with {p.title.split('—')[0].trim()}</button>
        </div>
        <div style={{ background:'white',border:'1.5px solid var(--border)',borderRadius:16,padding:28,boxShadow:'var(--shadow-sm)' }}>
          <div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:18,marginBottom:24,color:'var(--text-primary)' }}>How It Works</div>
          {p.steps.map((step,i)=>(
            <div key={i} style={{ display:'flex',gap:16,marginBottom:24,alignItems:'flex-start' }}>
              <div style={{ width:36,height:36,borderRadius:'50%',background:'linear-gradient(135deg,#14532D,#16A34A)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,boxShadow:'0 4px 12px rgba(22,163,74,0.25)' }}>
                <span style={{ color:'#fff',fontWeight:800,fontSize:14 }}>{step.n}</span>
              </div>
              <div>
                <div style={{ fontWeight:700,fontSize:14,color:'var(--text-primary)',marginBottom:4 }}>{step.t}</div>
                <div style={{ fontSize:13,color:'var(--text-muted)',lineHeight:1.6 }}>{step.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ════ CALCULATORS ══════════════════════════════════════════════ */
function CalculatorsView() {
  return (
    <div style={{ padding:24,display:'flex',flexDirection:'column',gap:28 }}>
      <div>
        <div style={{ fontFamily:'var(--font-display)',fontWeight:800,fontSize:26,color:'var(--text-primary)' }}>Financial Calculators</div>
        <div style={{ color:'var(--text-muted)',fontSize:14,marginTop:4 }}>Plan smarter — run numbers before you invest or borrow</div>
      </div>
      <div className="calc-grid">
        <SIPCalc />
        <LumpSumCalc />
        <LoanCalc />
        <BrokerageCalc />
        <PPFCalc />
        <FDCalc />
      </div>
    </div>
  );
}

function CalcShell({ title, icon, children }) {
  return (
    <div className="calc-card">
      <div style={{ display:'flex',alignItems:'center',gap:10,marginBottom:20 }}>
        <div style={{ width:40,height:40,borderRadius:12,background:'rgba(22,163,74,0.1)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:20 }}>{icon}</div>
        <div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:16,color:'var(--text-primary)' }}>{title}</div>
      </div>
      {children}
    </div>
  );
}
function RangeRow({ label, val, min, max, step, set, fmt }) {
  return (
    <div style={{ marginBottom:16 }}>
      <div className="range-label">
        <span style={{ color:'var(--text-secondary)',fontSize:12 }}>{label}</span>
        <span className="range-val">{fmt(val)}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={val} onChange={e=>set(+e.target.value)} />
    </div>
  );
}
function ResultBox({ rows }) {
  return (
    <div className="calc-result">
      <div className="calc-result-grid">
        {rows.map((r,i)=>(
          <div key={i}>
            <div style={{ fontSize:10,color:'var(--text-muted)',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.05em',marginBottom:4 }}>{r.label}</div>
            <div style={{ fontFamily:'var(--font-mono)',fontSize:r.big?18:14,fontWeight:800,color:r.green?'var(--accent)':r.big?'var(--text-primary)':'var(--text-primary)' }}>{r.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
function SIPCalc() {
  const [amt,setAmt]=useState(5000); const [yr,setYr]=useState(10); const [ret,setRet]=useState(12);
  const m=yr*12; const r=ret/100/12;
  const fv=amt*((Math.pow(1+r,m)-1)/r)*(1+r); const inv=amt*m;
  return (
    <CalcShell title="SIP Calculator" icon="📈">
      <RangeRow label="Monthly SIP (₹)" val={amt} min={500} max={100000} step={500} set={setAmt} fmt={v=>`₹${v.toLocaleString('en-IN')}`} />
      <RangeRow label="Duration" val={yr} min={1} max={30} step={1} set={setYr} fmt={v=>`${v} yrs`} />
      <RangeRow label="Expected Return" val={ret} min={6} max={30} step={0.5} set={setRet} fmt={v=>`${v}%`} />
      <ResultBox rows={[{label:'Invested',value:`₹${inv.toLocaleString('en-IN',{maximumFractionDigits:0})}`},{label:'Est. Gains',value:`₹${(fv-inv).toLocaleString('en-IN',{maximumFractionDigits:0})}`,green:true},{label:'Total Value',value:`₹${fv.toLocaleString('en-IN',{maximumFractionDigits:0})}`,big:true}]} />
    </CalcShell>
  );
}
function LumpSumCalc() {
  const [amt,setAmt]=useState(100000); const [yr,setYr]=useState(5); const [ret,setRet]=useState(12);
  const fv=amt*Math.pow(1+ret/100,yr);
  return (
    <CalcShell title="Lumpsum Calculator" icon="💰">
      <RangeRow label="Investment (₹)" val={amt} min={10000} max={5000000} step={10000} set={setAmt} fmt={v=>`₹${v.toLocaleString('en-IN')}`} />
      <RangeRow label="Duration" val={yr} min={1} max={30} step={1} set={setYr} fmt={v=>`${v} yrs`} />
      <RangeRow label="Expected Return" val={ret} min={4} max={30} step={0.5} set={setRet} fmt={v=>`${v}%`} />
      <ResultBox rows={[{label:'Invested',value:`₹${amt.toLocaleString('en-IN')}`},{label:'Est. Gains',value:`₹${(fv-amt).toLocaleString('en-IN',{maximumFractionDigits:0})}`,green:true},{label:'Total Value',value:`₹${fv.toLocaleString('en-IN',{maximumFractionDigits:0})}`,big:true}]} />
    </CalcShell>
  );
}
function LoanCalc() {
  const [loan,setLoan]=useState(1000000); const [rate,setRate]=useState(8.5); const [yr,setYr]=useState(20);
  const r=rate/100/12; const n=yr*12;
  const emi=loan*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  const total=emi*n;
  return (
    <CalcShell title="Loan EMI Calculator" icon="🏠">
      <RangeRow label="Loan Amount (₹)" val={loan} min={100000} max={10000000} step={100000} set={setLoan} fmt={v=>`₹${v.toLocaleString('en-IN')}`} />
      <RangeRow label="Interest Rate" val={rate} min={5} max={24} step={0.25} set={setRate} fmt={v=>`${v}%`} />
      <RangeRow label="Tenure" val={yr} min={1} max={30} step={1} set={setYr} fmt={v=>`${v} yrs`} />
      <ResultBox rows={[{label:'Monthly EMI',value:`₹${emi.toLocaleString('en-IN',{maximumFractionDigits:0})}`,big:true},{label:'Total Interest',value:`₹${(total-loan).toLocaleString('en-IN',{maximumFractionDigits:0})}`},{label:'Total Payment',value:`₹${total.toLocaleString('en-IN',{maximumFractionDigits:0})}`}]} />
    </CalcShell>
  );
}
function BrokerageCalc() {
  const [qty,setQty]=useState(100); const [buy,setBuy]=useState(1500); const [sell,setSell]=useState(1550);
  const brokBuy=Math.min(buy*qty*0.0005,20); const brokSell=Math.min(sell*qty*0.0005,20);
  const stt=(sell*qty*0.001); const stamp=(buy*qty*0.00015);
  const sebi=(buy+sell)*qty*0.000001; const gst=(brokBuy+brokSell)*0.18;
  const totalCost=brokBuy+brokSell+stt+stamp+sebi+gst;
  const pnl=(sell-buy)*qty-totalCost;
  return (
    <CalcShell title="Brokerage Calculator" icon="🧮">
      <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:10,marginBottom:16 }}>
        {[{label:'Qty',val:qty,set:setQty},{label:'Buy Price',val:buy,set:setBuy},{label:'Sell Price',val:sell,set:setSell}].map((f,i)=>(
          <div key={i}>
            <label className="form-label">{f.label}</label>
            <input type="number" className="form-input" value={f.val} onChange={e=>f.set(+e.target.value)} style={{ padding:'8px 10px',fontSize:13 }} />
          </div>
        ))}
      </div>
      <div className="calc-result">
        {[{l:'Brokerage',v:`₹${(brokBuy+brokSell).toFixed(2)}`},{l:'STT',v:`₹${stt.toFixed(2)}`},{l:'Total Charges',v:`₹${totalCost.toFixed(2)}`}].map((r,i)=>(
          <div key={i} style={{ display:'flex',justifyContent:'space-between',padding:'6px 0',borderBottom:i<2?'1px solid rgba(22,163,74,0.15)':'none' }}>
            <span style={{ fontSize:12,color:'var(--text-muted)' }}>{r.l}</span>
            <span style={{ fontSize:12,fontFamily:'var(--font-mono)',fontWeight:700,color:'var(--text-primary)' }}>{r.v}</span>
          </div>
        ))}
        <div style={{ display:'flex',justifyContent:'space-between',marginTop:10 }}>
          <span style={{ fontWeight:700,color:'var(--text-primary)',fontSize:13 }}>Net P&L</span>
          <span style={{ fontFamily:'var(--font-mono)',fontWeight:800,fontSize:16,color:pnl>=0?'var(--accent)':'var(--red)' }}>{pnl>=0?'+':''}₹{pnl.toFixed(2)}</span>
        </div>
      </div>
    </CalcShell>
  );
}
function PPFCalc() {
  const [amt,setAmt]=useState(150000); const [yr,setYr]=useState(15);
  const rate=7.1/100; let bal=0;
  for(let i=0;i<yr;i++) bal=(bal+amt)*(1+rate);
  return (
    <CalcShell title="PPF Calculator" icon="🏛️">
      <RangeRow label="Yearly Investment (₹)" val={amt} min={500} max={150000} step={5000} set={setAmt} fmt={v=>`₹${v.toLocaleString('en-IN')}`} />
      <RangeRow label="Duration" val={yr} min={15} max={50} step={5} set={setYr} fmt={v=>`${v} yrs`} />
      <div style={{ background:'rgba(22,163,74,0.06)',borderRadius:8,padding:'10px 12px',marginBottom:16,fontSize:12,color:'var(--text-muted)' }}>
        Current PPF rate: <strong style={{ color:'var(--accent)' }}>7.1% p.a.</strong> (Government guaranteed, tax-free)
      </div>
      <ResultBox rows={[{label:'Total Invested',value:`₹${(amt*yr).toLocaleString('en-IN',{maximumFractionDigits:0})}`},{label:'Interest Earned',value:`₹${(bal-amt*yr).toLocaleString('en-IN',{maximumFractionDigits:0})}`,green:true},{label:'Maturity Value',value:`₹${bal.toLocaleString('en-IN',{maximumFractionDigits:0})}`,big:true}]} />
    </CalcShell>
  );
}
function FDCalc() {
  const [prin,setPrin]=useState(100000); const [rate,setRate]=useState(7); const [yr,setYr]=useState(3); const [freq,setFreq]=useState(4);
  const n=freq*yr; const r=rate/100/freq;
  const mat=prin*Math.pow(1+r,n);
  return (
    <CalcShell title="FD Calculator" icon="🏦">
      <RangeRow label="Principal (₹)" val={prin} min={10000} max={5000000} step={10000} set={setPrin} fmt={v=>`₹${v.toLocaleString('en-IN')}`} />
      <RangeRow label="Interest Rate" val={rate} min={4} max={10} step={0.25} set={setRate} fmt={v=>`${v}%`} />
      <RangeRow label="Tenure" val={yr} min={1} max={10} step={0.5} set={setYr} fmt={v=>`${v} yrs`} />
      <div style={{ display:'flex',gap:8,marginBottom:16,flexWrap:'wrap' }}>
        {[{l:'Monthly',v:12},{l:'Quarterly',v:4},{l:'Yearly',v:1}].map(f=>(
          <button key={f.v} onClick={()=>setFreq(f.v)} style={{ padding:'5px 12px',borderRadius:8,border:`1px solid ${freq===f.v?'var(--accent)':'var(--border)'}`,background:freq===f.v?'rgba(22,163,74,0.08)':'transparent',color:freq===f.v?'var(--accent)':'var(--text-muted)',fontSize:11,fontWeight:600,cursor:'pointer',fontFamily:'var(--font-body)' }}>{f.l}</button>
        ))}
      </div>
      <ResultBox rows={[{label:'Principal',value:`₹${prin.toLocaleString('en-IN')}`},{label:'Interest',value:`₹${(mat-prin).toLocaleString('en-IN',{maximumFractionDigits:0})}`,green:true},{label:'Maturity',value:`₹${mat.toLocaleString('en-IN',{maximumFractionDigits:0})}`,big:true}]} />
    </CalcShell>
  );
}

/* ════ DASHBOARD ════════════════════════════════════════════════ */
function DashboardView() {
  const [chartRange,setChartRange]=useState('1D');
  const ti=PORTFOLIO.reduce((a,b)=>a+b.invested,0);
  const tc=PORTFOLIO.reduce((a,b)=>a+b.current,0);
  const tp=tc-ti;
  return (
    <div className="dashboard-grid">
      <div className="dashboard-main">
        <div className="portfolio-header-card">
          <div style={{ position:'absolute',top:-40,right:-40,width:160,height:160,borderRadius:'50%',background:'rgba(255,255,255,0.05)',pointerEvents:'none' }}/>
          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start' }}>
            <div>
              <div style={{ fontSize:11,color:'rgba(255,255,255,0.6)',fontWeight:700,letterSpacing:'0.08em',textTransform:'uppercase' }}>Total Portfolio Value</div>
              <div className="portfolio-value">₹{tc.toLocaleString('en-IN')}</div>
              <div className="portfolio-meta">
                <span style={{ color:'rgba(255,255,255,0.65)',fontSize:13 }}>Invested ₹{ti.toLocaleString('en-IN')}</span>
                <span style={{ color:'#86EFAC',display:'flex',alignItems:'center',gap:4,fontSize:15,fontWeight:700 }}>
                  <ArrowUpRight size={17}/>+₹{tp.toLocaleString('en-IN')} ({((tp/ti)*100).toFixed(2)}%)
                </span>
              </div>
            </div>
            <div className="range-btns">
              {['1D','1W','1M','3M','1Y'].map(r=>(
                <button key={r} onClick={()=>setChartRange(r)} style={{ padding:'6px 10px',borderRadius:8,border:'1px solid rgba(255,255,255,0.2)',background:chartRange===r?'rgba(255,255,255,0.2)':'transparent',color:chartRange===r?'#fff':'rgba(255,255,255,0.6)',fontFamily:'var(--font-body)',fontSize:11,fontWeight:600,cursor:'pointer',transition:'all 0.15s' }}>{r}</button>
              ))}
            </div>
          </div>
        </div>
        {/* Chart */}
        <div className="card" style={{ padding:'20px 20px 8px' }}>
          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16 }}>
            <div>
              <div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:16,color:'var(--text-primary)' }}>NIFTY 50</div>
              <div style={{ fontSize:12,color:'var(--text-muted)' }}>Live · {chartRange}</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontFamily:'var(--font-mono)',fontSize:20,fontWeight:700,color:'var(--text-primary)' }}>25,124.00</div>
              <div className="up" style={{ fontSize:13,fontWeight:600 }}>+98.45 (+0.39%)</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={CHART_DATA} margin={{top:5,right:5,left:-20,bottom:0}}>
              <defs>
                <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#16A34A" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#16A34A" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="time" tick={{fill:'var(--text-muted)',fontSize:11,fontFamily:'var(--font-mono)'}} axisLine={false} tickLine={false}/>
              <YAxis domain={['auto','auto']} tick={{fill:'var(--text-muted)',fontSize:11,fontFamily:'var(--font-mono)'}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{background:'white',border:'1px solid var(--border)',borderRadius:8,fontFamily:'var(--font-mono)',fontSize:12,boxShadow:'var(--shadow-md)'}} itemStyle={{color:'var(--accent)'}} labelStyle={{color:'var(--text-muted)'}}/>
              <Area type="monotone" dataKey="price" stroke="#16A34A" strokeWidth={2.5} fill="url(#aGrad)" dot={false} activeDot={{r:4,fill:'#16A34A',stroke:'white',strokeWidth:2}}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <StockWatchlist />
      </div>
      <div className="dashboard-aside">
        <QuickTradeWidget />
        <AISignalCard compact />
        <NewsWidget />
      </div>
    </div>
  );
}

/* ════ WATCHLIST ════════════════════════════════════════════════ */
function StockWatchlist() {
  const [sortBy,setSortBy]=useState('change');
  const sorted=[...STOCKS].sort((a,b)=>sortBy==='change'?Math.abs(b.changeP)-Math.abs(a.changeP):b.price-a.price);
  return (
    <div className="card" style={{ overflow:'hidden' }}>
      <div style={{ padding:'14px 20px',display:'flex',justifyContent:'space-between',alignItems:'center',borderBottom:'1px solid var(--bg-2)' }}>
        <div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:15,color:'var(--text-primary)' }}>Watchlist</div>
        <div style={{ display:'flex',gap:6 }}>
          {['change','price'].map(s=>(
            <button key={s} onClick={()=>setSortBy(s)} style={{ padding:'4px 10px',borderRadius:6,fontSize:11,fontWeight:700,cursor:'pointer',border:'1px solid var(--border)',background:sortBy===s?'rgba(22,163,74,0.1)':'transparent',color:sortBy===s?'var(--accent)':'var(--text-muted)',fontFamily:'var(--font-body)' }}>
              Sort by {s}
            </button>
          ))}
        </div>
      </div>
      <div className="table-wrap" style={{ maxHeight:300 }}>
        <table style={{ width:'100%',borderCollapse:'collapse' }}>
          <thead>
            <tr style={{ borderBottom:'1px solid var(--bg-2)' }}>
              {['Symbol','Price','Change','Volume','Trend'].map(h=>(
                <th key={h} style={{ padding:'10px 20px',textAlign:h==='Price'||h==='Change'||h==='Trend'?'right':'left',fontSize:10,color:'var(--text-muted)',fontWeight:700,letterSpacing:'0.06em',textTransform:'uppercase',background:'var(--bg-2)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map(stock=>(
              <tr key={stock.id} className="watchlist-row">
                <td style={{ padding:'12px 20px' }}>
                  <div style={{ fontFamily:'var(--font-mono)',fontWeight:700,fontSize:13,color:'var(--text-primary)' }}>{stock.symbol}</div>
                  <div style={{ fontSize:11,color:'var(--text-muted)' }}>{stock.sector}</div>
                </td>
                <td style={{ padding:'12px 20px',textAlign:'right',fontFamily:'var(--font-mono)',fontWeight:700,fontSize:14,color:'var(--text-primary)' }}>₹{stock.price.toLocaleString('en-IN')}</td>
                <td style={{ padding:'12px 20px',textAlign:'right' }}>
                  <div className={stock.change>0?'up':'down'} style={{ fontFamily:'var(--font-mono)',fontWeight:700,fontSize:12,display:'flex',alignItems:'center',justifyContent:'flex-end',gap:3 }}>
                    {stock.change>0?<ArrowUpRight size={13}/>:<ArrowDownRight size={13}/>}{stock.change>0?'+':''}{stock.changeP.toFixed(2)}%
                  </div>
                  <div style={{ fontSize:11,color:'var(--text-muted)' }}>{stock.change>0?'+':''}₹{Math.abs(stock.change).toFixed(2)}</div>
                </td>
                <td style={{ padding:'12px 20px',textAlign:'right',fontSize:12,color:'var(--text-muted)' }}>{stock.volume}</td>
                <td style={{ padding:'12px 20px',textAlign:'right' }}><Sparkline data={stock.sparkline} up={stock.change>0}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ════ QUICK TRADE ══════════════════════════════════════════════ */
function QuickTradeWidget() {
  const [tab,setTab]=useState('BUY'); const [orderType,setOrderType]=useState('Market');
  const [stock,setStock]=useState('RELIANCE'); const [qty,setQty]=useState(1);
  const price=STOCKS.find(s=>s.symbol===stock)?.price||0;
  const isBuy=tab==='BUY';
  return (
    <div className="card" style={{ overflow:'hidden' }}>
      <div style={{ display:'flex' }}>
        {['BUY','SELL'].map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{ flex:1,padding:14,border:'none',cursor:'pointer',fontWeight:700,fontSize:14,fontFamily:'var(--font-body)',letterSpacing:'0.05em',background:tab===t?(t==='BUY'?'rgba(22,163,74,0.08)':'rgba(220,38,38,0.06)'):'var(--bg-2)',color:tab===t?(t==='BUY'?'var(--accent)':'var(--red)'):'var(--text-muted)',borderBottom:tab===t?`2.5px solid ${t==='BUY'?'var(--accent)':'var(--red)'}`:'2.5px solid transparent',transition:'all 0.2s' }}>{t}</button>
        ))}
      </div>
      <div style={{ padding:18,display:'flex',flexDirection:'column',gap:13 }}>
        <div><label className="form-label">Stock</label>
          <select value={stock} onChange={e=>setStock(e.target.value)} className="form-input" style={{ cursor:'pointer' }}>
            {STOCKS.map(s=><option key={s.symbol} value={s.symbol}>{s.symbol} — ₹{s.price.toLocaleString('en-IN')}</option>)}
          </select>
        </div>
        <div><label className="form-label">Order Type</label>
          <div style={{ display:'flex',gap:6 }}>
            {['Market','Limit','SL-M'].map(t=>(
              <button key={t} onClick={()=>setOrderType(t)} style={{ flex:1,padding:'8px',borderRadius:8,cursor:'pointer',border:`1.5px solid ${orderType===t?'var(--accent)':'var(--border)'}`,fontSize:12,fontWeight:700,background:orderType===t?'rgba(22,163,74,0.08)':'transparent',color:orderType===t?'var(--accent)':'var(--text-muted)',fontFamily:'var(--font-body)',transition:'all 0.15s' }}>{t}</button>
            ))}
          </div>
        </div>
        <div><label className="form-label">Quantity</label>
          <div className="qty-row">
            <button className="qty-btn" onClick={()=>setQty(Math.max(1,qty-1))}>−</button>
            <input type="number" value={qty} onChange={e=>setQty(Math.max(1,+e.target.value))} className="form-input" style={{ textAlign:'center',fontFamily:'var(--font-mono)',fontWeight:700,fontSize:15 }}/>
            <button className="qty-btn" onClick={()=>setQty(qty+1)}>+</button>
          </div>
        </div>
        <div style={{ background:'var(--bg-2)',borderRadius:10,padding:'11px 14px',display:'flex',justifyContent:'space-between',border:'1px solid var(--border)' }}>
          <div style={{ fontSize:12,color:'var(--text-muted)' }}>Estimated Value</div>
          <div style={{ fontFamily:'var(--font-mono)',fontWeight:800,fontSize:15,color:isBuy?'var(--accent)':'var(--red)' }}>₹{(price*qty).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})}</div>
        </div>
        <button style={{ padding:13,borderRadius:10,border:'none',cursor:'pointer',fontWeight:700,fontSize:15,fontFamily:'var(--font-body)',background:isBuy?'linear-gradient(135deg,#14532D,#16A34A)':'linear-gradient(135deg,#B91C1C,#DC2626)',color:'#fff',transition:'all 0.2s',boxShadow:isBuy?'0 4px 14px rgba(22,163,74,0.3)':'0 4px 14px rgba(220,38,38,0.25)' }}>{tab} {stock}</button>
      </div>
    </div>
  );
}

/* ════ AI SIGNAL ════════════════════════════════════════════════ */
function AISignalCard({ compact }) {
  return (
    <div className="card" style={{ overflow:'hidden' }}>
      <div style={{ padding:'13px 18px',borderBottom:'1px solid var(--bg-2)',display:'flex',alignItems:'center',gap:8 }}>
        <div style={{ width:28,height:28,borderRadius:8,background:'rgba(22,163,74,0.1)',display:'flex',alignItems:'center',justifyContent:'center' }}><Brain size={14} color="var(--accent)"/></div>
        <div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:14,color:'var(--text-primary)' }}>AI Signals</div>
        <span style={{ marginLeft:'auto',fontSize:10,color:'var(--accent)',fontWeight:700,background:'rgba(22,163,74,0.1)',padding:'3px 8px',borderRadius:20 }}>LIVE</span>
      </div>
      <div>
        {AI_SIGNALS.slice(0,compact?3:4).map((sig,i)=>(
          <div key={i} style={{ padding:'10px 16px',display:'flex',alignItems:'center',gap:12,borderBottom:'1px solid var(--bg-2)' }}>
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:'var(--font-mono)',fontWeight:700,fontSize:13,color:'var(--text-primary)' }}>{sig.symbol}</div>
              <div style={{ fontSize:10,color:'var(--text-muted)',marginTop:2,lineHeight:1.4 }}>{sig.reason}</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <span className={`tag tag-${sig.signal.toLowerCase()}`}>{sig.signal}</span>
              <div style={{ fontSize:10,color:'var(--text-muted)',marginTop:4 }}>{sig.confidence}% conf.</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════ NEWS WIDGET ══════════════════════════════════════════════ */
function NewsWidget() {
  return (
    <div className="card" style={{ overflow:'hidden' }}>
      <div style={{ padding:'13px 18px',borderBottom:'1px solid var(--bg-2)',display:'flex',alignItems:'center',gap:8 }}>
        <Newspaper size={15} color="var(--text-muted)"/>
        <div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:14,color:'var(--text-primary)' }}>Market News</div>
      </div>
      {NEWS.map(n=>(
        <div key={n.id} style={{ padding:'11px 16px',borderBottom:'1px solid var(--bg-2)',cursor:'pointer',transition:'background 0.1s' }}
          onMouseEnter={e=>e.currentTarget.style.background='var(--bg-2)'}
          onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
          <div style={{ display:'flex',gap:8,alignItems:'flex-start' }}>
            <div style={{ width:6,height:6,borderRadius:'50%',marginTop:6,flexShrink:0,background:n.impact==='positive'?'var(--accent)':n.impact==='negative'?'var(--red)':'var(--amber)' }}/>
            <div>
              <div style={{ fontSize:12,fontWeight:500,lineHeight:1.5,color:'var(--text-primary)' }}>{n.headline}</div>
              <div style={{ display:'flex',gap:8,marginTop:4 }}>
                <span style={{ fontSize:10,color:'var(--accent)',fontWeight:700 }}>{n.tag}</span>
                <span style={{ fontSize:10,color:'var(--text-muted)' }}>{n.time}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ════ MARKETS ══════════════════════════════════════════════════ */
function MarketsView() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedSector, setSelectedSector] = useState(null);
  const [chartStock, setChartStock] = useState(STOCKS[0]);
  const tabs = ['overview','heatmap','stocks','sectors'];

  return (
    <div style={{ background:'#F9FAFB', minHeight:'calc(100vh - 104px)' }}>

      {/* ── PAGE HEADER ── */}
      <div style={{ background:'white', borderBottom:'1px solid #E5E7EB', padding:'20px 28px 0' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
          <div>
            <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:22, color:'#0D2016' }}>Markets</div>
            <div style={{ fontSize:12, color:'#9CA3AF', marginTop:2 }}>Live data · NSE + BSE · Last updated just now</div>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span style={{ width:8, height:8, borderRadius:'50%', background:'#22C55E', display:'inline-block', animation:'pulse 2s infinite' }}/>
            <span style={{ fontSize:12, color:'#16A34A', fontWeight:700 }}>Market Open</span>
            <span style={{ fontSize:11, color:'#9CA3AF', marginLeft:4 }}>09:15 – 15:30 IST</span>
          </div>
        </div>

        {/* Index cards row */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:12, marginBottom:20 }}>
          {INDICES.map((idx,i)=>(
            <div key={i} style={{ background:idx.up?'#F0FDF4':'#FEF2F2', border:`1.5px solid ${idx.up?'#BBF7D0':'#FECACA'}`, borderRadius:12, padding:'13px 16px', cursor:'pointer', transition:'all 0.2s' }}
              onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow=`0 4px 14px ${idx.up?'rgba(22,163,74,0.15)':'rgba(220,38,38,0.12)'}`;}}
              onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='none';}}>
              <div style={{ fontSize:10, color:'#9CA3AF', fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase' }}>{idx.name}</div>
              <div style={{ fontFamily:'var(--font-mono)', fontWeight:800, fontSize:18, color:'#0D2016', marginTop:5 }}>{idx.value}</div>
              <div style={{ display:'flex', alignItems:'center', gap:4, marginTop:3 }}>
                {idx.up ? <ArrowUpRight size={13} color="#16A34A"/> : <ArrowDownRight size={13} color="#DC2626"/>}
                <span style={{ fontSize:12, fontWeight:700, color:idx.up?'#16A34A':'#DC2626' }}>{idx.change}</span>
                <span style={{ fontSize:11, color:idx.up?'#16A34A':'#DC2626', opacity:0.8 }}>({idx.changeP})</span>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display:'flex', gap:0, borderTop:'1px solid #F3F4F6' }}>
          {[{id:'overview',label:'Overview'},{id:'heatmap',label:'Heatmap'},{id:'stocks',label:'All Stocks'},{id:'sectors',label:'Sectors'}].map(tab=>(
            <button key={tab.id} onClick={()=>setActiveTab(tab.id)} style={{ padding:'12px 22px', border:'none', background:'transparent', fontFamily:'var(--font-body)', fontSize:13, fontWeight:activeTab===tab.id?700:500, color:activeTab===tab.id?'#16A34A':'#6B7280', borderBottom:activeTab===tab.id?'2.5px solid #16A34A':'2.5px solid transparent', cursor:'pointer', transition:'all 0.15s', marginBottom:-1 }}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── TAB CONTENT ── */}
      <div style={{ padding:'24px 28px' }}>

        {/* ══ OVERVIEW TAB ══ */}
        {activeTab==='overview' && (
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>

            {/* Top row: Chart + Gainers/Losers */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 380px', gap:20 }}>

              {/* Chart panel */}
              <div style={{ background:'white', borderRadius:16, border:'1px solid #E5E7EB', padding:'20px 24px', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:16 }}>
                  <div>
                    <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                      <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:18, color:'#0D2016' }}>NIFTY 50</div>
                      <span style={{ fontSize:11, padding:'3px 8px', borderRadius:20, background:'#F0FDF4', color:'#16A34A', fontWeight:700 }}>NSE</span>
                    </div>
                    <div style={{ display:'flex', alignItems:'baseline', gap:10, marginTop:6 }}>
                      <span style={{ fontFamily:'var(--font-mono)', fontSize:28, fontWeight:800, color:'#0D2016' }}>25,124.00</span>
                      <span style={{ display:'flex', alignItems:'center', gap:3, fontSize:14, fontWeight:700, color:'#16A34A' }}>
                        <ArrowUpRight size={16}/> +98.45 (+0.39%)
                      </span>
                    </div>
                    <div style={{ fontSize:11, color:'#9CA3AF', marginTop:4 }}>
                      Open: 25,025 · High: 25,187 · Low: 24,998 · Prev Close: 25,025
                    </div>
                  </div>
                  <div style={{ display:'flex', gap:6 }}>
                    {['1D','1W','1M','3M','1Y'].map(r=>(
                      <button key={r} style={{ padding:'5px 10px', borderRadius:8, border:'1px solid #E5E7EB', background:r==='1D'?'#16A34A':'white', color:r==='1D'?'#fff':'#6B7280', fontSize:11, fontWeight:700, cursor:'pointer', fontFamily:'var(--font-body)', transition:'all 0.15s' }}>{r}</button>
                    ))}
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={CHART_DATA} margin={{top:5,right:5,left:-25,bottom:0}}>
                    <defs>
                      <linearGradient id="mktGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#16A34A" stopOpacity={0.18}/>
                        <stop offset="100%" stopColor="#16A34A" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false}/>
                    <XAxis dataKey="time" tick={{fill:'#9CA3AF',fontSize:11,fontFamily:'var(--font-mono)'}} axisLine={false} tickLine={false}/>
                    <YAxis domain={['auto','auto']} tick={{fill:'#9CA3AF',fontSize:11,fontFamily:'var(--font-mono)'}} axisLine={false} tickLine={false}/>
                    <Tooltip contentStyle={{background:'white',border:'1px solid #E5E7EB',borderRadius:10,fontFamily:'var(--font-mono)',fontSize:12,boxShadow:'0 8px 24px rgba(0,0,0,0.1)'}} itemStyle={{color:'#16A34A'}} labelStyle={{color:'#6B7280'}}/>
                    <Area type="monotone" dataKey="price" stroke="#16A34A" strokeWidth={2.5} fill="url(#mktGrad)" dot={false} activeDot={{r:5,fill:'#16A34A',stroke:'white',strokeWidth:2}}/>
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Gainers & Losers stacked */}
              <div style={{ display:'flex', flexDirection:'column', gap:16 }}>

                {/* Top Gainers */}
                <div style={{ background:'white', borderRadius:16, border:'1px solid #E5E7EB', overflow:'hidden', boxShadow:'0 1px 4px rgba(0,0,0,0.04)', flex:1 }}>
                  <div style={{ padding:'14px 18px', borderBottom:'1px solid #F3F4F6', display:'flex', alignItems:'center', gap:8 }}>
                    <div style={{ width:8, height:8, borderRadius:'50%', background:'#16A34A' }}/>
                    <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:14, color:'#0D2016' }}>Top Gainers</span>
                  </div>
                  {TOP_GAINERS.map((s,i)=>(
                    <div key={i} style={{ padding:'10px 18px', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:i<4?'1px solid #F9FAFB':'none', cursor:'pointer', transition:'background 0.1s' }}
                      onMouseEnter={e=>e.currentTarget.style.background='#F9FAFB'}
                      onMouseLeave={e=>e.currentTarget.style.background='white'}>
                      <div>
                        <div style={{ fontFamily:'var(--font-mono)', fontWeight:700, fontSize:13, color:'#0D2016' }}>{s.symbol}</div>
                        <div style={{ fontSize:10, color:'#9CA3AF', marginTop:1 }}>{s.name}</div>
                      </div>
                      <div style={{ textAlign:'right' }}>
                        <div style={{ fontFamily:'var(--font-mono)', fontWeight:700, fontSize:13, color:'#0D2016' }}>₹{s.price.toLocaleString('en-IN')}</div>
                        <div style={{ fontSize:11, fontWeight:700, color:'#16A34A', display:'flex', alignItems:'center', justifyContent:'flex-end', gap:2, marginTop:1 }}>
                          <ArrowUpRight size={11}/> +{s.changeP.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Top Losers */}
                <div style={{ background:'white', borderRadius:16, border:'1px solid #E5E7EB', overflow:'hidden', boxShadow:'0 1px 4px rgba(0,0,0,0.04)', flex:1 }}>
                  <div style={{ padding:'14px 18px', borderBottom:'1px solid #F3F4F6', display:'flex', alignItems:'center', gap:8 }}>
                    <div style={{ width:8, height:8, borderRadius:'50%', background:'#DC2626' }}/>
                    <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:14, color:'#0D2016' }}>Top Losers</span>
                  </div>
                  {TOP_LOSERS.map((s,i)=>(
                    <div key={i} style={{ padding:'10px 18px', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:i<4?'1px solid #F9FAFB':'none', cursor:'pointer', transition:'background 0.1s' }}
                      onMouseEnter={e=>e.currentTarget.style.background='#FFF7F7'}
                      onMouseLeave={e=>e.currentTarget.style.background='white'}>
                      <div>
                        <div style={{ fontFamily:'var(--font-mono)', fontWeight:700, fontSize:13, color:'#0D2016' }}>{s.symbol}</div>
                        <div style={{ fontSize:10, color:'#9CA3AF', marginTop:1 }}>{s.name}</div>
                      </div>
                      <div style={{ textAlign:'right' }}>
                        <div style={{ fontFamily:'var(--font-mono)', fontWeight:700, fontSize:13, color:'#0D2016' }}>₹{s.price.toLocaleString('en-IN')}</div>
                        <div style={{ fontSize:11, fontWeight:700, color:'#DC2626', display:'flex', alignItems:'center', justifyContent:'flex-end', gap:2, marginTop:1 }}>
                          <ArrowDownRight size={11}/> {s.changeP.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom row: Market Stats + Watchlist preview */}
            <div style={{ display:'grid', gridTemplateColumns:'240px 1fr', gap:20 }}>

              {/* Market stats sidebar */}
              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                {[
                  {label:'Advances', value:'1,247', color:'#16A34A', pct:64},
                  {label:'Declines', value:'692', color:'#DC2626', pct:36},
                  {label:'Unchanged', value:'48', color:'#9CA3AF', pct:2},
                ].map((s,i)=>(
                  <div key={i} style={{ background:'white', borderRadius:12, border:'1px solid #E5E7EB', padding:'14px 16px' }}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
                      <span style={{ fontSize:12, color:'#6B7280', fontWeight:600 }}>{s.label}</span>
                      <span style={{ fontFamily:'var(--font-mono)', fontWeight:800, fontSize:14, color:s.color }}>{s.value}</span>
                    </div>
                    <div style={{ height:4, background:'#F3F4F6', borderRadius:4, overflow:'hidden' }}>
                      <div style={{ height:'100%', width:`${s.pct}%`, background:s.color, borderRadius:4 }}/>
                    </div>
                  </div>
                ))}
                <div style={{ background:'white', borderRadius:12, border:'1px solid #E5E7EB', padding:'14px 16px' }}>
                  {[{l:'FII Flow',v:'+₹3,214 Cr',up:true},{l:'DII Flow',v:'-₹812 Cr',up:false},{l:'Total Volume',v:'₹1.2L Cr',up:true},{l:'India VIX',v:'13.42 ▼',up:false}].map((s,i)=>(
                    <div key={i} style={{ display:'flex', justifyContent:'space-between', padding:'6px 0', borderBottom:i<3?'1px solid #F9FAFB':'none' }}>
                      <span style={{ fontSize:11, color:'#9CA3AF', fontWeight:600 }}>{s.l}</span>
                      <span style={{ fontSize:11, fontFamily:'var(--font-mono)', fontWeight:700, color:s.up?'#16A34A':'#DC2626' }}>{s.v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Watchlist preview */}
              <div style={{ background:'white', borderRadius:16, border:'1px solid #E5E7EB', overflow:'hidden', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
                <div style={{ padding:'14px 20px', borderBottom:'1px solid #F3F4F6', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:14, color:'#0D2016' }}>Watchlist</span>
                  <button onClick={()=>setActiveTab('stocks')} style={{ fontSize:12, color:'#16A34A', fontWeight:600, background:'none', border:'none', cursor:'pointer' }}>View all →</button>
                </div>
                <div className="table-wrap">
                  <table style={{ width:'100%', borderCollapse:'collapse', minWidth:'auto' }}>
                    <thead>
                      <tr style={{ background:'#F9FAFB' }}>
                        {['Symbol','LTP','Change','52W High','52W Low','Vol'].map(h=>(
                          <th key={h} style={{ padding:'9px 16px', textAlign:h==='Symbol'?'left':'right', fontSize:10, color:'#9CA3AF', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.05em' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {STOCKS.map((s,i)=>(
                        <tr key={i} style={{ borderBottom:'1px solid #F9FAFB', cursor:'pointer', transition:'background 0.1s' }}
                          onMouseEnter={e=>e.currentTarget.style.background='#F9FAFB'}
                          onMouseLeave={e=>e.currentTarget.style.background='white'}>
                          <td style={{ padding:'11px 16px' }}>
                            <div style={{ fontFamily:'var(--font-mono)', fontWeight:700, fontSize:13, color:'#0D2016' }}>{s.symbol}</div>
                            <div style={{ fontSize:10, color:'#9CA3AF', marginTop:1 }}>{s.sector}</div>
                          </td>
                          <td style={{ padding:'11px 16px', textAlign:'right', fontFamily:'var(--font-mono)', fontWeight:700, fontSize:13, color:'#0D2016' }}>₹{s.price.toLocaleString('en-IN')}</td>
                          <td style={{ padding:'11px 16px', textAlign:'right' }}>
                            <span style={{ display:'inline-flex', alignItems:'center', gap:2, padding:'3px 8px', borderRadius:20, fontSize:11, fontWeight:700, fontFamily:'var(--font-mono)', background:s.change>0?'#F0FDF4':'#FEF2F2', color:s.change>0?'#16A34A':'#DC2626' }}>
                              {s.change>0?<ArrowUpRight size={10}/>:<ArrowDownRight size={10}/>}
                              {s.change>0?'+':''}{s.changeP.toFixed(2)}%
                            </span>
                          </td>
                          <td style={{ padding:'11px 16px', textAlign:'right', fontFamily:'var(--font-mono)', fontSize:12, color:'#6B7280' }}>₹{(s.price*1.18).toLocaleString('en-IN',{maximumFractionDigits:0})}</td>
                          <td style={{ padding:'11px 16px', textAlign:'right', fontFamily:'var(--font-mono)', fontSize:12, color:'#6B7280' }}>₹{(s.price*0.74).toLocaleString('en-IN',{maximumFractionDigits:0})}</td>
                          <td style={{ padding:'11px 16px', textAlign:'right', fontSize:11, color:'#9CA3AF' }}>{s.volume}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══ HEATMAP TAB ══ */}
        {activeTab==='heatmap' && (
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
            <div style={{ background:'white', borderRadius:16, border:'1px solid #E5E7EB', padding:'22px 24px', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:6 }}>
                <div>
                  <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:18, color:'#0D2016' }}>NIFTY 50 — Market Heatmap</div>
                  <div style={{ fontSize:12, color:'#9CA3AF', marginTop:4 }}>Block size = market cap weight · Color intensity = magnitude of % move today</div>
                </div>
                {/* Legend */}
                <div style={{ display:'flex', alignItems:'center', gap:16 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                    {[-3,-2,-1,0,1,2,3].map(v=>(
                      <div key={v} style={{ width:24, height:24, borderRadius:6, background:v>0?`rgba(22,163,74,${0.12+Math.abs(v)*0.18})`:v<0?`rgba(220,38,38,${0.12+Math.abs(v)*0.15})`:'#F3F4F6', border:'1px solid rgba(0,0,0,0.06)' }}/>
                    ))}
                  </div>
                  <div style={{ fontSize:11, color:'#9CA3AF' }}>−3% ← → +3%</div>
                </div>
              </div>

              {/* Heatmap proper — treemap style using flex-wrap with proper sizing */}
              <div style={{ marginTop:20, background:'#F9FAFB', borderRadius:12, padding:12, minHeight:400, display:'flex', flexWrap:'wrap', gap:4, alignContent:'flex-start' }}>
                {[...HEATMAP_DATA].sort((a,b)=>b.weight-a.weight).map((item,i)=>{
                  const intensity=Math.min(Math.abs(item.change)/3,1);
                  const isUp=item.change>0;
                  const bg=isUp?`rgba(22,163,74,${0.1+intensity*0.55})`:`rgba(220,38,38,${0.1+intensity*0.45})`;
                  const border=isUp?`rgba(22,163,74,${0.2+intensity*0.3})`:`rgba(220,38,38,${0.2+intensity*0.3})`;
                  const textColor=isUp?'#14532D':'#7F1D1D';
                  const w=Math.max(72, item.weight*18);
                  const h=Math.max(72, item.weight*15);
                  return (
                    <div key={i} style={{
                      width:w, height:h, background:bg, borderRadius:10,
                      border:`1.5px solid ${border}`,
                      display:'flex', flexDirection:'column',
                      alignItems:'center', justifyContent:'center',
                      cursor:'pointer', transition:'all 0.22s',
                      position:'relative', overflow:'hidden',
                      flexShrink:0
                    }}
                      onMouseEnter={e=>{e.currentTarget.style.transform='scale(1.06)';e.currentTarget.style.zIndex='10';e.currentTarget.style.boxShadow=`0 8px 20px ${isUp?'rgba(22,163,74,0.25)':'rgba(220,38,38,0.2)'}`;}}
                      onMouseLeave={e=>{e.currentTarget.style.transform='scale(1)';e.currentTarget.style.zIndex='1';e.currentTarget.style.boxShadow='none';}}>
                      <div style={{ fontSize:Math.max(10,w/7), fontWeight:800, fontFamily:'var(--font-mono)', color:textColor, textAlign:'center', lineHeight:1.2 }}>{item.symbol}</div>
                      <div style={{ fontSize:Math.max(9,w/8.5), fontWeight:700, color:textColor, opacity:0.9, marginTop:2 }}>{item.change>0?'+':''}{item.change}%</div>
                      <div style={{ fontSize:Math.max(8,w/11), color:textColor, opacity:0.55, marginTop:1 }}>{item.weight}%</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sector heatmap below */}
            <div style={{ background:'white', borderRadius:16, border:'1px solid #E5E7EB', padding:'22px 24px', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
              <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:16, color:'#0D2016', marginBottom:16 }}>Sector Performance</div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12 }}>
                {SECTOR_DATA.map((sec,i)=>{
                  const isUp=sec.change>0;
                  return (
                    <div key={i} style={{ background:isUp?'rgba(22,163,74,0.06)':'rgba(220,38,38,0.05)', border:`1.5px solid ${isUp?'rgba(22,163,74,0.2)':'rgba(220,38,38,0.15)'}`, borderRadius:12, padding:'14px 16px', cursor:'pointer', transition:'all 0.2s' }}
                      onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow=`0 6px 16px ${isUp?'rgba(22,163,74,0.12)':'rgba(220,38,38,0.1)'}`;}}
                      onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='none';}}>
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
                        <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:15, color:'#0D2016' }}>{sec.sector}</div>
                        <span style={{ fontSize:13, fontWeight:800, color:isUp?'#16A34A':'#DC2626', fontFamily:'var(--font-mono)' }}>{isUp?'+':''}{sec.change}%</span>
                      </div>
                      <div style={{ fontSize:11, color:'#9CA3AF', marginBottom:10 }}>Mkt Cap: ₹{sec.marketCap}L Cr</div>
                      <div style={{ display:'flex', flexWrap:'wrap', gap:4 }}>
                        {sec.stocks.slice(0,3).map(st=>(
                          <span key={st} style={{ fontSize:9, padding:'2px 6px', borderRadius:6, background:'rgba(0,0,0,0.04)', color:'#6B7280', fontFamily:'var(--font-mono)', fontWeight:600 }}>{st}</span>
                        ))}
                        {sec.stocks.length>3 && <span style={{ fontSize:9, color:'#9CA3AF' }}>+{sec.stocks.length-3}</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ══ ALL STOCKS TAB ══ */}
        {activeTab==='stocks' && (
          <div style={{ background:'white', borderRadius:16, border:'1px solid #E5E7EB', overflow:'hidden', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
            <div style={{ padding:'16px 20px', borderBottom:'1px solid #F3F4F6', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <span style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:16, color:'#0D2016' }}>All Stocks — NIFTY 50</span>
              <span style={{ fontSize:12, color:'#9CA3AF' }}>{STOCKS.length} stocks shown</span>
            </div>
            <div className="table-wrap">
              <table style={{ width:'100%', borderCollapse:'collapse' }}>
                <thead>
                  <tr style={{ background:'#F9FAFB' }}>
                    {['#','Symbol','Company','Sector','Price','Change','52W High','52W Low','Mkt Cap','Volume','Trend'].map((h,ci)=>(
                      <th key={h} style={{ padding:'11px 16px', textAlign:ci<=3?'left':'right', fontSize:10, color:'#9CA3AF', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.05em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {STOCKS.map((s,i)=>(
                    <tr key={i} style={{ borderBottom:'1px solid #F9FAFB', cursor:'pointer', transition:'background 0.1s' }}
                      onMouseEnter={e=>e.currentTarget.style.background='#F9FAFB'}
                      onMouseLeave={e=>e.currentTarget.style.background='white'}>
                      <td style={{ padding:'12px 16px', fontSize:12, color:'#9CA3AF', fontWeight:600 }}>{i+1}</td>
                      <td style={{ padding:'12px 16px' }}>
                        <div style={{ fontFamily:'var(--font-mono)', fontWeight:800, fontSize:13, color:'#0D2016' }}>{s.symbol}</div>
                      </td>
                      <td style={{ padding:'12px 16px', fontSize:13, color:'#374151', fontWeight:500 }}>{s.name}</td>
                      <td style={{ padding:'12px 16px' }}>
                        <span style={{ fontSize:10, padding:'3px 8px', borderRadius:20, background:'#F0FDF4', color:'#16A34A', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.04em' }}>{s.sector}</span>
                      </td>
                      <td style={{ padding:'12px 16px', textAlign:'right', fontFamily:'var(--font-mono)', fontWeight:800, fontSize:14, color:'#0D2016' }}>₹{s.price.toLocaleString('en-IN')}</td>
                      <td style={{ padding:'12px 16px', textAlign:'right' }}>
                        <span style={{ display:'inline-flex', alignItems:'center', gap:2, padding:'4px 10px', borderRadius:20, fontSize:12, fontWeight:700, fontFamily:'var(--font-mono)', background:s.change>0?'#F0FDF4':'#FEF2F2', color:s.change>0?'#16A34A':'#DC2626' }}>
                          {s.change>0?<ArrowUpRight size={11}/>:<ArrowDownRight size={11}/>}
                          {s.change>0?'+':''}{s.changeP.toFixed(2)}%
                        </span>
                      </td>
                      <td style={{ padding:'12px 16px', textAlign:'right', fontFamily:'var(--font-mono)', fontSize:12, color:'#6B7280' }}>₹{(s.price*1.18).toLocaleString('en-IN',{maximumFractionDigits:0})}</td>
                      <td style={{ padding:'12px 16px', textAlign:'right', fontFamily:'var(--font-mono)', fontSize:12, color:'#6B7280' }}>₹{(s.price*0.74).toLocaleString('en-IN',{maximumFractionDigits:0})}</td>
                      <td style={{ padding:'12px 16px', textAlign:'right', fontSize:11, color:'#9CA3AF' }}>{s.mktCap}</td>
                      <td style={{ padding:'12px 16px', textAlign:'right', fontSize:11, color:'#9CA3AF' }}>{s.volume}</td>
                      <td style={{ padding:'12px 16px', textAlign:'right' }}>
                        <svg width="72" height="28" viewBox="0 0 72 28">
                          {(() => {
                            const d=s.sparkline; const mn=Math.min(...d),mx=Math.max(...d);
                            const pts=d.map((v,j)=>`${(j/(d.length-1))*70},${26-((v-mn)/(mx-mn||1))*24}`).join(' ');
                            return <polyline points={pts} fill="none" stroke={s.change>0?'#16A34A':'#DC2626'} strokeWidth="1.8" strokeLinejoin="round"/>;
                          })()}
                        </svg>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ══ SECTORS TAB ══ */}
        {activeTab==='sectors' && (
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:16 }}>
              {SECTOR_DATA.map((sec,i)=>{
                const isUp=sec.change>0;
                return (
                  <div key={i} style={{ background:'white', borderRadius:16, border:`1.5px solid ${isUp?'#BBF7D0':'#FECACA'}`, padding:'20px 22px', boxShadow:'0 1px 4px rgba(0,0,0,0.04)', cursor:'pointer', transition:'all 0.22s' }}
                    onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-3px)';e.currentTarget.style.boxShadow=`0 8px 24px ${isUp?'rgba(22,163,74,0.12)':'rgba(220,38,38,0.1)'}`;}}
                    onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='0 1px 4px rgba(0,0,0,0.04)';}}>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:12 }}>
                      <div>
                        <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:18, color:'#0D2016' }}>{sec.sector}</div>
                        <div style={{ fontSize:12, color:'#9CA3AF', marginTop:3 }}>Market Cap: ₹{sec.marketCap}L Crore</div>
                      </div>
                      <div style={{ textAlign:'right' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:4, fontSize:20, fontWeight:800, fontFamily:'var(--font-mono)', color:isUp?'#16A34A':'#DC2626' }}>
                          {isUp?<ArrowUpRight size={20}/>:<ArrowDownRight size={20}/>}
                          {isUp?'+':''}{sec.change}%
                        </div>
                        <div style={{ fontSize:11, color:'#9CA3AF', marginTop:2 }}>Today</div>
                      </div>
                    </div>
                    {/* Performance bar */}
                    <div style={{ height:6, background:'#F3F4F6', borderRadius:4, overflow:'hidden', marginBottom:14 }}>
                      <div style={{ height:'100%', width:`${Math.min(Math.abs(sec.change)*20+40,100)}%`, background:isUp?'linear-gradient(90deg,#16A34A,#22C55E)':'linear-gradient(90deg,#DC2626,#EF4444)', borderRadius:4 }}/>
                    </div>
                    <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
                      {sec.stocks.map(st=>(
                        <span key={st} style={{ fontSize:11, padding:'4px 10px', borderRadius:20, background:isUp?'#F0FDF4':'#FEF2F2', color:isUp?'#16A34A':'#DC2626', fontFamily:'var(--font-mono)', fontWeight:700, border:`1px solid ${isUp?'#BBF7D0':'#FECACA'}` }}>{st}</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
function HeatmapGrid() { return null; }

/* ════ PORTFOLIO ════════════════════════════════════════════════ */
function PortfolioView() {
  const ti=PORTFOLIO.reduce((a,b)=>a+b.invested,0);
  const tc=PORTFOLIO.reduce((a,b)=>a+b.current,0);
  const tp=tc-ti;
  return (
    <div className="portfolio-grid">
      <div className="portfolio-stats">
        {[{label:'Total Invested',value:`₹${ti.toLocaleString('en-IN')}`,sub:`${PORTFOLIO.length} holdings`,c:'var(--blue)'},{label:'Current Value',value:`₹${tc.toLocaleString('en-IN')}`,sub:'Live prices',c:'var(--text-primary)'},{label:'Total P&L',value:`+₹${tp.toLocaleString('en-IN')}`,sub:`+${((tp/ti)*100).toFixed(2)}%`,c:'var(--accent)'},{label:"Today's P&L",value:'+₹4,218',sub:'+0.94% today',c:'var(--accent)'}].map((card,i)=>(
          <div key={i} className="card" style={{ padding:'20px 22px' }}>
            <div style={{ fontSize:10,color:'var(--text-muted)',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.06em' }}>{card.label}</div>
            <div style={{ fontFamily:'var(--font-display)',fontSize:24,fontWeight:800,marginTop:8,color:card.c }}>{card.value}</div>
            <div style={{ fontSize:12,color:'var(--text-muted)',marginTop:4 }}>{card.sub}</div>
          </div>
        ))}
      </div>
      <div className="card" style={{ overflow:'hidden' }}>
        <div style={{ padding:'15px 20px',borderBottom:'1px solid var(--bg-2)',fontFamily:'var(--font-display)',fontWeight:700,fontSize:15,color:'var(--text-primary)' }}>Holdings</div>
        <div className="table-wrap">
          <table style={{ width:'100%',borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ background:'var(--bg-2)' }}>
                {['Stock','Qty','Avg Cost','LTP','Invested','Current','P&L','P&L %'].map(h=>(
                  <th key={h} style={{ padding:'11px 20px',textAlign:h==='Stock'?'left':'right',fontSize:10,color:'var(--text-muted)',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PORTFOLIO.map((h,i)=>(
                <tr key={i} className="watchlist-row">
                  <td style={{ padding:'14px 20px' }}><div style={{ fontFamily:'var(--font-mono)',fontWeight:700,fontSize:14,color:'var(--text-primary)' }}>{h.symbol}</div></td>
                  {[h.qty,`₹${h.avgCost}`,`₹${h.ltp.toFixed(2)}`,`₹${h.invested.toLocaleString('en-IN')}`,`₹${h.current.toLocaleString('en-IN')}`].map((v,j)=>(
                    <td key={j} style={{ padding:'14px 20px',textAlign:'right',fontFamily:'var(--font-mono)',fontSize:13,color:'var(--text-primary)' }}>{v}</td>
                  ))}
                  <td style={{ padding:'14px 20px',textAlign:'right' }}>
                    <div className={h.pnl>0?'up':'down'} style={{ fontFamily:'var(--font-mono)',fontWeight:700,fontSize:13 }}>{h.pnl>0?'+':''}₹{Math.abs(h.pnl).toLocaleString('en-IN')}</div>
                  </td>
                  <td style={{ padding:'14px 20px',textAlign:'right' }}>
                    <span style={{ padding:'4px 10px',borderRadius:6,fontSize:12,fontWeight:800,fontFamily:'var(--font-mono)',background:h.pnlP>0?'#DCFCE7':'#FEE2E2',color:h.pnlP>0?'#15803D':'#B91C1C' }}>{h.pnlP>0?'+':''}{h.pnlP.toFixed(2)}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ════ AI VIEW ══════════════════════════════════════════════════ */
function AIView() {
  const [sel,setSel]=useState(AI_SIGNALS[0]); const [loading,setLoading]=useState(false); const [q,setQ]=useState(''); const [ans,setAns]=useState('');
  const answers={'RELIANCE':'Strong bullish momentum. Breakout above 200 DMA with high institutional volume. Target ₹3,100 in 3M. Risk: global oil volatility.','TATAMOTORS':'EV wave + JLR recovery. FII buying 5 sessions running. Target ₹1,050. Risk: input cost inflation.','BAJFINANCE':'RSI bearish divergence + NBFC headwinds. Partial profit-booking suggested. Re-entry near ₹6,800.','TCS':'Neutral zone. Await Q1 guidance. Hold if invested; fresh entry only below ₹3,800.'};
  const handleAsk=()=>{setLoading(true);setAns('');setTimeout(()=>{setAns(answers[sel.symbol]||`AI: ${sel.signal} on ${sel.symbol} with ${sel.confidence}% confidence. ${sel.reason}`);setLoading(false);},1000);};
  return (
    <div className="portfolio-grid">
      <div style={{ background:'linear-gradient(135deg,rgba(22,163,74,0.06),rgba(22,163,74,0.02))',border:'1.5px solid rgba(22,163,74,0.2)',borderRadius:16,padding:24,gridColumn:'1/-1' }}>
        <div style={{ display:'flex',alignItems:'center',gap:12 }}>
          <div style={{ width:44,height:44,borderRadius:12,background:'linear-gradient(135deg,#14532D,#16A34A)',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 4px 16px rgba(22,163,74,0.3)' }}><Brain size={22} color="#fff"/></div>
          <div>
            <div style={{ fontFamily:'var(--font-display)',fontWeight:800,fontSize:20,color:'var(--text-primary)' }}>Marfatia AI Advisor</div>
            <div style={{ color:'var(--text-muted)',fontSize:12,marginTop:2 }}>ML signals · 200+ indicators · Updated every 15 min · Not financial advice</div>
          </div>
        </div>
      </div>
      <div className="ai-grid" style={{ gridColumn:'1/-1' }}>
        <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
          {AI_SIGNALS.map((sig,i)=>(
            <div key={i} onClick={()=>{setSel(sig);setAns('');}} className="card" style={{ padding:18,cursor:'pointer',border:sel.symbol===sig.symbol?'1.5px solid var(--accent)':'',background:sel.symbol===sig.symbol?'rgba(22,163,74,0.04)':'white' }}>
              <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10 }}>
                <div style={{ fontFamily:'var(--font-mono)',fontWeight:800,fontSize:16,color:'var(--text-primary)' }}>{sig.symbol}</div>
                <div style={{ display:'flex',gap:8 }}>
                  <span style={{ fontSize:10,padding:'3px 8px',borderRadius:20,fontWeight:700,background:sig.riskLevel==='Low'?'#DCFCE7':'#FEF3C7',color:sig.riskLevel==='Low'?'#15803D':'#B45309' }}>{sig.riskLevel} Risk</span>
                  <span className={`tag tag-${sig.signal.toLowerCase()}`}>{sig.signal}</span>
                </div>
              </div>
              <div style={{ marginBottom:10 }}>
                <div style={{ display:'flex',justifyContent:'space-between',fontSize:11,color:'var(--text-muted)',marginBottom:5 }}>
                  <span>Confidence</span><span style={{ fontWeight:700,color:'var(--text-primary)' }}>{sig.confidence}%</span>
                </div>
                <div style={{ height:5,background:'var(--bg-2)',borderRadius:4,overflow:'hidden' }}>
                  <div style={{ height:'100%',borderRadius:4,width:`${sig.confidence}%`,background:sig.signal==='BUY'?'var(--accent)':sig.signal==='SELL'?'var(--red)':'var(--amber)',transition:'width 0.8s ease' }}/>
                </div>
              </div>
              <div style={{ fontSize:12,color:'var(--text-muted)',lineHeight:1.5 }}>{sig.reason}</div>
            </div>
          ))}
        </div>
        <div className="card" style={{ display:'flex',flexDirection:'column',overflow:'hidden' }}>
          <div style={{ padding:'15px 20px',borderBottom:'1px solid var(--bg-2)',display:'flex',alignItems:'center',gap:8 }}>
            <Brain size={15} color="var(--accent)"/>
            <span style={{ fontWeight:700,fontSize:14,color:'var(--text-primary)' }}>Ask AI — {sel.symbol}</span>
          </div>
          <div style={{ flex:1,padding:20,display:'flex',flexDirection:'column',gap:14 }}>
            <div style={{ display:'flex',flexWrap:'wrap',gap:8 }}>
              {['Should I buy now?','Target price?','Key risks?','Compare sector'].map(qk=>(
                <button key={qk} onClick={()=>setQ(qk)} style={{ padding:'6px 12px',borderRadius:20,fontSize:12,cursor:'pointer',border:'1px solid var(--border)',background:'var(--bg-2)',color:'var(--text-secondary)',fontFamily:'var(--font-body)',transition:'all 0.15s' }}>{qk}</button>
              ))}
            </div>
            {ans && <div style={{ background:'rgba(22,163,74,0.05)',border:'1.5px solid rgba(22,163,74,0.2)',borderRadius:12,padding:16 }}>
              <div style={{ display:'flex',gap:8,marginBottom:8 }}><Brain size={13} color="var(--accent)"/><span style={{ fontSize:11,fontWeight:700,color:'var(--accent)' }}>AI Analysis</span></div>
              <div style={{ fontSize:13,lineHeight:1.7,color:'var(--text-secondary)' }}>{ans}</div>
              <div style={{ fontSize:10,color:'var(--text-muted)',marginTop:10 }}>⚠ Not financial advice. Always consult a SEBI-registered advisor.</div>
            </div>}
            {loading && <div style={{ display:'flex',alignItems:'center',gap:10,color:'var(--text-muted)',fontSize:13 }}><div style={{ width:16,height:16,borderRadius:'50%',border:'2px solid var(--accent)',borderTopColor:'transparent',animation:'spin 0.8s linear infinite' }}/>Analysing {sel.symbol}…</div>}
            <div style={{ marginTop:'auto',display:'flex',gap:10 }}>
              <input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&handleAsk()} placeholder={`Ask about ${sel.symbol}…`} className="form-input"/>
              <button onClick={handleAsk} className="btn-primary" style={{ padding:'10px 18px' }}>Ask</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ════ IPO VIEW ═════════════════════════════════════════════════ */
function IPOView() {
  const ipos=[{name:'Ola Electric Mobility',open:'Aug 2–5',price:'₹72–76',size:'₹6,145 Cr',sub:'4.27x',gmp:'+₹18',status:'Open',sector:'EV'},{name:'Digit Insurance',open:'Aug 7–9',price:'₹258–272',size:'₹2,614 Cr',sub:'—',gmp:'+₹32',status:'Upcoming',sector:'Insurance'},{name:'Swiggy Ltd',open:'Nov 6–8',price:'₹371–390',size:'₹11,327 Cr',sub:'3.59x',gmp:'+₹45',status:'Listed',sector:'Foodtech'},{name:'Hyundai India',open:'Oct 14–16',price:'₹1,865–1,960',size:'₹27,870 Cr',sub:'2.37x',gmp:'-₹12',status:'Listed',sector:'Auto'}];
  const sc={Open:'var(--accent)',Upcoming:'var(--amber)',Listed:'var(--blue)'};
  return (
    <div style={{ padding:24,display:'flex',flexDirection:'column',gap:24 }}>
      <div><div style={{ fontFamily:'var(--font-display)',fontWeight:800,fontSize:24,color:'var(--text-primary)' }}>IPO Central</div><div style={{ color:'var(--text-muted)',fontSize:14,marginTop:4 }}>Apply for IPOs via ASBA · GMP tracking · Subscription data</div></div>
      <div className="ipo-grid">
        {ipos.map((ipo,i)=>(
          <div key={i} className="card" style={{ padding:22,cursor:'pointer' }} onMouseEnter={e=>e.currentTarget.style.borderColor='var(--accent)'} onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border)'}>
            <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:16 }}>
              <div><div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:16,color:'var(--text-primary)' }}>{ipo.name}</div><div style={{ fontSize:12,color:'var(--text-muted)',marginTop:3 }}>{ipo.sector} · {ipo.open}</div></div>
              <span style={{ padding:'4px 12px',borderRadius:20,fontSize:11,fontWeight:700,background:`rgba(${ipo.status==='Open'?'22,163,74':ipo.status==='Upcoming'?'217,119,6':'37,99,235'},0.1)`,color:sc[ipo.status] }}>{ipo.status}</span>
            </div>
            <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:10,marginBottom:16 }}>
              {[{l:'Price Band',v:ipo.price},{l:'Issue Size',v:ipo.size},{l:'Subscription',v:ipo.sub},{l:'GMP',v:ipo.gmp}].map((item,j)=>(
                <div key={j}><div style={{ fontSize:9,color:'var(--text-muted)',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.05em',marginBottom:3 }}>{item.l}</div><div style={{ fontFamily:'var(--font-mono)',fontSize:12,fontWeight:800,color:item.l==='GMP'?(item.v.startsWith('+')?'var(--accent)':'var(--red)'):'var(--text-primary)' }}>{item.v}</div></div>
              ))}
            </div>
            <div style={{ display:'flex',gap:10 }}>
              <button className="btn-primary" style={{ flex:1,padding:'9px',fontSize:13 }}>Apply</button>
              <button className="btn-ghost" style={{ flex:1,padding:'9px',fontSize:13 }}>Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════ NEWS VIEW ════════════════════════════════════════════════ */
function NewsView() {
  const ext=[...NEWS,{id:6,headline:'Midcap stocks outperform large caps for third consecutive week',tag:'Markets',time:'4 hr ago',impact:'positive'},{id:7,headline:'FII net buyers for ₹3,200 Cr; DII sell ₹800 Cr',tag:'Flows',time:'5 hr ago',impact:'positive'},{id:8,headline:'Crude oil falls 2%; positive for OMCs & Indian economy',tag:'Commodity',time:'6 hr ago',impact:'positive'},{id:9,headline:'SEBI issues circular on F&O position limits for retail investors',tag:'Regulation',time:'8 hr ago',impact:'neutral'}];
  const icon={positive:<TrendingUp size={14} color="var(--accent)"/>,negative:<TrendingDown size={14} color="var(--red)"/>,neutral:<Minus size={14} color="var(--amber)"/>};
  return (
    <div style={{ padding:24,display:'flex',flexDirection:'column',gap:20 }}>
      <div style={{ fontFamily:'var(--font-display)',fontWeight:800,fontSize:24,color:'var(--text-primary)' }}>Market News</div>
      <div className="news-grid">
        <div style={{ display:'flex',flexDirection:'column',gap:10 }}>
          {ext.map(n=>(
            <div key={n.id} className="card" style={{ padding:'16px 20px',cursor:'pointer',display:'flex',gap:14,alignItems:'flex-start' }} onMouseEnter={e=>e.currentTarget.style.borderColor='var(--border-strong)'} onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border)'}>
              <div style={{ marginTop:3 }}>{icon[n.impact]}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14,fontWeight:500,lineHeight:1.6,marginBottom:8,color:'var(--text-primary)' }}>{n.headline}</div>
                <div style={{ display:'flex',gap:12 }}>
                  <span style={{ fontSize:11,color:'var(--accent)',fontWeight:700,background:'rgba(22,163,74,0.08)',padding:'2px 8px',borderRadius:20 }}>{n.tag}</span>
                  <span style={{ fontSize:11,color:'var(--text-muted)' }}>{n.time}</span>
                </div>
              </div>
              <ChevronRight size={15} color="var(--text-muted)" style={{ flexShrink:0,marginTop:3 }}/>
            </div>
          ))}
        </div>
        <AISignalCard />
      </div>
    </div>
  );
}

/* ════ PROFILE ══════════════════════════════════════════════════ */
function ProfileView() {
  const [tab,setTab]=useState('personal'); const [saved,setSaved]=useState(false);
  const handleSave=()=>{setSaved(true);setTimeout(()=>setSaved(false),2500);};
  const tabs=[{id:'personal',label:'Personal Details',icon:'👤'},{id:'bank',label:'Bank Accounts',icon:'🏦'},{id:'nominee',label:'Nominee',icon:'👨‍👩‍👧'},{id:'security',label:'Security',icon:'🔒'},{id:'preferences',label:'Preferences',icon:'⚙️'}];
  return (
    <div className="profile-grid">
      <div className="card" style={{ padding:20,height:'fit-content' }}>
        <div style={{ textAlign:'center',marginBottom:20 }}>
          <div style={{ width:72,height:72,borderRadius:'50%',background:'linear-gradient(135deg,#14532D,#16A34A)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 12px',fontSize:28 }}>👤</div>
          <div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:15,color:'var(--text-primary)' }}>Ishita Sharma</div>
          <div style={{ fontSize:11,color:'var(--text-muted)',marginTop:2 }}>Client ID: MRF-204891</div>
          <span style={{ display:'inline-flex',alignItems:'center',gap:4,marginTop:8,fontSize:10,padding:'3px 10px',borderRadius:20,background:'#DCFCE7',color:'#15803D',fontWeight:700 }}>
            <CheckCircle size={10}/> KYC Verified
          </span>
        </div>
        {tabs.map(item=>(
          <button key={item.id} onClick={()=>setTab(item.id)} style={{ width:'100%',display:'flex',alignItems:'center',gap:10,padding:'10px 12px',borderRadius:8,border:'none',cursor:'pointer',marginBottom:4,background:tab===item.id?'rgba(22,163,74,0.08)':'transparent',color:tab===item.id?'var(--accent)':'var(--text-secondary)',fontFamily:'var(--font-body)',fontSize:13,fontWeight:tab===item.id?700:500,textAlign:'left',transition:'all 0.15s' }}>
            <span>{item.icon}</span>{item.label}
          </button>
        ))}
      </div>
      <div className="card" style={{ padding:28 }}>
        {tab==='personal'&&(
          <div>
            <div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:18,marginBottom:24,color:'var(--text-primary)' }}>Personal Details</div>
            <div className="profile-form-grid">
              {[{label:'Full Name',val:'Ishita Sharma',editable:false},{label:'PAN Number',val:'XXXXX1234X',editable:false},{label:'Date of Birth',val:'01/01/1995',editable:false},{label:'Email Address',val:'ishita@example.com',editable:true},{label:'Mobile Number',val:'+91 98765 43210',editable:true},{label:'Address',val:'123, Main Street, Bhopal',editable:true}].map((f,i)=>(
                <div key={i}>
                  <label className="form-label">{f.label}</label>
                  <div style={{ position:'relative' }}>
                    <input defaultValue={f.val} disabled={!f.editable} className="form-input" style={{ background:f.editable?'white':'var(--bg-2)',color:f.editable?'var(--text-primary)':'var(--text-muted)',paddingRight:f.editable?'12px':'36px' }}/>
                    {!f.editable&&<Lock size={13} color="var(--text-muted)" style={{ position:'absolute',right:10,top:'50%',transform:'translateY(-50%)' }}/>}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop:24,display:'flex',gap:12,alignItems:'center' }}>
              <button onClick={handleSave} className="btn-primary" style={{ padding:'11px 28px' }}>Save Changes</button>
              {saved&&<span style={{ fontSize:13,color:'var(--accent)',display:'flex',alignItems:'center',gap:6,fontWeight:600 }}><CheckCircle size={15}/>Saved!</span>}
            </div>
          </div>
        )}
        {tab==='bank'&&(
          <div>
            <div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:18,marginBottom:20,color:'var(--text-primary)' }}>Linked Bank Accounts</div>
            {[{bank:'HDFC Bank',acc:'XXXX XXXX 4521',ifsc:'HDFC0001234',type:'Primary'},{bank:'State Bank of India',acc:'XXXX XXXX 8832',ifsc:'SBIN0004521',type:'Secondary'}].map((b,i)=>(
              <div key={i} style={{ background:'var(--bg-2)',border:'1.5px solid var(--border)',borderRadius:12,padding:18,marginBottom:14,display:'flex',justifyContent:'space-between',alignItems:'center' }}>
                <div>
                  <div style={{ fontWeight:700,fontSize:14,color:'var(--text-primary)' }}>{b.bank}</div>
                  <div style={{ fontSize:12,color:'var(--text-muted)',marginTop:3 }}>A/C: {b.acc} · IFSC: {b.ifsc}</div>
                </div>
                <div style={{ display:'flex',gap:10,alignItems:'center' }}>
                  <span style={{ fontSize:10,padding:'3px 10px',borderRadius:20,background:b.type==='Primary'?'#DCFCE7':'var(--bg-3)',color:b.type==='Primary'?'#15803D':'var(--text-muted)',fontWeight:700 }}>{b.type}</span>
                  <CheckCircle size={16} color="var(--accent)"/>
                </div>
              </div>
            ))}
            <button className="btn-ghost" style={{ marginTop:8 }}>+ Add New Bank Account</button>
          </div>
        )}
        {tab==='security'&&(
          <div>
            <div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:18,marginBottom:20,color:'var(--text-primary)' }}>Security & Login</div>
            {[{label:'Two-Factor Authentication (2FA)',desc:'OTP on mobile for every login',enabled:true},{label:'Biometric Login',desc:'Fingerprint/Face ID on mobile app',enabled:false},{label:'Login Notifications',desc:'Email alert on every new device',enabled:true},{label:'Trade PIN',desc:'4-digit PIN before every order',enabled:true}].map((s,i)=>(
              <div key={i} style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 0',borderBottom:'1px solid var(--bg-2)' }}>
                <div>
                  <div style={{ fontSize:13,fontWeight:600,color:'var(--text-primary)' }}>{s.label}</div>
                  <div style={{ fontSize:12,color:'var(--text-muted)',marginTop:3 }}>{s.desc}</div>
                </div>
                <div className="toggle-wrap" style={{ background:s.enabled?'var(--accent)':'var(--bg-3)' }}>
                  <div className="toggle-knob" style={{ left:s.enabled?'23px':'3px' }}/>
                </div>
              </div>
            ))}
          </div>
        )}
        {(tab==='nominee'||tab==='preferences')&&(
          <div style={{ display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:60,textAlign:'center' }}>
            <div style={{ fontSize:40,marginBottom:16 }}>🚧</div>
            <div style={{ fontFamily:'var(--font-display)',fontSize:18,fontWeight:700,marginBottom:8,color:'var(--text-primary)' }}>Coming Soon</div>
            <div style={{ fontSize:13,color:'var(--text-muted)' }}>{tab==='nominee'?'Nominee management available after full account opening.':'Notification settings, theme & language customization.'}</div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ════ APP ROOT ═════════════════════════════════════════════════ */
export default function App() {
  const [showLanding,setShowLanding]=useState(true);
  const [activeTab,setActiveTab]=useState('dashboard');
  const [mobileMenuOpen,setMobileMenuOpen]=useState(false);
  const goHome=()=>{setShowLanding(true);setActiveTab('dashboard');setMobileMenuOpen(false);};
  const goTab=(tab)=>{setShowLanding(false);setActiveTab(tab);setMobileMenuOpen(false);};
  return (
    <>
      <Navbar activeTab={activeTab} setActiveTab={goTab} goHome={goHome} showLanding={showLanding} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen}/>
      <TickerBar/>
      {showLanding
        ? <HeroSection onGetStarted={()=>goTab('dashboard')}/>
        : (
          <div style={{ minHeight:'calc(100vh - 100px)',background:'var(--bg-0)' }}>
            {activeTab==='dashboard'   && <DashboardView/>}
            {activeTab==='markets'     && <MarketsView/>}
            {activeTab==='portfolio'   && <PortfolioView/>}
            {activeTab==='ai'          && <AIView/>}
            {activeTab==='products'    && <ProductsView/>}
            {activeTab==='calculators' && <CalculatorsView/>}
            {activeTab==='news'        && <NewsView/>}
            {activeTab==='ipo'         && <IPOView/>}
            {activeTab==='profile'     && <ProfileView/>}
          </div>
        )
      }
    </>
  );
}
