"use client";

import { useState } from "react";
import { sameAnswer } from "@/components/lesson/PracticePanels";
import type { PracticeLevel, ToEnItem, ToUzItem, TranslationSet } from "@/content/practice/types";
import { t } from "@/i18n";
import { Chips, LevelChips, RoundBar, shuffle } from "./ui";

type Direction = "toEn" | "toUz";
const ROUND = 10;
const visible = (en: string[]) => en.filter((a) => !a.startsWith("~"));

/**
 * Translation practice (user request 2026-12-01): ten random sentences of a level. Uzbek → English is typed and checked
 * loosely (contractions, mum / mother, British / American spelling); English → Uzbek is checked by the learner against
 * the model. Rounds are made only after a click, never on the server. Nothing is saved.
 */
export function TranslationTrainer({ sets, lang }: { sets: TranslationSet[]; lang: string }) {
  const [level, setLevel] = useState<PracticeLevel>("A1");
  const [dir, setDir] = useState<Direction>("toEn");
  const set = sets.find((s) => s.level === level);
  if (!set) return null;
  return (
    <div>
      <div className="flex flex-col gap-3">
        <LevelChips value={level} onChange={setLevel} />
        <Chips label={t.practice.translation.directionLabel} options={["toEn", "toUz"] as Direction[]} value={dir} onChange={setDir} name={(d) => t.practice.translation.directions[d]} />
      </div>
      <div className="mt-6" key={`${level}-${dir}`}>
        <Round set={set} dir={dir} lang={lang} />
      </div>
    </div>
  );
}

type Item = { kind: "toEn"; x: ToEnItem } | { kind: "toUz"; x: ToUzItem };

function Round({ set, dir, lang }: { set: TranslationSet; dir: Direction; lang: string }) {
  const [round, setRound] = useState<Item[] | null>(null);
  const [i, setI] = useState(0);
  const [ok, setOk] = useState(0);
  const start = () => {
    setRound(dir === "toEn" ? shuffle(set.toEn).slice(0, ROUND).map((x) => ({ kind: "toEn" as const, x })) : shuffle(set.toUz).slice(0, ROUND).map((x) => ({ kind: "toUz" as const, x })));
    setI(0);
    setOk(0);
  };
  const next = (right: boolean) => {
    if (right) setOk((n) => n + 1);
    setI((n) => n + 1);
  };

  if (!round)
    return (
      <div className="rounded-2xl border border-rule bg-card p-6">
        <p className="text-ink-2">{dir === "toEn" ? t.practice.translation.toEnHint : t.practice.translation.toUzHint}</p>
        <button type="button" onClick={start} className="mt-4 rounded-full bg-ink px-5 py-2.5 font-semibold text-paper">
          {t.practice.start}
        </button>
      </div>
    );

  if (i >= round.length)
    return (
      <div className="rounded-2xl border border-rule bg-card p-6" aria-live="polite">
        <p className="text-lg font-bold text-ink">{t.practice.score(ok, round.length)}</p>
        <button type="button" onClick={start} className="mt-4 rounded-full bg-ink px-5 py-2.5 font-semibold text-paper">
          {t.practice.again}
        </button>
      </div>
    );

  const item = round[i];
  return (
    <div className="rounded-2xl border border-rule bg-card p-5 sm:p-7">
      <RoundBar i={i} n={round.length} level={set.level} />
      {item.kind === "toEn" ? <ToEnCard key={i} x={item.x} lang={lang} onDone={next} /> : <ToUzCard key={i} x={item.x} lang={lang} onDone={next} />}
    </div>
  );
}

const button = "rounded-full px-4 py-2 text-sm font-semibold";

function ToEnCard({ x, lang, onDone }: { x: ToEnItem; lang: string; onDone: (right: boolean) => void }) {
  const [value, setValue] = useState("");
  const [state, setState] = useState<"idle" | "ok" | "bad" | "shown">("idle");
  const answers = visible(x.en);
  const check = () => {
    if (!value.trim()) return;
    setState(x.en.some((a) => sameAnswer(a, value)) ? "ok" : "bad");
  };
  return (
    <div className="mt-6">
      <p className="text-2xl font-bold leading-snug text-ink">{x.uz}</p>
      <form
        className="mt-5 flex flex-col gap-2 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          check();
        }}
      >
        <input
          lang={lang}
          value={value}
          readOnly={state === "ok" || state === "shown"}
          onChange={(e) => {
            setValue(e.target.value);
            if (state === "bad") setState("idle");
          }}
          placeholder={t.practice.translation.placeholderEn}
          aria-label={t.practice.translation.placeholderEn}
          autoComplete="off"
          autoCapitalize="sentences"
          spellCheck={false}
          className={`min-w-0 flex-1 rounded-xl border-2 bg-paper px-3 py-2.5 text-ink outline-none transition-colors focus:border-ink ${state === "ok" ? "border-ok" : state === "bad" ? "border-danger" : "border-rule"}`}
        />
        {(state === "idle" || state === "bad") && (
          <button type="submit" className={`${button} bg-ink text-paper`}>
            {t.practice.check}
          </button>
        )}
      </form>
      <div aria-live="polite">
        {state === "bad" && <p className="mt-3 text-sm font-semibold text-danger">{t.practice.translation.tryAgain}</p>}
        {(state === "ok" || state === "shown") && (
          <div className="mt-4 border-t border-rule pt-4">
            {state === "ok" && <p className="font-bold text-ok">✓ {t.practice.translation.right}</p>}
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{t.practice.translation.model}</p>
            <p lang={lang} className="mt-1 text-lg text-ink">
              {answers[0]}
            </p>
            {answers.length > 1 && (
              <p className="mt-2 text-sm text-ink-3">
                {t.practice.translation.alsoRight}{" "}
                <span lang={lang} className="text-ink-2">
                  {answers.slice(1).join(" · ")}
                </span>
              </p>
            )}
          </div>
        )}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {(state === "idle" || state === "bad") && (
          <button type="button" onClick={() => setState("shown")} className={`${button} border border-rule-2 text-ink hover:border-ink`}>
            {t.practice.translation.showAnswer}
          </button>
        )}
        {state === "ok" && (
          <button type="button" onClick={() => onDone(true)} className={`${button} bg-ink text-paper`}>
            {t.practice.next} <span aria-hidden="true">→</span>
          </button>
        )}
        {state === "shown" && (
          <>
            <button type="button" onClick={() => onDone(false)} className={`${button} bg-ink text-paper`}>
              {t.practice.next} <span aria-hidden="true">→</span>
            </button>
            {value.trim() && (
              <button type="button" onClick={() => onDone(true)} className={`${button} border border-rule-2 text-ink hover:border-ink`}>
                {t.practice.translation.mineWasRight}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function ToUzCard({ x, lang, onDone }: { x: ToUzItem; lang: string; onDone: (right: boolean) => void }) {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-6">
      <p lang={lang} className="text-2xl font-bold leading-snug text-ink">
        {x.en}
      </p>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={2}
        placeholder={t.practice.translation.placeholderUz}
        aria-label={t.practice.translation.placeholderUz}
        className="mt-5 w-full rounded-xl border-2 border-rule bg-paper px-3 py-2.5 text-ink outline-none transition-colors focus:border-ink"
      />
      {!open ? (
        <button type="button" onClick={() => setOpen(true)} className={`${button} mt-3 bg-ink text-paper`}>
          {t.practice.translation.showModel}
        </button>
      ) : (
        <div className="mt-4 border-t border-rule pt-4" aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{t.practice.translation.model}</p>
          <p className="mt-1 text-lg text-ink">{x.uz}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" onClick={() => onDone(true)} className={`${button} bg-ink text-paper`}>
              ✓ {t.practice.translation.selfRight}
            </button>
            <button type="button" onClick={() => onDone(false)} className={`${button} border border-rule-2 text-ink hover:border-ink`}>
              {t.practice.translation.selfWrong}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
