"use client";

import { useState } from "react";
import Link from "next/link";
import { DashboardShell, C } from "../components/shell";

/* ─────────────────────────────────────────────
   Types & Data
   ──────────────────────────────────────────── */
type AppStatus = "в процессе" | "на рассмотрении" | "требуют внимания" | "завершено";

type Application = {
  id: number;
  university: string;
  program: string;
  status: AppStatus;
  submittedAt: string;
  deadline: string;
  city: string;
  color: string;
  initials: string;
};

// Demo data — start with empty for the empty-state view shown in the image.
// Swap APPLICATIONS to the filled array to see cards.
const APPLICATIONS: Application[] = [];

/* ─────────────────────────────────────────────
   Tab config
   ──────────────────────────────────────────── */
type Tab = { key: string; label: string; icon: React.ReactNode; filter: (a: Application) => boolean };

function IconList() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 1H3a1 1 0 00-1 1v11a1 1 0 001 1h9a1 1 0 001-1V5l-3-4z" />
      <polyline points="10,1 10,5 13,5" />
      <line x1="4" y1="8" x2="11" y2="8" />
      <line x1="4" y1="11" x2="8" y2="11" />
    </svg>
  );
}
function IconClock() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="7.5" cy="7.5" r="6.5" />
      <polyline points="7.5,4 7.5,7.5 10,9" />
    </svg>
  );
}
function IconEye() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M1 7.5C1 7.5 3.5 2.5 7.5 2.5S14 7.5 14 7.5 11.5 12.5 7.5 12.5 1 7.5 1 7.5z" />
      <circle cx="7.5" cy="7.5" r="2" />
    </svg>
  );
}
function IconWarning() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.5 1L14 13H1L7.5 1z" />
      <line x1="7.5" y1="6" x2="7.5" y2="9" />
      <circle cx="7.5" cy="11" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
function IconCheckCircle() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7.5" cy="7.5" r="6.5" />
      <polyline points="4.5,7.5 6.5,9.5 11,5" />
    </svg>
  );
}

const TABS: Tab[] = [
  { key: "all",       label: "Все заявки",       icon: <IconList />,        filter: () => true },
  { key: "process",   label: "В процессе",        icon: <IconClock />,       filter: (a) => a.status === "в процессе" },
  { key: "review",    label: "На рассмотрении",   icon: <IconEye />,         filter: (a) => a.status === "на рассмотрении" },
  { key: "attention", label: "Требуют внимания",  icon: <IconWarning />,     filter: (a) => a.status === "требуют внимания" },
  { key: "result",    label: "Результат",         icon: <IconCheckCircle />, filter: (a) => a.status === "завершено" },
];

/* ─────────────────────────────────────────────
   Status badge
   ──────────────────────────────────────────── */
const STATUS_STYLES: Record<AppStatus, { bg: string; color: string; label: string }> = {
  "в процессе":       { bg: C.lowOpacity,           color: C.blue,                label: "В процессе" },
  "на рассмотрении":  { bg: "rgba(234,179,8,0.10)",  color: "rgb(161,120,0)",      label: "На рассмотрении" },
  "требуют внимания": { bg: "rgba(239,68,68,0.10)",  color: "rgb(185,28,28)",      label: "Требуют внимания" },
  "завершено":        { bg: "rgba(34,197,94,0.10)",  color: "rgb(21,128,61)",      label: "Завершено" },
};

function StatusBadge({ status }: { status: AppStatus }) {
  const s = STATUS_STYLES[status];
  return (
    <span style={{
      background: s.bg, color: s.color, borderRadius: 1000,
      padding: "4px 12px", fontFamily: "Satoshi, sans-serif",
      fontSize: 12, fontWeight: 500, letterSpacing: "-0.01em",
    }}>
      {s.label}
    </span>
  );
}

/* ─────────────────────────────────────────────
   Application Row Card
   ──────────────────────────────────────────── */
function AppCard({ app }: { app: Application }) {
  return (
    <div style={{
      background: C.white, border: `1px solid ${C.lowWhite}`,
      borderRadius: 18, padding: "18px 24px",
      display: "flex", alignItems: "center", gap: 18,
    }}>
      {/* Logo */}
      <div style={{
        width: 48, height: 48, borderRadius: 12, background: app.color,
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      }}>
        <span style={{ fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500, fontSize: 16, color: "#fff", letterSpacing: "-0.03em" }}>
          {app.initials}
        </span>
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15, color: C.black, letterSpacing: "-0.02em" }}>
          {app.university}
        </div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", marginTop: 2 }}>
          {app.program} · {app.city}
        </div>
      </div>

      {/* Dates */}
      <div style={{ textAlign: "right", flexShrink: 0 }}>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, color: C.grey, letterSpacing: "-0.01em" }}>Подано</div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em", marginTop: 2 }}>{app.submittedAt}</div>
      </div>
      <div style={{ textAlign: "right", flexShrink: 0 }}>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, color: C.grey, letterSpacing: "-0.01em" }}>Дедлайн</div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em", marginTop: 2 }}>{app.deadline}</div>
      </div>

      <StatusBadge status={app.status} />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Empty State
   ──────────────────────────────────────────── */
function EmptyState() {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", gap: 16, padding: "80px 28px",
      textAlign: "center",
    }}>
      {/* Document icon */}
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <rect width="56" height="56" rx="16" fill={C.lowOpacity} />
        <path d="M34 14H20a2 2 0 00-2 2v24a2 2 0 002 2h16a2 2 0 002-2V22l-4-8z"
          stroke={C.grey} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <polyline points="34,14 34,22 42,22" stroke={C.grey} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="22" y1="30" x2="34" y2="30" stroke={C.grey} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="22" y1="34" x2="29" y2="34" stroke={C.grey} strokeWidth="1.8" strokeLinecap="round" />
      </svg>

      <div>
        <h3 style={{
          fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500,
          fontSize: 20, color: C.black, letterSpacing: "-0.04em", margin: "0 0 8px",
        }}>
          У вас пока нет заявок
        </h3>
        <p style={{
          fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.grey,
          letterSpacing: "-0.02em", margin: 0, lineHeight: 1.5,
        }}>
          Начните с поиска университетов и подайте первую заявку
        </p>
      </div>

      <Link
        href="/universities"
        style={{
          display: "inline-block", background: C.blue, color: C.white,
          borderRadius: 30, padding: "13px 32px",
          fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15,
          letterSpacing: "-0.02em", textDecoration: "none", marginTop: 8,
        }}
      >
        Найти университеты
      </Link>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Tab Bar
   ──────────────────────────────────────────── */
function TabBar({
  activeKey,
  onSelect,
  counts,
}: {
  activeKey: string;
  onSelect: (key: string) => void;
  counts: Record<string, number>;
}) {
  return (
    <div style={{
      background: C.white, border: `1px solid ${C.lowWhite}`,
      borderRadius: 18, overflow: "hidden",
    }}>
      <div style={{ display: "flex", borderBottom: `1px solid ${C.lowWhite}` }}>
        {TABS.map((tab) => {
          const active = tab.key === activeKey;
          const count  = counts[tab.key] ?? 0;
          return (
            <button
              key={tab.key}
              onClick={() => onSelect(tab.key)}
              style={{
                display: "flex", alignItems: "center", gap: 7,
                padding: "14px 20px", border: "none", cursor: "pointer",
                background: "transparent",
                fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14,
                letterSpacing: "-0.02em",
                color: active ? C.blue : C.grey,
                borderBottom: active ? `2px solid ${C.blue}` : "2px solid transparent",
                marginBottom: -1,
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ opacity: active ? 1 : 0.6 }}>{tab.icon}</span>
              {tab.label}
              {count > 0 && (
                <span style={{
                  background: active ? C.blue : C.lowWhite,
                  color: active ? C.white : C.grey,
                  borderRadius: 1000, padding: "1px 7px",
                  fontSize: 11, fontFamily: "Satoshi, sans-serif",
                }}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Content area */}
      <div style={{ padding: "16px 20px" }}>
        {/* rendered by parent */}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page
   ──────────────────────────────────────────── */
export default function ApplicationsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const currentTab = TABS.find((t) => t.key === activeTab)!;
  const filtered   = APPLICATIONS.filter(currentTab.filter);

  // Count per tab for badges
  const counts = Object.fromEntries(
    TABS.map((t) => [t.key, APPLICATIONS.filter(t.filter).length])
  );

  return (
    <DashboardShell title="Мои заявки">
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>

        {/* Tab bar + content card */}
        <div style={{
          background: C.white, border: `1px solid ${C.lowWhite}`,
          borderRadius: 22, overflow: "hidden",
        }}>
          {/* Tabs row */}
          <div style={{ display: "flex", borderBottom: `1px solid ${C.lowWhite}` }}>
            {TABS.map((tab) => {
              const active = tab.key === activeTab;
              const count  = counts[tab.key] ?? 0;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  style={{
                    display: "flex", alignItems: "center", gap: 7,
                    padding: "15px 22px", border: "none", cursor: "pointer",
                    background: "transparent",
                    fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14,
                    letterSpacing: "-0.02em",
                    color: active ? C.blue : C.grey,
                    borderBottom: active ? `2px solid ${C.blue}` : "2px solid transparent",
                    marginBottom: -1,
                    whiteSpace: "nowrap",
                    transition: "color 0.15s",
                  }}
                >
                  <span style={{ opacity: active ? 1 : 0.55 }}>{tab.icon}</span>
                  {tab.label}
                  {count > 0 && (
                    <span style={{
                      background: active ? C.blue : C.lowOpacity,
                      color: active ? C.white : C.grey,
                      borderRadius: 1000, padding: "1px 7px",
                      fontSize: 11, fontFamily: "Satoshi, sans-serif",
                    }}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Content */}
          {filtered.length === 0 ? (
            <EmptyState />
          ) : (
            <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: 12 }}>
              {filtered.map((app) => (
                <AppCard key={app.id} app={app} />
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
