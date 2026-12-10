"use client";

import { useMemo, useState } from "react";
import type { IrregularVerb, VerbLevel, VerbSentence } from "@/content/verbs/english";
import { SpeakButton } from "@/components/ui/SpeakButton";
import { Uz, UzGroup, UzItem } from "@/components/ui/Uz";
import { t } from "@/i18n";

type Tab = "table" | "cards" | "choose" | "type" | "sentences";
type Group = "AAA" | "ABB" | "ABA" | "ABC";
type LevelFilter = "all" | VerbLevel;

const LEVELS: VerbLevel[] = ["A1", "A2", "B1"];
const GROUPS: Group[] = ["AAA", "ABB", "ABA", "ABC"];
const ROUND = 10;

const forms = (x: string) => x.split(" / ").map((f) => f.trim());
/** The memory group of a verb: cut–cut–cut, buy–bought–bought, come–came–come, go–went–gone. */
export function groupOf(v: IrregularVerb): Group {
  const [a, b, c] = [v.v1, forms(v.v2)[0], forms(v.v3)[0]];
  if (a === b && b === c) return "AAA";
  if (b === c) return "ABB";
  if (a === c) return "ABA";
  return "ABC";
}
/** The form a learner would make by the -ed rule (the typical mistake: goed, buyed). */
function regular(v1: string): string {
  if (v1.endsWith("e")) return `${v1}d`;
  if (/[^aeiou]y$/.test(v1)) return `${v1.slice(0, -1)}ied`;
  return `${v1}ed`;
}
const norm = (s: string) => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, " ").trim();
function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/** Is the typed answer one of the forms ("was / were" accepts was, were or both)? */
const accepts = (typed: string, right: string) => {
  const x = norm(typed).replace(/\s*\/\s*/g, " / ");
  return forms(right).includes(x) || x === norm(right);
};

/** Verbs whose -ed form is also used (hanged, lighted, shined, broadcasted…): it must not be offered as a "wrong" option. */
const ED_ALSO_RIGHT = new Set(["hang", "light", "shine", "broadcast", "bet", "quit", "wake", "dream", "burn", "learn", "smell", "spell", "spill"]);

/** Three options for "V2?" / "V3?": the right form, the -ed mistake and another form of the same verb. */
function optionsFor(v: IrregularVerb, ask: "v2" | "v3"): string[] {
  const right = ask === "v2" ? v.v2 : v.v3;
  const ok = forms(right);
  const candidates = [...(ED_ALSO_RIGHT.has(v.v1) ? [] : [regular(v.v1)]), ask === "v2" ? v.v3 : v.v2, v.v1, `${v.v1}en`, `${forms(v.v2)[0]}s`];
  const wrong: string[] = [];
  for (const c of candidates) {
    const f = forms(c)[0];
    if (!ok.includes(f) && !wrong.includes(f) && wrong.length < 2) wrong.push(f);
  }
  return shuffle([right, ...wrong]);
}

const chip = (on: boolean) =>
  `shrink-0 rounded-full border px-3 py-1 text-sm font-semibold transition-colors ${on ? "border-ink bg-ink text-paper" : "border-rule-2 text-ink hover:border-ink"}`;

/**
 * The irregular verbs trainer (plan docs/reja.md §4 N2): a searchable table and four ways to practise. Everything stays in
 * the page's memory — nothing is saved or sent. Random rounds are made only after a click, never on the server.
 */
export function VerbsTrainer({ verbs, sentences }: { verbs: IrregularVerb[]; sentences: VerbSentence[] }) {
  const [tab, setTab] = useState<Tab>("table");
  const [level, setLevel] = useState<LevelFilter>("all");
  const pool = useMemo(() => verbs.filter((v) => level === "all" || v.level === level), [verbs, level]);
  const tabs: Tab[] = ["table", "cards", "choose", "type", "sentences"];

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1" role="group" aria-label={t.verbs.tabsLabel}>
          {tabs.map((k) => (
            <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={chip(tab === k)}>
              {t.verbs.tabs[k]}
            </button>
          ))}
        </div>
        <div className="relative -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1" role="group" aria-label={t.verbs.levelLabel}>
          <span className="mr-1 text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{t.verbs.levelLabel}</span>
          {(["all", ...LEVELS] as LevelFilter[]).map((l) => (
            <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)} className={chip(level === l)}>
              {l === "all" ? t.verbs.levelAll : l}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6" key={`${tab}-${level}`}>
        {tab === "table" && <VerbTable verbs={pool} total={verbs.length} />}
        {tab === "cards" && <Cards verbs={pool} />}
        {tab === "choose" && <Choose verbs={pool} />}
        {tab === "type" && <TypeForms verbs={pool} />}
        {tab === "sentences" && <Sentences sentences={sentences.filter((s) => level === "all" || s.level === level)} />}
      </div>
    </div>
  );
}

function VerbTable({ verbs, total }: { verbs: IrregularVerb[]; total: number }) {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<"all" | Group>("all");
  // the table is a reference: alphabetical, whatever order the practice uses
  const shown = [...verbs].sort((a, b) => a.v1.localeCompare(b.v1)).filter((v) => {
    if (group !== "all" && groupOf(v) !== group) return false;
    const s = norm(q);
    return !s || [v.v1, v.v2, v.v3, v.uz].some((x) => x.toLowerCase().includes(s));
  });
  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <label className="block max-w-sm flex-1">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{t.verbs.search}</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.verbs.searchPlaceholder}
            className="mt-1 w-full rounded-xl border border-rule-2 bg-card px-3 py-2 text-ink placeholder:text-ink-3 focus:border-ink focus:outline-none"
          />
        </label>
        <div className="relative -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1" role="group" aria-label={t.verbs.groupLabel}>
          {(["all", ...GROUPS] as ("all" | Group)[]).map((g) => (
            <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)} className={chip(group === g)} title={g === "all" ? undefined : t.verbs.groups[g]}>
              {g === "all" ? t.verbs.levelAll : t.verbs.groupShort[g]}
            </button>
          ))}
        </div>
      </div>
      {group !== "all" && <p className="mt-3 text-sm text-ink-2">{t.verbs.groupText[group]}</p>}
      <p className="tabular mt-3 text-xs text-ink-3">{t.verbs.shown(shown.length, total)}</p>
      {shown.length === 0 ? (
        <p className="mt-4 text-ink-2">{t.verbs.none}</p>
      ) : (
        <UzGroup className="mt-3">
        <div className="relative mt-2 overflow-x-auto rounded-2xl border border-rule bg-card">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead>
              <tr className="border-b border-rule text-xs uppercase tracking-[0.1em] text-ink-3">
                <th scope="col" className="px-4 py-3 font-semibold">{t.verbs.colV1}</th>
                <th scope="col" className="px-4 py-3 font-semibold">{t.verbs.colV2}</th>
                <th scope="col" className="px-4 py-3 font-semibold">{t.verbs.colV3}</th>
                <UzItem>
                  <th scope="col" className="px-4 py-3 font-semibold">{t.verbs.colUz}</th>
                </UzItem>
                <th scope="col" className="px-4 py-3 font-semibold">{t.verbs.colLevel}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {shown.map((v) => (
                <tr key={v.v1}>
                  <th scope="row" lang="en" className="px-4 py-1.5 font-bold text-ink">
                    <span className="flex items-center gap-1">
                      {v.v1}
                      <SpeakButton text={`${v.v1}, ${v.v2}, ${v.v3}`} />
                    </span>
                  </th>
                  <td lang="en" className="px-4 py-2.5 text-ink">{v.v2}</td>
                  <td lang="en" className="px-4 py-2.5 text-ink">{v.v3}</td>
                  <UzItem>
                    <td className="px-4 py-2.5 text-ink-2">{v.uz}</td>
                  </UzItem>
                  <td className="tabular px-4 py-2.5 text-ink-3">{v.level}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </UzGroup>
      )}
    </div>
  );
}

/** A start screen: rounds are random, so they are made after a click. */
function Start({ onStart, hint }: { onStart: () => void; hint: string }) {
  return (
    <div className="rounded-2xl border border-rule bg-card p-6 text-center">
      <p className="text-ink-2">{hint}</p>
      <button type="button" onClick={onStart} className="mt-4 rounded-full bg-ink px-6 py-2.5 font-semibold text-paper">
        {t.verbs.start}
      </button>
    </div>
  );
}

function Done({ ok, n, onAgain }: { ok: number; n: number; onAgain: () => void }) {
  return (
    <div className="rounded-2xl border border-rule bg-card p-6 text-center" role="status">
      <p className="text-2xl font-extrabold tracking-tight text-ink">{t.verbs.score(ok, n)}</p>
      <button type="button" onClick={onAgain} className="mt-4 rounded-full bg-ink px-6 py-2.5 font-semibold text-paper">
        {t.verbs.restart}
      </button>
    </div>
  );
}

function Cards({ verbs }: { verbs: IrregularVerb[] }) {
  const [deck, setDeck] = useState<IrregularVerb[] | null>(null);
  const [open, setOpen] = useState(false);
  const [known, setKnown] = useState(0);
  const [total, setTotal] = useState(0);
  const start = () => {
    const d = shuffle(verbs).slice(0, 20);
    setDeck(d);
    setTotal(d.length);
    setKnown(0);
    setOpen(false);
  };
  if (!deck) return <Start onStart={start} hint={t.verbs.cardsHint} />;
  if (deck.length === 0)
    return (
      <div className="rounded-2xl border border-rule bg-card p-6 text-center" role="status">
        <p className="text-xl font-extrabold text-ink">{t.verbs.cardsDone(known, total)}</p>
        <button type="button" onClick={start} className="mt-4 rounded-full bg-ink px-6 py-2.5 font-semibold text-paper">
          {t.verbs.restart}
        </button>
      </div>
    );
  const v = deck[0];
  const next = (knew: boolean) => {
    if (knew) setKnown((k) => k + 1);
    // a card you did not know comes back at the end of the deck
    setDeck((d) => (d ? (knew ? d.slice(1) : [...d.slice(1), d[0]]) : d));
    setOpen(false);
  };
  return (
    <div className="mx-auto max-w-md">
      <p className="tabular text-right text-xs text-ink-3">{t.verbs.cardsLeft(deck.length)}</p>
      <div className="mt-2 rounded-3xl border border-rule bg-card p-8 text-center shadow-sm">
        <p lang="en" className="text-4xl font-extrabold tracking-tight text-ink">{v.v1}</p>
        <Uz key={v.v1} className="text-ink-2">{v.uz}</Uz>
        <div className="mt-6 min-h-[4.5rem]" aria-live="polite">
          {open ? (
            <div className="flex items-center justify-center gap-2">
              <p lang="en" className="text-2xl font-bold text-ink">
                {v.v2} <span className="text-ink-3">·</span> {v.v3}
              </p>
              <SpeakButton text={`${v.v1}, ${v.v2}, ${v.v3}`} />
            </div>
          ) : (
            <button type="button" onClick={() => setOpen(true)} className="rounded-full border border-rule-2 px-5 py-2 font-semibold text-ink hover:border-ink">
              {t.verbs.cardShow}
            </button>
          )}
        </div>
      </div>
      {open && (
        <div className="mt-4 flex justify-center gap-2">
          <button type="button" onClick={() => next(false)} className="rounded-full border border-rule-2 px-5 py-2 font-semibold text-ink hover:border-ink">
            {t.verbs.cardAgain}
          </button>
          <button type="button" onClick={() => next(true)} className="rounded-full bg-ink px-5 py-2 font-semibold text-paper">
            {t.verbs.cardKnew}
          </button>
        </div>
      )}
    </div>
  );
}

interface ChooseItem {
  v: IrregularVerb;
  ask: "v2" | "v3";
  options: string[];
}

function Choose({ verbs }: { verbs: IrregularVerb[] }) {
  const [items, setItems] = useState<ChooseItem[] | null>(null);
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [ok, setOk] = useState(0);
  const start = () => {
    setItems(shuffle(verbs).slice(0, ROUND).map((v) => {
      const ask: "v2" | "v3" = Math.random() < 0.5 ? "v2" : "v3";
      return { v, ask, options: optionsFor(v, ask) };
    }));
    setAt(0);
    setPicked(null);
    setOk(0);
  };
  if (!items) return <Start onStart={start} hint={t.verbs.roundHint} />;
  if (at >= items.length) return <Done ok={ok} n={items.length} onAgain={start} />;
  const it = items[at];
  const right = it.ask === "v2" ? it.v.v2 : it.v.v3;
  const pick = (o: string) => {
    if (picked !== null) return;
    setPicked(o);
    if (o === right) setOk((k) => k + 1);
  };
  return (
    <div className="mx-auto max-w-lg">
      <p className="tabular text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{t.verbs.roundOf(at + 1, items.length)}</p>
      <p className="mt-3 text-2xl font-extrabold tracking-tight text-ink">
        <span lang="en">{it.v.v1}</span>
      </p>
      <Uz key={`${at}-${it.v.v1}`}>{it.v.uz}</Uz>
      <p className="mt-1 text-ink-2">{it.ask === "v2" ? t.verbs.askV2 : t.verbs.askV3}</p>
      <ul className="mt-4 space-y-2">
        {it.options.map((o) => {
          const state = picked === null ? "" : o === right ? "border-ok bg-ok-soft" : o === picked ? "border-danger" : "opacity-60";
          return (
            <li key={o}>
              <button type="button" lang="en" disabled={picked !== null} onClick={() => pick(o)} className={`w-full rounded-xl border border-rule-2 bg-card px-4 py-3 text-left text-lg font-semibold text-ink ${picked === null ? "hover:border-ink" : ""} ${state}`}>
                {o}
              </button>
            </li>
          );
        })}
      </ul>
      {picked !== null && (
        <div className="mt-4 flex items-center justify-between gap-3" aria-live="polite">
          <p className={`font-semibold ${picked === right ? "text-ok" : "text-danger"}`}>
            {picked === right ? t.verbs.right : t.verbs.wrongShow(`${it.v.v1} — ${it.v.v2} — ${it.v.v3}`)}
          </p>
          <button type="button" onClick={() => { setAt((a) => a + 1); setPicked(null); }} className="shrink-0 rounded-full bg-ink px-5 py-2 font-semibold text-paper">
            {t.verbs.next}
          </button>
        </div>
      )}
    </div>
  );
}

function TypeForms({ verbs }: { verbs: IrregularVerb[] }) {
  const [items, setItems] = useState<IrregularVerb[] | null>(null);
  const [at, setAt] = useState(0);
  const [v2, setV2] = useState("");
  const [v3, setV3] = useState("");
  const [checked, setChecked] = useState(false);
  const [ok, setOk] = useState(0);
  const start = () => {
    setItems(shuffle(verbs).slice(0, ROUND));
    setAt(0);
    setOk(0);
    setV2("");
    setV3("");
    setChecked(false);
  };
  if (!items) return <Start onStart={start} hint={t.verbs.typeHint} />;
  if (at >= items.length) return <Done ok={ok} n={items.length} onAgain={start} />;
  const v = items[at];
  const good2 = accepts(v2, v.v2);
  const good3 = accepts(v3, v.v3);
  const check = () => {
    if (checked) return;
    setChecked(true);
    if (good2 && good3) setOk((k) => k + 1);
  };
  const next = () => {
    setAt((a) => a + 1);
    setV2("");
    setV3("");
    setChecked(false);
  };
  const field = (label: string, value: string, set: (s: string) => void, good: boolean) => (
    <label className="block flex-1">
      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{label}</span>
      <input
        lang="en"
        value={value}
        onChange={(e) => set(e.target.value)}
        disabled={checked}
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        className={`mt-1 w-full rounded-xl border bg-card px-3 py-2 text-lg text-ink focus:border-ink focus:outline-none ${checked ? (good ? "border-ok" : "border-danger") : "border-rule-2"}`}
      />
    </label>
  );
  return (
    <form className="mx-auto max-w-lg" onSubmit={(e) => { e.preventDefault(); if (checked) next(); else check(); }}>
      <p className="tabular text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{t.verbs.roundOf(at + 1, items.length)}</p>
      <p className="mt-3 text-2xl font-extrabold tracking-tight text-ink">
        <span lang="en">{v.v1}</span>
      </p>
      <Uz key={`${at}-${v.v1}`}>{v.uz}</Uz>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        {field(t.verbs.typeV2, v2, setV2, good2)}
        {field(t.verbs.typeV3, v3, setV3, good3)}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3" aria-live="polite">
        <p className={`font-semibold ${checked ? (good2 && good3 ? "text-ok" : "text-danger") : ""}`}>
          {checked && (good2 && good3 ? t.verbs.right : t.verbs.wrongShow(`${v.v1} — ${v.v2} — ${v.v3}`))}
        </p>
        <button type="submit" className="shrink-0 rounded-full bg-ink px-5 py-2 font-semibold text-paper">
          {checked ? t.verbs.next : t.verbs.check}
        </button>
      </div>
    </form>
  );
}

function Sentences({ sentences }: { sentences: VerbSentence[] }) {
  const [items, setItems] = useState<VerbSentence[] | null>(null);
  const [at, setAt] = useState(0);
  const [typed, setTyped] = useState("");
  const [checked, setChecked] = useState(false);
  const [ok, setOk] = useState(0);
  const start = () => {
    setItems(shuffle(sentences).slice(0, ROUND));
    setAt(0);
    setOk(0);
    setTyped("");
    setChecked(false);
  };
  if (!items) return <Start onStart={start} hint={t.verbs.sentencesHint} />;
  if (at >= items.length) return <Done ok={ok} n={items.length} onAgain={start} />;
  const s = items[at];
  const good = s.answer.some((a) => norm(a) === norm(typed));
  const [before, after] = s.en.split("___");
  return (
    <form
      className="mx-auto max-w-2xl"
      onSubmit={(e) => {
        e.preventDefault();
        if (!checked) {
          setChecked(true);
          if (good) setOk((k) => k + 1);
        } else {
          setAt((a) => a + 1);
          setTyped("");
          setChecked(false);
        }
      }}
    >
      <p className="tabular text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{t.verbs.roundOf(at + 1, items.length)}</p>
      <p lang="en" className="mt-3 text-xl leading-relaxed text-ink">
        {before}
        <input
          aria-label={t.verbs.gapLabel}
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          disabled={checked}
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className={`mx-1 inline-block w-36 rounded-lg border bg-card px-2 py-0.5 text-center text-xl text-ink focus:border-ink focus:outline-none ${checked ? (good ? "border-ok" : "border-danger") : "border-rule-2"}`}
        />
        {after}
      </p>
      <Uz key={at}>{s.uz}</Uz>
      <div className="mt-4 flex items-center justify-between gap-3" aria-live="polite">
        <p className={`font-semibold ${checked ? (good ? "text-ok" : "text-danger") : ""}`}>{checked && (good ? t.verbs.right : t.verbs.wrongShow(s.answer.join(" / ")))}</p>
        <button type="submit" className="shrink-0 rounded-full bg-ink px-5 py-2 font-semibold text-paper">
          {checked ? t.verbs.next : t.verbs.check}
        </button>
      </div>
    </form>
  );
}
