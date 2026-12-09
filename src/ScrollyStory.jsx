import React, { useEffect, useRef, useState } from 'react';
import ReferenceFooter from './ReferenceFooter.jsx';
import './scrolly.css';

const site = 'https://www.capitalstreetfx.com';

const chapters = [
  { id: 'why', label: '01 Access' },
  { id: 'advantage', label: '02 Edge' },
  { id: 'platforms', label: '03 Platforms' },
  { id: 'accounts', label: '04 Accounts' },
  { id: 'markets', label: '05 Markets' },
  { id: 'insights', label: '06 Insights' },
  { id: 'start', label: '07 Begin' },
];

const plans = [
  {
    name: 'Basic',
    tag: 'ENTRY ACCESS',
    summary: 'Built for traders starting out with straightforward market access and essential tools.',
    specs: ['Core Forex & Indices', 'Standard Execution', 'Web & Mobile Ready'],
  },
  {
    name: 'Classic',
    tag: 'BALANCED',
    summary: 'A versatile everyday account balancing tight reference spreads with full multi-asset reach.',
    specs: ['2000+ Instruments', 'All 3 Platforms', '24/7 Live Support'],
  },
  {
    name: 'Professional',
    tag: 'MOST POPULAR',
    summary: 'Designed for active traders who demand precision pricing, depth, and flexible execution.',
    specs: ['Tighter Spreads', 'Priority Execution', 'Multi-Asset Margin'],
  },
  {
    name: 'Zero',
    tag: 'RAW PRICING',
    summary: 'Raw-style market pricing tailored for high-frequency, scalping, and algorithmic strategies.',
    specs: ['Zero-Markup Focus', 'Low-Latency Routing', 'Act & Alt X Ready'],
  },
  {
    name: 'VIP',
    tag: 'INSTITUTIONAL',
    summary: 'Bespoke conditions, dedicated account servicing, and institutional-grade market infrastructure.',
    specs: ['Dedicated Desk', 'Custom Conditions', 'Prime Liquidity'],
  },
];

const features = [
  {
    num: '01',
    icon: 'globe',
    title: '2000+ markets',
    copy: 'Forex, indices, stocks, commodities and crypto connected inside one unified account.',
  },
  {
    num: '02',
    icon: 'layers',
    title: 'Three platforms',
    copy: 'Alt X, FxyFi and Act—purpose-built workspaces for charting, speed, and automation.',
  },
  {
    num: '03',
    icon: 'headset',
    title: 'Support around the clock',
    copy: 'Real specialists ready 24/7 whenever global markets and opportunities are moving.',
  },
  {
    num: '04',
    icon: 'shield',
    title: 'Trading since 2008',
    copy: 'Over a decade and a half of global market presence and evolving trading technology.',
  },
];

const platformContent = [
  {
    name: 'Alt X',
    headline: 'See the whole picture.',
    copy: 'Chart-focused trading with modular layouts, deep technical tools, and one-click order flow.',
    badgeLeft: 'MODULAR CHARTS',
    badgeRight: 'ONE-CLICK ACCESS',
  },
  {
    name: 'FxyFi',
    headline: 'Move with precision.',
    copy: 'A streamlined workspace engineered around execution speed, clarity, and zero visual noise.',
    badgeLeft: 'RAPID EXECUTION',
    badgeRight: 'CLEAN WORKSPACE',
  },
  {
    name: 'Act',
    headline: 'Make your own rules.',
    copy: 'Advanced tooling for automated strategies, custom scripts, and multi-account management.',
    badgeLeft: 'AUTOMATED LOGIC',
    badgeRight: 'MULTI-ACCOUNT',
  },
];

const marketRows = [
  ['EUR/USD', 'Forex', '0.5 pip'],
  ['US500', 'Index', '1.0'],
  ['BTC/USD', 'Crypto', '5.0'],
  ['US Oil', 'Commodity', '50 cent'],
];

const insightCards = [
  {
    tag: 'Market analysis',
    title: 'A daily view of the market',
    path: '/market-analysis/daily-market-analysis/',
    icon: 'pulse',
    tone: 'cyan',
  },
  {
    tag: 'Market insights',
    title: 'The bigger forces at work',
    path: '/market-analysis/market-insights/',
    icon: 'compass',
    tone: 'pink',
  },
  {
    tag: 'Trading knowledge',
    title: 'Keep learning as you go',
    path: '/help/knowledge-base/',
    icon: 'book',
    tone: 'blue',
  },
];

const faqs = [
  [
    'Which markets can I trade?',
    'Capital Street FX lists forex, indices, stocks, commodities, ETFs and crypto among its offered markets.',
  ],
  [
    'Which platforms are available?',
    'Explore Alt X, FxyFi and Act to find the workspace that suits your charting, speed, or automation needs.',
  ],
  [
    'How do I compare account types?',
    'Visit the official account comparison page for current requirements, spreads, and trading conditions.',
  ],
];

function SvgIcon({ name, size = 20 }) {
  const paths = {
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3.6 9h16.8M3.6 15h16.8" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 9 4.5-9 4.5-9-4.5Z" />
        <path d="m3 12 9 4.5 9-4.5" />
        <path d="m3 16.5 9 4.5 9-4.5" />
      </>
    ),
    headset: (
      <>
        <path d="M4 13a8 8 0 0 1 16 0" />
        <rect x="3" y="13" width="3.5" height="6" rx="1.5" />
        <rect x="17.5" y="13" width="3.5" height="6" rx="1.5" />
        <path d="M21 17v1a3 3 0 0 1-3 3h-4" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 4.5 6v5.5c0 4.8 3.2 8.9 7.5 10.5 4.3-1.6 7.5-5.7 7.5-10.5V6Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    sliders: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
        <circle cx="9" cy="7" r="2" fill="currentColor" />
        <circle cx="15" cy="12" r="2" fill="currentColor" />
        <circle cx="10" cy="17" r="2" fill="currentColor" />
      </>
    ),
    terminal: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="m7.5 10 2.5 2-2.5 2M12.5 14h4" />
      </>
    ),
    pulse: (
      <>
        <path d="M3 12h4l2.5-6 4.5 12 2.5-6H21" />
      </>
    ),
    compass: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.5 8.5-2.1 5.1-5.1 2.1 2.1-5.1Z" />
      </>
    ),
    book: (
      <>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path d="M8 7h7M8 11h5" />
      </>
    ),
  };
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function ArrowUpRight({ size = 15 }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

function ArrowLink({ href, children, light = false }) {
  return (
    <a className={'sc-link' + (light ? ' sc-link-light' : '')} href={href}>
      <span>{children}</span>
      <ArrowUpRight size={16} />
    </a>
  );
}

function useStoryAnimations(stageRef, setChapter, setActiveNav) {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');

    if (!reduce.matches) {
      let lastY = scrollY;
      let dir = 1;

      // Ensure all key story & footer elements have directional enter animations
      const auto = [
        ...document.querySelectorAll(
          '.sc-feature h3, .sc-feature p, .sc-market-list a, .sc-insight h3, .sc-insight small, .sc-faq-item, .ref-contact, .ref-link-column, .ref-legal, .ref-policies, .ref-bottom'
        ),
      ];
      auto.forEach((el, i) => {
        if (!el.hasAttribute('data-reveal')) {
          el.dataset.reveal = ['up', 'left', 'right'][i % 3];
        }
      });

      const revealEls = [...document.querySelectorAll('.scrolly [data-reveal]')];
      const activeAnims = new WeakMap();

      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) {
              target.dataset.revealed = '';
              return;
            }
            if (target.dataset.revealed === 'yes') return;
            target.dataset.revealed = 'yes';

            activeAnims.get(target)?.cancel();
            const kind = target.dataset.reveal || 'up';
            const distance =
              kind === 'left'
                ? [-42, 0]
                : kind === 'right'
                ? [42, 0]
                : [0, dir * 36];

            const delay = parseInt(target.style.getPropertyValue('--delay') || '0', 10) || 0;
            const anim = target.animate(
              [
                {
                  transform: `translate3d(${distance[0]}px, ${distance[1]}px, 0) scale(0.985)`,
                  opacity: 0.25,
                },
                {
                  transform: 'translate3d(0, 0, 0) scale(1)',
                  opacity: 1,
                },
              ],
              {
                duration: 760,
                delay,
                easing: 'cubic-bezier(0.18, 0.75, 0.24, 1)',
                fill: 'both',
              }
            );
            activeAnims.set(target, anim);
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px 35px 0px' }
      );
      revealEls.forEach((el) => revealObserver.observe(el));

      // Chapter spy for floating story nav
      const chapterSections = chapters
        .map((c) => document.getElementById(c.id))
        .filter(Boolean);

      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.id);
            }
          });
        },
        { threshold: 0.35 }
      );
      chapterSections.forEach((sec) => spyObserver.observe(sec));

      // Damped smooth scroll-progress interpolation for buttery 60fps scrub
      let targetProgress = 0;
      let currentProgress = 0;
      let targetSite = 0;
      let currentSite = 0;
      let rafId = 0;

      const updateTargets = () => {
        dir = scrollY >= lastY ? 1 : -1;
        lastY = scrollY;

        const docSpan = Math.max(1, document.documentElement.scrollHeight - innerHeight);
        targetSite = Math.min(100, Math.max(0, (scrollY / docSpan) * 100));

        if (stageRef.current) {
          const r = stageRef.current.getBoundingClientRect();
          const span = Math.max(1, r.height - innerHeight);
          targetProgress = Math.min(1, Math.max(0, -r.top / span));
        }
      };

      const tick = () => {
        currentSite += (targetSite - currentSite) * 0.14;
        currentProgress += (targetProgress - currentProgress) * 0.12;

        document.documentElement.style.setProperty('--site-progress', `${currentSite.toFixed(2)}%`);

        if (stageRef.current) {
          stageRef.current.style.setProperty('--p', currentProgress.toFixed(4));
          const nextChapter = Math.min(2, Math.floor(currentProgress * 2.999));
          setChapter((prev) => (prev !== nextChapter ? nextChapter : prev));
        }

        rafId = requestAnimationFrame(tick);
      };

      updateTargets();
      addEventListener('scroll', updateTargets, { passive: true });
      addEventListener('resize', updateTargets, { passive: true });
      rafId = requestAnimationFrame(tick);

      return () => {
        revealObserver.disconnect();
        spyObserver.disconnect();
        removeEventListener('scroll', updateTargets);
        removeEventListener('resize', updateTargets);
        cancelAnimationFrame(rafId);
      };
    }
  }, [stageRef, setChapter, setActiveNav]);
}

export default function ScrollyStory() {
  const stage = useRef(null);
  const [chapter, setChapter] = useState(0);
  const [plan, setPlan] = useState(2);
  const [faq, setFaq] = useState(0);
  const [activeNav, setActiveNav] = useState('why');

  useStoryAnimations(stage, setChapter, setActiveNav);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activePlatform = platformContent[chapter];
  const activePlan = plans[plan];

  return (
    <div className="scrolly">
      <div className="sc-progress" />

      {/* Floating Story Chapter Pill */}
      <nav className="sc-story-nav" aria-label="Story chapters">
        {chapters.map((c) => (
          <button
            key={c.id}
            type="button"
            className={activeNav === c.id ? 'active' : ''}
            onClick={() => jumpTo(c.id)}
          >
            <i />
            <span>{c.label}</span>
          </button>
        ))}
      </nav>

      {/* Chapter 01: Global Access & Globe Stage */}
      <section className="sc-section sc-opening" id="why">
        <div className="sc-shell why-shell">
          <div className="why-heading" data-reveal="up">
            <div className="sc-kicker">01 / WHY CAPITAL STREET FX</div>
            <h2>
              Trade with a <em>wider view.</em>
            </h2>
            <p>
              Global market access, flexible tools and dedicated support engineered for every step of your trading journey.
            </p>
          </div>

          <div className="why-stage">
            <div className="why-side why-side-left">
              <article className="why-card" data-reveal="left" style={{ '--delay': '80ms' }}>
                <span className="why-card-icon">
                  <SvgIcon name="globe" size={18} />
                </span>
                <small>MARKET ACCESS</small>
                <h3>2000+ instruments</h3>
                <p>Forex, stocks, indices, commodities and crypto in one connected account.</p>
                <span className="why-card-arrow">
                  <ArrowUpRight size={14} />
                </span>
              </article>

              <article className="why-card" data-reveal="left" style={{ '--delay': '180ms' }}>
                <span className="why-card-icon">
                  <SvgIcon name="sliders" size={18} />
                </span>
                <small>ACCOUNT CHOICE</small>
                <h3>Made for your style</h3>
                <p>Explore five account types and compare the conditions that matter to you.</p>
                <span className="why-card-arrow">
                  <ArrowUpRight size={14} />
                </span>
              </article>
            </div>

            <div className="why-globe-area" data-reveal="up" style={{ '--delay': '120ms' }}>
              <div className="why-globe-halo" />
              <div className="why-globe">
                <svg viewBox="0 0 500 500" aria-hidden="true">
                  <defs>
                    <radialGradient id="sphere" cx="36%" cy="32%" r="68%">
                      <stop offset="0%" stopColor="#1b839e" stopOpacity="0.95" />
                      <stop offset="45%" stopColor="#0b3650" stopOpacity="0.98" />
                      <stop offset="85%" stopColor="#041322" />
                      <stop offset="100%" stopColor="#020812" />
                    </radialGradient>
                    <radialGradient id="rimGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="76%" stopColor="transparent" />
                      <stop offset="94%" stopColor="#42e1e9" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#e51864" stopOpacity="0.32" />
                    </radialGradient>
                    <linearGradient id="coast" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff4d8d" />
                      <stop offset="50%" stopColor="#8a5cf6" />
                      <stop offset="100%" stopColor="#4de8f0" />
                    </linearGradient>
                    <linearGradient id="arcPink" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ff4d8d" stopOpacity="0.15" />
                      <stop offset="50%" stopColor="#ff4d8d" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#5de3ed" stopOpacity="0.85" />
                    </linearGradient>
                    <clipPath id="globeclip">
                      <circle cx="250" cy="250" r="204" />
                    </clipPath>
                  </defs>

                  <circle cx="250" cy="250" r="204" fill="url(#sphere)" stroke="#64dce6" strokeOpacity=".42" strokeWidth="1.2" />
                  <circle cx="250" cy="250" r="204" fill="url(#rimGlow)" />

                  <g clipPath="url(#globeclip)" fill="none" stroke="#74d5e6" strokeOpacity=".13" strokeWidth="0.9">
                    {[-150, -100, -50, 0, 50, 100, 150].map((n) => (
                      <ellipse key={n} cx="250" cy="250" rx={Math.max(12, 204 - Math.abs(n) * 0.9)} ry="204" />
                    ))}
                    {[-140, -90, -40, 10, 60, 110, 160].map((n) => (
                      <ellipse key={n} cx="250" cy="250" rx="204" ry={Math.max(12, 204 - Math.abs(n) * 0.9)} />
                    ))}
                  </g>

                  <g clipPath="url(#globeclip)" fill="#38b6c9" fillOpacity=".2" stroke="url(#coast)" strokeOpacity=".55" strokeWidth="1.25" strokeLinejoin="round">
                    <path d="M84 176 Q112 146 144 142 Q168 128 189 146 Q204 168 187 188 Q162 186 146 204 Q126 208 119 226 Q100 236 86 216 Z" />
                    <path d="M156 238 Q182 246 196 266 Q184 292 188 318 Q172 344 156 368 Q144 344 150 314 Q138 286 156 238 Z" />
                    <path d="M238 152 Q278 134 318 138 Q352 150 384 152 Q412 174 394 196 Q364 190 340 204 Q312 198 298 218 Q272 212 260 192 Q238 186 238 152 Z" />
                    <path d="M272 224 Q316 218 346 238 Q354 272 332 300 Q314 330 286 318 Q274 282 260 252 Z" />
                    <path d="M372 304 Q410 306 436 330 Q420 346 388 342 Z" />
                  </g>

                  {/* Glowing Market Trade Arcs */}
                  <g clipPath="url(#globeclip)" fill="none" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M142 184 Q225 128 314 198" stroke="url(#arcPink)" strokeDasharray="4 4" />
                    <path d="M174 282 Q256 226 334 294" stroke="#5de3ed" strokeOpacity=".65" strokeDasharray="3 5" />
                    <path d="M268 176 Q336 212 394 186" stroke="#ff5c96" strokeOpacity=".75" />
                  </g>

                  {/* Pulsing Global Hub Nodes */}
                  <g>
                    <circle cx="142" cy="184" r="9" fill="#e51864" fillOpacity=".22" className="why-hub-pulse" />
                    <circle cx="142" cy="184" r="3.5" fill="#ff5c96" />
                    <circle cx="314" cy="198" r="9" fill="#4de8f0" fillOpacity=".22" className="why-hub-pulse" />
                    <circle cx="314" cy="198" r="3.5" fill="#5de3ed" />
                    <circle cx="334" cy="294" r="8" fill="#e51864" fillOpacity=".22" className="why-hub-pulse" />
                    <circle cx="334" cy="294" r="3" fill="#ff5c96" />
                    <circle cx="268" cy="176" r="3" fill="#5de3ed" />
                    <circle cx="394" cy="186" r="3" fill="#ff5c96" />
                  </g>
                </svg>
              </div>
              <div className="why-orbit why-orbit-one" />
              <div className="why-orbit why-orbit-two" />
              <span className="why-globe-caption">GLOBAL MARKETS · ONE PERSPECTIVE</span>
            </div>

            <div className="why-side why-side-right">
              <article className="why-card" data-reveal="right" style={{ '--delay': '100ms' }}>
                <span className="why-card-icon">
                  <SvgIcon name="terminal" size={18} />
                </span>
                <small>TRADING TOOLS</small>
                <h3>Three platforms</h3>
                <p>Discover Alt X, FxyFi and Act seamlessly across desktop and mobile.</p>
                <span className="why-card-arrow">
                  <ArrowUpRight size={14} />
                </span>
              </article>

              <article className="why-card" data-reveal="right" style={{ '--delay': '200ms' }}>
                <span className="why-card-icon">
                  <SvgIcon name="headset" size={18} />
                </span>
                <small>HELP WHEN YOU NEED IT</small>
                <h3>Live support</h3>
                <p>Real people ready to help, wherever your next move takes you.</p>
                <span className="why-card-arrow">
                  <ArrowUpRight size={14} />
                </span>
              </article>
            </div>
          </div>

          <div className="why-proof" data-reveal="up" style={{ '--delay': '140ms' }}>
            <div>
              <strong>Since 2008</strong>
              <span>Global experience</span>
            </div>
            <div>
              <strong>2000+</strong>
              <span>Instruments</span>
            </div>
            <div>
              <strong>05</strong>
              <span>Account types</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Live support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Ticker Transition */}
      <div className="sc-marquee" aria-hidden="true">
        <div>
          THE MARKET IS ALWAYS MOVING <span>✦</span> SO ARE WE <span>✦</span> THE MARKET IS ALWAYS MOVING <span>✦</span> SO ARE WE <span>✦</span>
        </div>
      </div>

      {/* Chapter 02: The Advantage */}
      <section className="sc-section sc-features" id="advantage">
        <div className="sc-shell">
          <div className="sc-kicker" data-reveal="up">
            02 / THE ADVANTAGE
          </div>
          <div className="sc-heading-row">
            <h2 data-reveal="up" style={{ '--delay': '60ms' }}>
              Everything you need.
              <br />
              <em>Nothing in your way.</em>
            </h2>
            <p data-reveal="up" style={{ '--delay': '120ms' }}>
              A focused trading environment, shaped around the moments that matter most.
            </p>
          </div>

          <div className="sc-feature-grid">
            {features.map((f, i) => (
              <article
                className="sc-feature"
                key={f.num}
                data-reveal="up"
                style={{ '--delay': `${i * 90}ms` }}
              >
                <div className="sc-feature-top">
                  <span className="sc-feature-num">{f.num} / 04</span>
                  <span className="sc-feature-arrow">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
                <div className="sc-feature-mark">
                  <SvgIcon name={f.icon} size={22} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 03: Sticky Scrollytelling Platform Showcase */}
      <section className="sc-platform" id="platforms" ref={stage}>
        <div className="sc-platform-sticky">
          <div className="sc-shell sc-platform-inner">
            <div className="sc-platform-top">
              <span className="sc-kicker">03 / POWERFUL TRADING PLATFORMS</span>
              <span>SCROLL TO SWITCH WORKSPACES</span>
            </div>

            <div className="sc-platform-copy" key={chapter}>
              <span className="sc-platform-index">0{chapter + 1} / 03</span>
              <h2>
                {activePlatform.name}
                <em>.</em>
              </h2>
              <h3>{activePlatform.headline}</h3>
              <p>{activePlatform.copy}</p>
              <ArrowLink href={site + '/trading/platforms/'}>Explore the platforms</ArrowLink>
            </div>

            <div className="sc-platform-visual">
              <div className="sc-orbit sc-orbit-one" />
              <div className="sc-orbit sc-orbit-two" />
              <div className="sc-phone-wrap">
                <img src="/images/trading-phone-burgundy.png" alt="Trading platform on a mobile device" />
              </div>
              <div className="sc-floating-label sc-floating-left">
                {activePlatform.badgeLeft} <ArrowUpRight size={12} />
              </div>
              <div className="sc-floating-label sc-floating-right">
                {activePlatform.badgeRight} <ArrowUpRight size={12} />
              </div>
            </div>

            <div className="sc-platform-bottom">
              {platformContent.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  className={chapter === i ? 'active' : ''}
                  onClick={() => {
                    const top = scrollY + stage.current.getBoundingClientRect().top;
                    scrollTo({
                      top: top + (stage.current.offsetHeight - innerHeight) * ((i + 0.35) / 3),
                      behavior: 'smooth',
                    });
                  }}
                >
                  <span>0{i + 1}</span>
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 04: Account Types */}
      <section className="sc-section sc-accounts" id="accounts">
        <div className="sc-shell">
          <div className="sc-kicker" data-reveal="up">
            04 / CHOOSE YOUR ACCOUNT TYPE
          </div>
          <div className="sc-heading-row">
            <h2 data-reveal="up" style={{ '--delay': '60ms' }}>
              Find your way
              <br />
              <em>into the market.</em>
            </h2>
            <p data-reveal="up" style={{ '--delay': '120ms' }}>
              Five account tiers. Explore the fit for your experience and trading style.
            </p>
          </div>

          <div className="sc-account-grid">
            <div className="sc-account-tabs" data-reveal="left">
              {plans.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  className={plan === i ? 'active' : ''}
                  onClick={() => setPlan(i)}
                >
                  <span className="sc-tab-num">0{i + 1}</span>
                  <div className="sc-tab-text">
                    <strong>{item.name}</strong>
                    <small>{item.tag}</small>
                  </div>
                  <ArrowUpRight size={16} />
                </button>
              ))}
            </div>

            <div className="sc-account-panel" key={plan} data-reveal="right">
              <span className="sc-account-ghost">0{plan + 1}</span>
              <span className="sc-kicker">
                ACCOUNT 0{plan + 1} / 05 · {activePlan.tag}
              </span>
              <h3>{activePlan.name}</h3>
              <p>{activePlan.summary}</p>
              <div className="sc-account-specs">
                {activePlan.specs.map((spec) => (
                  <span key={spec}>{spec}</span>
                ))}
              </div>
              <ArrowLink href={site + '/trading/account-comparison/'} light>
                Compare account details
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 05: Markets in Motion */}
      <section className="sc-section sc-markets" id="markets">
        <div className="sc-shell">
          <div className="sc-kicker" data-reveal="up">
            05 / MARKET PRICES &amp; SPREADS
          </div>
          <div className="sc-heading-row">
            <h2 data-reveal="up" style={{ '--delay': '60ms' }}>
              Markets in motion.
              <br />
              <em>Opportunity in focus.</em>
            </h2>
            <p data-reveal="up" style={{ '--delay': '120ms' }}>
              Explore the published reference spreads below and follow live prices in the terminal.
            </p>
          </div>

          <div className="sc-market-list" data-reveal="up">
            {marketRows.map(([symbol, group, spread], i) => (
              <a key={symbol} href="https://trading2.capital-street.com/">
                <span>0{i + 1}</span>
                <strong>{symbol}</strong>
                <small>{group}</small>
                <span>Avg. spread {spread}</span>
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
          <p className="sc-market-note">
            Published reference spreads, not live quotes. Trading conditions may change.
          </p>
        </div>
      </section>

      {/* Narrative Pause Band */}
      <section className="sc-band">
        <div className="sc-shell">
          <p data-reveal="up">YOUR NEXT MOVE STARTS WITH A CLEARER VIEW</p>
          <h2 data-reveal="up" style={{ '--delay': '80ms' }}>
            Stay curious.
            <br />
            <em>Stay ahead.</em>
          </h2>
          <span className="sc-band-line" data-reveal="up" style={{ '--delay': '140ms' }} />
        </div>
      </section>

      {/* Chapter 06: Community & Insights */}
      <section className="sc-section sc-voices">
        <div className="sc-shell">
          <div className="sc-kicker" data-reveal="up">
            06 / WHAT OUR TRADERS SAY
          </div>
          <div className="sc-heading-row">
            <h2 data-reveal="up" style={{ '--delay': '60ms' }}>
              A global community.
              <br />
              <em>One shared ambition.</em>
            </h2>
            <p data-reveal="up" style={{ '--delay': '120ms' }}>
              Discover the trading community and learn more about Capital Street FX.
            </p>
          </div>

          <div className="sc-voices-row">
            <div className="sc-voice-numeric" data-reveal="left">
              <strong>1M+</strong>
              <span>Traders, as reported by Capital Street FX</span>
            </div>
            <div className="sc-voice-quote" data-reveal="right">
              <span>“</span>
              <p>Every trader has a different perspective. We create space for yours.</p>
              <ArrowLink href={site}>Explore Capital Street FX</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section className="sc-section sc-insights" id="insights">
        <div className="sc-shell">
          <div className="sc-kicker" data-reveal="up">
            07 / LATEST NEWS &amp; INSIGHTS
          </div>
          <div className="sc-heading-row">
            <h2 data-reveal="up" style={{ '--delay': '60ms' }}>
              See beyond
              <br />
              <em>the headline.</em>
            </h2>
            <ArrowLink href={site + '/market-analysis/daily-market-analysis/'}>
              More market analysis
            </ArrowLink>
          </div>

          <div className="sc-insight-grid">
            {insightCards.map((card, i) => (
              <a
                data-reveal="up"
                style={{ '--delay': `${i * 90}ms` }}
                className="sc-insight"
                href={site + card.path}
                key={card.tag}
              >
                <div className={`sc-insight-art art-${card.tone}`}>
                  <div className="sc-insight-badge">
                    <SvgIcon name={card.icon} size={32} />
                  </div>
                </div>
                <small>{card.tag}</small>
                <h3>{card.title}</h3>
                <b>
                  Read more <ArrowUpRight size={13} />
                </b>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sc-section sc-faq">
        <div className="sc-shell sc-faq-grid">
          <div>
            <div className="sc-kicker" data-reveal="up">
              08 / GOOD TO KNOW
            </div>
            <h2 data-reveal="up" style={{ '--delay': '60ms' }}>
              Questions?
              <br />
              <em>Start here.</em>
            </h2>
          </div>

          <div>
            {faqs.map(([q, a], i) => (
              <div
                className={`sc-faq-item ${faq === i ? 'open' : ''}`}
                key={q}
                data-reveal="up"
                style={{ '--delay': `${i * 70}ms` }}
              >
                <button
                  type="button"
                  onClick={() => setFaq(faq === i ? null : i)}
                  aria-expanded={faq === i}
                >
                  <span>{q}</span>
                  <i>{faq === i ? '−' : '+'}</i>
                </button>
                <div className="sc-faq-body">
                  <p>{a}</p>
                </div>
              </div>
            ))}
            <ArrowLink href={site + '/help/faq/'}>Explore all FAQs</ArrowLink>
          </div>
        </div>
      </section>

      {/* Chapter 07: Final CTA */}
      <section className="sc-final" id="start">
        <div className="sc-shell">
          <div className="sc-kicker" data-reveal="up">
            THE NEXT CHAPTER IS YOURS
          </div>
          <h2 data-reveal="up" style={{ '--delay': '60ms' }}>
            Ready when
            <br />
            <em>you are.</em>
          </h2>
          <p data-reveal="up" style={{ '--delay': '120ms' }}>
            Explore the markets. Find your platform. Make your move.
          </p>
          <div className="sc-final-actions" data-reveal="up" style={{ '--delay': '160ms' }}>
            <ArrowLink href={site + '/open-an-account/'} light>
              Open an account
            </ArrowLink>
            <ArrowLink href={site + '/trading/platforms/'}>Explore platforms</ArrowLink>
          </div>
          <div className="sc-final-word" aria-hidden="true">
            CAPITAL STREET
          </div>
        </div>
      </section>

      <ReferenceFooter />
    </div>
  );
}
