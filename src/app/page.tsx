"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { wedding } from "@/data/wedding";

type IconName = "pause" | "play" | "arrow" | "pin" | "share";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  const paths: Record<IconName, React.ReactNode> = {
    pause: <><path d="M8 5h3v14H8zM16 5h3v14h-3z" fill="currentColor" stroke="none" /></>,
    play: <path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none" />,
    arrow: <><path d="M4 12h15" /><path d="m13 5 7 7-7 7" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.4" /></>,
    share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.7 6.6-4.4m-6.6 7 6.6 4.4" /></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function FloralMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="45" stroke="currentColor" strokeOpacity=".45" />
      <circle cx="60" cy="60" r="37" stroke="currentColor" strokeOpacity=".22" strokeDasharray="1 4" />
      <path d="M60 26c10 12 10 22 0 34-10-12-10-22 0-34Zm34 34C82 70 72 70 60 60c12-10 22-10 34 0ZM60 94C50 82 50 72 60 60c10 12 10 22 0 34ZM26 60c12-10 22-10 34 0-12 10-22 10-34 0Z" stroke="currentColor" strokeOpacity=".75" />
      <path d="M60 47 73 60 60 73 47 60l13-13Z" stroke="currentColor" />
      <circle cx="60" cy="60" r="3" fill="currentColor" />
    </svg>
  );
}

function RevealOnScroll({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      node.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add("is-visible");
        observer.unobserve(node);
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

function ScratchReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const drawing = useRef(false);

  const paint = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * scale;
    canvas.height = rect.height * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(scale, scale);
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#e8d5ad");
    gradient.addColorStop(0.48, "#c6a15b");
    gradient.addColorStop(1, "#eadab9");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.strokeStyle = "rgba(80,52,21,.32)";
    ctx.lineWidth = 1;
    ctx.strokeRect(12, 12, rect.width - 24, rect.height - 24);
    ctx.fillStyle = "#30251b";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "600 11px Arial, sans-serif";
    ctx.letterSpacing = "3px";
    ctx.fillText("A LITTLE REVEAL", rect.width / 2, rect.height / 2 - 13);
    ctx.font = "italic 16px Georgia, serif";
    ctx.letterSpacing = "0px";
    ctx.fillText("Scratch gently to discover", rect.width / 2, rect.height / 2 + 15);
  }, []);

  useEffect(() => {
    if (revealed) return;
    paint();
    const canvas = canvasRef.current;
    if (!canvas || !("ResizeObserver" in window)) return;
    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [paint, revealed]);

  const reveal = useCallback(() => {
    setRevealed(true);
    const canvas = canvasRef.current;
    canvas?.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
  }, []);

  const eraseAt = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 42;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(x, y);
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    let total = 0;
    const stride = 64 * 4;
    for (let i = 3; i < pixels.length; i += stride) {
      total++;
      if (pixels[i] < 16) clear++;
    }
    if (total && clear / total > 0.36) reveal();
  };

  return (
    <>
      <div className={`scratch-card ${revealed ? "scratch-revealed" : ""}`}>
        <div className="scratch-underlay" aria-live="polite">
          <span className="eyebrow">SAVE THE DATE</span>
          <strong>{wedding.displayDateCaps}</strong>
          <span className="scratch-under-note">A blessed day, shared with you.</span>
          {revealed && <div className="petal-burst" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ "--petal": i } as React.CSSProperties} />)}</div>}
        </div>
        {!revealed && (
          <canvas
            ref={canvasRef}
            className="scratch-canvas"
            aria-label="Scratch to reveal the wedding date."
            onPointerDown={(event) => { drawing.current = true; event.currentTarget.setPointerCapture(event.pointerId); const ctx = event.currentTarget.getContext("2d"); const rect = event.currentTarget.getBoundingClientRect(); const x = event.clientX - rect.left; const y = event.clientY - rect.top; ctx?.beginPath(); ctx?.moveTo(x, y); eraseAt(event); }}
            onPointerMove={eraseAt}
            onPointerUp={() => { drawing.current = false; canvasRef.current?.getContext("2d")?.beginPath(); }}
            onPointerCancel={() => { drawing.current = false; }}
          />
        )}
      </div>
      {!revealed && <button type="button" className="scratch-reveal-button" onClick={reveal}>Tap to reveal the date</button>}
    </>
  );
}

function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const target = new Date(`${wedding.dateISO}T00:00:00+05:30`).getTime();
  const eventEnd = new Date(`${wedding.dateISO}T23:59:59+05:30`).getTime();
  const parts = now === null ? null : new Intl.DateTimeFormat("en-CA", {
    timeZone: wedding.timezone, year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now).reduce<Record<string, string>>((acc, part) => { acc[part.type] = part.value; return acc; }, {});
  const today = parts ? `${parts.year}-${parts.month}-${parts.day}` : "";
  const isEventDay = today === wedding.dateISO;
  const isPast = now !== null && now > eventEnd;
  const remaining = now === null ? 0 : Math.max(0, Math.floor((target - now) / 1000));
  const days = Math.floor(remaining / 86400);
  const hours = Math.floor((remaining % 86400) / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  return (
    <div className="countdown" aria-live="polite">
      {isPast ? (
        <div className="countdown-message"><span className="eyebrow">WITH GRATITUDE</span><p>Alhamdulillah, our Nikkah day has passed.<br />Thank you for being part of our story.</p></div>
      ) : isEventDay ? (
        <div className="countdown-message today-message"><span className="eyebrow">THE DAY IS HERE</span><p>Today, two hearts begin one beautiful journey.</p></div>
      ) : (
        <div className="countdown-units" aria-label="Time until 6 December 2026">
          {[ [days, "Days"], [hours, "Hours"], [minutes, "Minutes"], [seconds, "Seconds"] ].map(([value, label]) => (
            <div className="count-unit" key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>
          ))}
        </div>
      )}
      <p className="countdown-date">Until {wedding.displayDate} · Kolkata time</p>
    </div>
  );
}

function MusicControl({ audioRef, isPlaying, onToggle }: { audioRef: React.RefObject<HTMLAudioElement | null>; isPlaying: boolean; onToggle: () => void }) {
  return (
    <div className={`music-control ${isPlaying ? "is-playing" : ""}`}>
      <button type="button" onClick={onToggle} aria-label={isPlaying ? "Pause background music" : "Play background music"} aria-pressed={isPlaying} className="music-button">
        <Icon name={isPlaying ? "pause" : "play"} size={18} />
      </button>
      <audio ref={audioRef} src={wedding.musicFile} preload="auto" loop playsInline />
    </div>
  );
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [musicUnavailable, setMusicUnavailable] = useState(false);
  const [shareMessage, setShareMessage] = useState("");
  const audioRef = useRef<HTMLAudioElement>(null);

  const attemptPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || musicUnavailable || !audio.paused) return;
    audio.volume = 0.42;
    audio.play().then(() => { setIsPlaying(true); setMusicUnavailable(false); }).catch(() => { setIsPlaying(false); });
  }, [musicUnavailable]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onError = () => { setIsPlaying(false); setMusicUnavailable(true); };
    const onPlay = () => { setIsPlaying(true); setMusicUnavailable(false); };
    const onPause = () => setIsPlaying(false);
    audio.addEventListener("error", onError);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.volume = 0.42;
    audio.play().catch(() => { /* Browser autoplay may be blocked until the invitation is opened. */ });
    return () => { audio.removeEventListener("error", onError); audio.removeEventListener("play", onPlay); audio.removeEventListener("pause", onPause); };
  }, []);

  useEffect(() => {
    if (opened) return;
    document.body.classList.add("invite-opening");
    return () => document.body.classList.remove("invite-opening");
  }, [opened]);

  const openInvitation = () => {
    if (opening || opened) return;
    setOpening(true);
    attemptPlay();
    window.setTimeout(() => { setOpened(true); setOpening(false); }, 1250);
  };

  useEffect(() => {
    if (!opened) return;
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    window.requestAnimationFrame(() => document.documentElement.style.removeProperty("scroll-behavior"));
  }, [opened]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) audio.pause();
    else attemptPlay();
  };

  const shareInvite = async () => {
    const shareData = { title: "Fathima Rasla N & Asinad C | Nikkah Invitation", text: `Join us for our Nikkah on ${wedding.displayDate}. Your presence and duas mean everything to us.`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else { await navigator.clipboard.writeText(shareData.url); setShareMessage("Invitation link copied"); }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") setShareMessage("Please copy the invitation link from your browser.");
    }
    window.setTimeout(() => setShareMessage(""), 2800);
  };

  return (
    <>
      <main>
        <section className="hero" id="home" aria-label="Nikkah invitation">
          <div className="hero-wash" />
          <div className="hero-frame">
            <div className="hero-content">
              <span className="arabic-bismillah" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
              <span className="eyebrow hero-eyebrow">A BLESSED BEGINNING</span>
              <div className="hero-monogram"><span>F</span><i>&amp;</i><span>A</span><FloralMark className="monogram-flower" /></div>
              <h1><span>Fathima Rasla N</span><i>&amp;</i><span>Asinad C</span></h1>
              <p className="hero-kicker">request the honour of your presence</p>
              <span className="hero-rule"><i /></span>
              <p className="hero-event">at their <em>Nikkah</em></p>
              <p className="hero-date">06 <span>·</span> December <span>·</span> 2026</p>
              <a className="hero-scroll" href="#story"><span>SCROLL TO EXPLORE</span><i /></a>
            </div>
            <FloralMark className="hero-floral hero-floral-left" />
            <FloralMark className="hero-floral hero-floral-right" />
          </div>
        </section>

        <nav className="site-nav" aria-label="Invitation sections">
          <a href="#story">Our story</a><a href="#date">The date</a><a href="#venue">The venue</a>
        </nav>

        <section className="story section-pad" id="story">
          <RevealOnScroll className="section-inner story-inner">
            <div className="section-heading">
              <span className="eyebrow">WITH ALLAH’S BLESSINGS</span>
              <h2>A new chapter,<br /><em>written together.</em></h2>
              <span className="small-ornament" aria-hidden="true">✳</span>
            </div>
            <p className="story-copy">With the blessings of Allah, our families and loved ones, we begin a beautiful journey as one.</p>
            <div className="couple-grid">
              <div className="couple-card bride-card">
                <span className="couple-role">THE BRIDE</span>
                <Image src="/images/bride.jpg" alt="Bride holding a bouquet" width={735} height={1104} className="couple-photo bride-photo" />
                <h3>{wedding.brideName}</h3>
              </div>
              <span className="couple-ampersand" aria-hidden="true">&amp;</span>
              <div className="couple-card groom-card">
                <span className="couple-role">THE GROOM</span>
                <Image src="/images/groom.jpg" alt="Groom wearing a suit and watch" width={735} height={1104} className="couple-photo groom-photo" />
                <h3>{wedding.groomName}</h3>
              </div>
            </div>
            <p className="dua-line"><span>“</span> Two families, one beautiful beginning. <span>”</span></p>
          </RevealOnScroll>
        </section>

        <section className="message-band">
          <div className="message-inner">
            <FloralMark className="message-mark" />
            <span className="eyebrow">A NOTE FROM OUR HEARTS</span>
            <p>{wedding.invitationMessage}</p>
            <span className="message-signoff">With love &amp; duas</span>
          </div>
        </section>

        <section className="date-section section-pad" id="date">
          <RevealOnScroll className="section-inner date-inner">
            <div className="section-heading date-heading">
              <span className="eyebrow">A MOMENT TO REMEMBER</span>
              <h2>Save <em>the date.</em></h2>
              <p>A little surprise, just for you.</p>
            </div>
            <ScratchReveal />
            <div className="countdown-block">
              <span className="eyebrow">COUNTING DOWN TO OUR NIKKAH</span>
              <Countdown />
            </div>
          </RevealOnScroll>
        </section>

        <section className="venue-section section-pad" id="venue">
          <RevealOnScroll className="section-inner venue-inner">
            <div className="venue-ornament"><FloralMark className="venue-mark" /><span className="venue-emerald-dot" /></div>
            <div className="section-heading venue-heading">
              <span className="eyebrow">WE WOULD BE HONOURED</span>
              <h2>Join us for<br /><em>our Nikkah.</em></h2>
            </div>
            <div className="venue-card">
              <Icon name="pin" size={23} />
              <span className="eyebrow">THE CEREMONY</span>
              <h3>{wedding.venue}</h3>
              <span className="venue-date">{wedding.displayDate}</span>
              {wedding.weddingTime && <span className="venue-time">{wedding.weddingTime}</span>}
              <a className="directions-button" href={wedding.mapsUrl} target="_blank" rel="noreferrer"><span>GET DIRECTIONS</span><Icon name="arrow" size={18} /></a>
            </div>
            <p className="venue-note">Your presence and duas mean the world to us.</p>
          </RevealOnScroll>
        </section>

        <section className="closing-section">
          <FloralMark className="closing-mark" />
          <span className="eyebrow">WE CAN’T WAIT TO CELEBRATE WITH YOU</span>
          <h2>With love,<br /><em>Rasla &amp; Asinad</em></h2>
          <button type="button" className="share-button" onClick={shareInvite}><Icon name="share" size={18} /><span>SHARE OUR INVITATION</span></button>
          <p className="share-feedback" aria-live="polite">{shareMessage}</p>
        </section>
      </main>

      <footer className="site-footer"><span>F · A</span><span>Made with love &amp; duas</span><a href="#home" aria-label="Return to the top">Back to top ↑</a></footer>

      <MusicControl audioRef={audioRef} isPlaying={isPlaying} onToggle={toggleMusic} />

      {!opened && (
        <div className={`opening-screen ${opening ? "opening-away" : ""}`} aria-modal="true" role="dialog" aria-label="Open wedding invitation">
          <div className="opening-glow" />
          <div className="envelope-card">
            <div className="envelope-border" />
            <span className="arabic-bismillah" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
            <span className="eyebrow">TO OUR DEAREST FAMILY &amp; FRIENDS</span>
            <div className="envelope-monogram"><span>F</span><i>&amp;</i><span>A</span><FloralMark className="envelope-flower" /></div>
            <span className="invitation-label">YOU ARE CORDIALLY INVITED</span>
            <div className="envelope-names"><span>{wedding.brideName}</span><i>&amp;</i><span>{wedding.groomName}</span></div>
            <div className="envelope-line" />
            <span className="envelope-date">{wedding.displayDateCaps}</span>
            <button type="button" className="open-invitation" onClick={openInvitation} disabled={opening}>
              <span>{opening ? "With love & duas…" : "Tap to open invitation"}</span><Icon name="arrow" size={18} />
            </button>
            <span className="envelope-footnote">A NIKKAH CELEBRATION</span>
          </div>
          <p className="opening-hint">A moment made more beautiful with music</p>
        </div>
      )}

    </>
  );
}
