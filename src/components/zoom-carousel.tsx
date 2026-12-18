"use client";

import { useEffect, useRef, useMemo, useState } from "react";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { useLanguage } from "@/lib/i18n";

/*
 * ZoomCarousel — Bruh Tech SACCO showcase band cloned from Zoom's flagship
 * marquee carousel ("Find out what's possible when every SACCO connects") and
 * customized 100% for Bruh Tech Solution's 12 core cooperative modules across all 5 languages.
 */

function CarouselTypeLine({ prompts }: { prompts: readonly string[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !prompts.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = prompts[0];
      return;
    }
    let q = 0;
    let n = 0;
    let hold = 0;
    el.textContent = "";
    const id = setInterval(() => {
      const full = prompts[q % prompts.length];
      if (n < full.length) {
        n++;
        el.textContent = full.slice(0, n);
      } else if (++hold > 24) {
        hold = 0;
        n = 0;
        q = (q + 1) % prompts.length;
        el.textContent = "";
      }
    }, 58);
    return () => clearInterval(id);
  }, [prompts]);
  return <span ref={ref}>{prompts[0] ?? ""}</span>;
}

export function ZoomCarousel() {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(false);
  const pausedRef = useRef(false);
  const pendingRef = useRef(0);
  const velocityRef = useRef(0);
  const offsetRef = useRef(0);
  const dragRef = useRef({ active: false, startX: 0, lastX: 0, lastTime: 0, moved: false });
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const z = t.zoomCarousel;
  const c = z.cards;

  const cards = useMemo(
    () => [
      {
        id: "audit-notes",
        href: "/services/audit-compliance",
        title: c.c1_title,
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
                <span>{c.c1_title}</span>
              </div>
              <div className="zc-win-h">{c.c1_header}</div>
              <div className="zc-win-box">
                <strong>{c.c1_label}</strong>
                <div className="zc-sp-row">
                  <span className="zc-sp-pill blue">{c.c1_role1}</span>
                  <span style={{ color: "#94A3B8", fontFamily: "var(--mono)" }}>02:00:01</span>
                </div>
                <p className="zc-win-copy">{c.c1_excerpt}</p>
                <div className="zc-sp-row">
                  <span className="zc-sp-pill amber">{c.c1_role2}</span>
                  <span style={{ color: "#94A3B8", fontFamily: "var(--mono)" }}>02:01:32</span>
                </div>
              </div>
              <div className="zc-win-cursor">
                {c.c1_cursor}
                <i className="caret" style={{ background: "#0B5CFF" }} />
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "bruh-ai",
        href: "/services/financial-reporting-analytics",
        title: c.c2_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z" />
          </svg>
        ),
        body: (
          <div className="zc-mate-bg" aria-hidden>
            <span className="zc-mate-glow" />
            <div className="zc-rep-prompt">
              <div className="zc-rep-input">
                <span style={{ color: "#0B5CFF", fontWeight: 700 }}>+</span>
                <CarouselTypeLine prompts={c.c2_prompts} />
                <i className="caret" style={{ background: "#0B5CFF" }} />
              </div>
              <div className="zc-rep-chips">
                <span className="zc-rep-chip">📊 {c.c2_chip1}</span>
                <span className="zc-rep-chip">✨ {c.c2_chip2}</span>
              </div>
            </div>
            <div className="zc-rep-label">{c.c2_templateLabel}</div>
            <div className="zc-rep-sheet">
              <span className="zc-rep-badge">📑</span>
              <h4>{c.c2_cardTitle}</h4>
              <p>{c.c2_cardDesc}</p>
            </div>
          </div>
        ),
      },
      {
        id: "accounting-suite",
        href: "/services/accounting-general-ledger",
        title: c.c3_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
        ),
        body: (
          <div className="zc-suite-bg" aria-hidden>
            <div className="zc-suite-sheet back">
              <div style={{ fontSize: 9.5, fontWeight: 700, color: "#1D4ED8" }}>{c.c3_back}</div>
              <div style={{ height: 5, borderRadius: 3, background: "#BFDBFE", width: "78%", marginTop: 6 }} />
              <div style={{ height: 5, borderRadius: 3, background: "#DBEAFE", width: "54%", marginTop: 4 }} />
            </div>
            <div className="zc-suite-sheet front">
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontWeight: 700 }}>
                <span>{c.c3_front}</span>
                <span style={{ color: "#16A34A" }}>+24.8%</span>
              </div>
              <div className="zc-suite-bars">
                <i style={{ height: "42%" }} />
                <i style={{ height: "62%" }} />
                <i style={{ height: "54%" }} />
                <i style={{ height: "80%" }} />
                <i style={{ height: "96%" }} />
              </div>
              <div style={{ fontSize: 9.5, color: "#475569", lineHeight: 1.4 }}>{c.c3_desc}</div>
              <div className="zc-suite-pill-row">
                <span className="zc-suite-chip">{c.c3_tag1}</span>
                <span className="zc-suite-chip">{c.c3_tag2}</span>
                <span className="zc-suite-chip">{c.c3_tag3}</span>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "mobile-ussd",
        href: "/services/payment-integration",
        title: c.c4_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.12.37 2.33.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.27.2 2.48.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2z" />
          </svg>
        ),
        body: (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/zoom-carousel/phone.jpg" alt={c.c4_title} className="zc-photo" loading="lazy" decoding="async" />
            <div className="zc-phone-pill" aria-hidden>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className="zc-cc-pulse" />
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#FFFFFF" }}>{c.c4_badge}</div>
                  <div style={{ fontSize: 9.5, color: "rgba(255,255,255,0.78)" }}>{c.c4_sub}</div>
                </div>
              </div>
              <div className="zc-wave">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </>
        ),
      },
      {
        id: "shareholders-agm",
        href: "/services/share-dividend-management",
        title: c.c5_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="2" y="4" width="20" height="14" rx="2" />
            <path d="M8 21h8M12 18v3" />
          </svg>
        ),
        body: (
          <div className="zc-webinar-bg" aria-hidden>
            <span className="zc-emoji e3" style={{ top: 72, right: 20 }}>👏</span>
            <span className="zc-emoji e4" style={{ top: 112, right: 28 }}>🎉</span>
            <div className="zc-webinar-screen">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/service-shots/placeholder-1.jpg" alt={c.c5_title} loading="lazy" />
              <span className="zc-webinar-live">● {c.c5_live}</span>
            </div>
            <div className="zc-webinar-footer">
              <span>{c.c5_footerLeft}</span>
              <span style={{ color: "#93C5FD" }}>{c.c5_footerRight}</span>
            </div>
          </div>
        ),
      },
      {
        id: "loan-lifecycle",
        href: "/services/loan-management",
        title: c.c6_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        ),
        body: (
          <div className="zc-bonsai-bg" aria-hidden>
            <div className="zc-bonsai-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <strong style={{ fontSize: 11 }}>{c.c6_header}</strong>
                <span className="zc-bonsai-tag">{c.c6_status}</span>
              </div>
              <div className="zc-bonsai-row">
                <span>{c.c6_row1L}</span>
                <strong style={{ color: "#0D9488" }}>{c.c6_row1R}</strong>
              </div>
              <div className="zc-bonsai-row">
                <span>{c.c6_row2L}</span>
                <span style={{ color: "#15803D", fontWeight: 600 }}>{c.c6_row2R}</span>
              </div>
              <div className="zc-bonsai-row">
                <span>{c.c6_row3L}</span>
                <span>{c.c6_row3R}</span>
              </div>
            </div>
            <div className="zc-bonsai-card" style={{ background: "rgba(255,255,255,0.92)", padding: "10px 12px" }}>
              <div style={{ fontSize: 9.5, fontWeight: 600, color: "#0F172A" }}>{c.c6_foot}</div>
            </div>
          </div>
        ),
      },
      {
        id: "local-pc-cloud",
        href: "/services/system-administration",
        title: c.c7_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
          </svg>
        ),
        body: (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/zoom-carousel/rooms.jpg" alt={c.c7_title} className="zc-photo" loading="lazy" decoding="async" />
            <div className="zc-rooms-pill" aria-hidden>
              <div>
                <div style={{ color: "#FFFFFF" }}>{c.c7_room}</div>
                <div style={{ fontSize: 8.5, color: "rgba(255,255,255,0.75)" }}>{c.c7_sub}</div>
              </div>
              <span className="zc-rooms-join">{c.c7_pill}</span>
            </div>
          </>
        ),
      },
      {
        id: "fayda-kyc",
        href: "/services/member-client-management",
        title: c.c8_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
          </svg>
        ),
        body: (
          <div className="zc-bh-bg" aria-hidden>
            <div className="zc-bh-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/zoom-carousel/brighthire.jpg" alt={c.c8_title} loading="lazy" decoding="async" />
            </div>
            <div className="zc-bh-sheet">
              <div className="zc-bh-q">{c.c8_quote}</div>
              <div className="zc-bh-notes">
                <strong style={{ color: "#0B5CFF" }}>{c.c8_noteTitle}</strong>
                <br />
                {c.c8_noteBody}
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "member-assistant",
        href: "/services/digital-channels",
        title: c.c9_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 2a9 9 0 0 0-9 9c0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11a9 9 0 0 0-9-9zm-3 10.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm6 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
          </svg>
        ),
        body: (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/zoom-carousel/virtual-agent.jpg" alt={c.c9_title} className="zc-photo" loading="lazy" decoding="async" />
            <div className="zc-va-pill" aria-hidden>
              <span className="zc-va-dot">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 3a8 8 0 0 0-8 8c0 3.7 2.5 6.8 5.9 7.7L12 21l2.1-2.3C17.5 17.8 20 14.7 20 11a8 8 0 0 0-8-8z" />
                </svg>
              </span>
              <span>{c.c9_prompt}</span>
            </div>
          </>
        ),
      },
      {
        id: "branch-support",
        href: "/services/branch-region-staff-management",
        title: c.c10_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
          </svg>
        ),
        body: (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/zoom-carousel/contact-center.jpg" alt={c.c10_title} className="zc-photo" loading="lazy" decoding="async" />
            <div className="zc-cc-pill" aria-hidden>
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <span className="zc-cc-pulse" />
                <span>{c.c10_badge}</span>
              </div>
              <div className="zc-wave" style={{ height: 12 }}>
                <i style={{ height: 12 }} />
                <i style={{ height: 12 }} />
                <i style={{ height: 12 }} />
              </div>
            </div>
          </>
        ),
      },
      {
        id: "member-portal",
        href: "/services/savings-management",
        title: c.c11_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
            <path d="M6 7v10M12 5v14M18 9v6" />
          </svg>
        ),
        body: (
          <div className="zc-hub-bg" aria-hidden>
            <div className="zc-hub-web">
              <div className="zc-hub-search">{c.c11_search}</div>
              <div className="zc-hub-banners">
                <div className="zc-hub-banner">{c.c11_b1}</div>
                <div className="zc-hub-banner alt">{c.c11_b2}</div>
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
                <span className="on">{c.c11_t1}</span>
                <span>{c.c11_t2}</span>
              </div>
              <div className="zc-phone-body">
                <div className="zc-phone-pill">{c.c11_pill}</div>
                <div className="zc-phone-card">
                  <strong>{c.c11_card1T}</strong>
                  <div style={{ color: "#15803D", marginTop: 3, fontWeight: 600 }}>{c.c11_card1S}</div>
                </div>
                <div className="zc-phone-card">
                  <strong>{c.c11_card2T}</strong>
                  <div style={{ color: "#64748B", marginTop: 2 }}>{c.c11_card2S}</div>
                </div>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "loan-committee",
        href: "/services/approval-workflow-delegation",
        title: c.c12_title,
        icon: (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11l-4 4z" />
          </svg>
        ),
        body: (
          <div className="zc-meet-bg" aria-hidden>
            <span className="zc-emoji e1">✅</span>
            <span className="zc-emoji e2">👏</span>
            <span className="zc-emoji e3">✨</span>
            <span className="zc-emoji e4">📊</span>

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
              <span>✓ {c.c12_bar1}</span>
              <span>📹 {c.c12_bar2}</span>
              <span>👥 {c.c12_bar3}</span>
              <span>🛡 {c.c12_bar4}</span>
            </div>
          </div>
        ),
      },
    ],
    [c, t.team.names]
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

      if (!reduced && !pausedRef.current && !hoverRef.current && !dragRef.current.active) {
        offsetRef.current += dt * 0.044;
      }

      if (!dragRef.current.active && Math.abs(velocityRef.current) > 0.02) {
        offsetRef.current += velocityRef.current * dt;
        velocityRef.current *= 0.92;
      } else if (!dragRef.current.active) {
        velocityRef.current = 0;
      }

      const step = pendingRef.current * 0.14;
      offsetRef.current += step;
      pendingRef.current -= step;

      const half = track.scrollWidth / 2;
      if (half > 0) {
        while (offsetRef.current >= half) offsetRef.current -= half;
        while (offsetRef.current < 0) offsetRef.current += half;
      }
      track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const nudge = (dir: number) => {
    pendingRef.current += dir * 310;
  };

  const togglePause = () => {
    pausedRef.current = !pausedRef.current;
    setIsPaused(pausedRef.current);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const now = performance.now();
    dragRef.current = { active: true, startX: e.clientX, lastX: e.clientX, lastTime: now, moved: false };
    velocityRef.current = 0;
    setIsDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const now = performance.now();
    const dx = e.clientX - dragRef.current.lastX;
    const dt = Math.max(8, now - dragRef.current.lastTime);
    if (Math.abs(e.clientX - dragRef.current.startX) > 4) dragRef.current.moved = true;
    offsetRef.current -= dx;
    velocityRef.current = Math.max(-1.8, Math.min(1.8, -dx / dt));
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastTime = now;
  };

  const onPointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    setTimeout(() => {
      dragRef.current.moved = false;
    }, 60);
  };

  const list = [...cards, ...cards];

  return (
    <section className="zc-section" id="workspace-carousel">
      <Reveal as="div" className="zc-hero">
        <div className="eyebrow" style={{ color: "rgba(255,255,255,0.88)" }}>
          {z.eyebrow}
        </div>
        <h2 className="zc-hero-title">
          {z.titleStart}{" "}
          <span className="zc-title-accent">{z.titleAccent}</span>
        </h2>
        <p className="zc-hero-sub">{z.subhead}</p>
        <div className="zc-hero-actions">
          <a href="#modules" className="zc-btn-primary">
            {z.exploreCta}
          </a>
          <a href="#contact" className="zc-btn-secondary">
            {z.planCta}
          </a>
        </div>
      </Reveal>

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

        <div className="container zc-controls">
          <button
            onClick={togglePause}
            className="zc-ctrl-btn"
            aria-label={isPaused ? z.playLabel : z.pauseLabel}
            type="button"
          >
            {isPaused ? "▶" : "❚❚"}
          </button>
          <button
            onClick={() => nudge(-1)}
            className="zc-ctrl-btn"
            aria-label={t.common.prev}
            type="button"
          >
            ‹
          </button>
          <button
            onClick={() => nudge(1)}
            className="zc-ctrl-btn"
            aria-label={t.common.next}
            type="button"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
