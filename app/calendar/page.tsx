"use client";

import { useState, useMemo } from "react";
import { DashboardShell, C } from "../components/shell";

/* ─────────────────────────────────────────────
   Constants
   ──────────────────────────────────────────── */
const MONTHS_RU = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];
const DAYS_RU = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

/* ─────────────────────────────────────────────
   Event types & demo data
   ──────────────────────────────────────────── */
type EventType = "deadline" | "interview" | "decision";

type CalEvent = {
  id: number;
  date: string;        // "YYYY-MM-DD"
  title: string;
  subtitle: string;
  type: EventType;
};

const EVENT_STYLE: Record<EventType, { color: string; bg: string; label: string; icon: React.ReactNode }> = {
  deadline:  { color: C.blue,                bg: C.lowOpacity,            label: "Важные сроки",    icon: <IconCalBlue /> },
  interview: { color: "rgb(234, 179, 8)",     bg: "rgba(234,179,8,0.10)", label: "Собеседования",   icon: <IconInterviewYellow /> },
  decision:  { color: "rgb(34, 197, 94)",     bg: "rgba(34,197,94,0.10)", label: "Результаты",      icon: <IconCheckGreen /> },
};

const EVENTS: CalEvent[] = [
  { id: 1, date: "2026-04-10", title: "Дедлайн KIMEP",        subtitle: "Подача документов",         type: "deadline" },
  { id: 2, date: "2026-04-15", title: "Собеседование NU",      subtitle: "Online, 14:00",             type: "interview" },
  { id: 3, date: "2026-04-20", title: "Дедлайн КБТУ",         subtitle: "Подача заявки",             type: "deadline" },
  { id: 4, date: "2026-04-25", title: "Результат KIMEP",       subtitle: "Решение о поступлении",     type: "decision" },
  { id: 5, date: "2026-05-05", title: "Дедлайн Нархоз",       subtitle: "Подача документов",         type: "deadline" },
  { id: 6, date: "2026-05-12", title: "Собеседование МУИТ",   subtitle: "Офис, 10:00",               type: "interview" },
];

/* ─────────────────────────────────────────────
   Icons
   ──────────────────────────────────────────── */
function IconChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="10,4 6,8 10,12" />
    </svg>
  );
}
function IconChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6,4 10,8 6,12" />
    </svg>
  );
}
function IconCalBlue() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={C.blue} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="2.5" width="16" height="14" rx="2" />
      <line x1="1" y1="7" x2="17" y2="7" />
      <line x1="5" y1="1" x2="5" y2="4" />
      <line x1="13" y1="1" x2="13" y2="4" />
    </svg>
  );
}
function IconInterviewYellow() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="rgb(234,179,8)" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="9" cy="9" r="7.5" />
      <polyline points="9,5 9,9 12,11" />
    </svg>
  );
}
function IconCheckGreen() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="rgb(34,197,94)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="9" r="7.5" />
      <polyline points="5,9 7.5,11.5 13,6" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Calendar helpers
   ──────────────────────────────────────────── */
function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

/** Returns Monday-based day index (0=Mon … 6=Sun) for the 1st of the month */
function getStartOffset(year: number, month: number) {
  const day = new Date(year, month, 1).getDay(); // 0=Sun
  return (day + 6) % 7;
}

function toDateStr(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/* ─────────────────────────────────────────────
   Dot indicator inside a cell
   ──────────────────────────────────────────── */
function EventDot({ type }: { type: EventType }) {
  return (
    <span style={{
      width: 6, height: 6, borderRadius: "50%",
      background: EVENT_STYLE[type].color,
      display: "inline-block", flexShrink: 0,
    }} />
  );
}

/* ─────────────────────────────────────────────
   Upcoming event row
   ──────────────────────────────────────────── */
function UpcomingRow({ ev }: { ev: CalEvent }) {
  const s = EVENT_STYLE[ev.type];
  const [, m, d] = ev.date.split("-");
  const label = `${parseInt(d)} ${MONTHS_RU[parseInt(m) - 1].slice(0, 3).toLowerCase()}.`;
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: s.bg, flexShrink: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        {s.icon}
      </div>
      <div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13, color: C.black, letterSpacing: "-0.02em" }}>
          {ev.title}
        </div>
        <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, color: C.grey, letterSpacing: "-0.01em", marginTop: 1 }}>
          {label} · {ev.subtitle}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page
   ──────────────────────────────────────────── */
const TODAY = new Date("2026-04-06"); // pinned per system date

export default function CalendarPage() {
  const [year,  setYear]  = useState(TODAY.getFullYear());
  const [month, setMonth] = useState(TODAY.getMonth());
  const [selected, setSelected] = useState<string | null>(null);

  const todayStr = toDateStr(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate());

  function prevMonth() {
    if (month === 0) { setYear(y => y - 1); setMonth(11); }
    else setMonth(m => m - 1);
  }
  function nextMonth() {
    if (month === 11) { setYear(y => y + 1); setMonth(0); }
    else setMonth(m => m + 1);
  }
  function goToday() { setYear(TODAY.getFullYear()); setMonth(TODAY.getMonth()); }

  const daysInMonth = getDaysInMonth(year, month);
  const startOffset = getStartOffset(year, month);

  // Build flat cell array: nulls for offset, then 1…daysInMonth
  const cells: (number | null)[] = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  // Pad to complete last row
  while (cells.length % 7 !== 0) cells.push(null);

  // Events indexed by date string
  const eventsByDate = useMemo(() => {
    const map: Record<string, CalEvent[]> = {};
    for (const ev of EVENTS) {
      (map[ev.date] ??= []).push(ev);
    }
    return map;
  }, []);

  // Upcoming: events from today onward, sorted, next 5
  const upcoming = useMemo(() => {
    return EVENTS
      .filter((ev) => ev.date >= todayStr)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 5);
  }, [todayStr]);

  // Selected day events
  const selectedEvents = selected ? (eventsByDate[selected] ?? []) : [];

  return (
    <DashboardShell title="Календарь" subtitle="Просмотр запланированных собеседований и важных сроков">
      <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>

        {/* ── Calendar card ── */}
        <div style={{
          flex: 1, background: C.white,
          border: `1px solid ${C.lowWhite}`, borderRadius: 22,
          padding: "24px 28px", minWidth: 0,
        }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <h2 style={{
              fontFamily: "var(--font-dm-sans), DM Sans, sans-serif", fontWeight: 500,
              fontSize: 22, color: C.black, letterSpacing: "-0.04em", margin: 0,
            }}>
              {MONTHS_RU[month]} {year}
            </h2>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <button onClick={prevMonth} style={{ width: 32, height: 32, borderRadius: 8, border: `1px solid ${C.lowWhite}`, background: C.white, cursor: "pointer", color: C.grey, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IconChevronLeft />
              </button>
              <button onClick={goToday} style={{ padding: "6px 14px", borderRadius: 20, border: `1px solid ${C.lowWhite}`, background: C.white, cursor: "pointer", fontFamily: "Satoshi, sans-serif", fontSize: 13, fontWeight: 500, color: C.blue, letterSpacing: "-0.01em" }}>
                Сегодня
              </button>
              <button onClick={nextMonth} style={{ width: 32, height: 32, borderRadius: 8, border: `1px solid ${C.lowWhite}`, background: C.white, cursor: "pointer", color: C.grey, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IconChevronRight />
              </button>
            </div>
          </div>

          {/* Day headers */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: 4 }}>
            {DAYS_RU.map((d) => (
              <div key={d} style={{ textAlign: "center", fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", paddingBottom: 10 }}>
                {d}
              </div>
            ))}
          </div>

          {/* Cells */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "2px 0" }}>
            {cells.map((day, i) => {
              if (day === null) return <div key={i} style={{ height: 80 }} />;

              const dateStr  = toDateStr(year, month, day);
              const isToday  = dateStr === todayStr;
              const isSel    = dateStr === selected;
              const dayEvents = eventsByDate[dateStr] ?? [];
              const isWeekend = ((startOffset + day - 1) % 7) >= 5; // Сб/Вс

              return (
                <div
                  key={i}
                  onClick={() => setSelected(isSel ? null : dateStr)}
                  style={{
                    height: 80, padding: "8px 10px",
                    border: isToday  ? `2px solid ${C.blue}`
                           : isSel   ? `2px solid ${C.lightBlue}`
                           : `1px solid ${C.lowWhite}`,
                    borderRadius: 12,
                    margin: "2px",
                    cursor: "pointer",
                    background: isSel ? C.lowOpacity : C.white,
                    display: "flex", flexDirection: "column", gap: 4,
                  }}
                >
                  <span style={{
                    fontFamily: "Satoshi, sans-serif", fontSize: 14, fontWeight: 500,
                    color: isToday ? C.blue : isWeekend ? C.lightBlue : C.black,
                    letterSpacing: "-0.02em",
                  }}>
                    {day}
                  </span>
                  {/* Event dots */}
                  <div style={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
                    {dayEvents.slice(0, 3).map((ev) => (
                      <EventDot key={ev.id} type={ev.type} />
                    ))}
                  </div>
                  {/* Event label (first only) */}
                  {dayEvents[0] && (
                    <span style={{
                      fontFamily: "Satoshi, sans-serif", fontSize: 10,
                      color: EVENT_STYLE[dayEvents[0].type].color,
                      letterSpacing: "-0.01em",
                      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                      background: EVENT_STYLE[dayEvents[0].type].bg,
                      borderRadius: 4, padding: "1px 5px",
                    }}>
                      {dayEvents[0].title}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Right panel ── */}
        <div style={{ width: 300, flexShrink: 0, display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Selected day detail */}
          {selected && selectedEvents.length > 0 && (
            <div style={{ background: C.white, border: `1px solid ${C.lowWhite}`, borderRadius: 22, padding: "20px 22px" }}>
              <h3 style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 15, color: C.black, letterSpacing: "-0.02em", margin: "0 0 16px" }}>
                {(() => { const [, m, d] = selected.split("-"); return `${parseInt(d)} ${MONTHS_RU[parseInt(m) - 1]}`; })()}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {selectedEvents.map((ev) => <UpcomingRow key={ev.id} ev={ev} />)}
              </div>
            </div>
          )}

          {/* Upcoming events */}
          <div style={{ background: C.white, border: `1px solid ${C.lowWhite}`, borderRadius: 22, padding: "20px 22px" }}>
            <h3 style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 16, color: C.black, letterSpacing: "-0.03em", margin: "0 0 16px" }}>
              Предстоящие события
            </h3>
            {upcoming.length === 0 ? (
              <p style={{ fontFamily: "Satoshi, sans-serif", fontSize: 13, color: C.grey, letterSpacing: "-0.01em", margin: 0, textAlign: "center", padding: "16px 0" }}>
                Нет предстоящих событий
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {upcoming.map((ev) => <UpcomingRow key={ev.id} ev={ev} />)}
              </div>
            )}
          </div>

          {/* Legend */}
          <div style={{ background: C.white, border: `1px solid ${C.lowWhite}`, borderRadius: 22, padding: "20px 22px" }}>
            <h3 style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 16, color: C.black, letterSpacing: "-0.03em", margin: "0 0 16px" }}>
              Легенда
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {(Object.entries(EVENT_STYLE) as [EventType, typeof EVENT_STYLE[EventType]][]).map(([, s]) => (
                <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {s.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: "Satoshi, sans-serif", fontWeight: 500, fontSize: 13, color: C.black, letterSpacing: "-0.02em" }}>
                      {s.label}
                    </div>
                    <div style={{ fontFamily: "Satoshi, sans-serif", fontSize: 12, color: C.grey, letterSpacing: "-0.01em", marginTop: 1 }}>
                      {s.label === "Важные сроки"  && "Сроки подачи заявок и документов"}
                      {s.label === "Собеседования" && "Запланированные интервью"}
                      {s.label === "Результаты"    && "Решения о поступлении"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
