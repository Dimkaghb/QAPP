"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";

/** Matches narrow viewports — drawer nav + stacked layouts (see STYLE_RULES mobile ~400px; drawer up to 899px). */
const MOBILE_MQ = "(max-width: 899px)";

function subscribeMobileMql(onChange: () => void) {
  const mq = window.matchMedia(MOBILE_MQ);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function useIsMobile() {
  return useSyncExternalStore(
    subscribeMobileMql,
    () => window.matchMedia(MOBILE_MQ).matches,
    () => false,
  );
}

/* ─────────────────────────────────────────────
   Design tokens
   ──────────────────────────────────────────── */
export const C = {
  blue: "rgb(71, 142, 255)",
  lightBlue: "rgb(107, 159, 255)",
  offSky: "rgb(199, 219, 255)",
  lowOpacity: "rgb(242, 247, 255)",
  white: "rgb(255, 255, 255)",
  black: "rgb(31, 31, 31)",
  grey: "rgb(99, 99, 99)",
  lowWhite: "rgb(230, 230, 230)",
};

/* ─────────────────────────────────────────────
   Icons
   ──────────────────────────────────────────── */
export function IconHome() {
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 7.5L9 1.5L17 7.5V16.5C17 16.5 17 17 16.5 17H12V12H6V17H1.5C1 17 1 16.5 1 16.5V7.5Z" />
    </svg>
  );
}
export function IconSearch() {
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="8" cy="8" r="6" />
      <line x1="13" y1="13" x2="17" y2="17" />
    </svg>
  );
}
export function IconBriefcase() {
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="5.5" width="16" height="11" rx="2" />
      <path d="M6 5.5V4a2 2 0 014 0v1.5" />
      <line x1="1" y1="10" x2="17" y2="10" />
    </svg>
  );
}
export function IconCalendar() {
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="2.5" width="16" height="14" rx="2" />
      <line x1="1" y1="7" x2="17" y2="7" />
      <line x1="5" y1="1" x2="5" y2="4" />
      <line x1="13" y1="1" x2="13" y2="4" />
    </svg>
  );
}
export function IconMonitor() {
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="2" width="16" height="11" rx="2" />
      <line x1="6" y1="17" x2="12" y2="17" />
      <line x1="9" y1="13" x2="9" y2="17" />
    </svg>
  );
}
export function IconDocument() {
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 1H3a1 1 0 00-1 1v14a1 1 0 001 1h12a1 1 0 001-1V7l-6-6z" />
      <polyline points="10,1 10,7 16,7" />
    </svg>
  );
}
export function IconPerson() {
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="9" cy="6" r="3.5" />
      <path d="M2 17c0-3.866 3.134-7 7-7s7 3.134 7 7" />
    </svg>
  );
}
export function IconSettings() {
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="9" r="3" />
      <path d="M9 1v2M9 15v2M1 9h2M15 9h2M3.22 3.22l1.42 1.42M13.36 13.36l1.42 1.42M14.78 3.22l-1.42 1.42M4.64 13.36l-1.42 1.42" />
    </svg>
  );
}
export function IconSupport() {
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="9" cy="9" r="8" />
      <path d="M6.5 6.5a2.5 2.5 0 015 0c0 2-2.5 2.5-2.5 4.5" />
      <circle cx="9" cy="14.5" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function IconLogout() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 14H2a1 1 0 01-1-1V3a1 1 0 011-1h4" />
      <polyline points="11,11 15,8 11,5" />
      <line x1="15" y1="8" x2="5" y2="8" />
    </svg>
  );
}
export function IconChevronDown() {
  return (
    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3,5 7,9 11,5" />
    </svg>
  );
}
export function IconBell() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2a6 6 0 00-6 6v3l-1.5 2.5h15L16 11V8a6 6 0 00-6-6z" />
      <path d="M8.5 17.5a1.5 1.5 0 003 0" />
    </svg>
  );
}
export function IconMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <line x1="3" y1="6" x2="19" y2="6" />
      <line x1="3" y1="11" x2="19" y2="11" />
      <line x1="3" y1="16" x2="19" y2="16" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Nav definition
   ──────────────────────────────────────────── */
const NAV_ITEMS = [
  { label: "Главная",               href: "/",               icon: <IconHome /> },
  { label: "Поиск университетов",   href: "/universities",   icon: <IconSearch /> },
  { label: "Мои заявки",            href: "/applications",   icon: <IconBriefcase />, chevron: true },
  { label: "Календарь",             href: "/calendar",       icon: <IconCalendar /> },
  { label: "Интервью",              href: "/interviews",     icon: <IconMonitor /> },
  { label: "Документы",             href: "/documents",      icon: <IconDocument /> },
  { label: "Профиль",               href: "/profile",        icon: <IconPerson /> },
  { label: "Настройки",             href: "/settings",       icon: <IconSettings /> },
];

/* ─────────────────────────────────────────────
   Sidebar
   ──────────────────────────────────────────── */
function Sidebar({
  mobile,
  open,
  onNavigate,
}: {
  mobile: boolean;
  open: boolean;
  onNavigate: () => void;
}) {
  const pathname = usePathname();

  const base: CSSProperties = {
    width: 272,
    minWidth: 272,
    borderRight: `1px solid ${C.lowWhite}`,
    background: C.white,
    display: "flex",
    flexDirection: "column",
    padding: "24px 16px 20px",
  };

  const mobileStyle: CSSProperties = mobile
    ? {
        position: "fixed",
        top: 0,
        left: 0,
        bottom: 0,
        zIndex: 200,
        transform: open ? "translateX(0)" : "translateX(-100%)",
        transition: "transform 0.22s ease",
        boxShadow: open ? "8px 0 32px rgba(31, 31, 31, 0.12)" : "none",
      }
    : {};

  return (
    <aside style={{ ...base, ...mobileStyle }}>
      {/* Logo */}
      <Link
        href="/"
        onClick={() => {
          if (mobile) onNavigate();
        }}
        style={{ display: "flex", alignItems: "center", marginBottom: 28, paddingLeft: 8, textDecoration: "none" }}
      >
        <img
          src="/logo.svg"
          alt="Qapp"
          width={120}
          height={73}
          style={{ height: 36, width: "auto", display: "block", objectFit: "contain" }}
        />
      </Link>

      {/* Nav */}
      <nav style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
        {NAV_ITEMS.map((item) => {
          const active   = pathname === item.href;
          // "Мои заявки" is expanded when on any /applications* route
          const expanded = item.chevron && pathname.startsWith("/applications");

          return (
            <div key={item.href}>
              <Link
                href={item.href}
                onClick={() => {
                  if (mobile) onNavigate();
                }}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "11px 14px", borderRadius: 12,
                  textDecoration: "none",
                  background: active ? C.blue : "transparent",
                  color: active ? C.white : C.black,
                  fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14,
                  letterSpacing: "-0.02em",
                }}
              >
                <span style={{ opacity: active ? 1 : 0.55, flexShrink: 0 }}>{item.icon}</span>
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.chevron && (
                  <span style={{ opacity: 0.5, transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
                    <IconChevronDown />
                  </span>
                )}
              </Link>

              {/* Expanded sub-item for Мои заявки */}
              {expanded && (
                <div style={{ paddingLeft: 42, paddingTop: 4, paddingBottom: 4 }}>
                  <span style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em" }}>
                    Заявок пока нет.{" "}
                    <Link
                      href="/universities"
                      onClick={() => {
                        if (mobile) onNavigate();
                      }}
                      style={{ color: C.blue, textDecoration: "none" }}
                    >
                      Найти университеты
                    </Link>
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{ borderTop: `1px solid ${C.lowWhite}`, paddingTop: 16, display: "flex", flexDirection: "column", gap: 4 }}>
        <button style={{
          display: "flex", alignItems: "center", gap: 12,
          padding: "10px 14px", borderRadius: 12, border: "none", cursor: "pointer",
          background: "transparent", color: C.grey,
          fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14, letterSpacing: "-0.02em",
        }}>
          <IconSupport /> Поддержка
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, background: C.blue, flexShrink: 0,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13, color: C.white, letterSpacing: "-0.01em" }}>DY</span>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13, color: C.black, letterSpacing: "-0.02em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              Dimash YNTYK...
            </div>
            <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, color: C.grey, letterSpacing: "-0.01em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              dinmuhamedyntykb...
            </div>
          </div>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: C.grey, padding: 4, flexShrink: 0 }}>
            <IconLogout />
          </button>
        </div>
      </div>
    </aside>
  );
}

/* ─────────────────────────────────────────────
   Top Bar
   ──────────────────────────────────────────── */
function TopBar({
  title,
  subtitle,
  compact,
  onMenuOpen,
}: {
  title: string;
  subtitle: string;
  compact: boolean;
  onMenuOpen: () => void;
}) {
  return (
    <header style={{
      display: "flex", alignItems: "flex-start", justifyContent: "space-between",
      gap: 12,
      padding: compact ? "16px 16px 14px" : "28px 36px 20px",
      background: C.white,
      borderBottom: `1px solid ${C.lowWhite}`,
      minWidth: 0,
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, minWidth: 0, flex: 1 }}>
        {compact && (
          <button
            type="button"
            aria-label="Открыть меню"
            onClick={onMenuOpen}
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              border: `1px solid ${C.lowWhite}`,
              background: C.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: C.black,
              flexShrink: 0,
              marginTop: 2,
            }}
          >
            <IconMenu />
          </button>
        )}
        <div style={{ minWidth: 0 }}>
          <h1 style={{
            fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500,
            fontSize: compact ? 22 : 28, color: C.black, letterSpacing: "-0.04em", margin: 0, lineHeight: 1.2,
          }}>
            {title}
          </h1>
          <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: compact ? 13 : 14, color: C.grey, letterSpacing: "-0.02em", margin: "4px 0 0" }}>
            {subtitle}
          </p>
        </div>
      </div>
      <button type="button" style={{
        width: 38, height: 38, borderRadius: "50%",
        border: `1px solid ${C.lowWhite}`, background: C.white,
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", color: C.black, flexShrink: 0,
      }}>
        <IconBell />
      </button>
    </header>
  );
}

/* ─────────────────────────────────────────────
   DashboardShell — wraps every page
   ──────────────────────────────────────────── */
export function DashboardShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    setNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobile) setNavOpen(false);
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile || !navOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMobile, navOpen]);

  const sub = subtitle ?? "Управляйте своими заявлениями и профилем";

  return (
    <div style={{
      display: "flex", height: "100vh", background: C.white,
      overflow: "hidden", fontFamily: "Satoshi, sans-serif",
      position: "relative",
    }}>
      {isMobile && navOpen && (
        <div
          role="presentation"
          aria-hidden
          onClick={() => setNavOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(31, 31, 31, 0.28)",
            zIndex: 150,
          }}
        />
      )}
      <Sidebar mobile={isMobile} open={navOpen} onNavigate={() => setNavOpen(false)} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
        <TopBar
          title={title}
          subtitle={sub}
          compact={isMobile}
          onMenuOpen={() => setNavOpen(true)}
        />
        <main style={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          padding: isMobile ? "16px" : "28px 36px",
          background: C.white,
          minWidth: 0,
        }}>
          {children}
        </main>
      </div>
    </div>
  );
}
