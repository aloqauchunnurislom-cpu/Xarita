"use client";

import { useId, useState } from "react";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { account } from "@/lib/account";
import { userActions, type Profile } from "@/lib/user-store";
import { AccountFields, accountProblem, authMessage, emptyAccount, type AccountValues } from "./AccountFields";

export interface LevelOption {
  id: string;
  code: string;
  title: string;
}

const GOALS = [10, 15, 20, 30];
const AVATARS = t.auth.avatarColors.map((name, index) => ({ name, index }));

interface Props {
  levels: LevelOption[];
  /** Existing profile when editing. */
  initial?: Profile | null;
  submitLabel: string;
  onSaved: () => void;
  onCancel?: () => void;
  /** Show the "current level" choice (editing). On sign-up the welcome survey asks it instead. */
  askLevel?: boolean;
  /** Sign-up: also create a login + password account (lib/account.ts) before saving the profile. */
  withAccount?: boolean;
}

const chip =
  "block rounded-full border border-rule-2 bg-card px-4 py-2 text-sm text-ink-2 transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:font-semibold peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--focus)] hover:border-ink";

/** Create / edit the local profile: name, avatar colour, level, daily goal. */
export function ProfileForm({ levels, initial, submitLabel, onSaved, onCancel, askLevel = true, withAccount = false }: Props) {
  const uid = useId();
  const [name, setName] = useState(initial?.name ?? "");
  const [avatar, setAvatar] = useState(initial?.avatar ?? 0);
  const [levelId, setLevelId] = useState<string | null>(initial?.levelId ?? null);
  const [goal, setGoal] = useState(initial?.goalMinutes ?? 15);
  const [error, setError] = useState(false);
  const [creds, setCreds] = useState<AccountValues>(emptyAccount);
  const [accountError, setAccountError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const clean = name.trim().replace(/\s+/g, " ");
    if (clean.length < 2 || clean.length > 30) {
      setError(true);
      return;
    }
    if (withAccount) {
      const problem = accountProblem(creds);
      if (problem) return setAccountError(problem);
      setBusy(true);
      const r = await account.signUp(creds.login, creds.password);
      setBusy(false);
      if (r !== "ok") return setAccountError(authMessage(r));
    }
    userActions.saveProfile({ name: clean, avatar, levelId, goalMinutes: goal });
    onSaved();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7">
      {withAccount && (
        <div className="space-y-3">
          <AccountFields
            value={creds}
            isNew
            onChange={(v) => {
              setCreds(v);
              setAccountError(null);
            }}
          />
          {accountError && (
            <p role="alert" className="text-sm text-danger">
              {accountError}
            </p>
          )}
        </div>
      )}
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
          {[...levels.map((l) => ({ id: l.id as string | null, label: l.code, title: l.title })), { id: null, label: t.auth.levelUnknown, title: "" }].map(
            (l) => (
              <label key={l.id ?? "unknown"} className="cursor-pointer" title={l.title || undefined}>
                <input
                  type="radio"
                  name={`${uid}-level`}
                  checked={levelId === l.id}
                  onChange={() => setLevelId(l.id)}
                  className="peer sr-only"
                />
                <span className={chip}>
                  {l.label}
                  {l.title && <span className="sr-only"> — {l.title}</span>}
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
          disabled={busy}
          className="rounded-full bg-ink px-6 py-3 font-semibold text-paper transition-opacity hover:opacity-85 disabled:opacity-60"
        >
          {busy ? t.account2.busy : submitLabel}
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
