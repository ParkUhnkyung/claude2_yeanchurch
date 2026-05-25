/* =========================================================
   sections.jsx
   2. Core Message
   3. Pastor Vision
   4. Recommendations (유기성 / 김다위)
   5. Worship · Service Times · Map · Bulletin
   6. Gallery Strip
   7. Footer
   ========================================================= */

/* ----- reveal-on-scroll observer hook ----- */
function useReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ============== 2. Core Message ============== */
function CoreMessage() {
  return (
    <section
      id="core"
      className="relative"
      style={{ background: "var(--ivory)", padding: "clamp(120px, 16vw, 200px) 0" }}
    >
      <div className="mx-auto" style={{ maxWidth: 1280, paddingLeft: "max(6vw, 24px)", paddingRight: "max(6vw, 24px)" }}>
        <div className="grid grid-cols-12 gap-8 items-end">
          <div className="col-span-12 lg:col-span-4 reveal">
            <div className="section-num mb-4">— 02 / CORE</div>
            <div className="eyebrow">예안교회가 중요하게 여기는 것</div>
          </div>
          <div className="col-span-12 lg:col-span-8 reveal reveal-delay-1">
            <h2
              className="serif"
              style={{
                fontSize: "clamp(34px, 4.8vw, 64px)",
                lineHeight: 1.18,
                fontWeight: 300,
                color: "var(--navy)",
                textWrap: "balance",
              }}
            >
              한 사람의 영혼이 그리스도를 만나
              <br />
              깊이 머무를 수 있는 자리,
              <span style={{ color: "var(--gold)" }}> 그 한 가지에 집중합니다.</span>
            </h2>
          </div>
        </div>

        {/* three principles */}
        <div className="hairline mt-20 mb-0" />
        <div className="grid grid-cols-12 gap-0">
          {[
            { n: "01", t: "오직 예수 그리스도", d: "유행하는 방법론이나 프로그램이 아닌, 오직 예수님을 붙드는 본질을 회복합니다." },
            { n: "02", t: "기도와 말씀의 깊이",  d: "조용한 묵상과 깊은 기도의 자리에서 한 영혼의 변화가 시작됨을 신뢰합니다." },
            { n: "03", t: "환대받는 공동체",     d: "서로의 약함을 환대하고, 함께 머무르며 그리스도를 닮아가는 공동체를 세웁니다." },
          ].map((p, i) => (
            <div
              key={p.n}
              className={"col-span-12 md:col-span-4 reveal py-12 md:py-16 reveal-delay-" + (i + 1)}
              style={{
                paddingLeft: i === 0 ? 0 : "clamp(20px, 3vw, 40px)",
                paddingRight: i === 2 ? 0 : "clamp(20px, 3vw, 40px)",
                borderRight: i < 2 ? "1px solid var(--line)" : "none",
                borderBottom: "1px solid var(--line)",
              }}
            >
              <div className="mono mb-6" style={{ fontSize: 11, letterSpacing: "0.22em", color: "var(--gold)" }}>
                {p.n}
              </div>
              <h3 className="serif" style={{ fontSize: 28, lineHeight: 1.2, fontWeight: 400, marginBottom: 18 }}>
                {p.t}
              </h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.85, color: "rgba(15,23,42,0.65)" }}>
                {p.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== 3. Pastor Vision ============== */
function PastorVision() {
  return (
    <section
      id="pastor"
      className="relative"
      style={{ background: "var(--navy)", color: "var(--ivory)", padding: "clamp(120px, 14vw, 180px) 0" }}
    >
      {/* faint gold lines top/bottom */}
      <div className="absolute top-0 left-0 right-0" style={{ height: 1, background: "rgba(200,164,107,0.18)" }} />
      <div className="absolute bottom-0 left-0 right-0" style={{ height: 1, background: "rgba(200,164,107,0.10)" }} />

      <div className="mx-auto" style={{ maxWidth: 1280, paddingLeft: "max(6vw, 24px)", paddingRight: "max(6vw, 24px)" }}>
        <div className="grid grid-cols-12 gap-10">
          {/* portrait */}
          <div className="col-span-12 lg:col-span-5 reveal">
            <div
              className="placeholder-img"
              style={{ aspectRatio: "4 / 5", width: "100%" }}
            >
              <span className="ph-label">PASTOR · EDITORIAL PORTRAIT</span>
            </div>
            <div className="mt-6 flex items-baseline justify-between">
              <div>
                <div className="serif" style={{ fontSize: 22 }}>김  목사</div>
                <div className="mono" style={{ fontSize: 10, letterSpacing: "0.22em", opacity: 0.55, marginTop: 6 }}>
                  SENIOR&nbsp;PASTOR · YEAN&nbsp;CHURCH
                </div>
              </div>
              <a href="#pastor" className="mono group" style={{ fontSize: 10.5, letterSpacing: "0.22em", color: "var(--gold)" }}>
                READ&nbsp;MORE →
              </a>
            </div>
          </div>

          {/* text */}
          <div className="col-span-12 lg:col-span-7 lg:pl-12 reveal reveal-delay-1">
            <div className="section-num mb-4" style={{ color: "rgba(248,245,240,0.5)" }}>— 03 / PASTORAL VISION</div>
            <div className="eyebrow">목회 철학</div>

            <h2
              className="serif"
              style={{
                fontSize: "clamp(32px, 4.2vw, 56px)",
                lineHeight: 1.22,
                fontWeight: 300,
                marginTop: 24,
                marginBottom: 36,
                textWrap: "balance",
              }}
            >
              “설교가 끝나는 곳이 아니라,
              <br />
              <span style={{ color: "var(--gold)" }}>한 사람의 삶이 시작되는 자리</span>
              가 되길 소망합니다.”
            </h2>

            <div className="grid md:grid-cols-2 gap-x-10 gap-y-6" style={{ color: "rgba(248,245,240,0.78)", fontSize: 15, lineHeight: 1.95 }}>
              <p>
                예안교회는 빠른 성장이나 큰 규모를 목표로 하지 않습니다. 우리는 단 한 영혼이 예수 그리스도 앞에
                깊이 머무르고, 그분의 음성을 따라 살아가는 사람으로 세워지는 일에 집중합니다.
              </p>
              <p>
                목양은 답을 주는 일이 아니라, 함께 묻는 일이라 믿습니다. 말씀과 기도, 그리고 일상 가운데 함께
                걷는 공동체로서, 우리는 천천히 그러나 단단하게 그리스도를 닮아가기를 원합니다.
              </p>
            </div>

            <div className="hairline-dark mt-16 mb-8" />

            {/* signature row */}
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <div className="mono" style={{ fontSize: 10.5, letterSpacing: "0.22em", color: "var(--gold)", marginBottom: 10 }}>
                  KEY&nbsp;SCRIPTURE
                </div>
                <p className="serif" style={{ fontSize: 20, lineHeight: 1.5, maxWidth: 520 }}>
                  “내가 포도나무요 너희는 가지라 그가 내 안에, 내가 그 안에 거하면…”
                </p>
                <div className="mono mt-3" style={{ fontSize: 10.5, letterSpacing: "0.18em", opacity: 0.5 }}>
                  — JOHN 15:5
                </div>
              </div>
              <a href="#pastor" className="btn-ghost-light">
                목사님 인사말 전문
                <span className="arrow inline-flex">
                  <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
                    <path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== 4. Recommendations ============== */
function Recommendations() {
  const recs = [
    {
      id: "rec-yks",
      name: "유기성 목사",
      role: "선한목자교회 · 위드지저스미니스트리",
      kr: "예수 그리스도 한 분만을 붙드는 공동체가 한국 교회 가운데 다시금 세워지길 기도합니다. 예안교회의 자리에 깊이 동의합니다.",
      en: "Recommendation 01",
    },
    {
      id: "rec-kdw",
      name: "김다위 목사",
      role: "더사랑의교회 협동목사",
      kr: "조용하지만 단단한 공동체, 한 영혼을 위해 머무를 줄 아는 교회. 예안교회의 걸음을 진심으로 응원합니다.",
      en: "Recommendation 02",
    },
  ];

  return (
    <section
      id="recommendations"
      className="relative"
      style={{ background: "var(--ivory-warm)", padding: "clamp(120px, 16vw, 200px) 0" }}
    >
      <div className="mx-auto" style={{ maxWidth: 1280, paddingLeft: "max(6vw, 24px)", paddingRight: "max(6vw, 24px)" }}>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16 reveal">
          <div>
            <div className="section-num mb-4">— 04 / VOICES</div>
            <div className="eyebrow">권위 있는 목사님들의 추천사</div>
            <h2
              className="serif mt-6"
              style={{ fontSize: "clamp(32px, 4.2vw, 56px)", lineHeight: 1.18, fontWeight: 300 }}
            >
              조용히 응원하는
              <br />
              <span style={{ color: "var(--gold)" }}>믿음의 동역자들</span>
            </h2>
          </div>
          <p style={{ maxWidth: 360, fontSize: 14.5, lineHeight: 1.85, color: "rgba(15,23,42,0.62)" }}>
            한국 교회 안에서 오랜 시간 그리스도의 본질을 붙들어 오신 목사님들이
            예안교회의 자리에 함께해 주십니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recs.map((r, i) => (
            <article key={r.id} id={r.id} className={"rec-card reveal reveal-delay-" + (i + 1)}>
              <div className="quote-mark serif">“</div>

              <div className="mono mb-6" style={{ fontSize: 10.5, letterSpacing: "0.22em", color: "var(--gold)" }}>
                {r.en}
              </div>

              <p
                className="serif"
                style={{ fontSize: "clamp(20px, 1.8vw, 26px)", lineHeight: 1.55, fontWeight: 400, color: "var(--navy)" }}
              >
                {r.kr}
              </p>

              <div className="hairline mt-10 mb-6" />

              <div className="flex items-center gap-4">
                <div
                  className="placeholder-img"
                  style={{ width: 56, height: 56, borderRadius: 999 }}
                >
                  <span className="ph-label" style={{ display: "none" }}>portrait</span>
                </div>
                <div>
                  <div className="serif" style={{ fontSize: 19 }}>{r.name}</div>
                  <div className="mono" style={{ fontSize: 10.5, letterSpacing: "0.14em", color: "rgba(15,23,42,0.55)", marginTop: 4 }}>
                    {r.role}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== 5. Worship / Times / Map / Bulletin ============== */
function WorshipInfo() {
  const services = [
    { day: "주일",       time: "오전 11:00", title: "1부 예배",  place: "본당" },
    { day: "주일",       time: "오후 02:00", title: "2부 예배",  place: "본당" },
    { day: "수요일",     time: "오후 07:30", title: "수요 모임", place: "본당" },
    { day: "금요일",     time: "오후 08:00", title: "기도회",    place: "기도실" },
  ];

  return (
    <section
      id="worship"
      className="relative"
      style={{ background: "var(--ivory)", padding: "clamp(120px, 16vw, 200px) 0" }}
    >
      <div className="mx-auto" style={{ maxWidth: 1280, paddingLeft: "max(6vw, 24px)", paddingRight: "max(6vw, 24px)" }}>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14 reveal">
          <div>
            <div className="section-num mb-4">— 05 / WORSHIP</div>
            <div className="eyebrow">예배 안내</div>
            <h2 className="serif mt-6" style={{ fontSize: "clamp(32px, 4.2vw, 56px)", lineHeight: 1.18, fontWeight: 300 }}>
              함께 머무르는 시간
            </h2>
          </div>
          <a href="#bulletin" className="btn-line-dark">
            이번 주 주보 보기
            <span className="arrow inline-flex">
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
                <path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </span>
          </a>
        </div>

        <div className="grid grid-cols-12 gap-8">
          {/* Service times */}
          <div className="col-span-12 lg:col-span-7 reveal">
            <div className="hairline mb-0" />
            {services.map((s, i) => (
              <div
                key={i}
                className="grid grid-cols-12 items-baseline py-7"
                style={{ borderBottom: "1px solid var(--line)" }}
              >
                <div className="col-span-3 mono" style={{ fontSize: 11, letterSpacing: "0.2em", color: "var(--gold)" }}>
                  {String(i + 1).padStart(2, "0")} · {s.day}
                </div>
                <div className="col-span-5 serif" style={{ fontSize: "clamp(22px, 2.4vw, 30px)", fontWeight: 400 }}>
                  {s.title}
                </div>
                <div className="col-span-2 mono" style={{ fontSize: 12.5, letterSpacing: "0.04em", color: "rgba(15,23,42,0.6)" }}>
                  {s.place}
                </div>
                <div className="col-span-2 mono text-right" style={{ fontSize: 13.5, letterSpacing: "0.04em", color: "var(--navy)" }}>
                  {s.time}
                </div>
              </div>
            ))}
          </div>

          {/* Side cards */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
            <div className="reveal reveal-delay-1" style={{ background: "var(--navy)", color: "var(--ivory)", padding: 36 }}>
              <div className="mono" style={{ fontSize: 10.5, letterSpacing: "0.22em", color: "var(--gold)", marginBottom: 18 }}>
                BULLETIN · 주보
              </div>
              <h3 className="serif" style={{ fontSize: 28, lineHeight: 1.2, fontWeight: 400 }}>
                매 주일 새롭게 펼쳐지는
                <br />
                한 주의 동행
              </h3>
              <p style={{ marginTop: 14, fontSize: 14, lineHeight: 1.85, color: "rgba(248,245,240,0.7)" }}>
                예배 순서, 말씀 본문, 공동체 소식과 기도제목을 한 곳에서 만나보세요.
              </p>
              <div className="hairline-dark my-7" />
              <a href="#bulletin" className="flex items-center justify-between" style={{ color: "var(--ivory)" }}>
                <span className="mono" style={{ fontSize: 11, letterSpacing: "0.22em" }}>전체 주보 보기</span>
                <span><svg width="22" height="10" viewBox="0 0 22 10" fill="none">
                  <path d="M0 5h20M16 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
                </svg></span>
              </a>
            </div>

            <div className="reveal reveal-delay-2" style={{ border: "1px solid var(--line)", padding: 36 }}>
              <div className="mono" style={{ fontSize: 10.5, letterSpacing: "0.22em", color: "var(--gold)", marginBottom: 18 }}>
                NEW · 처음 오시는 분
              </div>
              <h3 className="serif" style={{ fontSize: 26, lineHeight: 1.25, fontWeight: 400 }}>
                예안교회가 처음이신가요?
              </h3>
              <p style={{ marginTop: 14, fontSize: 14, lineHeight: 1.85, color: "rgba(15,23,42,0.65)" }}>
                예배 시간보다 10분 일찍 오시면, 안내 위원이 자리까지 함께해 드립니다.
              </p>
              <a href="#new" className="mono inline-flex items-center gap-3 mt-7" style={{ fontSize: 11, letterSpacing: "0.22em", color: "var(--navy)" }}>
                안내 받기 →
              </a>
            </div>
          </div>
        </div>

        {/* Map */}
        <div id="map" className="grid grid-cols-12 gap-8 mt-24">
          <div className="col-span-12 lg:col-span-5 reveal">
            <div className="section-num mb-4">— LOCATION</div>
            <div className="eyebrow">오시는 길</div>
            <h3 className="serif mt-6" style={{ fontSize: "clamp(28px, 3.2vw, 40px)", lineHeight: 1.2, fontWeight: 300 }}>
              조용한 골목 안,
              <br />
              머무르기 좋은 자리
            </h3>

            <dl className="mt-10 flex flex-col gap-5">
              {[
                ["주소", "서울특별시 ○○구 ○○로 00, 예안교회"],
                ["대중교통", "지하철 ○호선 ○○역 0번 출구 · 도보 6분"],
                ["주차",  "건물 지하 1~2층 무료 (주일 한정)"],
                ["문의",  "02-000-0000 / hello@yean.church"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-4 items-baseline" style={{ borderBottom: "1px solid var(--line)", paddingBottom: 14 }}>
                  <dt className="mono col-span-1" style={{ fontSize: 11, letterSpacing: "0.2em", color: "var(--gold)" }}>
                    {k}
                  </dt>
                  <dd className="col-span-3" style={{ fontSize: 14.5, color: "var(--navy)", lineHeight: 1.6 }}>
                    {v}
                  </dd>
                </div>
              ))}
            </dl>

            <a href="#" className="btn-line-dark mt-10">
              지도 앱으로 열기
              <span className="arrow inline-flex">
                <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
                  <path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </span>
            </a>
          </div>

          <div className="col-span-12 lg:col-span-7 reveal reveal-delay-1">
            <div className="map-box" style={{ aspectRatio: "16 / 11", width: "100%" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== 6. Gallery Strip ============== */
function GalleryStrip() {
  const items = [
    "WORSHIP · MORNING",
    "COMMUNITY · TABLE",
    "PRAYER · QUIET",
    "CHOIR · REHEARSAL",
    "CHILDREN · LAUGHTER",
    "RETREAT · MOUNTAIN",
  ];
  return (
    <section
      id="gallery"
      className="relative"
      style={{ background: "var(--navy)", color: "var(--ivory)", padding: "clamp(120px, 14vw, 180px) 0 clamp(100px, 10vw, 140px)" }}
    >
      <div
        className="mx-auto flex flex-wrap items-end justify-between gap-6 mb-14"
        style={{ maxWidth: 1280, paddingLeft: "max(6vw, 24px)", paddingRight: "max(6vw, 24px)" }}
      >
        <div className="reveal">
          <div className="section-num mb-4" style={{ color: "rgba(248,245,240,0.5)" }}>— 06 / GALLERY</div>
          <div className="eyebrow">잔잔한 공동체의 순간들</div>
          <h2 className="serif mt-6" style={{ fontSize: "clamp(32px, 4.2vw, 56px)", lineHeight: 1.18, fontWeight: 300 }}>
            함께 걸어온 시간
          </h2>
        </div>
        <a href="#gallery" className="btn-ghost-light reveal reveal-delay-1">
          전체 갤러리
          <span className="arrow inline-flex">
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
              <path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </span>
        </a>
      </div>

      <div className="gallery-track reveal reveal-delay-2">
        {items.map((label, i) => (
          <figure key={i} className="placeholder-img" style={{ aspectRatio: "3 / 4" }}>
            <span className="ph-label">{String(i + 1).padStart(2, "0")} · {label}</span>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ============== 7. Footer ============== */
function Footer() {
  const cols = [
    {
      h: "예안교회 소개",
      items: ["목사님 소개", "예배소개", "오시는 길", "주보"],
    },
    {
      h: "처음오시는 분",
      items: ["안내", "등록"],
    },
    {
      h: "공동체",
      items: ["공동체 소개", "교회학교", "갤러리"],
    },
  ];

  return (
    <footer style={{ background: "#070C17", color: "var(--ivory)" }}>
      <div className="mx-auto" style={{ maxWidth: 1280, paddingLeft: "max(6vw, 24px)", paddingRight: "max(6vw, 24px)" }}>
        {/* big wordmark */}
        <div className="pt-24 pb-16 reveal">
          <div className="serif" style={{ fontSize: "clamp(60px, 12vw, 160px)", lineHeight: 0.95, letterSpacing: "-0.03em", fontWeight: 300 }}>
            예안교회<span style={{ color: "var(--gold)" }}>.</span>
          </div>
          <div className="mono mt-6" style={{ fontSize: 11, letterSpacing: "0.28em", color: "rgba(248,245,240,0.5)" }}>
            YEAN&nbsp;CHURCH · SINCE&nbsp;0000
          </div>
        </div>

        <div className="hairline-dark" />

        {/* link columns */}
        <div className="grid grid-cols-12 gap-8 py-16">
          <div className="col-span-12 lg:col-span-5">
            <p className="serif" style={{ fontSize: 22, lineHeight: 1.55, fontWeight: 400, maxWidth: 440 }}>
              한 사람의 영혼이 예수 그리스도 안에 깊이 머무는 자리,
              예안교회입니다.
            </p>
            <div className="mt-10 flex flex-col gap-2" style={{ color: "rgba(248,245,240,0.7)", fontSize: 14, lineHeight: 1.7 }}>
              <div>서울특별시 ○○구 ○○로 00</div>
              <div>02 - 000 - 0000</div>
              <div>hello@yean.church</div>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.h} className="col-span-6 md:col-span-4 lg:col-span-2">
              <div className="mono mb-5" style={{ fontSize: 10.5, letterSpacing: "0.22em", color: "var(--gold)" }}>
                {c.h}
              </div>
              <ul className="flex flex-col gap-3">
                {c.items.map((it) => (
                  <li key={it}>
                    <a href="#" style={{ fontSize: 14, color: "rgba(248,245,240,0.78)" }}>{it}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-12 lg:col-span-1">
            <div className="mono mb-5" style={{ fontSize: 10.5, letterSpacing: "0.22em", color: "var(--gold)" }}>
              SOCIAL
            </div>
            <ul className="flex flex-col gap-3">
              <li><a href="#" style={{ fontSize: 14, color: "rgba(248,245,240,0.78)" }}>YouTube</a></li>
              <li><a href="#" style={{ fontSize: 14, color: "rgba(248,245,240,0.78)" }}>Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className="hairline-dark" />

        <div className="flex flex-wrap items-center justify-between gap-4 py-8 mono"
             style={{ fontSize: 10.5, letterSpacing: "0.18em", color: "rgba(248,245,240,0.45)" }}>
          <div>© {new Date().getFullYear()} &nbsp;YEAN&nbsp;CHURCH · ALL RIGHTS RESERVED.</div>
          <div className="flex gap-6">
            <a href="#">개인정보처리방침</a>
            <a href="#">이용약관</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============== App composition ============== */
function MainSections() {
  useReveal();
  return (
    <main>
      <CoreMessage />
      <PastorVision />
      <Recommendations />
      <WorshipInfo />
      <GalleryStrip />
      <Footer />
    </main>
  );
}

window.MainSections = MainSections;
