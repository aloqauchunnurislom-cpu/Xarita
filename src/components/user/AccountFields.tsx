"use client";

import { useId } from "react";
import { t } from "@/i18n";
import { LOGIN_RE, PASSWORD_MIN, cleanLogin, type AuthResult } from "@/lib/account";

export interface AccountValues {
  login: string;
  password: string;
  repeat: string;
}

export const emptyAccount: AccountValues = { login: "", password: "", repeat: "" };

/** Checks the fields before asking the server; returns the message to show, or null. */
export function accountProblem(v: AccountValues, repeat = true): string | null {
  if (!LOGIN_RE.test(cleanLogin(v.login))) return t.account2.loginRule;
  if (v.password.length < PASSWORD_MIN) return t.account2.passwordRule;
  if (repeat && v.password !== v.repeat) return t.account2.repeatWrong;
  return null;
}

export const authMessage = (r: AuthResult): string =>
  r === "taken" ? t.account2.taken : r === "wrong" ? t.account2.wrong : r === "limited" ? t.account2.limited : r === "invalid" ? t.account2.loginRule : t.account2.error;

const input =
  "mt-2 w-full rounded-xl border border-rule-2 bg-card px-4 py-3 text-ink placeholder:text-ink-3 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]";

/** Login + password (+ repeat for new accounts). Controlled: the parent form owns the values and the submit. */
export function AccountFields({ value, onChange, isNew }: { value: AccountValues; onChange: (v: AccountValues) => void; isNew: boolean }) {
  const uid = useId();
  const set = (k: keyof AccountValues) => (e: React.ChangeEvent<HTMLInputElement>) => onChange({ ...value, [k]: e.target.value });
  return (
    <div className="space-y-5">
      <div>
        <label htmlFor={`${uid}-login`} className="block text-sm font-semibold text-ink">
          {t.account2.login}
        </label>
        <input
          id={`${uid}-login`}
          value={value.login}
          onChange={set("login")}
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={32}
          placeholder={t.account2.loginPlaceholder}
          aria-describedby={isNew ? `${uid}-login-hint` : undefined}
          className={input}
        />
        {isNew && (
          <p id={`${uid}-login-hint`} className="mt-1.5 text-xs text-ink-3">
            {t.account2.loginHint}
          </p>
        )}
      </div>
      <div>
        <label htmlFor={`${uid}-password`} className="block text-sm font-semibold text-ink">
          {t.account2.password}
        </label>
        <input
          id={`${uid}-password`}
          type="password"
          value={value.password}
          onChange={set("password")}
          autoComplete={isNew ? "new-password" : "current-password"}
          maxLength={200}
          className={input}
        />
        {isNew && <p className="mt-1.5 text-xs text-ink-3">{t.account2.passwordHint}</p>}
      </div>
      {isNew && (
        <div>
          <label htmlFor={`${uid}-repeat`} className="block text-sm font-semibold text-ink">
            {t.account2.repeat}
          </label>
          <input id={`${uid}-repeat`} type="password" value={value.repeat} onChange={set("repeat")} autoComplete="new-password" maxLength={200} className={input} />
        </div>
      )}
    </div>
  );
}
