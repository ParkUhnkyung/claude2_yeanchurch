/* =========================================================
   HeroSlider.jsx
   3 slides · auto-rotate · arrows · dots · cinematic fade
   ========================================================= */

const SLIDES = [
  {
    sub:  "예수그리스도 외에 다른 대안을 붙들지 않기로 결단하는 공동체",
    main: "예수님만\n대안이 되시는\n공동체",
    tag:  "Vision 01 — Christ Alone",
    img:  "WORSHIP · SOFT WARM LIGHT",
  },
  {
    sub:  "오직 예수님만 주인되심을 고백하는 공동체",
    main: "예수님만\n주인되시는\n공동체",
    tag:  "Vision 02 — Lordship",
    img:  "CONGREGATION · GOLDEN HOUR",
  },
  {
    sub:  "오직 예수의 피로 그 안에 머물러 있는 공동체",
    main: "예수님으로 말미암아\n새 생명을 얻은\n공동체",
    tag:  "Vision 03 — New Life",
    img:  "INTERIOR · QUIET STILLNESS",
  },
];

function HeroSlider() {
  const [idx, setIdx] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const timerRef = React.useRef(null);

  // auto-rotate
  React.useEffect(() => {
    if (paused) return;
    timerRef.current = setTimeout(() => {
      setIdx((p) => (p + 1) % SLIDES.length);
    }, 6500);
    return () => clearTimeout(timerRef.current);
  }, [idx, paused]);

  const go = (n) => setIdx((n + SLIDES.length) % SLIDES.length);
  const prev = () => go(idx - 1);
  const next = () => go(idx + 1);

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden hero-stage"
      style={{ background: "var(--navy)" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* slides */}
      {SLIDES.map((s, i) => (
        <div key={i} className={"hero-slide " + (i === idx ? "is-active" : "")}>
          {/* background image placeholder */}
          <div className="placeholder-img absolute inset-0">
            <span className="ph-label">{s.img}</span>
          </div>
          {/* dark overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(15,23,42,0.55) 0%, rgba(15,23,42,0.30) 35%, rgba(15,23,42,0.78) 100%)",
            }}
          />
          {/* grain */}
          <div className="absolute inset-0 grain" />

          {/* text */}
          <div
            className="relative h-full w-full flex flex-col items-center justify-center text-center px-6"
            style={{ color: "var(--ivory)", zIndex: 4 }}
          >
            <div className="hero-text flex flex-col items-center" style={{ maxWidth: 980 }}>
              <span
                className="mono"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.32em",
                  color: "var(--gold)",
                  textTransform: "uppercase",
                  marginBottom: 28,
                }}
              >
                {s.tag}
              </span>

              <h1
                className="serif"
                style={{
                  fontSize: "clamp(36px, 6.4vw, 88px)",
                  lineHeight: 1.08,
                  whiteSpace: "pre-line",
                  fontWeight: 300,
                }}
              >
                {s.main}
              </h1>

              <p
                style={{
                  marginTop: 32,
                  fontSize: "clamp(14px, 1.4vw, 17px)",
                  letterSpacing: "-0.005em",
                  lineHeight: 1.8,
                  color: "rgba(248,245,240,0.82)",
                  maxWidth: 620,
                }}
              >
                {s.sub}
              </p>

              <a href="#new" className="btn-ghost-light" style={{ marginTop: 44 }}>
                처음 오시는 분들에게
                <span className="arrow inline-flex">
                  <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
                    <path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          {/* per-slide progress bar */}
          <div className="hero-progress" />
        </div>
      ))}

      {/* arrows */}
      <button
        onClick={prev}
        className="hero-arrow hidden md:inline-flex absolute"
        style={{ left: "max(3vw, 24px)", top: "50%", transform: "translateY(-50%)", zIndex: 8 }}
        aria-label="Previous slide"
      >
        <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
          <path d="M18 6H1M6 1L1 6l5 5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
      <button
        onClick={next}
        className="hero-arrow hidden md:inline-flex absolute"
        style={{ right: "max(3vw, 24px)", top: "50%", transform: "translateY(-50%)", zIndex: 8 }}
        aria-label="Next slide"
      >
        <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
          <path d="M0 6h17M12 1l5 5-5 5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>

      {/* bottom bar : dots + counter */}
      <div
        className="absolute left-0 right-0 flex items-center justify-between"
        style={{
          bottom: 32,
          paddingLeft: "max(6vw, 24px)",
          paddingRight: "max(6vw, 24px)",
          zIndex: 8,
          color: "var(--ivory)",
        }}
      >
        <div className="mono" style={{ fontSize: 11, letterSpacing: "0.22em" }}>
          <span style={{ color: "var(--gold)" }}>{String(idx + 1).padStart(2, "0")}</span>
          <span style={{ opacity: 0.4 }}> / {String(SLIDES.length).padStart(2, "0")}</span>
        </div>

        <div className="flex items-center gap-1">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className={"hero-dot " + (i === idx ? "is-active" : "")}
              aria-label={"Go to slide " + (i + 1)}
            />
          ))}
        </div>

        <div className="mono hidden md:block" style={{ fontSize: 11, letterSpacing: "0.22em", opacity: 0.7 }}>
          SCROLL ↓
        </div>
      </div>
    </section>
  );
}

window.HeroSlider = HeroSlider;
