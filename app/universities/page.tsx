"use client";

import { useState, useMemo } from "react";
import { DashboardShell, C } from "../components/shell";
import { Modal, FormField, TextInput, TextArea, SelectInput, ModalFooter } from "../components/modal";

/* ─────────────────────────────────────────────
   Data
   ──────────────────────────────────────────── */
type University = {
  id: number;
  name: string;
  nameEn: string;
  description: string;
  city: string;
  country: string;
  programs: string[];
  tuition: string;
  language: string[];
  type: "государственный" | "частный" | "международный";
  ranking?: number;
  website: string;
  initials: string;
  color: string;
};

const UNIVERSITIES: University[] = [
  {
    id: 1,
    name: "KIMEP University",
    nameEn: "KIMEP University",
    description: "KIMEP University is Central Asia's leading English-language university, founded in 1992 in Almaty, Kazakhstan. Offering internationally accredited programs in business, law, social sciences, and humanities.",
    city: "Алматы", country: "Казахстан",
    programs: ["Business Administration (MBA)", "Law", "Journalism & Mass Communications", "International Relations", "Finance"],
    tuition: "от $4 500/год", language: ["Английский"],
    type: "частный", ranking: 1, website: "https://kimep.kz",
    initials: "KU", color: "#3B2F8F",
  },
  {
    id: 2,
    name: "Назарбаев Университет",
    nameEn: "Nazarbayev University",
    description: "Исследовательский университет мирового класса, созданный в 2010 году. Партнёрство с ведущими университетами мира: Duke, Cambridge, Wisconsin. Полное финансирование для студентов бакалавриата.",
    city: "Астана", country: "Казахстан",
    programs: ["Computer Science", "Engineering", "Medicine", "Economics", "Political Science & International Relations"],
    tuition: "Бесплатно (стипендия)", language: ["Английский", "Казахский"],
    type: "государственный", ranking: 2, website: "https://nu.edu.kz",
    initials: "NU", color: "#005BAA",
  },
  {
    id: 3,
    name: "КБТУ",
    nameEn: "Kazakh-British Technical University",
    description: "Казахстанско-Британский технический университет — ведущий технический вуз Казахстана. Программы в области IT, нефтегазового дела, инженерии и бизнеса. Партнёр University of London.",
    city: "Алматы", country: "Казахстан",
    programs: ["Information Technology", "Oil & Gas Engineering", "Business Informatics", "Chemical Engineering"],
    tuition: "от $2 800/год", language: ["Английский", "Русский"],
    type: "частный", ranking: 3, website: "https://kbtu.kz",
    initials: "КБ", color: "#0077C8",
  },
  {
    id: 4,
    name: "МУИТ",
    nameEn: "International University of Information Technologies",
    description: "Международный университет информационных технологий специализируется на IT-образовании. Сильная связь с индустрией, стажировки в ведущих IT-компаниях Казахстана и международных корпорациях.",
    city: "Алматы", country: "Казахстан",
    programs: ["Software Engineering", "Computer Science", "Information Security", "Data Science"],
    tuition: "от $1 800/год", language: ["Русский", "Английский"],
    type: "частный", ranking: 4, website: "https://iitu.edu.kz",
    initials: "МУ", color: "#E84033",
  },
  {
    id: 5,
    name: "SDU University",
    nameEn: "Suleyman Demirel University",
    description: "Турецко-казахстанский университет с кампусом в Кентау. Предлагает программы на английском и турецком языках. Широкая сеть партнёрств с турецкими университетами и возможность обменных программ.",
    city: "Кентау", country: "Казахстан",
    programs: ["International Relations", "Economics", "Law", "Engineering", "Architecture"],
    tuition: "от $1 500/год", language: ["Английский", "Турецкий", "Казахский"],
    type: "международный", ranking: 5, website: "https://sdu.edu.kz",
    initials: "SD", color: "#1A6B3C",
  },
  {
    id: 6,
    name: "Университет НАРХОЗ",
    nameEn: "Narxoz University",
    description: "Один из старейших экономических университетов Казахстана, основан в 1963 году. Специализация — экономика, финансы, менеджмент и право. Активное международное сотрудничество и программы двойного диплома.",
    city: "Алматы", country: "Казахстан",
    programs: ["Economics", "Finance & Accounting", "Management", "Law", "Marketing"],
    tuition: "от $1 200/год", language: ["Русский", "Казахский", "Английский"],
    type: "частный", ranking: 6, website: "https://narxoz.kz",
    initials: "НХ", color: "#7B3F9E",
  },
];

const CITIES = ["Все города", "Алматы", "Астана", "Кентау"];
const TYPES  = ["Все типы", "государственный", "частный", "международный"];
const LANGS  = ["Все языки", "Английский", "Русский", "Казахский", "Турецкий"];

const INTAKES = [
  { label: "Осень 2025", value: "fall2025" },
  { label: "Весна 2026", value: "spring2026" },
  { label: "Осень 2026", value: "fall2026" },
];

/* ─────────────────────────────────────────────
   Icons
   ──────────────────────────────────────────── */
function IconPin() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 1C4.79 1 3 2.79 3 5c0 3.25 4 8 4 8s4-4.75 4-8c0-2.21-1.79-4-4-4z" />
      <circle cx="7" cy="5" r="1.2" />
    </svg>
  );
}
function IconExternalLink() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2H2a1 1 0 00-1 1v9a1 1 0 001 1h9a1 1 0 001-1V8" />
      <polyline points="9,1 13,1 13,5" /><line x1="5" y1="9" x2="13" y2="1" />
    </svg>
  );
}
function IconFilter() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <line x1="2" y1="4" x2="14" y2="4" />
      <line x1="4" y1="8" x2="12" y2="8" />
      <line x1="6" y1="12" x2="10" y2="12" />
    </svg>
  );
}
function IconSearch() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="7" cy="7" r="5" /><line x1="11" y1="11" x2="15" y2="15" />
    </svg>
  );
}
function IconPlus() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="7" y1="2" x2="7" y2="12" /><line x1="2" y1="7" x2="12" y2="7" />
    </svg>
  );
}
function IconChevronDown() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="2,4 6,8 10,4" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke={C.blue} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="2,7 5,10 11,3" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Apply Modal
   ──────────────────────────────────────────── */
function ApplyModal({ uni, onClose }: { uni: University; onClose: () => void }) {
  const [program, setProgram] = useState(uni.programs[0]);
  const [intake,  setIntake]  = useState(INTAKES[0].value);

  const docs = ["Удостоверение личности", "Фото 3х4 см", "Академическая справка", "Сертификат языкового теста"];

  return (
    <Modal open title={`Подать заявку — ${uni.name}`} subtitle="Заполните форму для подачи заявки в университет" onClose={onClose} width={600}>
      {/* University banner */}
      <div style={{
        display: "flex", alignItems: "center", gap: 14,
        background: C.lowOpacity, borderRadius: 14, padding: "14px 18px", marginBottom: 24,
      }}>
        <div style={{
          width: 48, height: 48, borderRadius: 12,
          background: uni.color,
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          <span style={{ fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500, fontSize: 16, color: "#fff", letterSpacing: "-0.03em" }}>
            {uni.initials}
          </span>
        </div>
        <div>
          <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15, color: C.black, letterSpacing: "-0.02em" }}>{uni.name}</div>
          <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", marginTop: 2 }}>{uni.city} · {uni.tuition}</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {/* Program */}
        <FormField label="Программа" required>
          <SelectInput
            value={program}
            onChange={setProgram}
            options={uni.programs.map((p) => ({ label: p, value: p }))}
          />
        </FormField>

        {/* Intake */}
        <FormField label="Набор" required>
          <SelectInput
            value={intake}
            onChange={setIntake}
            options={INTAKES}
          />
        </FormField>

        {/* Motivation */}
        <FormField label="Мотивационное письмо">
          <TextArea placeholder="Расскажите о своих целях и мотивации поступления в этот университет..." rows={4} />
        </FormField>

        {/* Docs checklist */}
        <div>
          <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13, color: C.black, letterSpacing: "-0.01em", marginBottom: 10 }}>
            Требуемые документы
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {docs.map((doc) => (
              <div key={doc} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", background: C.lowOpacity, borderRadius: 10 }}>
                <div style={{
                  width: 20, height: 20, borderRadius: 6,
                  background: C.white, border: `1.5px solid ${C.lowWhite}`,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>
                  <IconCheck />
                </div>
                <span style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em" }}>{doc}</span>
              </div>
            ))}
          </div>
          <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, color: C.grey, letterSpacing: "-0.01em", marginTop: 8 }}>
            Убедитесь, что все документы загружены в разделе «Документы» перед отправкой.
          </div>
        </div>
      </div>

      <ModalFooter onCancel={onClose} onSubmit={onClose} submitLabel="Отправить заявку" />
    </Modal>
  );
}

/* ─────────────────────────────────────────────
   University Logo Avatar
   ──────────────────────────────────────────── */
function UniLogo({ u }: { u: University }) {
  return (
    <div style={{
      width: "100%", height: 160,
      background: `${u.color}12`,
      borderRadius: "16px 16px 0 0",
      display: "flex", alignItems: "center", justifyContent: "center",
      borderBottom: `1px solid ${C.lowWhite}`,
    }}>
      <div style={{
        width: 80, height: 80, borderRadius: 18,
        background: u.color,
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: `0 4px 20px ${u.color}40`,
      }}>
        <span style={{ fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500, fontSize: 26, color: "#fff", letterSpacing: "-0.04em" }}>
          {u.initials}
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   University Card
   ──────────────────────────────────────────── */
function UniversityCard({ u, onApply }: { u: University; onApply: () => void }) {
  return (
    <div
      style={{
        background: C.white, border: `1px solid ${C.lowWhite}`,
        borderRadius: 22, overflow: "hidden",
        display: "flex", flexDirection: "column",
        transition: "box-shadow 0.15s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 20px rgba(71,142,255,0.10)")}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
    >
      <UniLogo u={u} />
      <div style={{ padding: "20px 22px 22px", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
          <h3 style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 16, color: C.black, letterSpacing: "-0.03em", margin: 0, lineHeight: 1.3 }}>
            {u.name}
          </h3>
          {u.ranking && (
            <span style={{ background: C.lowOpacity, color: C.blue, borderRadius: 1000, padding: "3px 10px", fontFamily: "Satoshi, sans-serif", fontSize: 12, fontWeight: 500, flexShrink: 0 }}>
              #{u.ranking}
            </span>
          )}
        </div>
        <p style={{
          fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey,
          letterSpacing: "-0.01em", lineHeight: 1.55, margin: 0,
          display: "-webkit-box", WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>
          {u.description}
        </p>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {u.language.map((l) => (
            <span key={l} style={{ background: C.lowOpacity, borderRadius: 1000, padding: "3px 10px", fontFamily: "Satoshi, sans-serif", fontSize: 11, color: C.grey }}>
              {l}
            </span>
          ))}
          <span style={{ background: C.lowOpacity, borderRadius: 1000, padding: "3px 10px", fontFamily: "Satoshi, sans-serif", fontSize: 11, color: C.grey }}>
            {u.programs.length} программ
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 5, color: C.grey }}>
          <IconPin />
          <span style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, letterSpacing: "-0.01em" }}>{u.city}</span>
        </div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em" }}>{u.tuition}</div>
        <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
          <a
            href={u.website} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: "Satoshi, sans-serif", fontSize: 13, fontWeight: 500, color: C.blue, letterSpacing: "-0.01em", textDecoration: "none" }}
          >
            <IconExternalLink /> Официальный сайт
          </a>
          <button
            onClick={onApply}
            style={{
              display: "flex", alignItems: "center", gap: 5,
              background: C.blue, color: C.white, border: "none",
              borderRadius: 30, padding: "8px 16px", cursor: "pointer",
              fontFamily: "Satoshi, sans-serif", fontSize: 13, fontWeight: 500,
              letterSpacing: "-0.01em", marginLeft: "auto",
            }}
          >
            <IconPlus /> Подать заявку
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Filter select
   ──────────────────────────────────────────── */
function FilterSelect({ value, options, onChange, label }: {
  value: string; options: string[]; onChange: (v: string) => void; label: string;
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em" }}>{label}:</span>
      <div style={{ position: "relative" }}>
        <select
          value={value} onChange={(e) => onChange(e.target.value)}
          style={{
            appearance: "none", WebkitAppearance: "none",
            background: C.lowOpacity, border: `1px solid ${C.lowWhite}`,
            borderRadius: 20, padding: "6px 32px 6px 12px",
            fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black,
            letterSpacing: "-0.01em", cursor: "pointer", outline: "none",
          }}
        >
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <span style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: C.grey }}>
          <IconChevronDown />
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page
   ──────────────────────────────────────────── */
export default function UniversitiesPage() {
  const [query,       setQuery]       = useState("");
  const [cityFilter,  setCityFilter]  = useState("Все города");
  const [typeFilter,  setTypeFilter]  = useState("Все типы");
  const [langFilter,  setLangFilter]  = useState("Все языки");
  const [showFilters, setShowFilters] = useState(false);
  const [applyUni,    setApplyUni]    = useState<University | null>(null);

  const filtered = useMemo(() => {
    return UNIVERSITIES.filter((u) => {
      const q = query.toLowerCase();
      const matchQuery = !q || u.name.toLowerCase().includes(q) || u.nameEn.toLowerCase().includes(q) || u.city.toLowerCase().includes(q);
      const matchCity  = cityFilter === "Все города" || u.city === cityFilter;
      const matchType  = typeFilter === "Все типы"   || u.type === typeFilter;
      const matchLang  = langFilter === "Все языки"  || u.language.includes(langFilter);
      return matchQuery && matchCity && matchType && matchLang;
    });
  }, [query, cityFilter, typeFilter, langFilter]);

  return (
    <DashboardShell title="Поиск университетов">
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

        {/* Search + filter bar */}
        <div style={{ background: C.white, border: `1px solid ${C.lowWhite}`, borderRadius: 22, padding: "16px 20px", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10, background: C.lowOpacity, borderRadius: 30, padding: "10px 18px" }}>
            <span style={{ color: C.grey, flexShrink: 0 }}><IconSearch /></span>
            <input
              type="text" placeholder="Поиск университетов..." value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ flex: 1, border: "none", background: "transparent", outline: "none", fontFamily: "Satoshi, sans-serif", fontSize: 15, color: C.black, letterSpacing: "-0.02em" }}
            />
          </div>
          <button
            onClick={() => setShowFilters((v) => !v)}
            style={{
              display: "flex", alignItems: "center", gap: 7,
              border: `1px solid ${showFilters ? C.blue : C.lowWhite}`, borderRadius: 30, padding: "10px 18px", cursor: "pointer",
              background: showFilters ? C.lowOpacity : C.white,
              fontFamily: "Satoshi, sans-serif", fontSize: 14, fontWeight: 500,
              color: showFilters ? C.blue : C.black, letterSpacing: "-0.02em",
            }}
          >
            <IconFilter /> Фильтры
          </button>
        </div>

        {showFilters && (
          <div style={{ background: C.white, border: `1px solid ${C.lowWhite}`, borderRadius: 18, padding: "16px 20px", display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <FilterSelect value={cityFilter} options={CITIES} onChange={setCityFilter} label="Город" />
            <FilterSelect value={typeFilter} options={TYPES}  onChange={setTypeFilter} label="Тип" />
            <FilterSelect value={langFilter} options={LANGS}  onChange={setLangFilter} label="Язык" />
            <button
              onClick={() => { setCityFilter("Все города"); setTypeFilter("Все типы"); setLangFilter("Все языки"); }}
              style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, background: "none", border: "none", cursor: "pointer", letterSpacing: "-0.01em", marginLeft: "auto" }}
            >
              Сбросить фильтры
            </button>
          </div>
        )}

        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.grey, letterSpacing: "-0.02em" }}>
          Найдено: <span style={{ color: C.black, fontWeight: 500 }}>{filtered.length}</span> университетов
        </div>

        {filtered.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
            {filtered.map((u) => (
              <UniversityCard key={u.id} u={u} onApply={() => setApplyUni(u)} />
            ))}
          </div>
        ) : (
          <div style={{ background: C.white, border: `1px solid ${C.lowWhite}`, borderRadius: 22, padding: "60px 28px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 16, color: C.grey, letterSpacing: "-0.02em", margin: 0 }}>
              Университеты не найдены. Попробуйте изменить запрос или фильтры.
            </p>
          </div>
        )}
      </div>

      {/* Apply modal */}
      {applyUni && <ApplyModal uni={applyUni} onClose={() => setApplyUni(null)} />}
    </DashboardShell>
  );
}
