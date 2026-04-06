"use client";

import { useState } from "react";
import { C, DashboardShell } from "../components/shell";
import { Modal, FormField, TextInput, ModalFooter } from "../components/modal";

/* ─────────────────────────────────────────────
   Types & Data
   ──────────────────────────────────────────── */
type DocStatus = "uploaded" | "pending";
type LangTest  = "IELTS" | "TOEFL" | "Duolingo English Test";

type Document = {
  id: number;
  name: string;
  status: DocStatus;
  optional?: boolean;
  eGov?: boolean;
};

const REQUIRED_DOCS: Document[] = [
  { id: 1, name: "Удостоверение личности", status: "pending", eGov: true },
  { id: 2, name: "Фото 3х4 см",           status: "pending" },
  { id: 3, name: "Академическая справка",  status: "pending" },
];

const OPTIONAL_DOCS: Document[] = [
  { id: 4, name: "Диплом/Аттестат",             status: "pending", optional: true },
  { id: 5, name: "Медицинская справка",          status: "pending", optional: true },
  { id: 6, name: "Сертификат SAT/Transcription", status: "pending", optional: true },
];

const LANG_TABS: LangTest[] = ["IELTS", "TOEFL", "Duolingo English Test"];

/* ─────────────────────────────────────────────
   Icons
   ──────────────────────────────────────────── */
function IconInfo() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="8" cy="8" r="7" />
      <line x1="8" y1="7" x2="8" y2="11" />
      <circle cx="8" cy="5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
function IconUpload() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.5 10V3M4.5 6l3-3 3 3" /><path d="M2 12h11" />
    </svg>
  );
}
function IconCheckCircle() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke={C.blue} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7.5" cy="7.5" r="6.5" /><polyline points="4.5,7.5 6.5,9.5 11,5" />
    </svg>
  );
}
function IconClock() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke={C.grey} strokeWidth="1.5" strokeLinecap="round">
      <circle cx="7.5" cy="7.5" r="6.5" /><polyline points="7.5,4 7.5,7.5 10,9" />
    </svg>
  );
}
function IconGlobe() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={C.blue} strokeWidth="1.6" strokeLinecap="round">
      <circle cx="9" cy="9" r="8" />
      <path d="M1 9h16M9 1c-2.5 2-4 4.5-4 8s1.5 6 4 8M9 1c2.5 2 4 4.5 4 8s-1.5 6-4 8" />
    </svg>
  );
}
function IconExternalLink() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2H2a1 1 0 00-1 1v10a1 1 0 001 1h10a1 1 0 001-1V9" />
      <path d="M9 1h5v5M14 1L7 8" />
    </svg>
  );
}
function IconCloudUpload() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke={C.blue} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 24V12M12 18l6-6 6 6" />
      <path d="M10 28a7 7 0 01-1-13.93A9 9 0 0127 17a5 5 0 01-1 9.9" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Upload Modal
   ──────────────────────────────────────────── */
function UploadModal({ doc, onClose }: { doc: Document; onClose: () => void }) {
  const [dragging, setDragging] = useState(false);

  return (
    <Modal open title={`Загрузить — ${doc.name}`} subtitle="Выберите файл для загрузки" onClose={onClose} width={480}>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Drop zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); }}
          style={{
            border: `2px dashed ${dragging ? C.blue : C.lowWhite}`,
            borderRadius: 14,
            background: dragging ? C.lowOpacity : C.white,
            padding: "40px 24px",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 12,
            textAlign: "center", transition: "border-color 0.15s, background 0.15s",
            cursor: "pointer",
          }}
        >
          <IconCloudUpload />
          <div>
            <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14, color: C.black, letterSpacing: "-0.02em" }}>
              Перетащите файл сюда
            </div>
            <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", marginTop: 4 }}>
              или нажмите для выбора
            </div>
          </div>
          <input type="file" style={{ display: "none" }} />
          <button
            onClick={() => {}}
            style={{
              padding: "9px 20px", borderRadius: 30,
              border: `1px solid ${C.lowWhite}`, background: C.white,
              fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13,
              color: C.black, letterSpacing: "-0.02em", cursor: "pointer",
            }}
          >
            Выбрать файл
          </button>
        </div>

        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, color: C.grey, letterSpacing: "-0.01em", textAlign: "center" }}>
          Поддерживаемые форматы: PDF, JPG, PNG · Максимальный размер: 10 МБ
        </div>
      </div>
      <ModalFooter onCancel={onClose} onSubmit={onClose} submitLabel="Загрузить" />
    </Modal>
  );
}

/* ─────────────────────────────────────────────
   Shared helpers
   ──────────────────────────────────────────── */
function AlertBanner() {
  return (
    <div style={{ background: "rgba(251,191,36,0.12)", border: "1px solid rgba(251,191,36,0.4)", borderRadius: 14, padding: "14px 18px", marginBottom: 24, display: "flex", gap: 12, alignItems: "flex-start" }}>
      <div style={{ color: "rgb(180,120,0)", flexShrink: 0, marginTop: 1 }}><IconInfo /></div>
      <div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13, color: "rgb(140,90,0)", letterSpacing: "-0.01em" }}>All documents must be in English</div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, color: "rgb(160,110,0)", letterSpacing: "-0.01em", marginTop: 3, lineHeight: 1.5 }}>
          If your documents are in another language, please include a certified translation and upload a certificate of validity of translation in the Optional section below.
        </div>
      </div>
    </div>
  );
}

function DocRow({ doc, onUpload }: { doc: Document; onUpload: () => void }) {
  const uploaded = doc.status === "uploaded";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 0", borderBottom: `1px solid ${C.lowWhite}` }}>
      <div style={{ flexShrink: 0 }}>{uploaded ? <IconCheckCircle /> : <IconClock />}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14, color: C.black, letterSpacing: "-0.02em" }}>{doc.name}</span>
          <span style={{ color: C.grey, opacity: 0.6 }}><IconInfo /></span>
        </div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, color: C.grey, letterSpacing: "-0.01em", marginTop: 2 }}>
          {uploaded ? "Загружен" : "Не загружен"}
        </div>
      </div>
      <div style={{ flexShrink: 0 }}>
        {doc.eGov ? (
          <button
            onClick={onUpload}
            style={{ display: "flex", alignItems: "center", gap: 6, background: C.blue, color: C.white, border: "none", borderRadius: 30, padding: "9px 18px", fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13, letterSpacing: "-0.01em", cursor: "pointer", whiteSpace: "nowrap" }}
          >
            <IconUpload /> Войти через eGov
          </button>
        ) : (
          <button
            onClick={onUpload}
            style={{ display: "flex", alignItems: "center", gap: 6, background: C.white, color: C.blue, border: `1px solid ${C.lowWhite}`, borderRadius: 30, padding: "9px 18px", fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13, letterSpacing: "-0.01em", cursor: "pointer", whiteSpace: "nowrap" }}
          >
            <IconUpload /> Загрузить файл
          </button>
        )}
      </div>
    </div>
  );
}

function SectionHeading({ title, optional }: { title: string; optional?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4, marginTop: 8 }}>
      <span style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15, color: C.black, letterSpacing: "-0.02em" }}>{title}</span>
      {optional && (
        <span style={{ fontFamily: "Satoshi, sans-serif", fontSize: 11, color: C.grey, background: C.lowWhite, borderRadius: 1000, padding: "2px 10px", letterSpacing: "-0.01em" }}>
          Не обязательно
        </span>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Input helper
   ──────────────────────────────────────────── */
function Input({ placeholder, style }: { placeholder: string; style?: React.CSSProperties }) {
  return (
    <input
      type="text" placeholder={placeholder}
      style={{ width: "100%", boxSizing: "border-box", border: `1px solid ${C.lowWhite}`, borderRadius: 10, padding: "12px 16px", fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.black, letterSpacing: "-0.01em", background: C.white, outline: "none", ...style }}
    />
  );
}

/* ─────────────────────────────────────────────
   Language Test Form
   ──────────────────────────────────────────── */
function IELTSForm({ onSubmit }: { onSubmit: () => void }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em", display: "block", marginBottom: 8 }}>TRF Number</label>
          <Input placeholder="e.g., 12AB345678" />
        </div>
        <div>
          <label style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em", display: "block", marginBottom: 8 }}>Дата теста *</label>
          <Input placeholder="DD/MM/YYYY" />
        </div>
      </div>
      <div>
        <label style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em", display: "block", marginBottom: 8 }}>Общий балл (необязательно)</label>
        <Input placeholder="e.g., 7.5" />
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 11, color: C.grey, letterSpacing: "-0.01em", marginTop: 6 }}>Шкала: 0.0 – 9.0</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12 }}>
        {["Аудирование", "Чтение", "Письмо", "Говорение"].map((label) => (
          <div key={label}>
            <label style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em", display: "block", marginBottom: 8 }}>{label}</label>
            <Input placeholder="0-9" />
          </div>
        ))}
      </div>
      <button
        onClick={onSubmit}
        style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%", background: C.blue, color: C.white, border: "none", borderRadius: 12, padding: "15px", fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15, letterSpacing: "-0.02em", cursor: "pointer" }}
      >
        <IconExternalLink /> Отправить на проверку
      </button>
    </div>
  );
}

function TOEFLForm({ onSubmit }: { onSubmit: () => void }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em", display: "block", marginBottom: 8 }}>Registration Number</label>
          <Input placeholder="e.g., 0000000123" />
        </div>
        <div>
          <label style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em", display: "block", marginBottom: 8 }}>Дата теста *</label>
          <Input placeholder="DD/MM/YYYY" />
        </div>
      </div>
      <div>
        <label style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em", display: "block", marginBottom: 8 }}>Общий балл (необязательно)</label>
        <Input placeholder="e.g., 100" />
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 11, color: C.grey, letterSpacing: "-0.01em", marginTop: 6 }}>Шкала: 0 – 120</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12 }}>
        {["Чтение", "Аудирование", "Говорение", "Письмо"].map((label) => (
          <div key={label}>
            <label style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em", display: "block", marginBottom: 8 }}>{label}</label>
            <Input placeholder="0-30" />
          </div>
        ))}
      </div>
      <button
        onClick={onSubmit}
        style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%", background: C.blue, color: C.white, border: "none", borderRadius: 12, padding: "15px", fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15, letterSpacing: "-0.02em", cursor: "pointer" }}
      >
        <IconExternalLink /> Отправить на проверку
      </button>
    </div>
  );
}

function DuolingoForm({ onSubmit }: { onSubmit: () => void }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em", display: "block", marginBottom: 8 }}>Certificate ID</label>
          <Input placeholder="e.g., ABC123" />
        </div>
        <div>
          <label style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em", display: "block", marginBottom: 8 }}>Дата теста *</label>
          <Input placeholder="DD/MM/YYYY" />
        </div>
      </div>
      <div>
        <label style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.black, letterSpacing: "-0.01em", display: "block", marginBottom: 8 }}>Общий балл (необязательно)</label>
        <Input placeholder="e.g., 120" />
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 11, color: C.grey, letterSpacing: "-0.01em", marginTop: 6 }}>Шкала: 10 – 160</div>
      </div>
      <button
        onClick={onSubmit}
        style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%", background: C.blue, color: C.white, border: "none", borderRadius: 12, padding: "15px", fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15, letterSpacing: "-0.02em", cursor: "pointer" }}
      >
        <IconExternalLink /> Отправить на проверку
      </button>
    </div>
  );
}

function LanguageTestCard() {
  const [activeTest, setActiveTest] = useState<LangTest>("IELTS");
  const [submitted, setSubmitted]   = useState(false);

  return (
    <div style={{ background: C.white, border: `1px solid ${C.lowWhite}`, borderRadius: 18, overflow: "hidden", marginTop: 24 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px 16px", borderBottom: `1px solid ${C.lowWhite}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <IconGlobe />
          <div>
            <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15, color: C.black, letterSpacing: "-0.02em" }}>{activeTest}</div>
            <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, color: C.grey, letterSpacing: "-0.01em", marginTop: 2 }}>
              Отправьте результаты IELTS или Duolingo English Test для проверки.
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {LANG_TABS.map((tab) => {
            const active = tab === activeTest;
            return (
              <button key={tab} onClick={() => { setActiveTest(tab); setSubmitted(false); }}
                style={{ padding: "8px 16px", borderRadius: 30, border: active ? "none" : `1px solid ${C.lowWhite}`, background: active ? C.blue : C.white, color: active ? C.white : C.black, fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13, letterSpacing: "-0.01em", cursor: "pointer", whiteSpace: "nowrap" }}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>
      <div style={{ padding: "24px" }}>
        {submitted ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "24px 0", textAlign: "center" }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(34,197,94,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgb(21,128,61)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="4,12 9,17 20,6" />
              </svg>
            </div>
            <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15, color: C.black, letterSpacing: "-0.02em" }}>Результаты отправлены на проверку</div>
            <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em" }}>Мы уведомим вас о результатах проверки.</div>
          </div>
        ) : (
          <>
            {activeTest === "IELTS"               && <IELTSForm   onSubmit={() => setSubmitted(true)} />}
            {activeTest === "TOEFL"               && <TOEFLForm   onSubmit={() => setSubmitted(true)} />}
            {activeTest === "Duolingo English Test" && <DuolingoForm onSubmit={() => setSubmitted(true)} />}
          </>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page
   ──────────────────────────────────────────── */
export default function DocumentsPage() {
  const [uploadDoc, setUploadDoc] = useState<Document | null>(null);

  return (
    <DashboardShell title="Документы">
      <div>
        <div style={{ background: C.white, border: `1px solid ${C.lowWhite}`, borderRadius: 22, padding: "28px 32px" }}>
          <div style={{ marginBottom: 20 }}>
            <h2 style={{ fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500, fontSize: 20, color: C.black, letterSpacing: "-0.04em", margin: "0 0 4px" }}>
              Документы
            </h2>
            <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.02em", margin: 0 }}>
              Загрузите необходимые документы для подачи заявления
            </p>
          </div>

          <AlertBanner />

          <SectionHeading title="Обязательные документы" />
          {REQUIRED_DOCS.map((doc) => <DocRow key={doc.id} doc={doc} onUpload={() => setUploadDoc(doc)} />)}

          <div style={{ marginTop: 28 }}>
            <SectionHeading title="Optional Documents" optional />
            {OPTIONAL_DOCS.map((doc) => <DocRow key={doc.id} doc={doc} onUpload={() => setUploadDoc(doc)} />)}
          </div>

          <LanguageTestCard />
        </div>
      </div>

      {uploadDoc && <UploadModal doc={uploadDoc} onClose={() => setUploadDoc(null)} />}
    </DashboardShell>
  );
}
