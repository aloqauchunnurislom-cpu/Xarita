"use client";

import { useEffect, useRef, useState } from "react";
import { shuffle } from "@/components/practice/ui";
import { UzGroup, UzItem } from "@/components/ui/Uz";
import { SpeakButton } from "@/components/ui/SpeakButton";
import { MemberGate } from "@/components/user/MemberGate";
import type { VocabSet, VocabWord } from "@/content/vocabulary/english";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { dayKey } from "@/lib/quiz-store";
import { useHydrated, useUserData } from "@/lib/user-store";
import { LEARNED_BOX, useVocabData, vocabActions, wordKey, type VocabData } from "@/lib/vocab-store";

const V = t.practice.vocabulary;
/** words in one sitting of cards; a test asks ten */
const CARDS = 20;
const TEST = 10;
const c = lineColor(2);

interface Item {
  key: string;
  word: VocabWord;
  set: VocabSet;
}
type Kind = "cards" | "test";
type Dir = "en-uz" | "uz-en";
interface Sitting {
  kind: Kind;
  items: Item[];
  /** today's review across topics (each card names its topic) */
  review: boolean;
}

const itemsOf = (s: VocabSet): Item[] => s.words.map((word) => ({ key: wordKey(s.id, word.en), word, set: s }));
const learnedIn = (s: VocabSet, data: VocabData) => s.words.filter((w) => (data[wordKey(s.id, w.en)]?.box ?? 0) >= LEARNED_BOX).length;

const btnPrimary = "inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-semibold text-paper transition-opacity hover:opacity-85";
const btn = "inline-flex items-center gap-2 rounded-full border border-rule-2 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink";

/**
 * «Soʻz boyligi»: pick a topic, hear its words, practise them with cards (both directions) or a ten-word test, and come
 * back for today's review (lib/vocab-store). The word lists are public; practice needs a profile (MemberGate).
 */
export function VocabTrainer({ sets }: { sets: VocabSet[] }) {
  const hydrated = useHydrated();
  const { profile } = useUserData();
  const data = useVocabData();
  const [setId, setSetId] = useState(sets[0].id);
  const [sitting, setSitting] = useState<Sitting | null>(null);
  const [round, setRound] = useState(0);
  const [dir, setDir] = useState<Dir>("en-uz");
  const set = sets.find((s) => s.id === setId) ?? sets[0];
  const member = hydrated && Boolean(profile);
  const today = dayKey();
  const due = member ? sets.flatMap(itemsOf).filter((x) => data[x.key] && data[x.key].due <= today) : [];

  const start = (kind: Kind, list: Item[], review = false) => {
    // nothing left to review (every due word was known): back to the topics
    if (list.length === 0) return setSitting(null);
    setSitting({ kind, items: shuffle(list).slice(0, kind === "test" ? TEST : CARDS), review });
    setRound((r) => r + 1);
  };

  if (sitting)
    return (
      <Session
        key={round}
        sitting={sitting}
        pool={sitting.review ? [] : itemsOf(set)}
        dir={dir}
        onDir={setDir}
        onAgain={() => start(sitting.kind, sitting.review ? sets.flatMap(itemsOf).filter((x) => data[x.key] && data[x.key].due <= dayKey()) : itemsOf(set), sitting.review)}
        onExit={() => setSitting(null)}
      />
    );

  return (
    <div className="space-y-8">
      {due.length > 0 && (
        <section aria-label={V.dueTitle(due.length)} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-ink bg-card p-5">
          <div>
            <h2 className="font-bold text-ink">{V.dueTitle(due.length)}</h2>
            <p className="mt-0.5 text-sm text-ink-2">{V.dueText}</p>
          </div>
          <button type="button" onClick={() => start("cards", due, true)} className={btnPrimary}>
            {V.review} <span aria-hidden="true">→</span>
          </button>
        </section>
      )}

      <div role="group" aria-label={V.topicLabel} className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {sets.map((s) => {
          const on = s.id === set.id;
          const learned = member ? learnedIn(s, data) : 0;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={on}
              onClick={() => setSetId(s.id)}
              className={`rounded-xl border-2 px-3 py-2.5 text-left transition-colors ${on ? "border-ink bg-card" : "border-rule bg-paper hover:border-ink"}`}
            >
              <span className="block font-bold leading-tight text-ink">{s.title}</span>
              <span className="tabular mt-0.5 block text-xs text-ink-3">{member && learned > 0 ? `${learned} / ${s.words.length}` : V.words(s.words.length)}</span>
              {member && (
                <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-rule" aria-hidden="true">
                  <span className="block h-full rounded-full" style={{ width: `${(learned / s.words.length) * 100}%`, background: c.base }} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <section aria-labelledby="vocab-set" className="rounded-2xl border border-rule bg-card p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="vocab-set" className="text-2xl font-extrabold text-ink">
              {set.title}{" "}
              <span lang="en" className="text-lg font-semibold italic text-ink-3">
                {set.titleEn}
              </span>
            </h2>
            <p className="tabular mt-1 text-sm text-ink-3">{member ? V.learned(learnedIn(set, data), set.words.length) : V.words(set.words.length)}</p>
          </div>
        </div>
        <div className="mt-5">
          <MemberGate>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => start("cards", itemsOf(set))} className={btnPrimary}>
                {V.modes.cards} <span aria-hidden="true">→</span>
              </button>
              <button type="button" onClick={() => start("test", itemsOf(set))} className={btn}>
                {V.modes.test}
              </button>
            </div>
          </MemberGate>
        </div>

        <h3 className="mt-8 text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{V.listTitle}</h3>
        <UzGroup key={set.id} className="mt-2">
        <ul className="mt-2 divide-y divide-rule">
          {set.words.map((w) => {
            const st = data[wordKey(set.id, w.en)];
            const status = !st ? "new" : st.box >= LEARNED_BOX ? "learned" : "learning";
            return (
              <li key={w.en} className="flex items-start gap-3 py-2.5">
                {member && (
                  <span
                    className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ background: status === "learned" ? "var(--ok)" : status === "learning" ? c.base : "transparent", border: status === "new" ? "1.5px solid var(--rule-2)" : "none" }}
                    title={V.status[status]}
                  >
                    <span className="sr-only">{V.status[status]}</span>
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-2">
                    <span lang="en" className="font-bold text-ink">
                      {w.en}
                    </span>
                    {w.level && (
                      <span title={V.a2} className="rounded bg-card-2 px-1.5 text-[11px] font-bold text-ink-3">
                        {w.level}
                        <span className="sr-only"> — {V.a2}</span>
                      </span>
                    )}
                    <UzItem>
                      <span className="text-ink-2">— {w.uz}</span>
                    </UzItem>
                  </span>
                  {w.hint && (
                    <UzItem>
                      <span className="mt-0.5 block text-xs text-ink-3">{w.hint}</span>
                    </UzItem>
                  )}
                </span>
                <SpeakButton text={w.en} />
              </li>
            );
          })}
        </ul>
        </UzGroup>
      </section>

      <p className="text-xs text-ink-3">{V.local}</p>
    </div>
  );
}

function Session({ sitting, pool, dir, onDir, onAgain, onExit }: { sitting: Sitting; pool: Item[]; dir: Dir; onDir: (d: Dir) => void; onAgain: () => void; onExit: () => void }) {
  const [queue, setQueue] = useState(sitting.items);
  const [i, setI] = useState(0);
  const [ok, setOk] = useState(0);
  /** cards missed once come back at the end of the sitting (once) */
  const [again, setAgain] = useState<Set<string>>(() => new Set());
  const headRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (i > 0) headRef.current?.focus();
  }, [i]);

  if (i >= queue.length)
    return (
      <div className="rounded-2xl border border-rule bg-card p-6" role="status">
        <p className="tabular text-3xl font-extrabold text-ink">
          {ok} / {sitting.items.length}
        </p>
        <p className="mt-1 text-ink-2">{V.done(ok, sitting.items.length)}</p>
        <p className="mt-2 text-sm text-ink-3">{V.doneNext}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" onClick={onAgain} className={btnPrimary}>
            {V.again} <span aria-hidden="true">→</span>
          </button>
          <button type="button" onClick={onExit} className={btn}>
            {V.backToTopic}
          </button>
        </div>
      </div>
    );

  const item = queue[i];
  const next = (knew: boolean) => {
    vocabActions.grade(item.key, knew);
    // the first answer counts; a missed card comes back once at the end
    if (!again.has(item.key)) {
      if (knew) setOk((n) => n + 1);
      else {
        setAgain((s) => new Set(s).add(item.key));
        setQueue((q) => [...q, item]);
      }
    }
    setI((n) => n + 1);
  };

  return (
    <div className="rounded-2xl border border-rule bg-card p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onExit} className={btn}>
          <span aria-hidden="true">←</span> {V.backToTopic}
        </button>
        {sitting.kind === "cards" && (
          <div role="group" aria-label={V.direction.label} className="flex gap-1.5">
            {(["en-uz", "uz-en"] as const).map((d) => (
              <button key={d} type="button" aria-pressed={dir === d} onClick={() => onDir(d)} className={`rounded-full border px-3 py-1 text-xs font-semibold ${dir === d ? "border-ink bg-ink text-paper" : "border-rule-2 text-ink hover:border-ink"}`}>
                {V.direction[d]}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <span className="tabular text-sm font-semibold text-ink-3">{t.practice.roundOf(Math.min(i + 1, queue.length), queue.length)}</span>
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-card-2" aria-hidden="true">
          <span className="block h-full rounded-full" style={{ width: `${(i / queue.length) * 100}%`, background: c.base }} />
        </span>
      </div>
      {sitting.review && <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{V.from(item.set.title)}</p>}
      {sitting.kind === "cards" ? (
        <Card key={`${i}-${item.key}`} item={item} dir={dir} headRef={headRef} onDone={next} />
      ) : (
        <Choice key={`${i}-${item.key}`} item={item} pool={pool} headRef={headRef} onDone={next} />
      )}
    </div>
  );
}

function Card({ item, dir, headRef, onDone }: { item: Item; dir: Dir; headRef: React.RefObject<HTMLParagraphElement | null>; onDone: (knew: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const { word } = item;
  const english = (
    <span className="inline-flex items-center gap-2">
      <span lang="en">{word.en}</span>
      <SpeakButton text={word.en} />
    </span>
  );
  return (
    <div className="mt-6">
      <p ref={headRef} tabIndex={-1} className="text-3xl font-extrabold text-ink outline-none sm:text-4xl">
        {dir === "en-uz" ? english : word.uz}
      </p>
      <div aria-live="polite">
        {open && (
          <div className="mt-4 border-t border-rule pt-4">
            <p className="text-2xl font-bold text-ink-2">{dir === "en-uz" ? word.uz : english}</p>
            {word.hint && <p className="mt-1 text-sm text-ink-3">{word.hint}</p>}
          </div>
        )}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {!open ? (
          <button type="button" onClick={() => setOpen(true)} className={btnPrimary}>
            {V.show}
          </button>
        ) : (
          <>
            <button type="button" onClick={() => onDone(false)} className="rounded-full border-2 border-danger px-5 py-2.5 font-semibold text-ink">
              {V.didntKnow}
            </button>
            <button type="button" onClick={() => onDone(true)} className="rounded-full border-2 border-ok bg-ok-soft px-5 py-2.5 font-semibold text-ink">
              {V.knew}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function Choice({ item, pool, headRef, onDone }: { item: Item; pool: Item[]; headRef: React.RefObject<HTMLParagraphElement | null>; onDone: (knew: boolean) => void }) {
  // two other words of the same topic, made once for this question
  const [options] = useState(() => shuffle([item.word.en, ...shuffle(pool.filter((x) => x.key !== item.key)).slice(0, 2).map((x) => x.word.en)]));
  const [picked, setPicked] = useState<string | null>(null);
  const right = item.word.en;
  return (
    <div className="mt-6">
      <p className="text-sm font-semibold text-ink-3">{V.chooseEn}</p>
      <p ref={headRef} tabIndex={-1} className="mt-1 text-3xl font-extrabold text-ink outline-none sm:text-4xl">
        {item.word.uz}
      </p>
      <ul className="mt-5 grid gap-2 sm:grid-cols-3">
        {options.map((o) => {
          const state = picked === null ? "" : o === right ? "border-ok bg-ok-soft" : o === picked ? "border-danger" : "opacity-60";
          return (
            <li key={o}>
              <button
                type="button"
                lang="en"
                disabled={picked !== null}
                onClick={() => setPicked(o)}
                className={`w-full rounded-xl border-2 px-4 py-3 text-left text-lg font-bold text-ink transition-colors disabled:cursor-default ${picked === null ? "border-rule hover:border-ink" : state}`}
              >
                {o}
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite">
        {picked !== null && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
            <p className={`flex flex-wrap items-center gap-2 font-bold ${picked === right ? "text-ok" : "text-danger"}`}>
              {picked === right ? V.right : V.wrong}
              {picked !== right && (
                <span lang="en" className="text-ink">
                  {right}
                </span>
              )}
              <SpeakButton text={right} />
            </p>
            <button type="button" onClick={() => onDone(picked === right)} className={btnPrimary}>
              {t.practice.next} <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
