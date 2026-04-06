"use client";

import { useState } from "react";
import { C, DashboardShell } from "../components/shell";

/* ─────────────────────────────────────────────
   Icons
   ──────────────────────────────────────────── */
function IconShield() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={C.black} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 1L2 4v5c0 4 3 7 7 8 4-1 7-4 7-8V4L9 1z" />
    </svg>
  );
}
function IconBell() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={C.black} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 2a5 5 0 00-5 5v2.5L2.5 12h13L14 9.5V7a5 5 0 00-5-5z" />
      <path d="M7.5 15a1.5 1.5 0 003 0" />
    </svg>
  );
}
function IconGlobe() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={C.black} strokeWidth="1.6" strokeLinecap="round">
      <circle cx="9" cy="9" r="8" />
      <path d="M1 9h16M9 1c-2.5 2-4 4.5-4 8s1.5 6 4 8M9 1c2.5 2 4 4.5 4 8s-1.5 6-4 8" />
    </svg>
  );
}
function IconDanger() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="rgb(185,28,28)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 1L16.5 15H1.5L9 1z" />
      <line x1="9" y1="7" x2="9" y2="11" />
      <circle cx="9" cy="13" r="0.6" fill="rgb(185,28,28)" stroke="none" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Sub-components
   ──────────────────────────────────────────── */
function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      style={{
        width: 44, height: 24, borderRadius: 1000,
        background: on ? C.blue : C.lowWhite,
        border: "none", cursor: "pointer",
        position: "relative", transition: "background 0.2s",
        flexShrink: 0,
      }}
    >
      <div style={{
        width: 18, height: 18, borderRadius: "50%",
        background: C.white,
        position: "absolute", top: 3,
        left: on ? 23 : 3,
        transition: "left 0.2s",
        boxShadow: "0 1px 3px rgba(0,0,0,0.18)",
      }} />
    </button>
  );
}

function SectionCard({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div style={{
      background: C.white, border: `1px solid ${C.lowWhite}`,
      borderRadius: 22, padding: "24px 28px", display: "flex", flexDirection: "column", gap: 0,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <div style={{
          width: 34, height: 34, borderRadius: 10, background: C.lowOpacity,
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          {icon}
        </div>
        <span style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 16, color: C.black, letterSpacing: "-0.02em" }}>
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}

function RowAction({
  title,
  desc,
  action,
}: {
  title: string;
  desc: string;
  action: React.ReactNode;
}) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "16px 0", borderBottom: `1px solid ${C.lowWhite}`,
    }}>
      <div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14, color: C.black, letterSpacing: "-0.02em" }}>
          {title}
        </div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", marginTop: 2 }}>
          {desc}
        </div>
      </div>
      <div style={{ flexShrink: 0, marginLeft: 16 }}>{action}</div>
    </div>
  );
}

function SelectRow({
  title,
  desc,
  value,
  onChange,
  options,
}: {
  title: string;
  desc: string;
  value: string;
  onChange: (v: string) => void;
  options: { label: string; value: string }[];
}) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "16px 0", borderBottom: `1px solid ${C.lowWhite}`,
    }}>
      <div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14, color: C.black, letterSpacing: "-0.02em" }}>{title}</div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", marginTop: 2 }}>{desc}</div>
      </div>
      <div style={{ position: "relative", flexShrink: 0, marginLeft: 16 }}>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            appearance: "none", WebkitAppearance: "none",
            background: C.lowOpacity, border: `1px solid ${C.lowWhite}`,
            borderRadius: 10, padding: "8px 32px 8px 14px",
            fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13,
            color: C.black, letterSpacing: "-0.01em", cursor: "pointer",
          }}
        >
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke={C.grey} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
          <polyline points="2,4 6,8 10,4" />
        </svg>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page
   ──────────────────────────────────────────── */
export default function SettingsPage() {
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif]   = useState(false);
  const [language, setLanguage]     = useState("ru");
  const [timezone, setTimezone]     = useState("almaty");

  return (
    <DashboardShell title="Настройки">
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

        {/* Security */}
        <SectionCard title="Безопасность аккаунта" icon={<IconShield />}>
          <RowAction
            title="Изменить пароль"
            desc="Обновите пароль вашего аккаунта"
            action={
              <button style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14,
                color: C.blue, letterSpacing: "-0.02em",
              }}>
                Изменить
              </button>
            }
          />
          <RowAction
            title="Двухфакторная аутентификация"
            desc="Добавьте дополнительный уровень защиты"
            action={
              <button style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14,
                color: C.blue, letterSpacing: "-0.02em",
              }}>
                Скоро
              </button>
            }
          />
        </SectionCard>

        {/* Notifications */}
        <SectionCard title="Уведомления" icon={<IconBell />}>
          <RowAction
            title="Email-уведомления"
            desc="Получать уведомления по электронной почте"
            action={<Toggle on={emailNotif} onChange={setEmailNotif} />}
          />
          <RowAction
            title="Push-уведомления"
            desc="Получать push-уведомления в браузере"
            action={<Toggle on={pushNotif} onChange={setPushNotif} />}
          />
        </SectionCard>

        {/* Language & Region */}
        <SectionCard title="Язык и регион" icon={<IconGlobe />}>
          <SelectRow
            title="Язык интерфейса"
            desc="Выберите язык интерфейса"
            value={language}
            onChange={setLanguage}
            options={[
              { label: "Русский", value: "ru" },
              { label: "Қазақша", value: "kz" },
              { label: "English", value: "en" },
            ]}
          />
          <SelectRow
            title="Часовой пояс"
            desc="Ваш текущий часовой пояс"
            value={timezone}
            onChange={setTimezone}
            options={[
              { label: "Asia/Almaty (UTC+5)", value: "almaty" },
              { label: "Asia/Astana (UTC+5)", value: "astana" },
              { label: "Europe/Moscow (UTC+3)", value: "moscow" },
            ]}
          />
        </SectionCard>

        {/* Danger zone */}
        <SectionCard title="Опасная зона" icon={<IconDanger />}>
          <RowAction
            title="Удалить аккаунт"
            desc="Это действие нельзя отменить. Все данные будут удалены."
            action={
              <button style={{
                background: "rgba(239,68,68,0.08)", color: "rgb(185,28,28)",
                border: "1px solid rgba(239,68,68,0.2)",
                borderRadius: 30, padding: "9px 18px",
                fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13,
                letterSpacing: "-0.01em", cursor: "pointer",
              }}>
                Удалить аккаунт
              </button>
            }
          />
        </SectionCard>

      </div>
    </DashboardShell>
  );
}
