"use client";

import { useEffect, useRef, useMemo, useState } from "react";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { useLanguage } from "@/lib/i18n";

/*
 * ZoomCarousel — standalone showcase carousel cloned from Zoom's homepage product band.
 * Features tall 3:4.08 rounded portrait cards over an atmospheric blue gradient backdrop
 * fading cleanly into `--bg`, smooth marquee + drag/swipe + prev/next controls.
 */

const DEFAULT_QUESTIONS = [
  "Which branch grew fastest?",
  "Compare Q1 and Q2 deposits",
  "Who is behind on repayments?",
];

function CarouselTypeLine({ questions = DEFAULT_QUESTIONS }: { questions?: string[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const list = questions.length ? questions : DEFAULT_QUESTIONS;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = list[0];
      return;
    }
    let q = 0;
    let n = 0;
    let hold = 0;
    const id = setInterval(() => {
      const full = list[q % list.length];
      if (n < full.length) {
        n++;
        el.textContent = full.slice(0, n);
      } else if (++hold > 22) {
        hold = 0;
        n = 0;
        q = (q + 1) % list.length;
        el.textContent = "";
      }
    }, 60);
    return () => clearInterval(id);
  }, [questions]);
  return <span ref={ref}>{questions[0] ?? DEFAULT_QUESTIONS[0]}</span>;
}

export function ZoomCarousel() {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(false);
  const pendingRef = useRef(0);
  const offsetRef = useRef(0);
  const dragRef = useRef({ active: false, startX: 0, moved: false });
  const [isDragging, setIsDragging] = useState(false);

  const c = t.teamTiles.carousel;

  const cards = useMemo(
    () => [
      {
        id: "virtual-agent",
        href: "/services/digital-channels",
        title: c.c1_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 2a9 9 0 0 0-9 9c0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11a9 9 0 0 0-9-9zm-3 10.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm6 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
          </svg>
        ),
        body: (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/zoom-carousel/virtual-agent.jpg"
              alt={c.c1_title}
              className="zc-photo"
              loading="lazy"
              decoding="async"
            />
            <div className="zc-va-pill">
              <span className="zc-va-dot" aria-hidden>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 3a8 8 0 0 0-8 8c0 3.7 2.5 6.8 5.9 7.7L12 21l2.1-2.3C17.5 17.8 20 14.7 20 11a8 8 0 0 0-8-8z" />
                </svg>
              </span>
              <span>{c.c1_prompt}</span>
            </div>
          </>
        ),
      },
      {
        id: "contact-center",
        href: "/services/member-client-management",
        title: c.c2_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
          </svg>
        ),
        body: (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/zoom-carousel/contact-center.jpg"
              alt={c.c2_title}
              className="zc-photo"
              loading="lazy"
              decoding="async"
            />
            <div className="zc-cc-pill">
              <span className="zc-cc-pulse" aria-hidden />
              <span>{c.c2_badge}</span>
            </div>
          </>
        ),
      },
      {
        id: "branch-hub",
        href: "/services/branch-region-staff-management",
        title: c.c3_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
            <path d="M6 7v10M12 5v14M18 9v6" />
          </svg>
        ),
        body: (
          <div className="zc-hub-bg" aria-hidden>
            <div className="zc-hub-web">
              <div className="zc-hub-search">{c.c3_search}</div>
              <div className="zc-hub-banners">
                <div className="zc-hub-banner">{t.teamTiles.cards.branches}</div>
                <div className="zc-hub-banner alt">{t.teamTiles.cards.auditors}</div>
              </div>
              <div className="zc-hub-grid">
                <div className="zc-hub-mini">
                  <em />
                  <span />
                </div>
                <div className="zc-hub-mini">
                  <em style={{ background: "linear-gradient(135deg, #10B981, #047857)" }} />
                  <span />
                </div>
              </div>
            </div>

            <div className="zc-hub-phone">
              <div className="zc-phone-bar">
                <span className="on">{c.c3_forYou}</span>
                <span>{c.c3_spotlight}</span>
              </div>
              <div className="zc-phone-body">
                <div className="zc-phone-pill">{c.c3_event}</div>
                <div className="zc-phone-card">
                  <strong>{t.teamTiles.cards.nbePack}</strong>
                  <div style={{ color: "#15803D", marginTop: 3, fontWeight: 600 }}>
                    ✓ {t.teamTiles.cards.completed}
                  </div>
                </div>
                <div className="zc-phone-card">
                  <strong>{t.teamTiles.cards.creditCommittee}</strong>
                  <div style={{ color: "#64748B", marginTop: 2 }}>+12 {t.teamTiles.cards.branches}</div>
                </div>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "committee-calls",
        href: "/services/approval-workflow-delegation",
        title: c.c4_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11l-4 4z" />
          </svg>
        ),
        body: (
          <div className="zc-meet-bg" aria-hidden>
            <span className="zc-emoji e1">😊</span>
            <span className="zc-emoji e2">👏</span>
            <span className="zc-emoji e3">😊</span>
            <span className="zc-emoji e4">✨</span>

            <div className="zc-meet-stage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/maty.png" alt={t.team.names.matyas} loading="lazy" />
              <span className="zc-meet-name">{t.team.names.matyas}</span>
            </div>

            <div className="zc-meet-row">
              <div className="zc-meet-tile">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/abenezer.png" alt={t.team.names.abenezer} loading="lazy" />
                <span className="zc-meet-name">{t.team.names.abenezer}</span>
              </div>
              <div className="zc-meet-tile">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/mule.jpeg" alt={t.team.names.mulisa} loading="lazy" />
                <span className="zc-meet-name">{t.team.names.mulisa}</span>
              </div>
            </div>

            <div className="zc-meet-bar">
              <span>🎙 {c.c4_audio}</span>
              <span>📹 {c.c4_video}</span>
              <span>👥 {c.c4_members}</span>
              <span>💬 {c.c4_chat}</span>
            </div>
          </div>
        ),
      },
      {
        id: "audit-notes",
        href: "/services/audit-compliance",
        title: c.c5_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
        ),
        body: (
          <div className="zc-notes-bg" aria-hidden>
            <div className="zc-notes-win">
              <div className="zc-win-top">
                <span className="zc-win-dots">
                  <i style={{ background: "#EF4444" }} />
                  <i style={{ background: "#F59E0B" }} />
                  <i style={{ background: "#22C55E" }} />
                </span>
                <span>{c.c5_title}</span>
              </div>
              <div className="zc-win-h">{c.c5_header}</div>
              <div className="zc-win-box">
                <strong>{c.c5_transcript}</strong>
                <div className="zc-sp-row">
                  <span className="zc-sp-pill blue">{c.c5_speaker1}</span>
                  <span style={{ color: "#94A3B8", fontFamily: "var(--mono)" }}>02:00:01</span>
                </div>
                <p className="zc-win-copy">{c.c5_excerpt}</p>
                <div className="zc-sp-row">
                  <span className="zc-sp-pill amber">{c.c5_speaker2}</span>
                  <span style={{ color: "#94A3B8", fontFamily: "var(--mono)" }}>02:14:22</span>
                </div>
              </div>
              <div className="zc-win-cursor">
                {c.c5_cursorLine}
                <i className="caret" style={{ background: "#0B5CFF" }} />
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "smart-reports",
        href: "/services/financial-reporting-analytics",
        title: c.c6_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z" />
          </svg>
        ),
        body: (
          <div className="zc-rep-bg" aria-hidden>
            <div className="zc-rep-prompt">
              <div className="zc-rep-input">
                <span style={{ color: "#0B5CFF", fontWeight: 700 }}>+</span>
                <CarouselTypeLine questions={t.teamTiles.questions} />
                <i className="caret" style={{ background: "#0B5CFF" }} />
              </div>
              <div className="zc-rep-chips">
                <span className="zc-rep-chip">📊 {t.teamTiles.cards.nbePack}</span>
                <span className="zc-rep-chip">⚡ {t.teamTiles.cards.recentReports}</span>
              </div>
            </div>
            <div className="zc-rep-label">{c.c6_templateLabel}</div>
            <div className="zc-rep-sheet">
              <span className="zc-rep-badge">📑</span>
              <h4>{c.c6_cardTitle}</h4>
              <p>{c.c6_cardDesc}</p>
            </div>
          </div>
        ),
      },
    ],
    [c, t.team.names, t.teamTiles.cards, t.teamTiles.questions]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;

      if (!reduced && !hoverRef.current && !dragRef.current.active) {
        offsetRef.current += dt * 0.036;
      }

      const step = pendingRef.current * 0.12;
      offsetRef.current += step;
      pendingRef.current -= step;

      const half = track.scrollWidth / 2;
      if (half > 0) {
        if (offsetRef.current >= half) offsetRef.current -= half;
        if (offsetRef.current < 0) offsetRef.current += half;
      }
      track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const nudge = (dir: number) => {
    pendingRef.current += dir * 316;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, startX: e.clientX, moved: false };
    setIsDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 4) dragRef.current.moved = true;
    offsetRef.current -= dx;
    dragRef.current.startX = e.clientX;
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
    setTimeout(() => {
      dragRef.current.moved = false;
    }, 60);
  };

  const list = [...cards, ...cards];

  return (
    <section className="zc-section" id="workspace-carousel">
      <div className="container zc-head">
        <Reveal as="div">
          <div className="eyebrow" style={{ marginBottom: 12 }}>
            {t.zoomCarousel.eyebrow}
          </div>
          <h2 className="display section-title">{t.zoomCarousel.title}</h2>
        </Reveal>
        <div className="tt-arrows">
          <button onClick={() => nudge(-1)} aria-label={t.common.prev} type="button">
            ‹
          </button>
          <button onClick={() => nudge(1)} aria-label={t.common.next} type="button">
            ›
          </button>
        </div>
      </div>

      <div
        className="zc-stage"
        onMouseEnter={() => {
          hoverRef.current = true;
        }}
        onMouseLeave={() => {
          hoverRef.current = false;
          onPointerUp();
        }}
      >
        <div
          className="zc-row"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div className={`zc-track ${isDragging ? "dragging" : ""}`} ref={trackRef}>
            {list.map((card, i) => {
              const duplicate = i >= cards.length;
              return (
                <Link
                  key={`${card.id}-${i}`}
                  href={card.href}
                  className="zc-card"
                  aria-hidden={duplicate}
                  tabIndex={duplicate ? -1 : undefined}
                  draggable={false}
                  onClick={(e) => {
                    if (dragRef.current.moved) e.preventDefault();
                  }}
                >
                  <div className="zc-top">
                    <span className="zc-brand">
                      <span className="zc-icon-badge">{card.icon}</span>
                      <span>{card.title}</span>
                    </span>
                    <span className="zc-card-arrow" aria-hidden>
                      ↗
                    </span>
                  </div>
                  {card.body}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
