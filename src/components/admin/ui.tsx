"use client";

import { useEffect, useId } from "react";
import { t } from "@/i18n";

/* Shared building blocks of the admin panel: plain, dense, token colours only, no decorative motion. */

export const panel = "rounded-2xl border border-rule bg-card";
export const btn =
  "inline-flex items-center gap-1.5 rounded-full border border-rule-2 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-45";
export const btnPrimary =
  "inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-45";
export const btnDanger = "rounded-full bg-danger px-4 py-2 text-sm font-semibold text-paper transition-opacity hover:opacity-85";
const input = "mt-1 w-full rounded-xl border border-rule-2 bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-3 focus:border-ink";

export function PageTitle({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-extrabold tracking-tight text-ink">{children}</h1>
      {aside}
    </div>
  );
}

export function Section({ title, children, aside }: { title: string; children: React.ReactNode; aside?: React.ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={`${panel} p-5`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 id={id} className="font-bold text-ink">
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
  placeholder?: string;
  mono?: boolean;
  maxLength?: number;
  lang?: string;
}

export function Field({ label, value, onChange, hint, placeholder, mono, maxLength = 500, lang }: FieldProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        value={value}
        lang={lang}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`${input} ${mono ? "font-mono" : ""}`}
        aria-describedby={hint ? `${id}-hint` : undefined}
      />
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-ink-3">
          {hint}
        </p>
      )}
    </div>
  );
}

export function Area({ label, value, onChange, rows = 4, hint, maxLength = 20000, lang, placeholder }: FieldProps & { rows?: number }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        rows={rows}
        lang={lang}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`${input} resize-y leading-relaxed`}
      />
      {hint && <p className="mt-1 text-xs text-ink-3">{hint}</p>}
    </div>
  );
}

export function Select<T extends string>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: Record<T, string> }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value as T)} className={input}>
        {(Object.keys(options) as T[]).map((k) => (
          <option key={k} value={k}>
            {options[k]}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Up / down / remove buttons for one item of an editable list. */
export function ItemTools({ index, count, onMove, onRemove, label }: { index: number; count: number; onMove: (to: number) => void; onRemove: () => void; label: string }) {
  const small = "h-8 w-8 rounded-full border border-rule-2 text-sm text-ink-2 transition-colors hover:border-ink hover:text-ink disabled:opacity-30";
  return (
    <div className="flex shrink-0 gap-1">
      <button type="button" className={small} disabled={index === 0} onClick={() => onMove(index - 1)} aria-label={`${t.admin.up}: ${label}`} title={t.admin.up}>
        ↑
      </button>
      <button type="button" className={small} disabled={index === count - 1} onClick={() => onMove(index + 1)} aria-label={`${t.admin.down}: ${label}`} title={t.admin.down}>
        ↓
      </button>
      <button type="button" className={`${small} hover:border-danger hover:text-danger`} onClick={onRemove} aria-label={`${t.admin.remove}: ${label}`} title={t.admin.remove}>
        ×
      </button>
    </div>
  );
}

export function move<T>(arr: T[], from: number, to: number): T[] {
  if (to < 0 || to >= arr.length) return arr;
  const next = [...arr];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

/** A list of plain strings (one input per line). */
export function StringList({ label, items, onChange, lang }: { label: string; items: string[]; onChange: (v: string[]) => void; lang?: string }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink">{label}</legend>
      <ol className="mt-1 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="tabular w-5 shrink-0 text-right text-xs text-ink-3">{i + 1}</span>
            <input
              value={item}
              lang={lang}
              maxLength={2000}
              aria-label={`${label} ${i + 1}`}
              onChange={(e) => onChange(items.map((x, j) => (j === i ? e.target.value : x)))}
              className="w-full rounded-xl border border-rule-2 bg-paper px-3 py-2 text-sm text-ink focus:border-ink"
            />
            <ItemTools index={i} count={items.length} label={item || String(i + 1)} onMove={(to) => onChange(move(items, i, to))} onRemove={() => onChange(items.filter((_, j) => j !== i))} />
          </li>
        ))}
      </ol>
      <button type="button" onClick={() => onChange([...items, ""])} className={`${btn} mt-2`}>
        + {t.admin.add}
      </button>
    </fieldset>
  );
}

/** Sticky bar of a local editor: save / discard, status, and the validation problems. */
export function SaveBar({ dirty, saving, errors, note, onSave, onDiscard }: { dirty: boolean; saving: boolean; errors: string[]; note: { ok: boolean; text: string } | null; onSave: () => void; onDiscard: () => void }) {
  // Ctrl/Cmd+S saves; leaving with unsaved changes asks first.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (dirty && !saving && errors.length === 0) onSave();
      }
    };
    const onLeave = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("beforeunload", onLeave);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("beforeunload", onLeave);
    };
  }, [dirty, saving, errors.length, onSave]);

  return (
    <div className="sticky top-0 z-10 -mx-4 mb-5 border-b border-rule bg-paper/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={onSave} disabled={!dirty || saving || errors.length > 0} className={btnPrimary}>
          {saving ? t.admin.saving : t.admin.save}
        </button>
        <button type="button" onClick={onDiscard} disabled={!dirty || saving} className={btn}>
          {t.admin.discard}
        </button>
        <p role="status" className={`text-sm ${note ? (note.ok ? "text-ok" : "text-danger") : "text-ink-3"}`}>
          {note?.text ?? (dirty ? t.admin.unsaved : "")}
        </p>
      </div>
      {errors.length > 0 && (
        <details className="mt-2 text-sm" open={errors.length <= 3}>
          <summary className="cursor-pointer font-semibold text-danger">{t.admin.errorsTitle(errors.length)}</summary>
          <ul className="mt-1 max-h-40 list-disc space-y-0.5 overflow-auto pl-5 text-danger">
            {errors.slice(0, 50).map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

/** Shown instead of a local editor when it cannot write files (production / dev:lan). */
export function LocalOnly() {
  return (
    <div className={`${panel} max-w-2xl p-6`}>
      <h2 className="font-bold text-ink">{t.admin.localOnlyTitle}</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-2">{t.admin.localOnlyText}</p>
    </div>
  );
}

/** "21-noyabr 2026" — own format: browsers' uz-UZ locale data is incomplete. */
export function fmtDate(iso: string | null | undefined, withTime = false): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  const day = `${d.getDate()}-${t.profile.months[d.getMonth()]} ${d.getFullYear()}`;
  return withTime ? `${day}, ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}` : day;
}

/** ISO weekdays → "har kuni" / "Du Se Ch". */
export const fmtDays = (days: number[]) => (days.length === 7 ? t.reminders.everyDay.toLowerCase() : days.map((d) => t.reminders.dayShort[d - 1]).join(" "));

export function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <li className="grid grid-cols-[minmax(0,9rem)_1fr_2.5rem] items-center gap-3 text-sm">
      <span className="truncate text-ink-2" title={label}>
        {label}
      </span>
      <span className="h-2.5 overflow-hidden rounded-full bg-card-2">
        <span className="block h-full rounded-full bg-ink" style={{ width: `${pct}%` }} />
      </span>
      <span className="tabular text-right font-semibold text-ink">{value}</span>
    </li>
  );
}
