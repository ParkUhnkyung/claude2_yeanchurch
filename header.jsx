/* =========================================================
   Header.jsx  —  GNB
   투명 → 스크롤 시 dark blur 전환
   1Depth: 예안교회 소개 / 처음오시는 분 / 공동체
   ========================================================= */

const NAV = [
  {
    label: "예안교회 소개",
    href: "#about",
    items: [
      { label: "목사님 소개",            sub: "Senior Pastor",       href: "#pastor"        },
      { label: "유기성 목사님 추천사",  sub: "Recommendation 01",   href: "#rec-yks"       },
      { label: "김다위 목사님 추천사",  sub: "Recommendation 02",   href: "#rec-kdw"       },
      { label: "예배소개",              sub: "Worship Service",     href: "#worship"       },
      { label: "오시는 길",             sub: "Location",            href: "#map"           },
      { label: "주보",                  sub: "Weekly Bulletin",     href: "#bulletin"      },
    ],
  },
  {
    label: "처음오시는 분",
    href: "#new",
    items: [
      { label: "처음오시는 분 안내",   sub: "Welcome Guide",        href: "#new"           },
      { label: "등록",                  sub: "Registration",        href: "#registration"  },
    ],
  },
  {
    label: "공동체",
    href: "#community",
    items: [
      { label: "공동체 소개",           sub: "Our Community",       href: "#community"     },
      { label: "교회학교 소개",         sub: "Sunday School",       href: "#school"        },
      { label: "갤러리",                sub: "Gallery",             href: "#gallery"       },
    ],
  },
];

/* ----------------------- Logo ----------------------- */
function Logo({ tone = "light" }) {
  const color = tone === "light" ? "var(--ivory)" : "var(--navy)";
  return (
    <a href="#top" className="flex items-center gap-3 select-none" style={{ color }}>
      {/* small mark */}
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        <circle cx="13" cy="13" r="12" stroke="currentColor" strokeOpacity="0.7" />
        <path d="M13 5.5 V20.5 M8 13 H18" stroke="var(--gold)" strokeWidth="1.2" />
      </svg>
      <div className="leading-none">
        <div className="serif" style={{ fontSize: 20, letterSpacing: "-0.01em" }}>예안교회</div>
        <div className="mono" style={{ fontSize: 9, letterSpacing: "0.22em", opacity: 0.7, marginTop: 4 }}>
          YEAN&nbsp;CHURCH
        </div>
      </div>
    </a>
  );
}

/* ----------------------- Desktop GNB ----------------------- */
function DesktopNav({ scrolled }) {
  return (
    <nav className="hidden lg:flex items-center gap-10">
      {NAV.map((group) => (
        <div key={group.label} className="gnb-group relative">
          <a
            href={group.href}
            className="gnb-link text-[13.5px] tracking-[0.04em]"
            style={{ color: scrolled ? "var(--ivory)" : "var(--ivory)" }}
          >
            {group.label}
          </a>

          {/* Dropdown panel */}
          <div
            className="gnb-dropdown absolute left-1/2 top-full -translate-x-1/2 pt-6"
            style={{ minWidth: 320 }}
          >
            <div
              className="relative px-8 py-7"
              style={{
                background: "rgba(10, 16, 32, 0.78)",
                backdropFilter: "blur(22px) saturate(140%)",
                WebkitBackdropFilter: "blur(22px) saturate(140%)",
                border: "1px solid rgba(200, 164, 107, 0.18)",
                boxShadow: "0 30px 60px -20px rgba(0,0,0,0.55), 0 0 0 1px rgba(248,245,240,0.04) inset",
              }}
            >
              {/* tiny eyebrow */}
              <div
                className="mono pb-4 mb-3"
                style={{
                  color: "var(--gold)",
                  fontSize: 10, letterSpacing: "0.22em",
                  borderBottom: "1px solid rgba(200, 164, 107, 0.18)",
                }}
              >
                {group.label.replace(/\s/g, "").toUpperCase()}
              </div>

              <ul className="flex flex-col">
                {group.items.map((it) => (
                  <li key={it.label}>
                    <a href={it.href} className="dropdown-item" style={{ color: "rgba(248,245,240,0.86)" }}>
                      <span className="dot" />
                      <span className="flex-1" style={{ fontSize: 14.5, letterSpacing: "-0.005em" }}>
                        {it.label}
                      </span>
                      <span className="mono" style={{ fontSize: 10, letterSpacing: "0.16em", color: "rgba(248,245,240,0.4)" }}>
                        {it.sub}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}

      {/* YouTube link */}
      <a
        href="#"
        className="flex items-center gap-2 group"
        style={{ color: "var(--ivory)" }}
        aria-label="YouTube"
      >
        <span
          className="inline-flex items-center justify-center"
          style={{
            width: 30, height: 30, borderRadius: 999,
            border: "1px solid rgba(248,245,240,0.4)",
            transition: "background 380ms ease, border-color 380ms ease",
          }}
        >
          {/* lucide youtube */}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
            <path d="m10 15 5-3-5-3z"/>
          </svg>
        </span>
        <span className="mono" style={{ fontSize: 10.5, letterSpacing: "0.2em" }}>YOUTUBE</span>
      </a>
    </nav>
  );
}

/* ----------------------- Mobile Menu (slide-in) ----------------------- */
function MobileMenu({ open, onClose }) {
  const [openIdx, setOpenIdx] = React.useState(null);

  React.useEffect(() => {
    if (!open) setOpenIdx(null);
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div
        className={"mobile-backdrop fixed inset-0 z-[80] " + (open ? "is-open" : "")}
        style={{ background: "rgba(5, 9, 19, 0.55)", backdropFilter: "blur(6px)" }}
        onClick={onClose}
      />
      <aside
        className={"mobile-sheet fixed top-0 right-0 bottom-0 z-[90] flex flex-col " + (open ? "is-open" : "")}
        style={{
          width: "min(420px, 92vw)",
          background: "rgba(10, 16, 32, 0.96)",
          backdropFilter: "blur(20px)",
          color: "var(--ivory)",
          borderLeft: "1px solid rgba(200,164,107,0.18)",
        }}
        aria-hidden={!open}
      >
        {/* header row */}
        <div className="flex items-center justify-between px-7 pt-6 pb-5">
          <Logo tone="light" />
          <button
            onClick={onClose}
            className="w-10 h-10 inline-flex items-center justify-center"
            style={{ color: "var(--ivory)" }}
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <path d="M5 5L19 19M19 5L5 19"/>
            </svg>
          </button>
        </div>
        <div className="hairline-dark mx-7" />

        {/* nav body */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-7 py-8">
          <ul className="flex flex-col gap-1">
            {NAV.map((group, idx) => {
              const isOpen = openIdx === idx;
              return (
                <li key={group.label} className={"mobile-accordion " + (isOpen ? "is-open" : "")}>
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between py-5"
                  >
                    <span className="serif" style={{ fontSize: 28, letterSpacing: "-0.01em" }}>
                      {group.label}
                    </span>
                    <span className="chev inline-flex" style={{ color: "var(--gold)" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                        <path d="M9 6l6 6-6 6"/>
                      </svg>
                    </span>
                  </button>
                  <div className="mobile-accordion-content">
                    <ul className="pl-1 pb-4 flex flex-col">
                      {group.items.map((it) => (
                        <li key={it.label}>
                          <a
                            href={it.href}
                            onClick={onClose}
                            className="flex items-baseline justify-between py-2.5"
                            style={{ color: "rgba(248,245,240,0.82)" }}
                          >
                            <span style={{ fontSize: 15 }}>{it.label}</span>
                            <span className="mono" style={{ fontSize: 10, letterSpacing: "0.16em", color: "rgba(248,245,240,0.4)" }}>
                              {it.sub}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="hairline-dark" />
                </li>
              );
            })}
          </ul>

          <a href="#" className="flex items-center gap-3 mt-10" style={{ color: "var(--ivory)" }}>
            <span
              className="inline-flex items-center justify-center"
              style={{ width: 36, height: 36, borderRadius: 999, border: "1px solid rgba(248,245,240,0.4)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
                <path d="m10 15 5-3-5-3z"/>
              </svg>
            </span>
            <span className="mono" style={{ fontSize: 11, letterSpacing: "0.2em" }}>YOUTUBE 채널</span>
          </a>
        </div>

        {/* footer caption */}
        <div className="px-7 py-6">
          <div className="hairline-dark mb-5" />
          <div className="mono" style={{ fontSize: 10, letterSpacing: "0.2em", color: "rgba(248,245,240,0.5)" }}>
            © {new Date().getFullYear()} &nbsp;YEAN&nbsp;CHURCH
          </div>
        </div>
      </aside>
    </>
  );
}

/* ----------------------- Header (composed) ----------------------- */
function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const t = setTimeout(() => setMounted(true), 60);
    return () => { window.removeEventListener("scroll", onScroll); clearTimeout(t); };
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-[60]"
        style={{
          background: scrolled ? "rgba(10, 16, 32, 0.72)" : "transparent",
          backdropFilter: scrolled ? "blur(18px) saturate(140%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(18px) saturate(140%)" : "none",
          borderBottom: scrolled ? "1px solid rgba(200,164,107,0.14)" : "1px solid transparent",
          transition: "background 600ms ease, backdrop-filter 600ms ease, border-color 600ms ease, transform 900ms cubic-bezier(.2,0,0,1), opacity 900ms ease",
          transform: mounted ? "translateY(0)" : "translateY(-14px)",
          opacity: mounted ? 1 : 0,
        }}
      >
        <div
          className="mx-auto flex items-center justify-between"
          style={{
            paddingLeft: "max(6vw, 24px)",
            paddingRight: "max(6vw, 24px)",
            height: scrolled ? 72 : 92,
            transition: "height 500ms cubic-bezier(.2,0,0,1)",
          }}
        >
          <Logo tone="light" />
          <DesktopNav scrolled={scrolled} />

          {/* mobile burger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden inline-flex items-center gap-3"
            style={{ color: "var(--ivory)" }}
            aria-label="Open menu"
          >
            <span className="mono" style={{ fontSize: 10, letterSpacing: "0.22em" }}>MENU</span>
            <span className="flex flex-col gap-[5px]">
              <span style={{ width: 22, height: 1, background: "currentColor" }} />
              <span style={{ width: 22, height: 1, background: "currentColor" }} />
            </span>
          </button>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

window.Header = Header;
