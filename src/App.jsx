import React, { useEffect, useMemo, useState, useRef } from 'react';
import { CalendarDays, MapPin, ArrowUpRight, Heart, Sparkles, Navigation } from 'lucide-react';

const MAP_URL = 'https://maps.app.goo.gl/DjDycLo6BJWo8a1P7';
// No ceremony time was provided, so the countdown targets the start of the wedding date in India.
const WEDDING_DATE = new Date('2026-12-12T00:00:00+05:30');

function getTimeLeft() {
  const diff = Math.max(0, WEDDING_DATE.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
    complete: diff === 0,
  };
}

function FloatingLeaves() {
  const leaves = useMemo(() => Array.from({ length: 19 }, (_, i) => ({
    id: i,
    left: `${(i * 37 + 7) % 100}%`,
    delay: `${(i * 1.73) % 17}s`,
    duration: `${13 + ((i * 7) % 12)}s`,
    size: `${12 + ((i * 5) % 11)}px`,
    rotate: `${(i * 47) % 180}deg`,
    tone: i % 3,
  })), []);
  return <div className="leaf-layer" aria-hidden="true">{leaves.map(leaf => <span key={leaf.id} className={`falling-leaf leaf-tone-${leaf.tone}`} style={{ left: leaf.left, animationDelay: leaf.delay, animationDuration: leaf.duration, width: leaf.size, height: `calc(${leaf.size} * 1.8)`, transform: `rotate(${leaf.rotate})` }} />)}</div>;
}

function WeddingRings() {
  return <svg className="wedding-rings" viewBox="0 0 150 86" fill="none" aria-label="Two interlocked wedding rings">
    <ellipse cx="58" cy="43" rx="31" ry="24" transform="rotate(-28 58 43)" stroke="currentColor" strokeWidth="3" />
    <ellipse cx="91" cy="43" rx="31" ry="24" transform="rotate(28 91 43)" stroke="currentColor" strokeWidth="3" />
    <path d="M39 23l8-5 8 5M102 63l8 5 8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M58 15l4-7 4 7M88 71l4 7 4-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>;
}

function addToCalendar() {
  // An all-day calendar entry is used because the ceremony time has not been supplied.
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Nishitha and Mohan Sai//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', 'UID:nishitha-mohan-sai-wedding-20261212@invitation',
    'DTSTAMP:20261206T000000Z', 'DTSTART;VALUE=DATE:20261212', 'DTEND;VALUE=DATE:20261213',
    'SUMMARY:Wedding of Nishitha & Mohan Sai',
    'DESCRIPTION:With love, we invite you to celebrate the wedding of Nishitha and Mohan Sai.',
    `LOCATION:${MAP_URL}`, `URL:${MAP_URL}`, 'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Nishitha-Mohan-Sai-Wedding.ics';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function Countdown() {
  const [time, setTime] = useState(getTimeLeft);
  useEffect(() => {
    const timer = window.setInterval(() => setTime(getTimeLeft()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const values = [
    ['Days', time.days], ['Hours', time.hours], ['Minutes', time.minutes], ['Seconds', time.seconds]
  ];
  return <div className="countdown" aria-label="Countdown to the wedding">
    {time.complete ? <p className="wedding-day-live">Today is the wedding day! <Heart size={17} fill="currentColor" /></p> : values.map(([label, value]) => (
      <div className="time-tile" key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>
    ))}
  </div>;
}

function TempleIllustration() {
  return <svg className="temple-art" viewBox="0 0 720 260" role="img" aria-label="Illustration of a traditional South Indian temple">
    <defs><linearGradient id="stone" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#d9ad69"/><stop offset="1" stopColor="#9f6638"/></linearGradient></defs>
    <path d="M62 225h596M105 210h510M145 190h430" stroke="#b9864d" strokeWidth="3" strokeLinecap="round" />
    <path d="M165 190V130h390v60M145 130h430l-25-17H170z" fill="url(#stone)" stroke="#9f6638" strokeWidth="2" />
    {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${190 + i * 43},0)`}>
      <path d="M0 190v-48m-10 0h20m-8-8h-4m-7 56h18" stroke="#f4dfb7" strokeWidth="5" strokeLinecap="round" />
      <path d="M-12 142q12-19 24 0" fill="none" stroke="#9f6638" strokeWidth="2" />
    </g>)}
    <path d="M250 113V70h220v43M230 70h260l-20-13H250z" fill="url(#stone)" stroke="#9f6638" strokeWidth="2" />
    <path d="M280 57V39h160v18M260 39h200l-18-12H278z" fill="url(#stone)" stroke="#9f6638" strokeWidth="2" />
    <path d="M315 27V13h90v14M300 13h120l-12-8h-96z" fill="url(#stone)" stroke="#9f6638" strokeWidth="2" />
    <path d="M340 5q20-12 40 0" fill="none" stroke="#9f6638" strokeWidth="3" />
    <path d="M315 190v-44q45-65 90 0v44" fill="#71342b" stroke="#e8c58d" strokeWidth="4" />
    <path d="M330 190v-39q30-45 60 0v39" fill="#3f201c" />
    <path d="M60 225q24-26 48 0m504 0q24-26 48 0" fill="none" stroke="#6e7d46" strokeWidth="7" strokeLinecap="round" />
    <path d="M82 219l-10-18m20 18 10-20m516 20 10-18m-20 18-10-20" stroke="#6e7d46" strokeWidth="4" strokeLinecap="round" />
  </svg>;
}


function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const startMusic = async () => {
      if (startedRef.current || !audioRef.current) return;

      startedRef.current = true;

      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        startedRef.current = false;
        console.log("Music could not start:", error);
      }
    };

    document.addEventListener("click", startMusic);

    return () => {
      document.removeEventListener("click", startMusic);
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        startedRef.current = true;
        setIsPlaying(true);
      } catch (error) {
        console.log("Music could not play:", error);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/wedding-song.mp3"
        loop
        preload="auto"
      />

      <button
        className="music-button"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? "♫" : "♪"}
      </button>
    </>
  );
}

export default function App() {
  const [copied, setCopied] = useState(false);
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(MAP_URL); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.open(MAP_URL, '_blank', 'noopener,noreferrer'); }
  };

  return <div className="site-shell">
    <BackgroundMusic />
    <FloatingLeaves />
    <div className="side-ornament side-left" aria-hidden="true">✺</div>
    <div className="side-ornament side-right" aria-hidden="true">✺</div>
    <header className="hero section-wrap">
      <div className="top-garland" aria-hidden="true"><span /><span /><span /><span /><span /></div>
      <div className="ganesha-mark">ॐ</div>
      <p className="telugu-blessing">శ్రీ గణేశాయ నమః</p>
      <div className="ornament-rule"><i /> <span>❧</span> <i /></div>
      <p className="eyebrow">Together with our families</p>
      <h1 className="invite-line">We joyfully invite you to celebrate the wedding of</h1>
      <div className="names-block">
        <h2>Nishitha <span>&</span> Mohan Sai</h2>
        <p className="name-subtitle">Two hearts, one beautiful journey</p>
      </div>
      <WeddingRings />
      <div className="couple-frame">
        <div className="halo" />
        <img className="couple-art" src="/images/mohan_pic_2.png" alt="Illustration of Nishitha and Mohan Sai in golden traditional wedding attire" />
        <span className="couple-sparkle sparkle-one">✧</span><span className="couple-sparkle sparkle-two">✦</span>
      </div>
      <div className="hero-date"><span className="date-label">SAVE THE DATE</span><strong>12 <b>•</b> DECEMBER <b>•</b> 2026</strong></div>
      <a className="scroll-cue" href="#countdown">Scroll to celebrate <span>↓</span></a>
    </header>

    <main>
      <section className="countdown-section section-wrap" id="countdown">
        <div className="section-heading"><span className="heading-flower">✿</span><p className="eyebrow">The countdown begins</p><h2>Until we say <em>“I do”</em></h2><div className="ornament-rule"><i /><span>✧</span><i /></div></div>
        <Countdown />
        <p className="countdown-note">A new chapter, a lifetime of togetherness.</p>
        <button className="primary-button calendar-button" onClick={addToCalendar}><CalendarDays size={18} /> Add wedding to calendar <ArrowUpRight size={17} /></button>
        <p className="tiny-note">Adds an all-day event for 12 December 2026. Ceremony time has not been provided.</p>
      </section>

      <section className="blessing-strip section-wrap">
        <div className="strip-line" />
        <p>With the blessings of our elders and the love of our families,</p>
        <h2>we begin our forever.</h2>
        <Heart className="strip-heart" size={20} />
        <div className="strip-line" />
      </section>

      <section className="venue-section section-wrap" id="venue">
        <div className="section-heading">
          <span className="heading-flower">⌖</span><p className="eyebrow">Mark your calendars</p><h2>Join us at the <em>celebration</em></h2>
          <div className="ornament-rule"><i /><span>✧</span><i /></div>
          <p className="venue-copy">Maruthi Kalyana Mandapam · Simhachalam</p>
        </div>
        <div className="venue-card">
          <div className="venue-art-wrap">
            <div className="map-ripple ripple-one" /><div className="map-ripple ripple-two" />
            <div className="map-pin"><MapPin size={28} fill="currentColor" /></div>
            <TempleIllustration />
            <div className="ground-line" />
          </div>
          <div className="venue-details">
            <span className="venue-kicker"><MapPin size={15} /> WEDDING VENUE</span>
            <h3>Celebrate with us</h3>
            <p>Tap below to open the wedding location in Google Maps.</p>
            <a className="primary-button map-button" href={MAP_URL} target="_blank" rel="noreferrer"><Navigation size={17} /> Get directions <ArrowUpRight size={17} /></a>
            <button className="text-button" onClick={copyLink}>{copied ? 'Location link copied!' : 'Copy location link'}</button>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap">
      <div className="footer-rings"><WeddingRings /></div>
      <p className="eyebrow">With love and warm wishes</p>
      <h2>Nishitha <span>&</span> Mohan Sai</h2>
      <p>12 · 12 · 2026</p>
      <div className="footer-lotus">❀</div>
    </footer>
  </div>;
}
