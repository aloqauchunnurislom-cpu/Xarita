"use client";

import { useMemo, useState } from "react";
import { MemberGate } from "@/components/user/MemberGate";
import { Uz } from "@/components/ui/Uz";
import { SpeakButton } from "@/components/ui/SpeakButton";
import type { ConversationPair, ConversationSection, PracticeLevel, Tense } from "@/content/practice/types";
import { t } from "@/i18n";
import { Chips, LevelChips, LevelSign, RoundBar, chip, levelIndex, shuffle, usePracticeLevel } from "./ui";

type Mode = "list" | "practice";
const ROUND = 10;

/**
 * Conversation pairs (user request 2026-12-01): the list is open to everyone, sorted by tense; the practice mode (a
 * question → answer aloud → compare with the sample) needs a profile. Nothing is saved or sent.
 */
export function ConversationView({ sections, lang }: { sections: ConversationSection[]; lang: string }) {
  const [level, setLevel] = usePracticeLevel();
  const [mode, setMode] = useState<Mode>("list");
  const [tense, setTense] = useState<Tense | "all">("all");
  const [showUz, setShowUz] = useState(false);
  const ofLevel = useMemo(() => sections.filter((s) => s.level === level), [sections, level]);
  const shown = ofLevel.filter((s) => tense === "all" || s.tense === tense);

  return (
    <div>
      <div className="flex flex-col gap-3">
        <LevelChips
          value={level}
          onChange={(l) => {
            setLevel(l);
            setTense("all");
          }}
        />
        <Chips label={t.practice.tenseLabel} options={["all", ...ofLevel.map((s) => s.tense)] as (Tense | "all")[]} value={tense} onChange={setTense} name={(k) => (k === "all" ? t.practice.all : t.practice.tensesEn[k])} />
        <div className="flex flex-wrap items-center gap-2">
          <Chips label={t.practice.modeLabel} options={["list", "practice"] as Mode[]} value={mode} onChange={setMode} name={(m) => t.practice.modes[m]} />
          <button type="button" aria-pressed={showUz} onClick={() => setShowUz((v) => !v)} className={`${chip(showUz)} ml-auto`}>
            {showUz ? t.practice.hideUz : t.practice.showUz}
          </button>
        </div>
      </div>

      <div className="mt-8" key={`${level}-${tense}-${mode}`}>
        {mode === "list" ? (
          <div className="space-y-10">
            {shown.map((s) => (
              <section key={s.tense} aria-labelledby={`tense-${s.tense}`}>
                <h2 id={`tense-${s.tense}`} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <LevelSign level={level} />
                  <span className="text-xl font-extrabold tracking-tight text-ink">{t.practice.tenses[s.tense]}</span>
                  <span lang="en" className="text-sm italic text-ink-3">
                    {t.practice.tensesEn[s.tense]}
                  </span>
                  <span className="tabular text-xs font-semibold text-ink-3">{t.practice.conversation.pairs(s.pairs.length)}</span>
                </h2>
                <ol className="mt-4 grid gap-3 lg:grid-cols-2">
                  {s.pairs.map((p, k) => (
                    <PairCard key={p.q} n={k + 1} p={p} showUz={showUz} lang={lang} level={level} />
                  ))}
                </ol>
              </section>
            ))}
          </div>
        ) : (
          <MemberGate>
            <ConversationPractice pairs={shown.flatMap((s) => s.pairs)} level={level} showUz={showUz} lang={lang} />
          </MemberGate>
        )}
      </div>
    </div>
  );
}

function PairCard({ n, p, showUz, lang, level }: { n: number; p: ConversationPair; showUz: boolean; lang: string; level: PracticeLevel }) {
  return (
    <li className="rounded-2xl border border-rule bg-card p-4" style={{ borderLeft: `5px solid var(--l${levelIndex(level)})` }}>
      <p className="flex gap-2">
        <span className="tabular w-6 shrink-0 text-sm font-bold text-ink-3">{n}.</span>
        <span className="min-w-0 flex-1">
          <span lang={lang} className="block font-semibold text-ink">
            {p.q}
          </span>
          {showUz && <span className="mt-0.5 block text-sm text-ink-3">{p.qUz}</span>}
        </span>
        <SpeakButton text={p.q} className="-mt-1" />
      </p>
      <p className="mt-2 flex gap-2">
        <span aria-hidden="true" className="w-6 shrink-0 text-sm font-bold text-ink-3">
          —
        </span>
        <span className="sr-only">{t.practice.conversation.answer}: </span>
        <span className="min-w-0 flex-1">
          <span lang={lang} className="block text-ink-2">
            {p.a}
          </span>
          {showUz && <span className="mt-0.5 block text-sm text-ink-3">{p.aUz}</span>}
        </span>
        <SpeakButton text={p.a} className="-mt-1" />
      </p>
    </li>
  );
}

function ConversationPractice({ pairs, level, showUz, lang }: { pairs: ConversationPair[]; level: PracticeLevel; showUz: boolean; lang: string }) {
  const [round, setRound] = useState<ConversationPair[] | null>(null);
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const start = () => {
    setRound(shuffle(pairs).slice(0, ROUND));
    setI(0);
    setOpen(false);
  };

  if (!round)
    return (
      <div className="rounded-2xl border border-rule bg-card p-6">
        <p className="text-ink-2">{t.practice.conversation.practiceHint}</p>
        <button type="button" onClick={start} className="mt-4 rounded-full bg-ink px-5 py-2.5 font-semibold text-paper">
          {t.practice.start}
        </button>
      </div>
    );

  if (i >= round.length)
    return (
      <div className="rounded-2xl border border-rule bg-card p-6" aria-live="polite">
        <p className="font-semibold text-ink">{t.practice.conversation.done}</p>
        <button type="button" onClick={start} className="mt-4 rounded-full bg-ink px-5 py-2.5 font-semibold text-paper">
          {t.practice.again}
        </button>
      </div>
    );

  const p = round[i];
  return (
    <div className="rounded-2xl border border-rule bg-card p-5 sm:p-7">
      <RoundBar i={i} n={round.length} level={level} />
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{t.practice.conversation.question}</p>
      <p lang={lang} className="mt-1 text-2xl font-bold leading-snug text-ink">
        {p.q}
      </p>
      <Uz key={p.q} show={showUz}>{p.qUz}</Uz>
      {!open ? (
        <>
          <p className="mt-6 text-sm text-ink-2">{t.practice.conversation.sayIt}</p>
          <button type="button" onClick={() => setOpen(true)} className="mt-3 rounded-full border border-rule-2 px-4 py-2 text-sm font-semibold text-ink hover:border-ink">
            {t.practice.conversation.reveal}
          </button>
        </>
      ) : (
        <div className="mt-6 border-t border-rule pt-5" aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{t.practice.conversation.answer}</p>
          <p lang={lang} className="mt-1 text-lg text-ink">
            {p.a}
          </p>
          <Uz show={showUz}>{p.aUz}</Uz>
          <button
            type="button"
            onClick={() => {
              setI(i + 1);
              setOpen(false);
            }}
            className="mt-5 rounded-full bg-ink px-5 py-2.5 font-semibold text-paper"
          >
            {t.practice.next} <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
}
