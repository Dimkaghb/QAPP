"use client";

import { useEffect } from "react";
import { C } from "./shell";

/* ─────────────────────────────────────────────
   Base Modal
   ──────────────────────────────────────────── */
export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  width = 560,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  width?: number;
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", handler); };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(31,31,31,0.45)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: C.white, borderRadius: 22,
          width: "100%", maxWidth: width,
          maxHeight: "90vh", display: "flex", flexDirection: "column",
          boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
        }}
      >
        {/* Header */}
        <div style={{
          display: "flex", alignItems: "flex-start", justifyContent: "space-between",
          padding: "24px 28px 20px", borderBottom: `1px solid ${C.lowWhite}`,
          flexShrink: 0,
        }}>
          <div>
            <div style={{ fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500, fontSize: 18, color: C.black, letterSpacing: "-0.04em" }}>
              {title}
            </div>
            {subtitle && (
              <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", marginTop: 4 }}>
                {subtitle}
              </div>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              width: 32, height: 32, borderRadius: "50%", border: `1px solid ${C.lowWhite}`,
              background: C.white, cursor: "pointer", display: "flex", alignItems: "center",
              justifyContent: "center", color: C.grey, flexShrink: 0, marginLeft: 16,
              fontSize: 18, lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        {/* Body (scrollable) */}
        <div style={{ overflowY: "auto", padding: "24px 28px", flex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Form helpers (used across modals)
   ──────────────────────────────────────────── */
export function FormField({
  label, required, children,
}: {
  label: string; required?: boolean; children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
      <label style={{
        fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13, color: C.black, letterSpacing: "-0.01em",
      }}>
        {label}{required && <span style={{ color: C.blue, marginLeft: 2 }}>*</span>}
      </label>
      {children}
    </div>
  );
}

export function TextInput({
  placeholder, value, onChange, type = "text",
}: {
  placeholder?: string; value?: string; onChange?: (v: string) => void; type?: string;
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      style={{
        width: "100%", boxSizing: "border-box",
        border: `1px solid ${C.lowWhite}`, borderRadius: 10,
        padding: "11px 14px",
        fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.black,
        letterSpacing: "-0.01em", background: C.white, outline: "none",
      }}
    />
  );
}

export function TextArea({ placeholder, rows = 3, value, onChange }: {
  placeholder?: string; rows?: number; value?: string; onChange?: (v: string) => void;
}) {
  return (
    <textarea
      placeholder={placeholder}
      rows={rows}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      style={{
        width: "100%", boxSizing: "border-box",
        border: `1px solid ${C.lowWhite}`, borderRadius: 10,
        padding: "11px 14px", resize: "vertical",
        fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.black,
        letterSpacing: "-0.01em", background: C.white, outline: "none",
      }}
    />
  );
}

export function SelectInput({ options, value, onChange }: {
  options: { label: string; value: string }[];
  value?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <div style={{ position: "relative" }}>
      <select
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        style={{
          width: "100%", appearance: "none", WebkitAppearance: "none",
          border: `1px solid ${C.lowWhite}`, borderRadius: 10,
          padding: "11px 36px 11px 14px",
          fontFamily: "Satoshi, sans-serif", fontSize: 14, color: C.black,
          letterSpacing: "-0.01em", background: C.white, outline: "none", cursor: "pointer",
        }}
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke={C.grey} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
        style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
        <polyline points="2,4 6,8 10,4" />
      </svg>
    </div>
  );
}

export function ModalFooter({ onCancel, onSubmit, submitLabel = "Сохранить" }: {
  onCancel: () => void;
  onSubmit: () => void;
  submitLabel?: string;
}) {
  return (
    <div style={{
      display: "flex", justifyContent: "flex-end", gap: 10,
      paddingTop: 20, borderTop: `1px solid ${C.lowWhite}`, marginTop: 20,
    }}>
      <button
        onClick={onCancel}
        style={{
          padding: "10px 20px", borderRadius: 30,
          border: `1px solid ${C.lowWhite}`, background: C.white,
          fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14,
          color: C.black, letterSpacing: "-0.02em", cursor: "pointer",
        }}
      >
        Отмена
      </button>
      <button
        onClick={onSubmit}
        style={{
          padding: "10px 24px", borderRadius: 30,
          border: "none", background: C.blue,
          fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 14,
          color: C.white, letterSpacing: "-0.02em", cursor: "pointer",
        }}
      >
        {submitLabel}
      </button>
    </div>
  );
}
