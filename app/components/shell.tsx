"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
function Sidebar() {
  const pathname = usePathname();

  return (
    <aside style={{
      width: 272, minWidth: 272,
      borderRight: `1px solid ${C.lowWhite}`,
      background: C.white,
      display: "flex", flexDirection: "column",
      padding: "24px 16px 20px",
    }}>
      {/* Logo */}
      <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28, paddingLeft: 8, textDecoration: "none" }}>
        <div style={{
          width: 36, height: 36, borderRadius: "50%", background: C.blue,
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="6" stroke="white" strokeWidth="2" />
            <path d="M9 6v4l2.5 1.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
        <span style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 17, color: C.black, letterSpacing: "-0.03em" }}>
          app
        </span>
      </Link>

      {/* Nav */}
      <nav style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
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
              {item.chevron && <span style={{ opacity: 0.5 }}><IconChevronDown /></span>}
            </Link>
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
function TopBar({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header style={{
      display: "flex", alignItems: "flex-start", justifyContent: "space-between",
      padding: "28px 36px 20px", background: C.white, borderBottom: `1px solid ${C.lowWhite}`,
    }}>
      <div>
        <h1 style={{
          fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500,
          fontSize: 28, color: C.black, letterSpacing: "-0.04em", margin: 0, lineHeight: 1.2,
        }}>
          {title}
        </h1>
        <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.grey, letterSpacing: "-0.02em", margin: "4px 0 0" }}>
          {subtitle}
        </p>
      </div>
      <button style={{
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
  return (
    <div style={{
      display: "flex", height: "100vh", background: C.white,
      overflow: "hidden", fontFamily: "Satoshi, sans-serif",
    }}>
      <Sidebar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <TopBar title={title} subtitle={subtitle ?? "Управляйте своими заявлениями и профилем"} />
        <main style={{ flex: 1, overflowY: "auto", padding: "28px 36px", background: C.white }}>
          {children}
        </main>
      </div>
    </div>
  );
}
