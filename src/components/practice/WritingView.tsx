"use client";

import { useMemo, useState } from "react";
import { MemberGate } from "@/components/user/MemberGate";
import type { WritingGenre, WritingSample } from "@/content/practice/types";
import { t } from "@/i18n";
import { Chips, LevelChips, chip, levelIndex, usePracticeLevel } from "./ui";

const label = "text-xs font-semibold uppercase tracking-[0.12em] text-ink-3";
const countWords = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

/**
 * Writing samples (user request 2026-12-02): the list of tasks is open to everyone; a sample with its translation,
 * phrases, checklist and a "write your own" box opens with a profile. Nothing is saved or sent.
 */
export function WritingView({ samples, lang }: { samples: WritingSample[]; lang: string }) {
  const [level, setLevel] = usePracticeLevel();
  const [genre, setGenre] = useState<WritingGenre | "all">("all");
  const [open, setOpen] = useState<string | null>(null);
  const ofLevel = useMemo(() => samples.filter((s) => s.level === level), [samples, level]);
  const genres = [...new Set(ofLevel.map((s) => s.genre))];
  const shown = ofLevel.filter((s) => genre === "all" || s.genre === genre);

  return (
    <div>
      <div className="flex flex-col gap-3">
        <LevelChips
          value={level}
          onChange={(l) => {
            setLevel(l);
            setGenre("all");
            setOpen(null);
          }}
        />
        <Chips label={t.practice.writing.genreLabel} options={["all", ...genres] as (WritingGenre | "all")[]} value={genre} onChange={setGenre} name={(g) => (g === "all" ? t.practice.all : t.practice.writing.genres[g])} />
      </div>
      {shown.length === 0 ? (
        <p className="mt-8 text-ink-2">{t.practice.writing.none}</p>
      ) : (
        <ol className="mt-8 space-y-3">
          {shown.map((s, k) => {
            const isOpen = open === s.id;
            return (
              <li key={s.id} className="rounded-2xl border border-rule bg-card" style={{ borderLeft: `5px solid var(--l${levelIndex(s.level)})` }}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`w-${s.id}`}
                  onClick={() => setOpen(isOpen ? null : s.id)}
                  className="flex w-full items-start gap-3 p-4 text-left sm:p-5"
                >
                  <span className="tabular w-6 shrink-0 pt-0.5 text-sm font-bold text-ink-3">{k + 1}.</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="text-lg font-extrabold tracking-tight text-ink">{s.title}</span>
                      <span className="rounded-full border border-rule-2 px-2 py-0.5 text-xs font-semibold text-ink-2">{t.practice.writing.genres[s.genre]}</span>
                      <span className="tabular text-xs text-ink-3">{t.practice.writing.words(s.words[0], s.words[1])}</span>
                    </span>
                    <span className="mt-1 block text-sm text-ink-2">{s.task}</span>
                  </span>
                  <span aria-hidden="true" className={`mt-1 shrink-0 text-ink-3 transition-transform ${isOpen ? "rotate-90" : ""}`}>
                    →
                  </span>
                </button>
                {isOpen && (
                  <div id={`w-${s.id}`} className="border-t border-rule px-4 pb-5 pt-4 sm:px-5">
                    <MemberGate>
                      <SampleBody s={s} lang={lang} />
                    </MemberGate>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

function SampleBody({ s, lang }: { s: WritingSample; lang: string }) {
  const [showUz, setShowUz] = useState(false);
  const [text, setText] = useState("");
  const n = countWords(text);
  const ok = n >= s.words[0] && n <= s.words[1];
  const w = t.practice.writing;
  return (
    <div className="space-y-6">
      <section>
        <p className={label}>{w.task}</p>
        <p lang={lang} className="mt-1 italic text-ink">
          {s.taskEn} <span className="tabular not-italic text-ink-3">({w.words(s.words[0], s.words[1])})</span>
        </p>
      </section>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className={label}>{w.sample}</p>
          <button type="button" aria-pressed={showUz} onClick={() => setShowUz((v) => !v)} className={chip(showUz)}>
            {showUz ? t.practice.hideUz : t.practice.showUz}
          </button>
        </div>
        <div className="mt-3 space-y-3 rounded-xl border border-rule bg-paper p-4 sm:p-5">
          {s.sample.map((para, k) => (
            <div key={k}>
              <p lang={lang} className="leading-relaxed text-ink">
                {para}
              </p>
              {showUz && <p className="mt-1 text-sm leading-relaxed text-ink-3">{s.sampleUz[k]}</p>}
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section>
          <p className={label}>{w.phrases}</p>
          <ul className="mt-2 space-y-2">
            {s.phrases.map((p) => (
              <li key={p.en} className="text-sm">
                <span lang={lang} className="block font-semibold text-ink">
                  {p.en}
                </span>
                {showUz && <span className="block text-ink-3">{p.uz}</span>}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <p className={label}>{w.checklist}</p>
          <ul className="mt-2 space-y-2">
            {s.checklist.map((c) => (
              <li key={c} className="flex gap-2 text-sm text-ink-2">
                <span aria-hidden="true" className="mt-0.5 text-ok">
                  ✓
                </span>
                {c}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section>
        <p className={label}>{w.yourTurn}</p>
        <p className="mt-1 text-sm text-ink-2">{w.yourTurnHint}</p>
        <textarea
          lang={lang}
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={7}
          placeholder={w.placeholder}
          aria-label={w.yourTurn}
          spellCheck
          className="mt-3 w-full rounded-xl border-2 border-rule bg-paper px-3 py-2.5 text-ink outline-none transition-colors focus:border-ink"
        />
        <p aria-live="polite" className={`tabular mt-1 text-sm font-semibold ${ok ? "text-ok" : "text-ink-3"}`}>
          {w.counted(n)} · {ok ? `✓ ${w.inRange}` : w.words(s.words[0], s.words[1])}
        </p>
      </section>
    </div>
  );
}
