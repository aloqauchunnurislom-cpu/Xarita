"use client";

import { useId, useState } from "react";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { userActions, type Profile } from "@/lib/user-store";
import type { ProfileLevelOption } from "@/map/route";

const GOALS = [10, 15, 20, 30];
const AVATARS = t.auth.avatarColors.map((name, index) => ({ name, index }));

interface Props {
  /** Levels to pick from (one per start line of the main map, src/map/route.ts); only used with `askLevel`. */
  levels?: ProfileLevelOption[];
  /** Existing profile when editing. */
  initial?: Profile | null;
  submitLabel: string;
  onSaved: () => void;
  onCancel?: () => void;
  /** Show the "current level" choice (editing). On sign-up the welcome survey asks it instead. */
  askLevel?: boolean;
}

const chip =
  "block rounded-full border border-rule-2 bg-card px-4 py-2 text-sm text-ink-2 transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:font-semibold peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--focus)] hover:border-ink";

/** Create / edit the local profile: name, avatar colour, level, daily goal. */
export function ProfileForm({ levels = [], initial, submitLabel, onSaved, onCancel, askLevel = true }: Props) {
  const uid = useId();
  const [name, setName] = useState(initial?.name ?? "");
  const [avatar, setAvatar] = useState(initial?.avatar ?? 0);
  const [levelId, setLevelId] = useState<string | null>(initial?.levelId ?? null);
  const [goal, setGoal] = useState(initial?.goalMinutes ?? 15);
  const [error, setError] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const clean = name.trim().replace(/\s+/g, " ");
    if (clean.length < 2 || clean.length > 30) {
      setError(true);
      return;
    }
    userActions.saveProfile({ name: clean, avatar, levelId, goalMinutes: goal });
    onSaved();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7">
      <div>
        <label htmlFor={`${uid}-name`} className="block text-sm font-semibold text-ink">
          {t.auth.nameLabel}
        </label>
        <input
          id={`${uid}-name`}
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError(false);
          }}
          placeholder={t.auth.namePlaceholder}
          autoComplete="given-name"
          maxLength={30}
          aria-invalid={error}
          aria-describedby={error ? `${uid}-name-error` : undefined}
          className={`mt-2 w-full rounded-xl border bg-card px-4 py-3 text-ink placeholder:text-ink-3 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] ${
            error ? "border-danger" : "border-rule-2"
          }`}
        />
        {error && (
          <p id={`${uid}-name-error`} role="alert" className="mt-2 text-sm text-danger">
            {t.auth.nameError}
          </p>
        )}
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-ink">{t.auth.avatarLabel}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {AVATARS.map((a) => {
            const c = lineColor(a.index);
            return (
              <label key={a.index} className="cursor-pointer">
                <input
                  type="radio"
                  name={`${uid}-avatar`}
                  value={a.index}
                  checked={avatar === a.index}
                  onChange={() => setAvatar(a.index)}
                  className="peer sr-only"
                />
                <span className="flex items-center gap-2 rounded-full border border-rule-2 bg-card py-1 pl-1 pr-3 text-sm text-ink-2 transition-colors hover:border-ink peer-checked:border-ink peer-checked:font-semibold peer-checked:text-ink peer-checked:ring-2 peer-checked:ring-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--focus)]">
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold uppercase"
                    style={{ background: c.base, color: c.fg }}
                  >
                    {name.trim().charAt(0) || "?"}
                  </span>
                  {a.name}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {askLevel && (
      <fieldset>
        <legend className="text-sm font-semibold text-ink">{t.auth.levelLabel}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            ...levels.map((l) => ({ id: l.id as string | null, label: l.code, title: l.title, line: l.lineIndex as number | null })),
            { id: null, label: t.auth.levelUnknown, title: "", line: null },
          ].map(
            (l) => (
              <label key={l.id ?? "unknown"} className="cursor-pointer" title={l.title || undefined}>
                <input
                  type="radio"
                  name={`${uid}-level`}
                  checked={levelId === l.id}
                  onChange={() => setLevelId(l.id)}
                  className="peer sr-only"
                />
                <span className={`${chip} inline-flex items-center gap-2`}>
                  {l.line !== null && (
                    <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: lineColor(l.line).base }} />
                  )}
                  <span>
                    <span className="font-semibold">{l.label}</span>
                    {l.title && l.title !== l.label && <span> · {l.title}</span>}
                  </span>
                </span>
              </label>
            ),
          )}
        </div>
      </fieldset>
      )}

      <fieldset>
        <legend className="text-sm font-semibold text-ink">{t.auth.goalLabel}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {GOALS.map((g) => (
            <label key={g} className="cursor-pointer">
              <input
                type="radio"
                name={`${uid}-goal`}
                checked={goal === g}
                onChange={() => setGoal(g)}
                className="peer sr-only"
              />
              <span className={chip}>{t.auth.goalOption(g)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-wrap gap-3 pt-1">
        <button
          type="submit"
          className="rounded-full bg-ink px-6 py-3 font-semibold text-paper transition-opacity hover:opacity-85"
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-rule-2 px-6 py-3 font-semibold text-ink transition-colors hover:border-ink"
          >
            {t.auth.cancel}
          </button>
        )}
      </div>
    </form>
  );
}
