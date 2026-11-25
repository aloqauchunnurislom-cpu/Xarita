"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { t } from "@/i18n";
import { adminApi, type Audience, type LogEntry } from "@/lib/admin-api";
import { Area, PageTitle, Section, btn, btnPrimary, fmtDate } from "./ui";

const A = t.admin;
const MAX = 3500; // Telegram allows 4096; leave room for the bot's footer

/** Admin → Bot: broadcast an announcement (count first, then confirm) and the send log. */
export function BotView() {
  const [text, setText] = useState("");
  const [audience, setAudience] = useState<Audience>("enabled");
  const [count, setCount] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [log, setLog] = useState<LogEntry[] | null>(null);
  const [logErr, setLogErr] = useState(false);
  const name = useId();

  const loadLog = useCallback(async () => {
    setLogErr(false);
    try {
      setLog((await adminApi.log()).entries);
    } catch {
      setLogErr(true);
    }
  }, []);
  useEffect(() => {
    void loadLog();
  }, [loadLog]);

  // any change invalidates the counted audience: count again before sending
  useEffect(() => setCount(null), [text, audience]);

  async function run(dryRun: boolean) {
    setBusy(true);
    setNote(null);
    try {
      const r = await adminApi.broadcast(text.trim(), audience, dryRun);
      if (dryRun) setCount(r.recipients);
      else {
        setNote({ ok: true, text: A.sent(r.recipients) });
        setText("");
        void loadLog();
      }
    } catch {
      setNote({ ok: false, text: A.loadError });
    }
    setBusy(false);
  }

  const empty = !text.trim();

  return (
    <>
      <PageTitle>{A.botTitle}</PageTitle>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <Section title={A.broadcastTitle}>
          <p className="-mt-2 mb-4 text-sm text-ink-3">{A.broadcastText}</p>
          <Area label={A.broadcastTitle} value={text} rows={6} maxLength={MAX} placeholder={A.broadcastPlaceholder} onChange={setText} hint={A.chars(text.length, MAX)} />
          <fieldset className="mt-4">
            <legend className="text-sm font-semibold text-ink">{A.audience}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {(Object.keys(A.audienceOpts) as Audience[]).map((k) => (
                <label key={k} className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)] ${audience === k ? "border-ink bg-ink text-paper" : "border-rule-2 text-ink-2"}`}>
                  <input type="radio" name={name} value={k} checked={audience === k} onChange={() => setAudience(k)} className="sr-only" />
                  {A.audienceOpts[k]}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" className={btn} disabled={empty || busy} onClick={() => void run(true)}>
              {A.count}
            </button>
            {count !== null && (
              <button type="button" className={btnPrimary} disabled={empty || busy || count === 0} onClick={() => void run(false)}>
                {A.sendTo(count)}
              </button>
            )}
          </div>
          <p role="status" className={`mt-2 min-h-5 text-sm ${note?.ok ? "text-ok" : "text-danger"}`}>
            {note?.text}
          </p>
        </Section>

        <Section title={A.previewTitle}>
          <div className="rounded-2xl bg-card-2 p-4">
            <div className="max-w-full whitespace-pre-wrap break-words rounded-2xl rounded-bl-md bg-card px-4 py-3 text-sm text-ink shadow-[var(--shadow-1)]">
              {text.trim() || <span className="text-ink-3">{A.broadcastPlaceholder}</span>}
            </div>
          </div>
        </Section>
      </div>

      <div className="mt-5">
        <Section
          title={A.logTitle}
          aside={
            <button type="button" className={btn} onClick={() => void loadLog()}>
              {A.retry}
            </button>
          }
        >
          {logErr ? (
            <p className="text-sm text-danger">{A.loadError}</p>
          ) : !log ? (
            <p className="text-sm text-ink-3">{A.loading}</p>
          ) : log.length === 0 ? (
            <p className="text-sm text-ink-3">{A.logEmpty}</p>
          ) : (
            <ul className="divide-y divide-rule text-sm">
              {log.map((e, i) => (
                <li key={i} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-2">
                  <span className="tabular w-full text-ink-3 sm:w-44 sm:shrink-0">{fmtDate(e.at, true)}</span>
                  <span className="w-20 shrink-0 font-semibold text-ink">{A.logKinds[e.kind] ?? e.kind}</span>
                  <span className="min-w-0 flex-1 truncate text-ink-2">{e.chatName}</span>
                  <span className={e.ok ? "text-ok" : "text-danger"}>{e.ok ? "✓" : `✗ ${e.error ?? ""}`}</span>
                </li>
              ))}
            </ul>
          )}
        </Section>
      </div>
    </>
  );
}
