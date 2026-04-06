"use client";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

/* ─────────────────────────────────────────────
   Design tokens (from STYLE_RULES.md)
   ──────────────────────────────────────────── */
const C = {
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
   SVG Icons
   ──────────────────────────────────────────── */
function IconHome() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 7.5L9 1.5L17 7.5V16.5C17 16.5 17 17 16.5 17H12V12H6V17H1.5C1 17 1 16.5 1 16.5V7.5Z" />
    </svg>
  );
}
function IconSearch() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="8" cy="8" r="6" />
      <line x1="13" y1="13" x2="17" y2="17" />
    </svg>
  );
}
function IconBriefcase() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="5.5" width="16" height="11" rx="2" />
      <path d="M6 5.5V4a2 2 0 014 0v1.5" />
      <line x1="1" y1="10" x2="17" y2="10" />
    </svg>
  );
}
function IconCalendar() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="2.5" width="16" height="14" rx="2" />
      <line x1="1" y1="7" x2="17" y2="7" />
      <line x1="5" y1="1" x2="5" y2="4" />
      <line x1="13" y1="1" x2="13" y2="4" />
    </svg>
  );
}
function IconMonitor() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="2" width="16" height="11" rx="2" />
      <line x1="6" y1="17" x2="12" y2="17" />
      <line x1="9" y1="13" x2="9" y2="17" />
    </svg>
  );
}
function IconDocument() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 1H3a1 1 0 00-1 1v14a1 1 0 001 1h12a1 1 0 001-1V7l-6-6z" />
      <polyline points="10,1 10,7 16,7" />
    </svg>
  );
}
function IconPerson() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="9" cy="6" r="3.5" />
      <path d="M2 17c0-3.866 3.134-7 7-7s7 3.134 7 7" />
    </svg>
  );
}
function IconSettings() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="9" r="3" />
      <path d="M9 1v2M9 15v2M1 9h2M15 9h2M3.22 3.22l1.42 1.42M13.36 13.36l1.42 1.42M14.78 3.22l-1.42 1.42M4.64 13.36l-1.42 1.42" />
    </svg>
  );
}
function IconSupport() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="9" cy="9" r="8" />
      <path d="M6.5 6.5a2.5 2.5 0 015 0c0 2-2.5 2.5-2.5 4.5" />
      <circle cx="9" cy="14.5" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}
function IconLogout() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 14H2a1 1 0 01-1-1V3a1 1 0 011-1h4" />
      <polyline points="11,11 15,8 11,5" />
      <line x1="15" y1="8" x2="5" y2="8" />
    </svg>
  );
}
function IconBell() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2a6 6 0 00-6 6v3l-1.5 2.5h15L16 11V8a6 6 0 00-6-6z" />
      <path d="M8.5 17.5a1.5 1.5 0 003 0" />
    </svg>
  );
}
function IconChevronDown() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3,5 7,9 11,5" />
    </svg>
  );
}
function IconArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <line x1="2" y1="8" x2="14" y2="8" />
      <polyline points="9,3 14,8 9,13" />
    </svg>
  );
}
function IconSearchLg() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="17" y1="17" x2="22" y2="22" />
    </svg>
  );
}
function IconDocumentLg() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
      <polyline points="14,2 14,8 20,8" />
    </svg>
  );
}
function IconUpload() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16,16 12,12 8,16" />
      <line x1="12" y1="12" x2="12" y2="21" />
      <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3" />
    </svg>
  );
}
function IconPersonLg() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="2,7 5.5,10.5 12,4" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Sidebar
   ──────────────────────────────────────────── */
const navItems = [
  { label: "Главная", icon: <IconHome />, active: true },
  { label: "Поиск университетов", icon: <IconSearch /> },
  { label: "Мои заявки", icon: <IconBriefcase />, chevron: true },
  { label: "Календарь", icon: <IconCalendar /> },
  { label: "Интервью", icon: <IconMonitor /> },
  { label: "Документы", icon: <IconDocument /> },
  { label: "Профиль", icon: <IconPerson /> },
  { label: "Настройки", icon: <IconSettings /> },
];

function Sidebar() {
  return (
    <aside
      style={{
        width: 272,
        minWidth: 272,
        borderRight: `1px solid ${C.lowWhite}`,
        background: C.white,
        display: "flex",
        flexDirection: "column",
        padding: "24px 16px 20px",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28, paddingLeft: 8 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: C.blue,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="6" stroke="white" strokeWidth="2" />
            <path d="M9 6v4l2.5 1.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
        <span style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 17, color: C.black, letterSpacing: "-0.03em" }}>
          app
        </span>
      </div>

      {/* Nav */}
      <nav style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
        {navItems.map((item, i) => (
          <button
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "11px 14px",
              borderRadius: 12,
              border: "none",
              cursor: "pointer",
              textAlign: "left",
              width: "100%",
              background: item.active ? C.blue : "transparent",
              color: item.active ? C.white : C.black,
              fontFamily: "Satoshi, sans-serif",
              fontWeight: 500,
              fontSize: 14,
              letterSpacing: "-0.02em",
            }}
          >
            <span style={{ opacity: item.active ? 1 : 0.55, flexShrink: 0 }}>{item.icon}</span>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.chevron && (
              <span style={{ opacity: 0.5 }}>
                <IconChevronDown />
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ borderTop: `1px solid ${C.lowWhite}`, paddingTop: 16, display: "flex", flexDirection: "column", gap: 4 }}>
        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 14px",
            borderRadius: 12,
            border: "none",
            cursor: "pointer",
            background: "transparent",
            color: C.grey,
            fontFamily: "Satoshi, sans-serif",
            fontWeight: 500,
            fontSize: 14,
            letterSpacing: "-0.02em",
          }}
        >
          <IconSupport />
          Поддержка
        </button>

        {/* User card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 14px",
            borderRadius: 12,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: C.blue,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13, color: C.white, letterSpacing: "-0.01em" }}>
              DY
            </span>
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
function TopBar() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        padding: "28px 36px 20px",
        background: C.white,
        borderBottom: `1px solid ${C.lowWhite}`,
      }}
    >
      <div>
        <h1
          style={{
            fontFamily: "var(--font-dm-sans), DM Sans, sans-serif",
            fontWeight: 500,
            fontSize: 28,
            color: C.black,
            letterSpacing: "-0.04em",
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          Главная
        </h1>
        <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.grey, letterSpacing: "-0.02em", margin: "4px 0 0" }}>
          Управляйте своими заявлениями и профилем
        </p>
      </div>
      <button
        style={{
          width: 38,
          height: 38,
          borderRadius: "50%",
          border: `1px solid ${C.lowWhite}`,
          background: C.white,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          color: C.black,
          flexShrink: 0,
        }}
      >
        <IconBell />
      </button>
    </header>
  );
}

/* ─────────────────────────────────────────────
   Profile Card
   ──────────────────────────────────────────── */
const profileSections = [
  { label: "Основная информация", done: true },
  { label: "Тестовые баллы", done: false },
  { label: "Образование", done: false },
  { label: "Документы", done: false },
];

function ProfileCard() {
  const completedCount = profileSections.filter((s) => s.done).length;
  const totalCount = profileSections.length;
  const pct = Math.round((completedCount / totalCount) * 100);

  return (
    <div
      style={{
        background: C.white,
        border: `1px solid ${C.lowWhite}`,
        borderRadius: 22,
        padding: "24px 28px",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <h2
          style={{
            fontFamily: "Satoshi, sans-serif",
            fontWeight: 500,
            fontSize: 18,
            color: C.black,
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          Мой профиль
        </h2>
        <span style={{ color: C.grey, cursor: "pointer" }}>
          <IconArrowRight />
        </span>
      </div>

      {/* Progress row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.grey, letterSpacing: "-0.02em" }}>
          {completedCount}/{totalCount} разделов заполнено
        </span>
        <span style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14, color: C.blue, letterSpacing: "-0.02em" }}>
          {pct}%
        </span>
      </div>

      {/* Progress bar */}
      <div
        style={{
          width: "100%",
          height: 6,
          background: C.lowWhite,
          borderRadius: 1000,
          marginBottom: 20,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background: C.blue,
            borderRadius: 1000,
          }}
        />
      </div>

      {/* Sections */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {profileSections.map((s) => (
          <div
            key={s.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              fontFamily: "Satoshi, sans-serif",
              fontSize: 13,
              color: s.done ? C.blue : C.grey,
              letterSpacing: "-0.01em",
            }}
          >
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                border: `1.5px solid ${s.done ? C.blue : C.lowWhite}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                color: s.done ? C.blue : C.lowWhite,
              }}
            >
              <IconCheck />
            </span>
            {s.label}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   My Applications Card — Recharts
   ──────────────────────────────────────────── */

const STATUS_DATA = [
  { label: "в процессе",       value: 4, color: C.blue },
  { label: "на рассмотрении",  value: 3, color: "rgb(234, 179, 8)" },
  { label: "требуют внимания", value: 2, color: "rgb(239, 68, 68)" },
  { label: "завершено",        value: 3, color: "rgb(34, 197, 94)" },
];

const MONTHLY_DATA = [
  { month: "Сен", подано: 1, одобрено: 0 },
  { month: "Окт", подано: 2, одобрено: 1 },
  { month: "Ноя", подано: 3, одобрено: 1 },
  { month: "Дек", подано: 1, одобрено: 0 },
  { month: "Янв", подано: 4, одобрено: 2 },
  { month: "Фев", подано: 3, одобрено: 1 },
  { month: "Мар", подано: 2, одобрено: 2 },
  { month: "Апр", подано: 4, одобрено: 3 },
];

const TOTAL_APPS = STATUS_DATA.reduce((s, d) => s + d.value, 0);

/* Centre label rendered inside the Recharts Pie */
function DonutCentreLabel({ viewBox }: { viewBox?: { cx: number; cy: number } }) {
  const cx = viewBox?.cx ?? 0;
  const cy = viewBox?.cy ?? 0;
  return (
    <g>
      <text x={cx} y={cy - 7} textAnchor="middle"
        fontFamily="var(--font-dm-sans), DM Sans, sans-serif"
        fontWeight={500} fontSize={26} fill={C.black} letterSpacing="-0.05em">
        {TOTAL_APPS}
      </text>
      <text x={cx} y={cy + 13} textAnchor="middle"
        fontFamily="Satoshi, sans-serif" fontSize={12} fill={C.grey}>
        всего
      </text>
    </g>
  );
}

/* Shared tooltip used by both charts */
function ChartTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: C.white, border: `1px solid ${C.lowWhite}`,
      borderRadius: 12, padding: "10px 14px",
      boxShadow: "0 4px 16px rgba(71,142,255,0.10)",
      fontFamily: "Satoshi, sans-serif", fontSize: 13, letterSpacing: "-0.01em",
    }}>
      {label && <div style={{ color: C.grey, marginBottom: 6 }}>{label}</div>}
      {payload.map((p) => (
        <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 6, color: C.black, marginBottom: 2 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: p.color, display: "inline-block" }} />
          {p.name}:{" "}
          <span style={{ fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500 }}>{p.value}</span>
        </div>
      ))}
    </div>
  );
}

function MyApplicationsCard() {
  return (
    <div style={{
      background: C.white, border: `1px solid ${C.lowWhite}`,
      borderRadius: 22, padding: "24px 28px",
    }}>
      {/* ── Header ── */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
        <div>
          <h2 style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 18, color: C.black, letterSpacing: "-0.03em", margin: 0 }}>
            Мои заявки
          </h2>
          <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.grey, letterSpacing: "-0.02em", margin: "4px 0 0" }}>
            {TOTAL_APPS} заявок в списке
          </p>
        </div>
        {/* Status pills */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
          {STATUS_DATA.map((s) => (
            <span key={s.label} style={{
              display: "flex", alignItems: "center", gap: 5,
              background: C.lowOpacity, borderRadius: 1000, padding: "4px 12px",
              fontFamily: "Satoshi, sans-serif", fontSize: 12, letterSpacing: "-0.01em", color: C.black,
            }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: s.color, display: "inline-block" }} />
              <span style={{ color: s.color, fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500 }}>{s.value}</span>
              {" "}{s.label}
            </span>
          ))}
        </div>
      </div>

      <div style={{ height: 1, background: C.lowWhite, margin: "20px 0" }} />

      {/* ── Charts row ── */}
      <div style={{ display: "flex", gap: 0, alignItems: "stretch" }}>

        {/* Donut — status breakdown */}
        <div style={{ width: 280, flexShrink: 0 }}>
          <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", margin: "0 0 4px 0" }}>
            По статусам
          </p>
          <PieChart width={280} height={210}>
            <Pie
              data={STATUS_DATA}
              dataKey="value"
              nameKey="label"
              cx="50%" cy="50%"
              innerRadius={62} outerRadius={88}
              paddingAngle={2}
              labelLine={false}
              label={<DonutCentreLabel />}
            >
              {STATUS_DATA.map((entry, i) => (
                <Cell key={i} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
            <Legend
              iconType="circle" iconSize={8}
              formatter={(value) => (
                <span style={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, color: C.grey, letterSpacing: "-0.01em" }}>
                  {value}
                </span>
              )}
            />
          </PieChart>
        </div>

        {/* Divider */}
        <div style={{ width: 1, background: C.lowWhite, margin: "0 28px", flexShrink: 0 }} />

        {/* Bar chart — monthly activity */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", margin: "0 0 4px 0" }}>
            Активность по месяцам
          </p>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={MONTHLY_DATA} barCategoryGap="30%" barGap={4}>
              <CartesianGrid vertical={false} stroke={C.lowWhite} />
              <XAxis
                dataKey="month" axisLine={false} tickLine={false}
                tick={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, fill: C.grey }}
              />
              <YAxis
                allowDecimals={false} axisLine={false} tickLine={false} width={22}
                tick={{ fontFamily: "Satoshi, sans-serif", fontSize: 11, fill: C.grey }}
              />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: C.lowOpacity, radius: 6 }} />
              <Bar dataKey="подано"   name="подано"   fill={C.blue}   radius={[6, 6, 0, 0]} />
              <Bar dataKey="одобрено" name="одобрено" fill={C.offSky} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          {/* Legend */}
          <div style={{ display: "flex", gap: 16, marginTop: 2 }}>
            {[{ label: "подано", color: C.blue }, { label: "одобрено", color: C.offSky }].map((l) => (
              <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: l.color, display: "inline-block" }} />
                <span style={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, color: C.grey, letterSpacing: "-0.01em" }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Quick Actions
   ──────────────────────────────────────────── */
const quickActions = [
  {
    icon: <IconSearchLg />,
    title: "Грантовая программа KAEF",
    desc: "KIMEP Alumni Endowment Fund предоставляет финансовую поддержку талантливым студентам с подтверждённой финансовой потребностью.",
    color: C.blue,
    wide: true,
  },
  {
    icon: <IconDocumentLg />,
    title: "Мои заявки",
    desc: "Отслеживание статуса заявок",
    color: C.lightBlue,
  },
  {
    icon: <IconUpload />,
    title: "Загрузить документы",
    desc: "Управление документами",
    color: C.grey,
  },
  {
    icon: <IconPersonLg />,
    title: "Обновить профиль",
    desc: "Актуализация информации",
    color: C.grey,
  },
];

function QuickActions() {
  return (
    <div>
      <h2
        style={{
          fontFamily: "Satoshi, sans-serif",
          fontWeight: 500,
          fontSize: 18,
          color: C.black,
          letterSpacing: "-0.03em",
          margin: "0 0 16px 0",
        }}
      >
        Быстрые действия
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr", gap: 14 }}>
        {quickActions.map((a, i) => (
          <button
            key={i}
            style={{
              background: C.white,
              border: `1px solid ${C.lowWhite}`,
              borderRadius: 20,
              padding: "22px 22px",
              cursor: "pointer",
              textAlign: "left",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <span style={{ color: a.color }}>{a.icon}</span>
            <div>
              <div
                style={{
                  fontFamily: "Satoshi, sans-serif",
                  fontWeight: 500,
                  fontSize: 14,
                  color: C.black,
                  letterSpacing: "-0.02em",
                  marginBottom: 5,
                  lineHeight: 1.35,
                }}
              >
                {a.title}
              </div>
              <div
                style={{
                  fontFamily: "Satoshi, sans-serif",
                  fontSize: 13,
                  color: C.grey,
                  letterSpacing: "-0.01em",
                  lineHeight: 1.5,
                }}
              >
                {a.desc}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Root Page
   ──────────────────────────────────────────── */
export default function DashboardPage() {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        background: C.white,
        overflow: "hidden",
        fontFamily: "Satoshi, sans-serif",
      }}
    >
      <Sidebar />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <TopBar />

        <main
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "28px 36px",
            background: C.white,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {/* Page inner title */}
          <div style={{ marginBottom: 8 }}>
            <h2
              style={{
                fontFamily: "var(--font-dm-sans), DM Sans, sans-serif",
                fontWeight: 500,
                fontSize: 22,
                color: C.black,
                letterSpacing: "-0.04em",
                margin: "0 0 4px 0",
              }}
            >
              Главная
            </h2>
            <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.grey, letterSpacing: "-0.02em", margin: 0 }}>
              Добро пожаловать, Dimash!
            </p>
          </div>

          <ProfileCard />
          <MyApplicationsCard />
          <QuickActions />
        </main>
      </div>
    </div>
  );
}
