import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, ChevronDown, Coins, MapPin, Trophy, Users, FileText, Code2, Flag, CheckCircle2, Clock3, ClipboardList, Mic2, MonitorPlay, MessagesSquare, Handshake, GraduationCap, Sparkles, Award, Building2, LayoutGrid, CircleHelp, X } from 'lucide-react';
import Footer from '@/components/Footer';
import SharkRegistrationButton from '@/components/SharkRegistrationButton';
import SharkTimeline from '@/components/OceanSharkTimeline';
import { SectionKicker } from '@/components/ui';
import { useEventReveals } from '@/hooks/useEventReveals';
import './SharkHack.css';


const UNSTOP_URL =
  'https://unstop.com/o/yMCDfb3?utm_medium=Share&utm_source=ektayad92074&utm_campaign=Online_coding_challenge';
const WHATSAPP_GUIDELINES_URL = 'https://chat.whatsapp.com/JE26QPC5gfeC28aDUTcE4S';
const WHATSAPP_CONNECT_URL = 'https://chat.whatsapp.com/J9k8UQjyQto3NymZOk2v1R';

const finaleDate = '23 January 2027';
const timeline = [
  { title: 'Stage 1: Online Submission (Live)', timing: '03 Dec 2026 – 10 Jan 2027', description: 'Submit both the official PPT template (on Unstop) and a working prototype (deployed link or GitHub repo) by 10 Jan 2027, 11:59 PM IST.', icon: FileText },
  { title: 'Shortlist Announcement', timing: 'Top 75 Teams', description: 'Top 75 teams from Stage 1 are shortlisted for the offline Grand Finale in Delhi NCR.', icon: CheckCircle2 },
  { title: 'Stage 2: The Shark Room (Grand Finale)', timing: '23 January 2027 · 9:00 AM – 7:00 PM IST', location: 'Delhi NCR', description: 'Shortlisted teams pitch & demo live to the Sharks, followed by jury Q&A, Impulse Credits negotiation, stand-up comedy, and the same-day award ceremony.', icon: Trophy },
];

const sharkRoom = [
  { label: 'Pitch', icon: Mic2, title: 'Tell the story behind your solution.', description: 'Present your solution to the judging panel. Explain the problem, who it helps and why someone would choose what you’ve built.', caption: 'Judged on innovation, feasibility, business potential & pitching.' },
  { label: 'Demo', icon: MonitorPlay, title: 'Show your prototype in action.', description: 'Demonstrate what you have built and how it works. Give the judges a clear view of your working prototype beyond the presentation.', caption: 'Execution and problem-solving carry equal weight.' },
  { label: 'Answer', icon: MessagesSquare, title: 'Take questions from the Sharks.', description: 'The judges will challenge your approach in live jury Q&A. Be ready to explain what makes your solution different and scalable.', caption: 'Know your product. Defend your choices.' },
  { label: 'Negotiate', icon: Handshake, title: 'Earn Impulse Credits.', description: 'Sharks award Impulse Credits during your pitch. The team with the highest total credits wins at the same-day award ceremony.', caption: 'Competition credits, not real equity or money.' },
];

const faqs = [
  {
    question: 'What do I need to submit in Stage 1?',
    answer: 'You must submit both the official PPT (using the template on Unstop) and a working prototype (either a deployed link or a GitHub repository) by 10 January 2027, 11:59 PM IST. Both are compulsory for shortlisting.',
  },
  {
    question: 'Who is eligible to participate?',
    answer: 'Shark Hack is open to all college students across India (1–4 members per team) across Undergraduate, Postgraduate, Engineering, Management, Arts, Commerce, Sciences, Law, Medical, and other streams. Cross-college, cross-year, and multidisciplinary teams are welcome.',
  },
  {
    question: 'How does the Delhi NCR Grand Finale work?',
    answer: 'Top 75 teams from Stage 1 are shortlisted for the offline Grand Finale in Delhi NCR on 23 January 2027 (9:00 AM – 7:00 PM IST), featuring live pitching, jury Q&A, a stand-up comedy session, and the same-day award ceremony.',
  },
  {
    question: 'What are Impulse Credits? Am I selling my project?',
    answer: 'Impulse Credits are a competition mechanism, not real money. Sharks award credits during your pitch to evaluate your solution; the team with the highest total credits wins. You are not selling your company.',
  },
  {
    question: 'What details are still to be announced?',
    answer: 'Tracks/problem statements and the exact Delhi NCR venue address will be announced soon. Official registration is live on Unstop until 10 January 2027.',
  },
];

const sectionLinks = [
  ['overview', 'Overview'],
  ['timeline', 'Timeline'],
  ['shark-room', 'The Shark Room'],
  ['prizes', 'Prizes'],
  ['partners', 'Partners'],
  ['faq', 'FAQs'],
] as const;

type SectionId = (typeof sectionLinks)[number][0];
const sectionIcons = { overview: LayoutGrid, timeline: Calendar, 'shark-room': Mic2, prizes: Trophy, partners: Handshake, faq: CircleHelp };

const faqIcons = [FileText, Users, MapPin, Coins, Calendar];
const focusStyle = ' shark-focus';

export default function SharkHack() {
  const pageRef = useRef<HTMLDivElement>(null);
  useEventReveals(pageRef);
  const { hash, pathname, search } = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<SectionId>('overview');
  const [roomStep, setRoomStep] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const selectedRoomStep = sharkRoom[roomStep];
  const RoomIcon = selectedRoomStep.icon;
  const focusPanel = useRef(false);

  const selectSection = (id: SectionId, moveFocusToPanel = false) => {
    setMobileMenuOpen(false);
    focusPanel.current = moveFocusToPanel;
    if (hash === '#' + id) {
      document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      if (moveFocusToPanel) document.getElementById(id)?.focus({ preventScroll: true });
      return;
    }
    navigate({ pathname, search, hash: '#' + id }, { preventScrollReset: true });
  };

  const panelProps = (id: SectionId) => ({
    'aria-labelledby': 'tab-' + id,
    tabIndex: -1,
  });

  useEffect(() => {
    let frame = 0;
    const updateSection = () => {
      frame = 0;
      let current: SectionId = 'overview';
      for (const [id] of sectionLinks) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 200) current = id;
      }
      setActiveSection(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(updateSection); };
    updateSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeOutside = (event: PointerEvent) => {
      if (!mobileMenuRef.current?.contains(event.target as Node)) setMobileMenuOpen(false);
    };
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMobileMenuOpen(false);
      mobileMenuButtonRef.current?.focus({ preventScroll: true });
    };
    const breakpoint = window.matchMedia('(max-width: 900px)');
    const closeOnResize = () => { if (!breakpoint.matches) setMobileMenuOpen(false); };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    breakpoint.addEventListener('change', closeOnResize);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
      breakpoint.removeEventListener('change', closeOnResize);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const id = sectionLinks.find(([section]) => section === hash.slice(1))?.[0];
      if (!id) return;
      const panel = document.getElementById(id);
      panel?.scrollIntoView({ block: 'start', behavior: 'instant' });
      if (focusPanel.current) {
        panel?.focus({ preventScroll: true });
        focusPanel.current = false;
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    // The event is a continuous document; section links scroll to their content.
    <div className="shark-hack-page shark-scroll-page" ref={pageRef} data-lenis-prevent>
      <main>
        <nav aria-label="Shark Hack sections" className="shark-section-nav">
          <div className="shark-mobile-navigation" ref={mobileMenuRef}>
            <div className="shark-mobile-shortcuts">
              <Link to="/events" className={'shark-mobile-tab shark-events-tab' + focusStyle}>
                <ArrowLeft aria-hidden="true" className="w-3.5 h-3.5" />
                <span>Events</span>
              </Link>
              {sectionLinks.slice(0, 1).map(([id, label]) => {
                const Icon = sectionIcons[id];
                return <button key={id} type="button" className={'shark-mobile-tab' + focusStyle} aria-current={activeSection === id ? 'location' : undefined} aria-controls={id} onClick={() => selectSection(id)}><span className={'shark-nav-icon shark-nav-icon-' + id}><Icon aria-hidden="true" /></span>{label}</button>;
              })}
              <button ref={mobileMenuButtonRef} type="button" className={'shark-mobile-tab shark-mobile-more' + focusStyle} aria-expanded={mobileMenuOpen} aria-controls="shark-mobile-section-menu" data-active={!['overview'].includes(activeSection)} onClick={() => setMobileMenuOpen(open => !open)}><LayoutGrid aria-hidden="true" />More<span className="shark-mobile-menu-indicator" aria-hidden="true" /></button>
              <SharkRegistrationButton onOpen={() => setMobileMenuOpen(false)} />
            </div>
            <div id="shark-mobile-section-menu" className="shark-mobile-section-menu" hidden={!mobileMenuOpen}>
              <div className="shark-mobile-menu-heading"><span>Explore Shark Hack</span><button type="button" aria-label="Close section menu" className={focusStyle} onClick={() => { setMobileMenuOpen(false); mobileMenuButtonRef.current?.focus(); }}><X aria-hidden="true" /></button></div>
              <div className="shark-mobile-menu-grid">
                {sectionLinks.slice(1).map(([id, label]) => {
                  const Icon = sectionIcons[id];
                  return <button key={id} type="button" className={'shark-mobile-menu-option' + focusStyle} aria-current={activeSection === id ? 'location' : undefined} aria-controls={id} onClick={() => {
                    selectSection(id, true);
                  }}><span className={'shark-nav-icon shark-nav-icon-' + id}><Icon aria-hidden="true" /></span><span>{label}</span></button>;
                })}
              </div>
            </div>
          </div>
          <div className="shark-content-width shark-section-nav-inner">
            <Link to="/events" className={'shark-section-link shark-events-tab' + focusStyle}>
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Events</span>
            </Link>
            {sectionLinks.map(([id, label]) => {
              const TabIcon = sectionIcons[id];
              return (
              <button key={id} id={'tab-' + id} type="button" aria-current={activeSection === id ? 'location' : undefined} aria-controls={id} onClick={() => selectSection(id, true)} className={'shark-section-link' + (id === 'prizes' ? ' shark-prizes-tab' : '') + focusStyle}>
                <span className={'shark-nav-icon shark-nav-icon-' + id}><TabIcon aria-hidden="true" />{id === 'prizes' && <Sparkles className="shark-trophy-sparkle" aria-hidden="true" />}</span>{label}
              </button>
              );
            })}
            <SharkRegistrationButton />
          </div>
        </nav>

        <section id="overview" {...panelProps('overview')}>
          <div className="shark-hero">
            <div className="shark-hero-atmosphere" aria-hidden="true">
              <img src="/images/shark-hack-banner.jpg" alt="" width="1600" height="639" fetchPriority="high" className="shark-hero-art" />
            </div>
            <div className="shark-content-width">
            <div className="shark-hero-content">
              <div className="flex justify-center mb-4">
                <SectionKicker label="ALL-INDIA HACKATHON // FINALE" />
              </div>
              <h1 id="shark-hack-title" className="shark-hero-title">SHARK <span>HACK</span></h1>
              <p className="shark-hero-tagline">Don’t just build. <span>Make them believe.</span></p>
              <p className="shark-hero-description">Build a solution to a surprise problem. Earn your place in the Delhi final, then pitch, demonstrate and negotiate its value with the Sharks.</p>
              <div className="shark-hero-actions">
                <a
                  href={UNSTOP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={'shark-primary-button' + focusStyle}
                >
                  <span>Register on Unstop</span>
                  <span className="shark-button-arrow"><ArrowRight aria-hidden="true" /></span>
                </a>
                <button type="button" onClick={() => selectSection('timeline', true)} className={'shark-secondary-button' + focusStyle}><span>Explore the timeline</span><span className="shark-button-arrow"><ArrowRight aria-hidden="true" /></span></button>
              </div>
              <p className="shark-hero-note"><CheckCircle2 aria-hidden="true" /> Stage 1 Live until 10 Jan 2027 · Official PPT template + working prototype required.</p>
              <button type="button" onClick={() => selectSection('prizes', true)} className={'shark-rewards-preview' + focusStyle}><Trophy aria-hidden="true" /><span>₹10,00,000+ in Developer Credits, PPIs &amp; Goodies</span><ArrowRight aria-hidden="true" /></button>
              <div className="shark-hero-process" aria-label="Build, pitch, negotiate, close"><span><Code2 aria-hidden="true" />Build</span><ArrowRight aria-hidden="true" /><span><Mic2 aria-hidden="true" />Pitch</span><ArrowRight aria-hidden="true" /><span><Handshake aria-hidden="true" />Negotiate</span><ArrowRight aria-hidden="true" /><span><Flag aria-hidden="true" />Close</span></div>
            </div>
            <dl className="shark-event-facts">
              <div className="shark-fact-card">
                <dt><span className="shark-fact-icon"><Calendar aria-hidden="true" /></span> Grand finale date</dt>
                <dd><strong>23 Jan</strong><span className="shark-fact-unit">2027 · 9 AM – 7 PM IST</span><span className="shark-fact-note"><Clock3 aria-hidden="true" /> Stage 1 closes 10 Jan 2027</span></dd>
              </div>
              <div className="shark-fact-card">
                <dt><span className="shark-fact-icon"><MapPin aria-hidden="true" /></span> The offline final</dt>
                <dd><strong>Delhi NCR</strong><span className="shark-fact-unit">Top 75 shortlisted teams</span><span className="shark-fact-note">Exact venue TBA</span></dd>
              </div>
              <div className="shark-fact-card">
                <dt><span className="shark-fact-icon"><Users aria-hidden="true" /></span> Eligibility &amp; team</dt>
                <dd><strong>1–4</strong><span className="shark-fact-unit">College students across India</span><span className="shark-fact-note">UG/PG · Cross-college &amp; multidisciplinary</span></dd>
              </div>
              <div className="shark-fact-card shark-fact-prize">
                <dt><span className="shark-fact-icon"><Trophy aria-hidden="true" /></span> Prizes &amp; hiring</dt>
                <dd><strong>₹10L+</strong><span className="shark-fact-unit">Developer credits &amp; perks</span><span className="shark-fact-note">PPIs, internships &amp; Women-in-Tech prize</span></dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[#9AA8C2]">
              <span className="font-mono uppercase tracking-wider text-[#93C5FD]">WhatsApp Community:</span>
              <a
                href={WHATSAPP_GUIDELINES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={'underline hover:text-white transition-colors' + focusStyle}
              >
                Official Announcements Group ↗
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={WHATSAPP_CONNECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={'underline hover:text-white transition-colors' + focusStyle}
              >
                Participant Connect Group ↗
              </a>
            </div>
          </div>
          </div>
        </section>

        <section id="timeline" {...panelProps('timeline')} className="shark-section shark-journey-section">
          <div className="shark-content-width">
            <div className="shark-section-heading">
              <div>
                <SectionKicker number="01" label="TIMELINE // THE JOURNEY" className="mb-4" />
                <h2 id="timeline-title">Your path to<br />the <em>Shark Room.</em></h2>
              </div>
              <p className="shark-section-intro">From ideas to impact: follow the journey to SHARK HACK.</p>
            </div>
            <SharkTimeline steps={timeline} />
          </div>
        </section>

        <section id="shark-room" {...panelProps('shark-room')} className="shark-section shark-room-section">
          <div className="shark-content-width">
            <div className="shark-section-heading">
              <div>
                <SectionKicker number="02" label="FINALS // THE SHARK ROOM" className="mb-4" />
                <h2 id="shark-room-title">What happens in<br />the <em>Shark Room?</em></h2>
              </div>
              <p className="shark-section-intro">Meet the judges, present your solution and defend its value. Follow the four stages of the offline final.</p>
            </div>
            <div className="shark-room-explorer">
              <div className="shark-room-choices" role="group" aria-label="Explore the Shark Room">
                {sharkRoom.map(({ label, icon: Icon }, index) => (
                  <button key={label} id={'room-choice-' + index} type="button" aria-pressed={roomStep === index} aria-controls="shark-room-detail" onClick={() => setRoomStep(index)} className={'shark-room-choice' + focusStyle}>
                    <span className="shark-colour-icon"><Icon aria-hidden="true" /></span><span className="shark-room-choice-label"><small>Step {index + 1}</small><strong>{label}</strong></span>{index < sharkRoom.length - 1 && <ArrowRight className="shark-room-choice-connector" aria-hidden="true" />}
                  </button>
                ))}
              </div>
              <div id="shark-room-detail" className="shark-room-detail" role="region" aria-labelledby={'room-choice-' + roomStep} aria-live="polite">
                <div className="shark-room-detail-copy"><p className="shark-room-kicker">Step {roomStep + 1} of {sharkRoom.length} / {selectedRoomStep.label}</p><h3>{selectedRoomStep.title}</h3><p>{selectedRoomStep.description}</p><div className="shark-room-caption"><Sparkles aria-hidden="true" />{selectedRoomStep.caption}</div></div>
                <div className="shark-room-step-mark" aria-hidden="true"><span>{String(roomStep + 1).padStart(2, '0')}</span><RoomIcon /></div>
              </div>
            </div>
          </div>
        </section>

        <section id="prizes" {...panelProps('prizes')} className="shark-section shark-prizes-section">
          <div className="shark-content-width">
            <div className="shark-section-heading">
              <div>
                <SectionKicker number="03" label="REWARDS // PRIZE POOL" className="mb-4" />
                <h2 id="prizes-title">Prizes</h2>
              </div>
              <div className="shark-section-symbol" aria-hidden="true"><Trophy /></div>
            </div>
            <div className="shark-prize-grid">
              {[
                { place: 'First place', rank: '1', badge: '1ST', className: 'main', icon: Trophy, detail: 'Pre-Placement Interview (PPI), $5,000+ developer credits, remote internship interviews & exclusive goodies.' },
                { place: 'Second place', rank: '2', badge: '2ND', className: 'second', icon: Award, detail: 'Pre-Placement Interview (PPI), $3,500+ developer credits, remote internship interviews & exclusive goodies.' },
                { place: 'Third place', rank: '3', badge: '3RD', className: 'third', icon: Award, detail: 'Pre-Placement Interview (PPI), $3,000+ developer credits, remote internship interviews & exclusive goodies.' },
              ].map(({ place, rank, badge, className, icon: Icon, detail }) => (
                <article key={rank} className={'shark-prize-card shark-prize-card-' + className}>
                  <div className="shark-prize-top"><span className="shark-prize-icon"><Icon aria-hidden="true" /></span><span>{badge}</span></div>
                  <p className="shark-prize-description relative z-10">{detail}</p>
                  <span className="shark-prize-rank" aria-hidden="true">{rank}</span>
                  <h3>{place}</h3>
                </article>
              ))}
            </div>
            <section className="shark-special-prizes" aria-labelledby="special-prizes-title">
              <h3 id="special-prizes-title">Special Hack Categories &amp; Perks</h3>
              <article className="shark-special-prize-card">
                <span className="shark-special-prize-icon"><Users aria-hidden="true" /></span>
                <h4>Best All-Women Team</h4>
                <p className="shark-prize-description">Free 1-year domain registration &amp; exclusive goodies. All eligible participants receive a participation certificate (released within 30 days).</p>
              </article>
            </section>
          </div>
        </section>

        <section id="partners" {...panelProps('partners')} className="shark-section shark-partners-section">
          <div className="shark-content-width">
            <div className="shark-section-heading"><div><SectionKicker number="04" label="PARTNERS // ECOSYSTEM" className="mb-4" /><h2>Our sponsors.<br /><em>Our community partners.</em></h2></div></div>
            <div className="shark-partner-grid">
              <div className="shark-partner-card"><div className="shark-partner-heading"><span className="shark-colour-icon"><Building2 aria-hidden="true" /></span><h3>Sponsors</h3></div><div className="shark-partner-empty"><p>To be announced</p></div></div>
              <div className="shark-partner-card"><div className="shark-partner-heading"><span className="shark-colour-icon"><Handshake aria-hidden="true" /></span><h3>Community Partners</h3></div><div className="shark-partner-empty"><p>To be announced</p></div></div>
            </div>
          </div>
        </section>

        <section id="faq" {...panelProps('faq')} className="shark-section">
          <div className="shark-content-width shark-faq-layout">
            <div><SectionKicker number="05" label="INTEL // FREQUENTLY ASKED" className="mb-4" /><h2 id="faq-title">Good questions.<br /><em>Clear answers.</em></h2></div>
            <div className="shark-faq-list">
              {faqs.map(({ question, answer }, index) => {
                const FaqIcon = faqIcons[index];
                return (
                <details key={question} className="shark-faq-item">
                  <summary className={focusStyle}><span className="shark-faq-icon shark-colour-icon"><FaqIcon aria-hidden="true" /></span><span>{question}</span><span className="shark-disclosure-icon"><ChevronDown aria-hidden="true" /></span></summary>
                  <p>{answer}</p>
                </details>
                );
              })}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
