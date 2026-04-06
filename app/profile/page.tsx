"use client";

import { useState, useEffect } from "react";
import { C, DashboardShell } from "../components/shell";
import { Modal, FormField, TextInput, TextArea, SelectInput, ModalFooter } from "../components/modal";

/* ─────────────────────────────────────────────
   Types
   ──────────────────────────────────────────── */
type PersonalInfo = {
  firstName: string; lastName: string; email: string; dob: string;
  phone: string; city: string; country: string; street: string;
  zipcode: string; maritalStatus: string; dualCitizenship: string;
};
type EmergencyContact = { name: string; phone: string; relationship: string };
type KazakhstanInfo   = { iin: string; socialProgram: string };
type Education = {
  id: string; institution: string; degree: string; field: string;
  country: string; city: string; startYear: string; endYear: string; gpa: string;
};
type WorkExperience = {
  id: string; company: string; position: string; type: string;
  startDate: string; endDate: string; isCurrent: boolean; description: string;
};
type Parent = {
  id: string; relationship: string; firstName: string; lastName: string;
  phone: string; email: string; workplace: string;
};
type SportsInfo    = { hasSports: boolean; sport: string; level: string; description: string };
type SpecialNeeds  = { hasNeeds: boolean; description: string; isVulnerable: boolean; vulnerableDoc: string };

/* ─────────────────────────────────────────────
   Defaults
   ──────────────────────────────────────────── */
const D_PERSONAL: PersonalInfo = {
  firstName: "Dimash", lastName: "YNTYKBAY",
  email: "dinmuhamedyntykbaj@gmail.com", dob: "10/04/2009",
  phone: "+77473994293", city: "Taraz", country: "Kazakhstan",
  street: "Taiburyl 114", zipcode: "080000",
  maritalStatus: "not_specified", dualCitizenship: "",
};
const D_EMERGENCY: EmergencyContact = { name: "", phone: "", relationship: "" };
const D_KZ: KazakhstanInfo          = { iin: "", socialProgram: "not_enrolled" };
const D_SPORTS: SportsInfo          = { hasSports: false, sport: "", level: "", description: "" };
const D_NEEDS: SpecialNeeds         = { hasNeeds: false, description: "", isVulnerable: false, vulnerableDoc: "" };

/* ─────────────────────────────────────────────
   useLocalStorage hook
   ──────────────────────────────────────────── */
function useLS<T>(key: string, init: T): [T, (v: T) => void] {
  const [state, setState] = useState<T>(init);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored) setState(JSON.parse(stored));
    } catch {}
  }, [key]);

  const set = (v: T) => {
    setState(v);
    try { localStorage.setItem(key, JSON.stringify(v)); } catch {}
  };
  return [state, set];
}

function uid() { return Math.random().toString(36).slice(2); }

/* ─────────────────────────────────────────────
   Label maps
   ──────────────────────────────────────────── */
const DEGREE_LABELS: Record<string, string> = {
  secondary: "Среднее образование", bachelor: "Бакалавр",
  master: "Магистр", phd: "Доктор",
};
const RELATIONSHIP_LABELS: Record<string, string> = {
  father: "Отец", mother: "Мать", guardian: "Опекун",
};
const MARITAL_LABELS: Record<string, string> = {
  not_specified: "Не указано", single: "Холост/Не замужем", married: "Женат/Замужем",
};
const SOCIAL_LABELS: Record<string, string> = {
  not_enrolled: "Not enrolled", bolashak: "Болашак", serpin: "Серпін", other: "Другая",
};
const SPORT_LEVEL_LABELS: Record<string, string> = {
  international: "Международный уровень", national: "Национальный уровень",
  regional: "Региональный уровень", city: "Городской уровень",
};
const WORK_TYPE_LABELS: Record<string, string> = {
  full: "Полная занятость", part: "Частичная занятость",
  intern: "Стажировка", freelance: "Фриланс",
};

/* ─────────────────────────────────────────────
   Icons
   ──────────────────────────────────────────── */
const Ico = {
  Person:   () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke={C.grey} strokeWidth="1.5" strokeLinecap="round"><circle cx="8" cy="5.5" r="3" /><path d="M1.5 15c0-3.314 2.91-6 6.5-6s6.5 2.686 6.5 6" /></svg>,
  Mail:     () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke={C.grey} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="14" height="10" rx="2" /><path d="M1 5l7 5 7-5" /></svg>,
  Phone:    () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke={C.grey} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 1h3l1.5 3.5L6 6a10 10 0 004 4l1.5-1.5L15 10v3a1 1 0 01-1 1C6.5 14 2 9.5 2 2a1 1 0 011-1z" /></svg>,
  Calendar: () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke={C.grey} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="2" width="14" height="13" rx="2" /><line x1="1" y1="6" x2="15" y2="6" /><line x1="5" y1="1" x2="5" y2="3.5" /><line x1="11" y1="1" x2="11" y2="3.5" /></svg>,
  MapPin:   () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke={C.grey} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 15s-6-5.6-6-9.5a6 6 0 0112 0C14 9.4 8 15 8 15z" /><circle cx="8" cy="5.5" r="2" /></svg>,
  Globe:    () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke={C.grey} strokeWidth="1.5" strokeLinecap="round"><circle cx="8" cy="8" r="7" /><path d="M1 8h14M8 1c-2 2-3 4-3 7s1 5 3 7M8 1c2 2 3 4 3 7s-1 5-3 7" /></svg>,
  Home:     () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke={C.grey} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 7L8 1l7 6v7a1 1 0 01-1 1H2a1 1 0 01-1-1V7z" /><rect x="5" y="10" width="6" height="5" /></svg>,
  Zip:      () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke={C.grey} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="1" width="12" height="14" rx="2" /><line x1="6" y1="5" x2="10" y2="5" /><line x1="6" y1="8" x2="10" y2="8" /></svg>,
  Doc:      () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke={C.grey} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 1H3a1 1 0 00-1 1v12a1 1 0 001 1h10a1 1 0 001-1V5l-4-4z" /><polyline points="10,1 10,5 14,5" /></svg>,
  Shield:   () => <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke={C.grey} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 1L2 3.5V8c0 3.5 2.5 6 6 7 3.5-1 6-3.5 6-7V3.5L8 1z" /></svg>,
  Edit:     () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M11 2l3 3-8 8H3v-3l8-8z" /><line x1="9" y1="4" x2="12" y2="7" /></svg>,
  Trash:    () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="2,4 14,4" /><path d="M5 4V2h6v2M6 7v5M10 7v5" /><rect x="3" y="4" width="10" height="10" rx="1" /></svg>,
  Avatar:   () => <svg width="44" height="44" viewBox="0 0 44 44" fill="none"><circle cx="22" cy="16" r="9" stroke={C.grey} strokeWidth="1.8" fill="none" /><path d="M5 43c0-9.389 7.611-17 17-17s17 7.611 17 17" stroke={C.grey} strokeWidth="1.8" strokeLinecap="round" fill="none" /></svg>,
  GradCap:  () => <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M24 10L4 20l20 10 20-10-20-10z" /><path d="M12 25v10c0 0 5 5 12 5s12-5 12-5V25" /><line x1="40" y1="20" x2="40" y2="33" /></svg>,
  Briefcase:() => <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="16" width="40" height="28" rx="4" /><path d="M16 16V12a4 4 0 018 0v4" /><line x1="4" y1="28" x2="44" y2="28" /></svg>,
  People:   () => <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="18" cy="16" r="7" /><path d="M4 42c0-7.732 6.268-14 14-14s14 6.268 14 14" /><circle cx="34" cy="16" r="5" /><path d="M34 30c4.5 0 10 3 10 12" /></svg>,
  Trophy:   () => <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 6h20v16a10 10 0 01-20 0V6z" /><path d="M14 12H8a6 6 0 006 6M34 12h6a6 6 0 01-6 6" /><line x1="24" y1="32" x2="24" y2="38" /><line x1="16" y1="42" x2="32" y2="42" /></svg>,
  Heart:    () => <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M24 40S6 29 6 17a10 10 0 0118-6 10 10 0 0118 6c0 12-18 23-18 23z" /></svg>,
};

/* ─────────────────────────────────────────────
   Shared UI
   ──────────────────────────────────────────── */
function BtnEdit({ label = "Редактировать", onClick }: { label?: string; onClick: () => void }) {
  return (
    <button onClick={onClick} style={{ display: "flex", alignItems: "center", gap: 7, background: C.blue, color: C.white, border: "none", borderRadius: 30, padding: "10px 18px", fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13, letterSpacing: "-0.02em", cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 }}>
      <Ico.Edit /> {label}
    </button>
  );
}
function BtnAdd({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} style={{ background: C.blue, color: C.white, border: "none", borderRadius: 30, padding: "10px 18px", fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13, letterSpacing: "-0.02em", cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 }}>
      + {label}
    </button>
  );
}

function SectionCard({ title, subtitle, badge, button, children }: {
  title: string; subtitle: string; badge?: string; button: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <div style={{ background: C.white, border: `1px solid ${C.lowWhite}`, borderRadius: 22, overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "22px 28px 18px" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 16, color: C.black, letterSpacing: "-0.02em" }}>{title}</span>
            {badge && <span style={{ fontFamily: "Satoshi, sans-serif", fontSize: 11, color: C.grey, background: C.lowWhite, borderRadius: 1000, padding: "2px 10px" }}>{badge}</span>}
          </div>
          <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", margin: "4px 0 0" }}>{subtitle}</p>
        </div>
        {button}
      </div>
      <div style={{ borderTop: `1px solid ${C.lowWhite}` }}>{children}</div>
    </div>
  );
}

function FieldPair({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "16px 0", borderBottom: `1px solid ${C.lowWhite}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {icon}
        <span style={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, color: C.grey, letterSpacing: "-0.01em" }}>{label}</span>
      </div>
      <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15, color: value ? C.black : C.grey, letterSpacing: "-0.02em", paddingLeft: 21 }}>
        {value || "Не указано"}
      </div>
    </div>
  );
}
function FieldGrid({ children }: { children: React.ReactNode }) {
  return <div style={{ padding: "0 28px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 40px" }}>{children}</div>;
}

function EmptyState({ icon, desc }: { icon: React.ReactNode; desc: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "40px 28px", textAlign: "center" }}>
      <div style={{ color: C.grey, opacity: 0.4 }}>{icon}</div>
      <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", maxWidth: 400, lineHeight: 1.5 }}>{desc}</div>
    </div>
  );
}

function Tag({ label }: { label: string }) {
  return <span style={{ background: C.lowOpacity, borderRadius: 1000, padding: "3px 10px", fontFamily: "Satoshi, sans-serif", fontSize: 12, color: C.blue, letterSpacing: "-0.01em" }}>{label}</span>;
}

function ItemActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return (
    <div style={{ display: "flex", gap: 6, flexShrink: 0, marginLeft: 16 }}>
      <button onClick={onEdit} style={{ display: "flex", alignItems: "center", gap: 5, padding: "7px 14px", borderRadius: 30, border: `1px solid ${C.lowWhite}`, background: C.white, fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, cursor: "pointer" }}>
        <Ico.Edit /> Изменить
      </button>
      <button onClick={onDelete} style={{ display: "flex", alignItems: "center", gap: 5, padding: "7px 14px", borderRadius: 30, border: "1px solid rgba(239,68,68,0.2)", background: "rgba(239,68,68,0.06)", fontFamily: "Satoshi, sans-serif", fontSize: 13, color: "rgb(185,28,28)", cursor: "pointer" }}>
        <Ico.Trash /> Удалить
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Item cards (filled states)
   ──────────────────────────────────────────── */
function EducationCard({ item, onEdit, onDelete }: { item: Education; onEdit: () => void; onDelete: () => void }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "18px 28px", borderBottom: `1px solid ${C.lowWhite}` }}>
      <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: C.lowOpacity, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <svg width="22" height="22" viewBox="0 0 48 48" fill="none" stroke={C.blue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M24 10L4 20l20 10 20-10-20-10z" /><path d="M12 25v8c0 0 5 5 12 5s12-5 12-5v-8" /></svg>
        </div>
        <div>
          <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15, color: C.black, letterSpacing: "-0.02em" }}>{item.institution}</div>
          <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", marginTop: 3 }}>
            {DEGREE_LABELS[item.degree] || item.degree}{item.field ? ` · ${item.field}` : ""}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
            {(item.city || item.country) && <Tag label={[item.city, item.country].filter(Boolean).join(", ")} />}
            {(item.startYear || item.endYear) && <Tag label={`${item.startYear} – ${item.endYear || "по наст. вр."}`} />}
            {item.gpa && <Tag label={`GPA: ${item.gpa}`} />}
          </div>
        </div>
      </div>
      <ItemActions onEdit={onEdit} onDelete={onDelete} />
    </div>
  );
}

function WorkCard({ item, onEdit, onDelete }: { item: WorkExperience; onEdit: () => void; onDelete: () => void }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "18px 28px", borderBottom: `1px solid ${C.lowWhite}` }}>
      <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: C.lowOpacity, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <svg width="22" height="22" viewBox="0 0 48 48" fill="none" stroke={C.blue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="16" width="40" height="28" rx="4" /><path d="M16 16V12a4 4 0 018 0v4" /><line x1="4" y1="28" x2="44" y2="28" /></svg>
        </div>
        <div>
          <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15, color: C.black, letterSpacing: "-0.02em" }}>{item.position}</div>
          <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", marginTop: 3 }}>{item.company}</div>
          <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
            {item.type && <Tag label={WORK_TYPE_LABELS[item.type] || item.type} />}
            <Tag label={`${item.startDate} – ${item.isCurrent ? "По наст. вр." : item.endDate}`} />
          </div>
          {item.description && <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", marginTop: 8, maxWidth: 480, lineHeight: 1.5 }}>{item.description}</div>}
        </div>
      </div>
      <ItemActions onEdit={onEdit} onDelete={onDelete} />
    </div>
  );
}

function ParentCard({ item, onEdit, onDelete }: { item: Parent; onEdit: () => void; onDelete: () => void }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "18px 28px", borderBottom: `1px solid ${C.lowWhite}` }}>
      <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: C.lowOpacity, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <svg width="22" height="22" viewBox="0 0 48 48" fill="none" stroke={C.blue} strokeWidth="2" strokeLinecap="round"><circle cx="18" cy="16" r="7" /><path d="M4 42c0-7.732 6.268-14 14-14s14 6.268 14 14" /><circle cx="34" cy="16" r="5" /><path d="M34 30c4.5 0 10 3 10 12" /></svg>
        </div>
        <div>
          <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15, color: C.black, letterSpacing: "-0.02em" }}>{item.firstName} {item.lastName}</div>
          <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", marginTop: 3 }}>
            {RELATIONSHIP_LABELS[item.relationship] || item.relationship}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
            {item.phone && <Tag label={item.phone} />}
            {item.email && <Tag label={item.email} />}
          </div>
        </div>
      </div>
      <ItemActions onEdit={onEdit} onDelete={onDelete} />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Checkbox helper (controlled)
   ──────────────────────────────────────────── */
function CBox({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
      <div onClick={() => onChange(!checked)} style={{ width: 16, height: 16, borderRadius: 4, border: `1.5px solid ${checked ? C.blue : C.lowWhite}`, background: checked ? C.blue : C.white, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        {checked && <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="1.5,5 4,7.5 8.5,2.5" /></svg>}
      </div>
      <span style={{ fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.black, letterSpacing: "-0.02em" }}>{label}</span>
    </label>
  );
}

/* ─────────────────────────────────────────────
   Modals (all fully controlled)
   ──────────────────────────────────────────── */
function PersonalModal({ initial, onSave, onClose }: { initial: PersonalInfo; onSave: (v: PersonalInfo) => void; onClose: () => void }) {
  const [f, setF] = useState({ ...initial });
  const s = (k: keyof PersonalInfo) => (v: string) => setF(p => ({ ...p, [k]: v }));
  return (
    <Modal open title="Личная информация" subtitle="Редактирование основных данных профиля" onClose={onClose} width={620}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <FormField label="Имя" required><TextInput placeholder="Имя" value={f.firstName} onChange={s("firstName")} /></FormField>
        <FormField label="Фамилия" required><TextInput placeholder="Фамилия" value={f.lastName} onChange={s("lastName")} /></FormField>
        <FormField label="Email" required><TextInput type="email" placeholder="email@example.com" value={f.email} onChange={s("email")} /></FormField>
        <FormField label="Дата рождения"><TextInput placeholder="DD/MM/YYYY" value={f.dob} onChange={s("dob")} /></FormField>
        <FormField label="Телефон"><TextInput placeholder="+7 xxx xxx xx xx" value={f.phone} onChange={s("phone")} /></FormField>
        <FormField label="Город"><TextInput placeholder="Город" value={f.city} onChange={s("city")} /></FormField>
        <FormField label="Страна"><TextInput placeholder="Страна" value={f.country} onChange={s("country")} /></FormField>
        <FormField label="Улица"><TextInput placeholder="Улица и дом" value={f.street} onChange={s("street")} /></FormField>
        <FormField label="Почтовый индекс"><TextInput placeholder="000000" value={f.zipcode} onChange={s("zipcode")} /></FormField>
        <FormField label="Семейное положение">
          <SelectInput value={f.maritalStatus} onChange={s("maritalStatus")} options={[{ label: "Не указано", value: "not_specified" }, { label: "Холост/Не замужем", value: "single" }, { label: "Женат/Замужем", value: "married" }]} />
        </FormField>
      </div>
      <div style={{ marginTop: 16 }}>
        <FormField label="Двойное гражданство"><TextInput placeholder="Страна второго гражданства (если есть)" value={f.dualCitizenship} onChange={s("dualCitizenship")} /></FormField>
      </div>
      <ModalFooter onCancel={onClose} onSubmit={() => onSave(f)} />
    </Modal>
  );
}

function EmergencyModal({ initial, onSave, onClose }: { initial: EmergencyContact; onSave: (v: EmergencyContact) => void; onClose: () => void }) {
  const [f, setF] = useState({ ...initial });
  const s = (k: keyof EmergencyContact) => (v: string) => setF(p => ({ ...p, [k]: v }));
  return (
    <Modal open title="Контакт для экстренной связи" onClose={onClose} width={520}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <FormField label="Имя контакта" required><TextInput placeholder="Полное имя" value={f.name} onChange={s("name")} /></FormField>
        <FormField label="Телефон контакта" required><TextInput placeholder="+7 xxx xxx xx xx" value={f.phone} onChange={s("phone")} /></FormField>
        <FormField label="Степень родства">
          <SelectInput value={f.relationship} onChange={s("relationship")} options={[{ label: "Выберите...", value: "" }, { label: "Родитель", value: "parent" }, { label: "Супруг(а)", value: "spouse" }, { label: "Брат/Сестра", value: "sibling" }, { label: "Другое", value: "other" }]} />
        </FormField>
      </div>
      <ModalFooter onCancel={onClose} onSubmit={() => onSave(f)} />
    </Modal>
  );
}

function KazakhstanModal({ initial, onSave, onClose }: { initial: KazakhstanInfo; onSave: (v: KazakhstanInfo) => void; onClose: () => void }) {
  const [f, setF] = useState({ ...initial });
  const s = (k: keyof KazakhstanInfo) => (v: string) => setF(p => ({ ...p, [k]: v }));
  return (
    <Modal open title="Информация для жителей Казахстана" onClose={onClose} width={520}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <FormField label="ИИН"><TextInput placeholder="000000000000 (12 цифр)" value={f.iin} onChange={s("iin")} /></FormField>
        <FormField label="Социальная программа">
          <SelectInput value={f.socialProgram} onChange={s("socialProgram")} options={[{ label: "Not enrolled", value: "not_enrolled" }, { label: "Болашак", value: "bolashak" }, { label: "Серпін", value: "serpin" }, { label: "Другая", value: "other" }]} />
        </FormField>
      </div>
      <ModalFooter onCancel={onClose} onSubmit={() => onSave(f)} />
    </Modal>
  );
}

function EducationModal({ initial, onSave, onClose }: { initial?: Education; onSave: (v: Education) => void; onClose: () => void }) {
  const blank: Education = { id: uid(), institution: "", degree: "", field: "", country: "", city: "", startYear: "", endYear: "", gpa: "" };
  const [f, setF] = useState<Education>(initial ?? blank);
  const s = (k: keyof Education) => (v: string) => setF(p => ({ ...p, [k]: v }));
  return (
    <Modal open title={initial ? "Редактировать образование" : "Добавить образование"} onClose={onClose} width={580}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <FormField label="Учебное заведение" required><TextInput placeholder="Название школы или университета" value={f.institution} onChange={s("institution")} /></FormField>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <FormField label="Степень" required>
            <SelectInput value={f.degree} onChange={s("degree")} options={[{ label: "Выберите...", value: "" }, { label: "Среднее образование", value: "secondary" }, { label: "Бакалавр", value: "bachelor" }, { label: "Магистр", value: "master" }, { label: "Доктор", value: "phd" }]} />
          </FormField>
          <FormField label="Специальность"><TextInput placeholder="Например, Computer Science" value={f.field} onChange={s("field")} /></FormField>
          <FormField label="Страна"><TextInput placeholder="Страна" value={f.country} onChange={s("country")} /></FormField>
          <FormField label="Город"><TextInput placeholder="Город" value={f.city} onChange={s("city")} /></FormField>
          <FormField label="Год начала" required><TextInput placeholder="YYYY" value={f.startYear} onChange={s("startYear")} /></FormField>
          <FormField label="Год окончания"><TextInput placeholder="YYYY (или ожидаемый)" value={f.endYear} onChange={s("endYear")} /></FormField>
        </div>
        <FormField label="GPA / Средний балл"><TextInput placeholder="Например, 3.8 / 4.0" value={f.gpa} onChange={s("gpa")} /></FormField>
      </div>
      <ModalFooter onCancel={onClose} onSubmit={() => onSave(f)} submitLabel={initial ? "Сохранить" : "Добавить"} />
    </Modal>
  );
}

function WorkModal({ initial, onSave, onClose }: { initial?: WorkExperience; onSave: (v: WorkExperience) => void; onClose: () => void }) {
  const blank: WorkExperience = { id: uid(), company: "", position: "", type: "full", startDate: "", endDate: "", isCurrent: false, description: "" };
  const [f, setF] = useState<WorkExperience>(initial ?? blank);
  const s = (k: keyof WorkExperience) => (v: string | boolean) => setF(p => ({ ...p, [k]: v }));
  return (
    <Modal open title={initial ? "Редактировать опыт работы" : "Добавить опыт работы"} onClose={onClose} width={580}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <FormField label="Компания" required><TextInput placeholder="Название компании" value={f.company} onChange={(v) => s("company")(v)} /></FormField>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <FormField label="Должность" required><TextInput placeholder="Ваша должность" value={f.position} onChange={(v) => s("position")(v)} /></FormField>
          <FormField label="Тип занятости">
            <SelectInput value={f.type} onChange={(v) => s("type")(v)} options={[{ label: "Полная занятость", value: "full" }, { label: "Частичная занятость", value: "part" }, { label: "Стажировка", value: "intern" }, { label: "Фриланс", value: "freelance" }]} />
          </FormField>
          <FormField label="Дата начала" required><TextInput placeholder="MM/YYYY" value={f.startDate} onChange={(v) => s("startDate")(v)} /></FormField>
          <FormField label="Дата окончания">
            <TextInput placeholder={f.isCurrent ? "По настоящее время" : "MM/YYYY"} value={f.endDate} onChange={(v) => s("endDate")(v)} />
          </FormField>
        </div>
        <CBox label="Текущее место работы" checked={f.isCurrent} onChange={(v) => s("isCurrent")(v)} />
        <FormField label="Описание обязанностей">
          <TextArea placeholder="Опишите обязанности и достижения..." rows={3} value={f.description} onChange={(v) => s("description")(v)} />
        </FormField>
      </div>
      <ModalFooter onCancel={onClose} onSubmit={() => onSave(f)} submitLabel={initial ? "Сохранить" : "Добавить"} />
    </Modal>
  );
}

function ParentModal({ initial, onSave, onClose }: { initial?: Parent; onSave: (v: Parent) => void; onClose: () => void }) {
  const blank: Parent = { id: uid(), relationship: "", firstName: "", lastName: "", phone: "", email: "", workplace: "" };
  const [f, setF] = useState<Parent>(initial ?? blank);
  const s = (k: keyof Parent) => (v: string) => setF(p => ({ ...p, [k]: v }));
  return (
    <Modal open title={initial ? "Редактировать родителя" : "Добавить родителя / опекуна"} onClose={onClose} width={520}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <FormField label="Степень родства" required>
          <SelectInput value={f.relationship} onChange={s("relationship")} options={[{ label: "Выберите...", value: "" }, { label: "Отец", value: "father" }, { label: "Мать", value: "mother" }, { label: "Опекун", value: "guardian" }]} />
        </FormField>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <FormField label="Имя" required><TextInput placeholder="Имя" value={f.firstName} onChange={s("firstName")} /></FormField>
          <FormField label="Фамилия" required><TextInput placeholder="Фамилия" value={f.lastName} onChange={s("lastName")} /></FormField>
          <FormField label="Телефон"><TextInput placeholder="+7 xxx xxx xx xx" value={f.phone} onChange={s("phone")} /></FormField>
          <FormField label="Email"><TextInput type="email" placeholder="email@example.com" value={f.email} onChange={s("email")} /></FormField>
        </div>
        <FormField label="Место работы / Должность"><TextInput placeholder="Компания и должность" value={f.workplace} onChange={s("workplace")} /></FormField>
      </div>
      <ModalFooter onCancel={onClose} onSubmit={() => onSave(f)} submitLabel={initial ? "Сохранить" : "Добавить"} />
    </Modal>
  );
}

function SportsModal({ initial, onSave, onClose }: { initial: SportsInfo; onSave: (v: SportsInfo) => void; onClose: () => void }) {
  const [f, setF] = useState({ ...initial });
  const s = (k: keyof SportsInfo) => (v: string | boolean) => setF(p => ({ ...p, [k]: v }));
  return (
    <Modal open title="Спортивные достижения" onClose={onClose} width={520}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <CBox label="Есть спортивные достижения" checked={f.hasSports} onChange={(v) => s("hasSports")(v)} />
        {f.hasSports && (
          <>
            <FormField label="Вид спорта" required><TextInput placeholder="Например, плавание, бокс, теннис" value={f.sport} onChange={(v) => s("sport")(v)} /></FormField>
            <FormField label="Уровень достижений">
              <SelectInput value={f.level} onChange={(v) => s("level")(v)} options={[{ label: "Выберите...", value: "" }, { label: "Международный уровень", value: "international" }, { label: "Национальный уровень", value: "national" }, { label: "Региональный уровень", value: "regional" }, { label: "Городской уровень", value: "city" }]} />
            </FormField>
            <FormField label="Описание достижений">
              <TextArea placeholder="Соревнования, награды, результаты..." rows={3} value={f.description} onChange={(v) => s("description")(v)} />
            </FormField>
          </>
        )}
      </div>
      <ModalFooter onCancel={onClose} onSubmit={() => onSave(f)} />
    </Modal>
  );
}

function SpecialNeedsModal({ initial, onSave, onClose }: { initial: SpecialNeeds; onSave: (v: SpecialNeeds) => void; onClose: () => void }) {
  const [f, setF] = useState({ ...initial });
  const s = (k: keyof SpecialNeeds) => (v: string | boolean) => setF(p => ({ ...p, [k]: v }));
  return (
    <Modal open title="Особые потребности" onClose={onClose} width={520}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <CBox label="Есть особые потребности" checked={f.hasNeeds} onChange={(v) => s("hasNeeds")(v)} />
        {f.hasNeeds && (
          <FormField label="Описание">
            <TextArea placeholder="Укажите необходимые условия обучения или проживания..." rows={3} value={f.description} onChange={(v) => s("description")(v)} />
          </FormField>
        )}
        <div style={{ borderTop: `1px solid ${C.lowWhite}`, paddingTop: 16 }}>
          <CBox label="Социально уязвимый статус" checked={f.isVulnerable} onChange={(v) => s("isVulnerable")(v)} />
          {f.isVulnerable && (
            <div style={{ marginTop: 12 }}>
              <FormField label="Номер подтверждающего документа">
                <TextInput placeholder="Номер справки" value={f.vulnerableDoc} onChange={(v) => s("vulnerableDoc")(v)} />
              </FormField>
            </div>
          )}
        </div>
      </div>
      <ModalFooter onCancel={onClose} onSubmit={() => onSave(f)} />
    </Modal>
  );
}

/* ─────────────────────────────────────────────
   Page
   ──────────────────────────────────────────── */
type ModalType = "personal" | "emergency" | "kazakhstan" | "education" | "work" | "parent" | "sports" | "specialneeds" | null;

export default function ProfilePage() {
  /* ── Persisted state ── */
  const [personal,     setPersonal]     = useLS<PersonalInfo>      ("qapp_personal",     D_PERSONAL);
  const [emergency,    setEmergency]    = useLS<EmergencyContact>  ("qapp_emergency",    D_EMERGENCY);
  const [kz,           setKz]           = useLS<KazakhstanInfo>    ("qapp_kz",           D_KZ);
  const [education,    setEducation]    = useLS<Education[]>       ("qapp_education",    []);
  const [work,         setWork]         = useLS<WorkExperience[]>  ("qapp_work",         []);
  const [parents,      setParents]      = useLS<Parent[]>          ("qapp_parents",      []);
  const [sports,       setSports]       = useLS<SportsInfo>        ("qapp_sports",       D_SPORTS);
  const [specialNeeds, setSpecialNeeds] = useLS<SpecialNeeds>      ("qapp_specialneeds", D_NEEDS);

  /* ── Modal state ── */
  const [modal,       setModal]       = useState<ModalType>(null);
  const [editingItem, setEditingItem] = useState<Education | WorkExperience | Parent | null>(null);
  const close = () => { setModal(null); setEditingItem(null); };

  /* ── CRUD helpers ── */
  function saveArr<T extends { id: string }>(arr: T[], item: T, setArr: (v: T[]) => void) {
    setArr(arr.some(x => x.id === item.id) ? arr.map(x => x.id === item.id ? item : x) : [...arr, item]);
  }

  return (
    <DashboardShell title="Профиль">
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

        {/* ── Личная информация ── */}
        <SectionCard title="Личная информация" badge="Необязательно" subtitle="Основная информация вашего профиля" button={<BtnEdit onClick={() => setModal("personal")} />}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "20px 28px 16px", background: C.lowOpacity }}>
            <div style={{ width: 72, height: 72, borderRadius: "50%", background: C.lowWhite, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Ico.Avatar />
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500, fontSize: 20, color: C.black, letterSpacing: "-0.04em" }}>{personal.firstName} {personal.lastName}</div>
              <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.grey, letterSpacing: "-0.01em", marginTop: 3 }}>{personal.email}</div>
            </div>
          </div>
          <FieldGrid>
            <FieldPair label="Имя"            value={personal.firstName}   icon={<Ico.Person />} />
            <FieldPair label="Фамилия"         value={personal.lastName}    icon={<Ico.Person />} />
            <FieldPair label="Email"           value={personal.email}       icon={<Ico.Mail />} />
            <FieldPair label="Дата рождения"   value={personal.dob}         icon={<Ico.Calendar />} />
            <FieldPair label="Телефон"         value={personal.phone}       icon={<Ico.Phone />} />
            <FieldPair label="Город"           value={personal.city}        icon={<Ico.MapPin />} />
            <FieldPair label="Страна"          value={personal.country}     icon={<Ico.Globe />} />
            <FieldPair label="Улица"           value={personal.street}      icon={<Ico.Home />} />
            <FieldPair label="Индекс"          value={personal.zipcode}     icon={<Ico.Zip />} />
            <FieldPair label="Семейное положение" value={MARITAL_LABELS[personal.maritalStatus] ?? personal.maritalStatus} icon={<Ico.Person />} />
          </FieldGrid>
          <div style={{ padding: "0 28px" }}>
            <FieldPair label="Двойное гражданство" value={personal.dualCitizenship || "—"} icon={<Ico.Globe />} />
          </div>
        </SectionCard>

        {/* ── Контакт для экстренной связи ── */}
        <SectionCard title="Контакт для экстренной связи" badge="Необязательно" subtitle="Человек для связи в экстренной ситуации" button={<BtnEdit onClick={() => setModal("emergency")} />}>
          <FieldGrid>
            <FieldPair label="Имя контакта"    value={emergency.name}  icon={<Ico.Person />} />
            <FieldPair label="Телефон контакта" value={emergency.phone} icon={<Ico.Phone />} />
          </FieldGrid>
        </SectionCard>

        {/* ── Информация для жителей Казахстана ── */}
        <SectionCard title="Информация для жителей Казахстана" badge="Необязательно" subtitle="Дополнительная информация для резидентов Казахстана" button={<BtnEdit onClick={() => setModal("kazakhstan")} />}>
          <FieldGrid>
            <FieldPair label="ИИН" value={kz.iin} icon={<Ico.Doc />} />
            <FieldPair label="Социальная программа" value={SOCIAL_LABELS[kz.socialProgram] ?? kz.socialProgram} icon={<Ico.Shield />} />
          </FieldGrid>
        </SectionCard>

        {/* ── История образования ── */}
        <SectionCard title="История образования" subtitle="Добавьте ваше образование и квалификацию" button={<BtnAdd label="Добавить образование" onClick={() => { setEditingItem(null); setModal("education"); }} />}>
          {education.length === 0
            ? <EmptyState icon={<Ico.GradCap />} desc="Вы еще не добавили историю образования. Нажмите кнопку выше, чтобы добавить." />
            : education.map(item => (
                <EducationCard key={item.id} item={item}
                  onEdit={() => { setEditingItem(item); setModal("education"); }}
                  onDelete={() => setEducation(education.filter(e => e.id !== item.id))}
                />
              ))
          }
        </SectionCard>

        {/* ── Опыт работы ── */}
        <SectionCard title="Опыт работы" subtitle="Добавьте ваш профессиональный опыт работы" button={<BtnAdd label="Добавить опыт работы" onClick={() => { setEditingItem(null); setModal("work"); }} />}>
          {work.length === 0
            ? <EmptyState icon={<Ico.Briefcase />} desc="Вы еще не добавили опыт работы. Нажмите кнопку выше, чтобы добавить." />
            : work.map(item => (
                <WorkCard key={item.id} item={item}
                  onEdit={() => { setEditingItem(item); setModal("work"); }}
                  onDelete={() => setWork(work.filter(w => w.id !== item.id))}
                />
              ))
          }
        </SectionCard>

        {/* ── Информация о родителях ── */}
        <SectionCard title="Информация о родителях" subtitle="Добавьте информацию о ваших родителях или опекунах" button={<BtnAdd label="Добавить родителя" onClick={() => { setEditingItem(null); setModal("parent"); }} />}>
          {parents.length === 0
            ? <EmptyState icon={<Ico.People />} desc="Вы еще не добавили информацию о родителях. Нажмите кнопку выше, чтобы добавить." />
            : parents.map(item => (
                <ParentCard key={item.id} item={item}
                  onEdit={() => { setEditingItem(item); setModal("parent"); }}
                  onDelete={() => setParents(parents.filter(p => p.id !== item.id))}
                />
              ))
          }
        </SectionCard>

        {/* ── Спортивные достижения ── */}
        <SectionCard title="Спортивные достижения" subtitle="Добавьте ваши спортивные достижения и успехи" button={<BtnEdit onClick={() => setModal("sports")} />}>
          <div style={{ padding: "16px 28px" }}>
            <CBox label="Есть спортивные достижения" checked={sports.hasSports} onChange={(v) => setSports({ ...sports, hasSports: v })} />
          </div>
          {sports.hasSports && sports.sport ? (
            <div style={{ padding: "0 28px 20px", display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Tag label={sports.sport} />
                {sports.level && <Tag label={SPORT_LEVEL_LABELS[sports.level] ?? sports.level} />}
              </div>
              {sports.description && <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", lineHeight: 1.5 }}>{sports.description}</div>}
            </div>
          ) : (
            <div style={{ borderTop: `1px solid ${C.lowWhite}` }}>
              <EmptyState icon={<Ico.Trophy />} desc="Спортивные достижения не указаны" />
            </div>
          )}
        </SectionCard>

        {/* ── Особые потребности ── */}
        <SectionCard title="Особые потребности" subtitle="Укажите любые особые потребности или необходимые условия" button={<BtnEdit onClick={() => setModal("specialneeds")} />}>
          <div style={{ padding: "16px 28px", display: "flex", flexDirection: "column", gap: 12 }}>
            <CBox label="Есть особые потребности" checked={specialNeeds.hasNeeds} onChange={(v) => setSpecialNeeds({ ...specialNeeds, hasNeeds: v })} />
            {specialNeeds.hasNeeds && specialNeeds.description && (
              <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", paddingLeft: 24, lineHeight: 1.5 }}>{specialNeeds.description}</div>
            )}
          </div>
          <div style={{ borderTop: `1px solid ${C.lowWhite}`, padding: "16px 28px", display: "flex", flexDirection: "column", gap: 12 }}>
            <CBox label="Социально уязвимый статус" checked={specialNeeds.isVulnerable} onChange={(v) => setSpecialNeeds({ ...specialNeeds, isVulnerable: v })} />
            {specialNeeds.isVulnerable && specialNeeds.vulnerableDoc && (
              <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", paddingLeft: 24 }}>Документ: {specialNeeds.vulnerableDoc}</div>
            )}
          </div>
          {!specialNeeds.hasNeeds && !specialNeeds.isVulnerable && (
            <div style={{ borderTop: `1px solid ${C.lowWhite}` }}>
              <EmptyState icon={<Ico.Heart />} desc="Особые потребности или условия не указаны" />
            </div>
          )}
        </SectionCard>

      </div>

      {/* ── Modals ── */}
      {modal === "personal"     && <PersonalModal      initial={personal}     onSave={(v) => { setPersonal(v);     close(); }} onClose={close} />}
      {modal === "emergency"    && <EmergencyModal     initial={emergency}    onSave={(v) => { setEmergency(v);    close(); }} onClose={close} />}
      {modal === "kazakhstan"   && <KazakhstanModal    initial={kz}           onSave={(v) => { setKz(v);           close(); }} onClose={close} />}
      {modal === "education"    && <EducationModal     initial={editingItem as Education | undefined}     onSave={(v) => { saveArr(education, v, setEducation);    close(); }} onClose={close} />}
      {modal === "work"         && <WorkModal          initial={editingItem as WorkExperience | undefined} onSave={(v) => { saveArr(work,      v, setWork);         close(); }} onClose={close} />}
      {modal === "parent"       && <ParentModal        initial={editingItem as Parent | undefined}        onSave={(v) => { saveArr(parents,   v, setParents);       close(); }} onClose={close} />}
      {modal === "sports"       && <SportsModal        initial={sports}       onSave={(v) => { setSports(v);       close(); }} onClose={close} />}
      {modal === "specialneeds" && <SpecialNeedsModal  initial={specialNeeds} onSave={(v) => { setSpecialNeeds(v); close(); }} onClose={close} />}
    </DashboardShell>
  );
}
