import React from 'react';
import './reference-footer.css';

const base = 'https://www.capitalstreetfx.com';
const groups = [
  {title:'Company', icon:'company', links:[['About Us','/company/about-us/'],['Contact Us','/company/contact-us/'],['Regulations','/company/regulations/']]},
  {title:'Trading', icon:'trading', links:[['Instruments','/trading/markets/instruments/'],['Platforms','/trading/platforms/'],['Markets Offered','/trading/markets/']]},
  {title:'Resources', icon:'resources', links:[['Daily Market Analysis','/market-analysis/daily-market-analysis/'],['Economic Calendar','/economic-calendar/'],['Market Insights','/market-analysis/market-insights/']]},
  {title:'Your Questions Answered', icon:'help', links:[['FAQ','/help/faq/'],['Knowledge Base','/help/knowledge-base/']]},
];
const policies = [
  ['Online Security Notice','online-security-notice'],['Privacy Policy','privacy-policy'],['Regulatory Disclosures','regulatory-disclosures'],
  ['Terms & Conditions','terms-conditions'],['Important Risk Disclosure','important-risk-disclosure'],['KYC Policy','kyc-policy'],
  ['Checklist for Trade Rejection','checklist-for-trade-rejection'],['Comprehensive Due Diligence','comprehensive-due-diligence'],
  ['Comprehensive Policy','comprehensive-policy'],['Anti-Money Laundering','anti-money-laundering'],['Cancellation & Refund','cancellation-refund-cancellation'],
];
const socials = [
  ['Facebook','https://www.facebook.com/capitalstreetfx'],
  ['X','https://twitter.com/capitalstreetfx'],
  ['LinkedIn','https://www.linkedin.com/company/capital-street-fx/'],
  ['YouTube','https://www.youtube.com/@CapitalStreet'],
  ['Instagram','https://www.instagram.com/capitalstreet_fx/'],
];
function GroupIcon({name}){const shapes={
  company:<>
    <path d="M3 21h18"/>
    <path d="M5 21V7l7-4 7 4v14"/>
    <path d="M9 21v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4"/>
    <path d="M9 10h1.5M13.5 10H15M9 13.5h1.5M13.5 13.5H15"/>
  </>,
  trading:<>
    <path d="M3 3v18h18"/>
    <path d="m7 14 4-4 3 3 5-6"/>
    <path d="M16 7h3v3"/>
  </>,
  resources:<>
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>
    <path d="M8 7h7M8 11h5"/>
  </>,
  help:<>
    <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 1 1 17 0Z"/>
    <path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.8c0 1.6-2.4 2-2.4 3.4"/>
    <circle cx="12" cy="16.4" r=".75" fill="currentColor" stroke="none"/>
  </>
};return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[name]}</svg>}
function LinkArrow(){return <svg className="ref-link-arrow" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6"/></svg>}
function SocialIcon({name}){const paths={Facebook:<path d="M14.2 8H16V5h-2.2C11.3 5 10 6.4 10 9v2H8v3h2v6h3v-6h2.4l.4-3H13V9c0-.7.2-1 1.2-1Z" fill="currentColor" stroke="none"/>,X:<path d="M17.5 4h2.6l-5.7 6.5L21 20h-5.2l-4.1-5.3L7 20H4.4l6.1-7L4 4h5.3l3.7 4.9L17.5 4Zm-.9 14.4h1.4L8.5 5.5H7l9.6 12.9Z" fill="currentColor" stroke="none"/>,LinkedIn:<><rect x="4" y="9" width="3" height="11" rx=".4" fill="currentColor" stroke="none"/><circle cx="5.5" cy="5.5" r="1.5" fill="currentColor" stroke="none"/><path d="M11 20v-11h3v1.4c.7-1 1.7-1.6 3-1.6 2.3 0 3 1.4 3 3.6V20h-3v-6.5c0-1.3-.4-2-1.5-2-1 0-1.5.7-1.5 2V20Z" fill="currentColor" stroke="none"/></>,YouTube:<><rect x="3" y="6" width="18" height="12" rx="3.5"/><path d="m10 9.2 5 2.8-5 2.8Z" fill="currentColor" stroke="none"/></>,Instagram:<><rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/></>};return <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>}
function Icon({name}) {return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{name==='mail'?<><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="m3.5 7.5 8.5 5.8 8.5-5.8"/></>:<><path d="M19 10c0 5.2-7 11-7 11S5 15.2 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></>}</svg>}
export default function ReferenceFooter(){return <footer className="ref-footer" id="footer"><div className="ref-footer-inner">
  <div className="ref-contact-strip">
    <a href="https://www.google.com/maps/search/?api=1&query=Pinpoint+Business+Park+Calebasses+Mauritius" target="_blank" rel="noreferrer" className="ref-contact"><span className="ref-contact-icon"><Icon name="pin"/></span><span>Pinpoint Business Park, Block No. 3,<br/>Unit 314, Calebasses, Pamplemousses,<br/>Mauritius</span></a>
    <a href="https://www.google.com/maps/search/?api=1&query=Griffith+Corporate+Centre+Beachmont+Kingstown+Saint+Vincent" target="_blank" rel="noreferrer" className="ref-contact"><span className="ref-contact-icon"><Icon name="pin"/></span><span>Suite 305, Griffith Corporate Centre,<br/>Beachmont, Kingstown, Saint Vincent<br/>and the Grenadines, P.O. Box 1510</span></a>
    <div className="ref-contact"><span className="ref-contact-icon"><Icon name="mail"/></span><span><a href="mailto:support@capitalstreetfx.com"><strong>support@capitalstreetfx.com</strong></a><small>Email</small><small>+91 XXXXX XXXXX &nbsp;·&nbsp; +971 XX XXX XXXX</small></span></div>
  </div>
  <div className="ref-link-columns">{groups.map((group)=><div className="ref-link-column" key={group.title}><div className="ref-group-heading"><span className="ref-group-icon" aria-hidden="true"><GroupIcon name={group.icon}/></span><h3>{group.title}</h3></div><ul>{group.links.map(([label,path])=><li key={label}><a href={base+path}><span>{label}</span><LinkArrow/></a></li>)}</ul></div>)}</div>
  <div className="ref-legal"><p>You must be at least 18 years old, or of legal age as defined by your country, to register an account with <strong>Capital Street FX / Capital Street Intermarkets Limited / Capital Street Bancclear Corporation.</strong> By registering, you confirm that you are doing so voluntarily, without solicitation from these entities.</p><p>Capital Street FX and its servicing entities do not target website services to individuals where such activity is prohibited by local law or regulation. It is the user’s responsibility to comply with applicable local laws, and information on this website may not be appropriate for all jurisdictions.</p><p>Institutional clients, STP accounts and promotions are managed by <strong>Capital Street Bancclear Corporation</strong>, registered in Saint Vincent and the Grenadines under FSA number <strong>22064-IBC-2014</strong>. Its registered office is Suite 305, Griffith Corporate Centre, Beachmont, Kingstown, Saint Vincent and the Grenadines, P.O. Box 1510.</p><p>ECN and prime accounts are managed by <strong>Capital Street Intermarkets Limited</strong>, registered in Mauritius and regulated by the FSC under license number <strong>C112010690</strong>.</p><p>Technology services are provided by <strong>Artha Labs</strong>, registered in the United Arab Emirates. These entities operate under the Capital Street FX brand and trademarks. Confirm which company will service your account after onboarding.</p><p className="ref-risk">Trading leveraged CFDs carries a high risk of losing your deposit.</p></div>
  <nav className="ref-policies" aria-label="Legal policies">{policies.map(([label,path])=><a href={base+'/'+path+'/'} key={path}>{label}</a>)}</nav>
  <div className="ref-bottom"><div className="ref-copyright">© {new Date().getFullYear()} <strong>Capital Street FX</strong>. All rights reserved.</div><div className="ref-social"><span>Follow us</span>{socials.map(([label,url])=><a href={url} target="_blank" rel="noreferrer" aria-label={label} key={label}><SocialIcon name={label}/></a>)}</div></div>
</div></footer>}
