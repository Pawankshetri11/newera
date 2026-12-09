import React from 'react';
import { createRoot } from 'react-dom/client';
import LiquidMesh from './LiquidMesh.jsx';
import './original-hero.css';

const Icon = ({ name, size = 24 }) => {
  const paths = {
    bolt: <path d="M13 2 4.8 13.1h6l-.8 8.9 9.2-12h-6.4L13 2Z" fill="currentColor" stroke="none" />,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    shield: <><path d="M12 3 20 6v5c0 5.2-3.4 8.5-8 10-4.6-1.5-8-4.8-8-10V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></>,
    play: <path d="m9 6 10 6-10 6V6Z" fill="currentColor" stroke="none" />,
    arrow: <><path d="M4 12h15"/><path d="m13 5 7 7-7 7"/></>,
    bars: <><path d="M4 19V12"/><path d="M10 19V7"/><path d="M16 19V3"/><path d="M22 19V10"/></>,
    user: <><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    login: <><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></>,
    circleUser: <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.66V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.66"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
};

const features = [
  { icon: 'bolt', title: 'Multiple Platforms', copy: <>Trade on MT5, MT4, and Web.</> },
  { icon: 'layers', title: 'Flexible Accounts', copy: <>Choose from account types<br className="desktop-break" /> that fit your style.</> },
  { icon: 'shield', title: 'Secure & Reliable', copy: <>A trusted trading environment<br className="desktop-break" /> with top-tier security.</> },
];

const stats = [
  { value: '230+', label: 'Countries' },
  { value: '32K+', label: 'Qualified Analysis' },
  { value: '320+', label: 'Traders' },
  { value: '27K', label: 'Virtual Strategies' },
  { value: '$320M+', label: 'Performance Fee' },
];
const marqueeItems = [...stats.map(({ value, label }) => `${value} ${label}`), 'FOREX', 'INDICES', 'COMMODITIES', 'SHARES', 'DIGITAL ASSETS'];

function Logo({ theme = 'blue' }) {
  const logoSrc = theme === 'monochrome' || theme === 'maroon'
    ? '/images/logo-cs-silver.png'
    : theme === 'pink-cyan' || theme === 'blue'
      ? '/images/logo-cs-pink-cyan.png'
      : '/images/logo-cs-cyan.png';
  return <a className="brand" href="#top" aria-label="Capital Street FX home">
    <span className="brand-art" aria-hidden="true"><img src={logoSrc} alt="" /></span><span className="brand-wordmark" aria-hidden="true">CAPITAL<br/>STREET FX</span>
  </a>;
}

const navItems = [
  { id: 'why', label: 'Company' },
  { id: 'trading', label: 'Trading' },
  { id: 'markets', label: 'Market Analysis' },
  { id: 'accounts', label: 'Accounts' },
  { id: 'insights', label: 'Insights' },
  { id: 'platforms', label: 'Platforms' },
];

export default function OriginalHero() {
  const [activeNav, setActiveNav] = React.useState('trading');
  const theme = new URLSearchParams(window.location.search).get('theme') || document.documentElement.dataset.theme || 'blue';
  const navRef = React.useRef(null);
  const [indicatorStyle, setIndicatorStyle] = React.useState({ left: 0, top: 0, width: 0, height: 0, opacity: 0 });

  React.useEffect(() => {
    const updateIndicator = () => {
      if (!navRef.current) return;
      const activeEl = navRef.current.querySelector(`[data-nav-id="${activeNav}"]`);
      if (activeEl) {
        setIndicatorStyle({
          left: activeEl.offsetLeft,
          top: activeEl.offsetTop,
          width: activeEl.offsetWidth,
          height: activeEl.offsetHeight,
          opacity: 1
        });
      }
    };
    // Immediate and next-tick update to ensure fonts/layout are rendered
    updateIndicator();
    const rafId = requestAnimationFrame(updateIndicator);
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateIndicator);
    }
    window.addEventListener('resize', updateIndicator);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [activeNav]);

  React.useLayoutEffect(() => {
    const elements = document.querySelectorAll('.page .topbar, .page .hero-copy > *, .page .phone-stage, .page .features > *');
    if (!('IntersectionObserver' in window)) return;
    const delaysByParent = new Map();
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in-view');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    elements.forEach((element) => {
      const parent = element.parentElement;
      const index = delaysByParent.get(parent) || 0;
      delaysByParent.set(parent, index + 1);
      element.style.setProperty('--scroll-delay', `${index * 130}ms`);
      element.classList.add('scroll-reveal');
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  return <main className={`page theme-${theme}`} id="top">
    <div className="scene" aria-hidden="true"><div className="scene-vignette"/><div className="ambient ambient-one"/><div className="ambient ambient-two"/></div>
    <header className="topbar">
      <Logo theme={theme} />
      <nav className="nav-links" ref={navRef} aria-label="Main navigation">
        <span
          className="nav-3d-indicator"
          style={{
            transform: `translate3d(${indicatorStyle.left}px, ${indicatorStyle.top}px, 0)`,
            width: `${indicatorStyle.width}px`,
            height: `${indicatorStyle.height}px`,
            opacity: indicatorStyle.opacity,
          }}
          aria-hidden="true"
        />
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            data-nav-id={item.id}
            className={activeNav === item.id ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault();
              setActiveNav(item.id);
              const target = document.getElementById(item.id);
              if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <a className="login" href="https://my2.capitalstreetfx.com/">
          <span style={{position:'relative',zIndex:2,display:'inline-flex',alignItems:'center',gap:'7px'}}>
            <Icon name="login" size={16}/> Log In
          </span>
        </a>
        <a className="button button-small" href="https://www.capitalstreetfx.com/open-an-account/">
          <span style={{position:'relative',zIndex:2,display:'inline-flex',alignItems:'center',gap:'8px'}}>
            Create Account <Icon name="arrow" size={18}/>
          </span>
        </a>
      </div>
      <button className="menu-button" aria-label="Open menu"><span/><span/><span/></button>
    </header>

    <section className="hero" id="trading">
      <LiquidMesh theme={theme} />
      <div className="hero-copy">
        <p className="eyebrow">GLOBAL FINANCIAL MARKETS</p>
        <h1>Trade Global<br/><span>Markets</span></h1>
        <p className="intro">Access global markets with a powerful,<br className="desktop-break"/> secure, and professional trading platform.</p>
        <div className="hero-actions"><a className="login" href="https://www.capitalstreetfx.com/open-an-account/" aria-label="Try Now"><span className="button-content"><span className="button-letters" aria-hidden="true">{'Try Now'.split('').map((letter,index)=><span key={index} style={{'--letter-index':index}}>{letter === ' ' ? '\u00a0' : letter}</span>)}</span><Icon name="arrow" size={19}/></span></a><a className="button" href="https://www.capitalstreetfx.com/open-an-account/" aria-label="Create Account"><span className="button-content"><span className="button-letters" aria-hidden="true">{'Create Account'.split('').map((letter,index)=><span key={index} style={{'--letter-index':index}}>{letter === ' ' ? '\u00a0' : letter}</span>)}</span><Icon name="arrow" size={19}/></span></a></div>
      </div>

      <div className="phone-stage" aria-label="Trading platform preview">
        <div className="phone-frame"><img className="phone-image" src="/images/trading-phone-burgundy.png" alt="Capital Street FX trading platform on a burgundy phone, shown front-on" /></div>
        <div className="phone-base-glow"/>
      </div>

      <div className="features" id="hero-features">{features.map((feature) => <article className="feature-card" key={feature.title}>
        <div className={`feature-icon ${feature.icon}`}><Icon name={feature.icon} size={31}/></div>
        <div><h2>{feature.title}</h2><p>{feature.copy}</p></div>
      </article>)}</div>
      <a className="scroll-cue" href="#why"><span className="mouse"><i/></span><span>Scroll to Explore</span><b/></a>
    </section>

  </main>;
}


