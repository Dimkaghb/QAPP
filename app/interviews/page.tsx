"use client";

import { C, DashboardShell } from "../components/shell";

/* ─────────────────────────────────────────────
   Types & Data
   ──────────────────────────────────────────── */
type TipItem = { icon: React.ReactNode; title: string; body: string };

function IconCamera() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={C.blue} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="5" width="18" height="13" rx="2" />
      <circle cx="10" cy="11.5" r="3" />
      <path d="M7 5V4a1 1 0 011-1h4a1 1 0 011 1v1" />
    </svg>
  );
}
function IconBook() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={C.blue} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 4a1 1 0 011-1h6v14H4a1 1 0 01-1-1V4z" />
      <path d="M10 3h6a1 1 0 011 1v12a1 1 0 01-1 1h-6V3z" />
    </svg>
  );
}
function IconMapPin() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={C.blue} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 18s-7-6.5-7-11a7 7 0 1114 0c0 4.5-7 11-7 11z" />
      <circle cx="10" cy="7" r="2.5" />
    </svg>
  );
}
function IconDoc() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={C.blue} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2H5a1 1 0 00-1 1v14a1 1 0 001 1h10a1 1 0 001-1V8l-4-6z" />
      <polyline points="12,2 12,8 18,8" />
    </svg>
  );
}
function IconTie() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={C.blue} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2l2 5-2 10-2-10 2-5z" />
      <path d="M8 7h4" />
    </svg>
  );
}
function IconQuestion() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={C.blue} strokeWidth="1.6" strokeLinecap="round">
      <circle cx="10" cy="10" r="9" />
      <path d="M7.5 7.5a2.5 2.5 0 015 0c0 2-2.5 2.5-2.5 4.5" />
      <circle cx="10" cy="15" r="0.7" fill={C.blue} stroke="none" />
    </svg>
  );
}
function IconVideo() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <rect width="56" height="56" rx="16" fill={C.lowOpacity} />
      <rect x="10" y="16" width="26" height="24" rx="3" stroke={C.grey} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M36 22l10-6v24l-10-6V22z" stroke={C.grey} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

const TIPS: TipItem[] = [
  {
    icon: <IconCamera />,
    title: "Проверьте оборудование",
    body: "Проверьте камеру, микрофон и интернет за 15 минут до интервью.",
  },
  {
    icon: <IconDoc />,
    title: "Повторите заявку",
    body: "Будьте готовы рассказать об образовании, мотивации и карьерных целях.",
  },
  {
    icon: <IconBook />,
    title: "Изучите программу",
    body: "Узнайте детали программы, преподавателей и как это соотносится с вашими планами.",
  },
  {
    icon: <IconTie />,
    title: "Одевайтесь официально",
    body: "Одевайтесь так, как если бы это было личное интервью. Первое впечатление важно.",
  },
  {
    icon: <IconMapPin />,
    title: "Найдите тихое место",
    body: "Выберите тихое, хорошо освещённое место с нейтральным фоном.",
  },
  {
    icon: <IconQuestion />,
    title: "Подготовьте вопросы",
    body: "Продумайте вопросы о программе, жизни в кампусе и возможностях.",
  },
];

/* ─────────────────────────────────────────────
   Components
   ──────────────────────────────────────────── */
function TipCard({ tip }: { tip: TipItem }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", gap: 8,
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: C.lowOpacity,
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      }}>
        {tip.icon}
      </div>
      <div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14, color: C.black, letterSpacing: "-0.02em" }}>
          {tip.title}
        </div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", marginTop: 4, lineHeight: 1.5 }}>
          {tip.body}
        </div>
      </div>
    </div>
  );
}

function TipsPanel() {
  return (
    <div style={{
      background: C.lowOpacity, border: `1px solid ${C.offSky}`,
      borderRadius: 18, padding: "20px 24px", marginBottom: 24,
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
        <div>
          <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15, color: C.black, letterSpacing: "-0.02em" }}>
            Советы по подготовке к интервью
          </div>
          <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", marginTop: 2 }}>
            Произведите хорошее впечатление с помощью этих советов
          </div>
        </div>
        <button style={{
          background: "none", border: "none", cursor: "pointer",
          color: C.grey, fontSize: 18, padding: "0 4px", lineHeight: 1,
        }}>×</button>
      </div>
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px 32px",
      }}>
        {TIPS.map((tip, i) => <TipCard key={i} tip={tip} />)}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", gap: 16, padding: "60px 28px",
      textAlign: "center",
    }}>
      <IconVideo />
      <div>
        <h3 style={{
          fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500,
          fontSize: 20, color: C.black, letterSpacing: "-0.04em", margin: "0 0 8px",
        }}>
          Нет запланированных интервью
        </h3>
        <p style={{
          fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.grey,
          letterSpacing: "-0.02em", margin: 0, lineHeight: 1.5,
        }}>
          Когда университеты пригласят вас на интервью, они появятся здесь
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page
   ──────────────────────────────────────────── */
export default function InterviewsPage() {
  return (
    <DashboardShell title="Интервью">
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {/* Section heading */}
        <div style={{ marginBottom: 20 }}>
          <h2 style={{
            fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500,
            fontSize: 22, color: C.black, letterSpacing: "-0.04em", margin: "0 0 4px",
          }}>
            Мои интервью
          </h2>
          <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.grey, letterSpacing: "-0.02em", margin: 0 }}>
            Просматривайте и управляйте запланированными интервью
          </p>
        </div>

        {/* Tips */}
        <TipsPanel />

        {/* Interview list card */}
        <div style={{
          background: C.white, border: `1px solid ${C.lowWhite}`,
          borderRadius: 22, overflow: "hidden",
        }}>
          <EmptyState />
        </div>
      </div>
    </DashboardShell>
  );
}
