import React, { useEffect, useMemo, useRef, useState } from "react";
import { wedding } from "../wedding.js";
import "./model2.css";

function useCountdown(dateString) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  return useMemo(() => {
    const distance = Math.max(0, new Date(dateString).getTime() - now);
    return {
      days: Math.floor(distance / 86400000),
      hours: Math.floor((distance / 3600000) % 24),
      minutes: Math.floor((distance / 60000) % 60),
      seconds: Math.floor((distance / 1000) % 60),
      finished: distance === 0
    };
  }, [dateString, now]);
}

function Photo({ src, alt, className = "" }) {
  return <img className={className} src={src} alt={alt} loading="lazy"
    onError={(e) => { e.currentTarget.style.opacity = "0"; }} />;
}

export default function Model2() {
  const [opened, setOpened] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [slide, setSlide] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const [showDate, setShowDate] = useState(false);
  const audioRef = useRef(null);
  const countdown = useCountdown(wedding.date);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % wedding.slides.length), 4500);
    return () => clearInterval(id);
  }, []);

  // scroll-reveal: fades/slides elements in as they enter the screen
  useEffect(() => {
    const els = document.querySelectorAll(".section-pad > *, .person-card, .gallery-item, .countdown div");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
    return () => io.disconnect();
  }, []);

  const toggleMusic = async () => {
    if (!audioRef.current) return;
    try {
      if (musicOn) audioRef.current.pause();
      else await audioRef.current.play();
      setMusicOn(!musicOn);
    } catch {
      setMusicOn(false);
      alert("Add your music file at public/assets/wedding-music.mp3 to enable background music.");
    }
  };

  const openInvitation = () => {
    setLeaving(true);
    audioRef.current?.play().then(() => setMusicOn(true)).catch(() => { });
    setTimeout(() => { setOpened(true); goTo("welcome"); }, 950);
  };

  const share = async () => {
    const text = `${wedding.bride} & ${wedding.groom} invite you to celebrate their wedding on ${wedding.displayDate} at ${wedding.venue}. ${wedding.mapsUrl}`;
    if (navigator.share) {
      try { await navigator.share({ title: `${wedding.bride} & ${wedding.groom} | Wedding Invitation`, text, url: location.href }); } catch { }
    } else {
      await navigator.clipboard.writeText(`${text} ${location.href}`);
      alert("Invitation link copied!");
    }
  };

  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <main>
      <audio ref={audioRef} src={wedding.music} loop />
      <div className="petals" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <span key={i} style={{ "--i": i }} />)}</div>
      {!opened && (
        <div className={`cover-screen ${leaving ? "leaving" : ""}`}>
          <div className="cover-glow" />
          <div className="cover-content">
            <span className="eyebrow">TOGETHER WITH THEIR FAMILIES</span>
            <div className="ornament">✧</div>
            <p className="cover-kicker">YOU ARE INVITED TO THE WEDDING OF</p>
            <h1>{wedding.groom}<span>&</span>{wedding.bride}</h1>
            <p className="cover-date">{wedding.displayDate}</p>
            <button className="gold-button" onClick={openInvitation}>
              Open Invitation <span>↗</span>
            </button>
            <small>Tap to unfold our story</small>
          </div>
          <div className="cover-bottom">A CELEBRATION OF LOVE · JOY · FOREVER</div>
        </div>
      )}

      <header className="topbar">
        <a className="brand" href="#welcome">{wedding.bride[0]} <span>&</span> {wedding.groom[0]}</a>
        <nav>
          <button onClick={() => goTo("couple")}>THE COUPLE</button>
          <button onClick={() => goTo("gallery")}>GALLERY</button>
          <button onClick={() => goTo("venue")}>THE VENUE</button>
        </nav>
        {/* <button className="music-button" onClick={toggleMusic} aria-label="Toggle background music">
          {musicOn ? "Ⅱ Music" : "♫ Music"}
        </button> */}
      </header>

      <section id="welcome" className="hero section-pad">
        <div className="hero-copy">
          <span className="eyebrow">A NEW CHAPTER BEGINS</span>
          <h2>Two hearts.<br /><em>One beautiful</em><br />forever.</h2>
          <p>{wedding.message}</p>
          <button className="text-link" onClick={() => goTo("couple")}>DISCOVER OUR STORY <span>↓</span></button>
        </div>
        <div className="slider">
          <div key={slide} className="slider-image" style={{ backgroundImage: `url("${wedding.slides[slide]}")` }} />
          <div className="slider-shade" />
          <div className="slide-caption"><span>OUR MOMENTS</span><strong>{String(slide + 1).padStart(2, "0")} / {String(wedding.slides.length).padStart(2, "0")}</strong></div>
          <div className="slide-controls">
            <button onClick={() => setSlide((s) => (s - 1 + wedding.slides.length) % wedding.slides.length)} aria-label="Previous photo">←</button>
            <button onClick={() => setSlide((s) => (s + 1) % wedding.slides.length)} aria-label="Next photo">→</button>
          </div>
          <div className="slider-dots">{wedding.slides.map((_, i) => <button key={i} className={slide === i ? "active" : ""} onClick={() => setSlide(i)} aria-label={`Go to slide ${i + 1}`} />)}</div>
        </div>
      </section>

      <section className="date-reveal section-pad">
        <span className="eyebrow">SAVE THE DATE</span>
        <h2>A day to remember</h2>
        <p>Some moments deserve to be celebrated together.</p>
        <button className="date-stamp" onClick={() => setShowDate(!showDate)}>
          <span key={`a${showDate}`}>{showDate ? wedding.displayDate : "TAP TO REVEAL"}</span>
          <strong key={`b${showDate}`}>{showDate ? wedding.displayTime : "✧  THE WEDDING DATE  ✧"}</strong>
        </button>
      </section>

      <section id="couple" className="couple-section section-pad">
        <div className="section-heading">
          <span className="eyebrow">THE TWO OF US</span>
          <h2>Meet the <em>couple</em></h2>
          <p>Two different stories, one shared destination.</p>
        </div>
        <div className="people-grid">
          {/* //kuttan image */}
          <article className="person-card">
            <Photo src={wedding.groomImage} alt={wedding.groom} />
            <span className="person-label">THE GROOM</span>
            <h3>{wedding.groom}</h3>
            <p>With a heart full of gratitude, he looks forward to beginning this beautiful journey.</p>
          </article>

          <div className="ampersand"> & </div>
          <article className="person-card">
            <Photo src={wedding.brideImage} alt={wedding.bride} />
            <span className="person-label">THE BRIDE</span>
            <h3>{wedding.bride}</h3>
            <p>With joy and excitement, she welcomes a lifetime of love, laughter and togetherness.</p>
          </article>
        </div>
      </section>

      <section className="rings-section section-pad">
        <div className="rings-copy">
          <span className="eyebrow">A PROMISE OF FOREVER</span>
          <h2>One circle.<br /><em>Endless love.</em></h2>
          <p>A symbol of a promise, a bond, and a beautiful forever that starts here.</p>
        </div>
        <Photo src={wedding.ringImage} alt="Wedding rings" className="rings-photo" />
      </section>

      <section id="gallery" className="gallery-section section-pad">
        <div className="section-heading">
          <span className="eyebrow">LITTLE MOMENTS, BIG MEMORIES</span>
          <h2>Our <em>gallery</em></h2>
          <p>A few frames from our favourite moments.</p>
        </div>
        <div className="gallery-grid">
          {wedding.gallery.map((src, i) => <button className={`gallery-item gallery-${i % 4}`} key={src} aria-label={`Open gallery photo ${i + 1}`}><Photo src={src} alt={`Couple memory ${i + 1}`} /></button>)}
        </div>
      </section>

      <section className="countdown-section section-pad">
        <span className="eyebrow">THE BIG DAY IS ALMOST HERE</span>
        <h2>Counting down to <em>forever</em></h2>
        <div className="countdown">
          {Object.entries(countdown).filter(([k]) => ["days", "hours", "minutes", "seconds"].includes(k)).map(([label, value]) => <div key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>)}
        </div>
        {countdown.finished && <p>Today is the day! Let the celebration begin.</p>}
      </section>

      <section id="venue" className="venue-section section-pad">
        <div className="venue-card">
          <span className="eyebrow">JOIN US IN CELEBRATION</span>
          <h2>The <em>celebration</em></h2>
          <div className="venue-detail"><span>DATE & TIME</span><strong>{wedding.displayDate}</strong><p>{wedding.displayTime}</p></div>
          <div className="venue-detail"><span>THE VENUE</span><strong>{wedding.venue}</strong><p>{wedding.address}</p></div>
          <a className="gold-button map-button" href={wedding.mapsUrl} target="_blank" rel="noreferrer">Get Directions ↗</a>
        </div>
      </section>

      <footer className="footer section-pad">
        <div className="ornament">✧</div>
        <h2>{wedding.bride} <em>&</em> {wedding.groom}</h2>
        <p>We can't wait to celebrate with you.</p>
        <button className="gold-button" onClick={share}>Share the invitation ↗</button>
        <small>MADE WITH LOVE · {wedding.displayDate}</small>
      </footer>

      <button className="floating-share" onClick={share} aria-label="Share invitation">↗</button>
    </main>
  );
}
