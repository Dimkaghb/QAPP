"use client";

import { DashboardShell, C } from "./components/shell";
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from "recharts";

/* ─────────────────────────────────────────────
   Page-local icons
   ──────────────────────────────────────────── */
function IconArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <line x1="2" y1="8" x2="14" y2="8" /><polyline points="9,3 14,8 9,13" />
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
function IconSearchLg() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="11" cy="11" r="8" /><line x1="17" y1="17" x2="22" y2="22" />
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
      <polyline points="16,16 12,12 8,16" /><line x1="12" y1="12" x2="12" y2="21" />
      <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3" />
    </svg>
  );
}
function IconPersonLg() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Profile Card
   ──────────────────────────────────────────── */
const PROFILE_SECTIONS = [
  { label: "Основная информация", done: true },
  { label: "Тестовые баллы",      done: false },
  { label: "Образование",         done: false },
  { label: "Документы",           done: false },
];

function ProfileCard() {
  const done  = PROFILE_SECTIONS.filter((s) => s.done).length;
  const total = PROFILE_SECTIONS.length;
  const pct   = Math.round((done / total) * 100);

  return (
    <div style={{ background: C.white, border: `1px solid ${C.lowWhite}`, borderRadius: 22, padding: "24px 28px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <h2 style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 18, color: C.black, letterSpacing: "-0.03em", margin: 0 }}>
          Мой профиль
        </h2>
        <span style={{ color: C.grey, cursor: "pointer" }}><IconArrowRight /></span>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.grey, letterSpacing: "-0.02em" }}>
          {done}/{total} разделов заполнено
        </span>
        <span style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14, color: C.blue, letterSpacing: "-0.02em" }}>{pct}%</span>
      </div>
      <div style={{ width: "100%", height: 6, background: C.lowWhite, borderRadius: 1000, marginBottom: 20, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: C.blue, borderRadius: 1000 }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {PROFILE_SECTIONS.map((s) => (
          <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 7, fontFamily: "Satoshi, sans-serif", fontSize: 13, color: s.done ? C.blue : C.grey, letterSpacing: "-0.01em" }}>
            <span style={{ width: 18, height: 18, borderRadius: "50%", border: `1.5px solid ${s.done ? C.blue : C.lowWhite}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: s.done ? C.blue : C.lowWhite }}>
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

function DonutCentreLabel({ viewBox }: { viewBox?: { cx: number; cy: number } }) {
  const cx = viewBox?.cx ?? 0;
  const cy = viewBox?.cy ?? 0;
  return (
    <g>
      <text x={cx} y={cy - 7} textAnchor="middle" fontFamily="var(--font-dm-sans), DM Sans, sans-serif" fontWeight={500} fontSize={26} fill={C.black} letterSpacing="-0.05em">{TOTAL_APPS}</text>
      <text x={cx} y={cy + 13} textAnchor="middle" fontFamily="Satoshi, sans-serif" fontSize={12} fill={C.grey}>всего</text>
    </g>
  );
}

function ChartTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: C.white, border: `1px solid ${C.lowWhite}`, borderRadius: 12, padding: "10px 14px", boxShadow: "0 4px 16px rgba(71,142,255,0.10)", fontFamily: "Satoshi, sans-serif", fontSize: 13, letterSpacing: "-0.01em" }}>
      {label && <div style={{ color: C.grey, marginBottom: 6 }}>{label}</div>}
      {payload.map((p) => (
        <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 6, color: C.black, marginBottom: 2 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: p.color, display: "inline-block" }} />
          {p.name}: <span style={{ fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500 }}>{p.value}</span>
        </div>
      ))}
    </div>
  );
}

function MyApplicationsCard() {
  return (
    <div style={{ background: C.white, border: `1px solid ${C.lowWhite}`, borderRadius: 22, padding: "24px 28px" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
        <div>
          <h2 style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 18, color: C.black, letterSpacing: "-0.03em", margin: 0 }}>Мои заявки</h2>
          <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.grey, letterSpacing: "-0.02em", margin: "4px 0 0" }}>{TOTAL_APPS} заявок в списке</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
          {STATUS_DATA.map((s) => (
            <span key={s.label} style={{ display: "flex", alignItems: "center", gap: 5, background: C.lowOpacity, borderRadius: 1000, padding: "4px 12px", fontFamily: "Satoshi, sans-serif", fontSize: 12, letterSpacing: "-0.01em", color: C.black }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: s.color, display: "inline-block" }} />
              <span style={{ color: s.color, fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500 }}>{s.value}</span>{" "}{s.label}
            </span>
          ))}
        </div>
      </div>

      <div style={{ height: 1, background: C.lowWhite, margin: "20px 0" }} />

      <div style={{ display: "flex", gap: 0, alignItems: "stretch" }}>
        {/* Donut */}
        <div style={{ width: 280, flexShrink: 0 }}>
          <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", margin: "0 0 4px 0" }}>По статусам</p>
          <PieChart width={280} height={210}>
            <Pie data={STATUS_DATA} dataKey="value" nameKey="label" cx="50%" cy="50%" innerRadius={62} outerRadius={88} paddingAngle={2} labelLine={false} label={<DonutCentreLabel />}>
              {STATUS_DATA.map((entry, i) => <Cell key={i} fill={entry.color} stroke="none" />)}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
            <Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, color: C.grey }}>{v}</span>} />
          </PieChart>
        </div>

        <div style={{ width: 1, background: C.lowWhite, margin: "0 28px", flexShrink: 0 }} />

        {/* Bar chart */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", margin: "0 0 4px 0" }}>Активность по месяцам</p>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={MONTHLY_DATA} barCategoryGap="30%" barGap={4}>
              <CartesianGrid vertical={false} stroke={C.lowWhite} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, fill: C.grey }} />
              <YAxis allowDecimals={false} axisLine={false} tickLine={false} width={22} tick={{ fontFamily: "Satoshi, sans-serif", fontSize: 11, fill: C.grey }} />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: C.lowOpacity, radius: 6 }} />
              <Bar dataKey="подано"   name="подано"   fill={C.blue}   radius={[6, 6, 0, 0]} />
              <Bar dataKey="одобрено" name="одобрено" fill={C.offSky} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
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
const QUICK_ACTIONS = [
  { icon: <IconSearchLg />,   title: "Грантовая программа KAEF", desc: "KIMEP Alumni Endowment Fund предоставляет финансовую поддержку талантливым студентам с подтверждённой финансовой потребностью.", color: C.blue },
  { icon: <IconDocumentLg />, title: "Мои заявки",               desc: "Отслеживание статуса заявок",  color: C.lightBlue },
  { icon: <IconUpload />,     title: "Загрузить документы",       desc: "Управление документами",       color: C.grey },
  { icon: <IconPersonLg />,   title: "Обновить профиль",          desc: "Актуализация информации",      color: C.grey },
];

function QuickActions() {
  return (
    <div>
      <h2 style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 18, color: C.black, letterSpacing: "-0.03em", margin: "0 0 16px 0" }}>
        Быстрые действия
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr", gap: 14 }}>
        {QUICK_ACTIONS.map((a, i) => (
          <button key={i} style={{ background: C.white, border: `1px solid ${C.lowWhite}`, borderRadius: 20, padding: "22px", cursor: "pointer", textAlign: "left", display: "flex", flexDirection: "column", gap: 12 }}>
            <span style={{ color: a.color }}>{a.icon}</span>
            <div>
              <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14, color: C.black, letterSpacing: "-0.02em", marginBottom: 5, lineHeight: 1.35 }}>{a.title}</div>
              <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", lineHeight: 1.5 }}>{a.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page
   ──────────────────────────────────────────── */
export default function HomePage() {
  return (
    <DashboardShell title="Главная">
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ marginBottom: 4 }}>
          <h2 style={{ fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500, fontSize: 22, color: C.black, letterSpacing: "-0.04em", margin: "0 0 4px 0" }}>
            Главная
          </h2>
          <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.grey, letterSpacing: "-0.02em", margin: 0 }}>
            Добро пожаловать, Dimash!
          </p>
        </div>
        <ProfileCard />
        <MyApplicationsCard />
        <QuickActions />
      </div>
    </DashboardShell>
  );
}
