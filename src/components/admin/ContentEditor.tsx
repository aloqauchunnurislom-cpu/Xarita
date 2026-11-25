"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { t } from "@/i18n";
import { topicHref } from "@/content/links";
import { draftPrompts } from "@/content/templates";
import { RESOURCE_KINDS, validateSubject } from "@/content/validate";
import type { Checkpoint, ContentStatus, Level, PromptKind, Resource, Subject, Subtopic, Topic } from "@/content/types";
import { localApi, localEditing } from "@/lib/admin-api";
import { Area, Field, ItemTools, LocalOnly, PageTitle, SaveBar, Select, StringList, btn, btnDanger, move, panel } from "./ui";

type Sel = { k: "subject" } | { k: "level"; li: number } | { k: "topic"; li: number; ti: number } | { k: "checkpoint"; ci: number };
const PROMPT_KINDS: PromptKind[] = ["explain", "practice", "check"];
const A = t.admin;

/** A slug not used yet in the subject (topic ids are unique across the whole subject). */
function freeId(base: string, taken: Set<string>) {
  let i = 1;
  while (taken.has(`${base}-${i}`)) i++;
  return `${base}-${i}`;
}

/**
 * Admin → Kontent: edit a subject's JSON (levels, topics, prompts, resources, checkpoints) in the browser.
 * Loads and saves through the LOCAL file API (npm run dev only); the same validator as the site runs live,
 * and again on the server before the file is written.
 */
export function ContentEditor({ subjects }: { subjects: { id: string; title: string }[] }) {
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "");
  const [data, setData] = useState<Subject | null>(null);
  const [saved, setSaved] = useState("");
  const [sel, setSel] = useState<Sel>({ k: "subject" });
  const [loadErr, setLoadErr] = useState<string[] | null>(null);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);

  const load = useCallback(async (id: string) => {
    setData(null);
    setLoadErr(null);
    const r = await localApi<{ subject: Subject }>(`content/${encodeURIComponent(id)}`);
    if (!r.ok) return setLoadErr(r.errors);
    setData(r.data.subject);
    setSaved(JSON.stringify(r.data.subject));
    setSel({ k: "subject" });
  }, []);

  useEffect(() => {
    if (localEditing && subjectId) void load(subjectId);
  }, [subjectId, load]);

  const dirty = data !== null && JSON.stringify(data) !== saved;
  const errors = useMemo(() => (data ? validateSubject(data) : []), [data]);

  /** Immutable update: work on a deep copy. */
  const edit = useCallback((fn: (d: Subject) => void) => {
    setNote(null);
    setData((cur) => {
      if (!cur) return cur;
      const next = structuredClone(cur);
      fn(next);
      return next;
    });
  }, []);

  async function save() {
    if (!data) return;
    setSaving(true);
    const r = await localApi(`content/${encodeURIComponent(data.id)}`, data);
    setSaving(false);
    if (r.ok) {
      setSaved(JSON.stringify(data));
      setNote({ ok: true, text: A.saved });
    } else setNote({ ok: false, text: r.errors.slice(0, 3).join(" · ") });
  }

  if (!localEditing) {
    return (
      <>
        <PageTitle>{A.contentTitle}</PageTitle>
        <LocalOnly />
      </>
    );
  }

  return (
    <>
      <PageTitle
        aside={
          subjects.length > 1 ? (
            <div className="w-48">
              <Select label={A.subjectLabel} value={subjectId} onChange={(v) => !dirty && setSubjectId(v)} options={Object.fromEntries(subjects.map((s) => [s.id, s.title]))} />
            </div>
          ) : null
        }
      >
        {A.contentTitle}
      </PageTitle>

      {loadErr && (
        <div className={`${panel} p-5 text-sm text-danger`}>
          {loadErr.join(" · ")}{" "}
          <button type="button" onClick={() => void load(subjectId)} className={`${btn} ml-2`}>
            {A.retry}
          </button>
        </div>
      )}
      {!data && !loadErr && <p className="text-sm text-ink-3">{A.loading}</p>}

      {data && (
        <>
          <SaveBar
            dirty={dirty}
            saving={saving}
            errors={errors}
            note={note}
            onSave={save}
            onDiscard={() => {
              setData(JSON.parse(saved));
              setSel({ k: "subject" });
              setNote(null);
            }}
          />
          <div className="grid gap-5 lg:grid-cols-[18rem_minmax(0,1fr)]">
            <Tree data={data} sel={sel} onSelect={setSel} edit={edit} />
            <div className="min-w-0">
              {sel.k === "subject" && <SubjectForm s={data} edit={edit} />}
              {sel.k === "level" && data.levels[sel.li] && <LevelForm data={data} li={sel.li} edit={edit} onDeleted={() => setSel({ k: "subject" })} />}
              {sel.k === "topic" && data.levels[sel.li]?.topics[sel.ti] && (
                <TopicForm data={data} li={sel.li} ti={sel.ti} edit={edit} onDeleted={() => setSel({ k: "level", li: sel.li })} />
              )}
              {sel.k === "checkpoint" && data.checkpoints[sel.ci] && <CheckpointForm data={data} ci={sel.ci} edit={edit} onDeleted={() => setSel({ k: "subject" })} />}
            </div>
          </div>
        </>
      )}
    </>
  );
}

type Edit = (fn: (d: Subject) => void) => void;

/* ---------------- tree ---------------- */

function Tree({ data, sel, onSelect, edit }: { data: Subject; sel: Sel; onSelect: (s: Sel) => void; edit: Edit }) {
  const item = (active: boolean) =>
    `flex w-full min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors ${active ? "bg-ink text-paper" : "text-ink hover:bg-card-2"}`;
  const allIds = () => new Set(data.levels.flatMap((l) => [l.id, ...l.topics.map((tp) => tp.id)]));

  function addTopic(li: number) {
    const level = data.levels[li];
    const id = freeId(`${level.id}-mavzu`, allIds());
    const topic: Topic = { id, title: A.newTopicTitle, description: "", shouldKnow: [""], subtopics: [], prompts: draftPrompts(A.newTopicTitle, level.code), resources: [], status: "draft" };
    edit((d) => void d.levels[li].topics.push(topic));
    onSelect({ k: "topic", li, ti: level.topics.length });
  }
  function addLevel() {
    const id = freeId("daraja", allIds());
    const level: Level = { id, code: "??", title: A.newLevelTitle, summary: "", topics: [], status: "draft" };
    edit((d) => void d.levels.push(level));
    onSelect({ k: "level", li: data.levels.length });
  }
  function addCheckpoint() {
    const id = freeId("nazorat", new Set(data.checkpoints.map((c) => c.id)));
    const cp: Checkpoint = { id, title: A.newCheckpointTitle, description: "", afterLevelId: data.levels[0]?.id ?? "", status: "coming-soon" };
    edit((d) => void d.checkpoints.push(cp));
    onSelect({ k: "checkpoint", ci: data.checkpoints.length });
  }
  const moveTopic = (li: number, ti: number, to: number) => {
    edit((d) => void (d.levels[li].topics = move(d.levels[li].topics, ti, to)));
    if (sel.k === "topic" && sel.li === li && sel.ti === ti) onSelect({ k: "topic", li, ti: Math.max(0, Math.min(to, data.levels[li].topics.length - 1)) });
  };

  return (
    <nav aria-label={A.tree} className={`${panel} self-start p-3 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-8rem)] lg:overflow-auto`}>
      <button type="button" className={item(sel.k === "subject")} aria-current={sel.k === "subject" || undefined} onClick={() => onSelect({ k: "subject" })}>
        <span className="font-bold">{data.title}</span>
      </button>
      <ol className="mt-2 space-y-3">
        {data.levels.map((level, li) => (
          <li key={li}>
            <div className="flex items-center gap-1">
              <button type="button" className={item(sel.k === "level" && sel.li === li)} aria-current={(sel.k === "level" && sel.li === li) || undefined} onClick={() => onSelect({ k: "level", li })}>
                <span className="rounded bg-card-2 px-1.5 text-xs font-bold text-ink">{level.code}</span>
                <span className="truncate font-semibold">{level.title}</span>
              </button>
              <MoveButtons
                label={level.title}
                index={li}
                count={data.levels.length}
                onMove={(to) => {
                  edit((d) => void (d.levels = move(d.levels, li, to)));
                  onSelect({ k: "level", li: to });
                }}
              />
            </div>
            <ol className="ml-3 mt-1 border-l-2 border-rule pl-2">
              {level.topics.map((tp, ti) => {
                const active = sel.k === "topic" && sel.li === li && sel.ti === ti;
                return (
                  <li key={ti} className="flex items-center gap-1">
                    <button type="button" className={item(active)} aria-current={active || undefined} onClick={() => onSelect({ k: "topic", li, ti })}>
                      <span className={`h-2 w-2 shrink-0 rounded-full ${tp.status === "draft" ? "border-2 border-current" : "bg-current"}`} aria-hidden="true" />
                      <span className="truncate">{tp.title || tp.id}</span>
                      {tp.importance === "minor" && <span className="ml-auto shrink-0 text-[0.65rem] uppercase opacity-70">{A.minorBadge}</span>}
                    </button>
                    <MoveButtons label={tp.title} index={ti} count={level.topics.length} onMove={(to) => moveTopic(li, ti, to)} />
                  </li>
                );
              })}
              <li>
                <button type="button" onClick={() => addTopic(li)} className="mt-1 rounded-lg px-2 py-1 text-sm font-semibold text-ink-2 hover:bg-card-2 hover:text-ink">
                  {A.addTopic}
                </button>
              </li>
            </ol>
          </li>
        ))}
      </ol>
      <button type="button" onClick={addLevel} className={`${btn} mt-3 w-full justify-center`}>
        {A.addLevel}
      </button>
      <h3 className="mt-5 px-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{A.checkpoints}</h3>
      <ul className="mt-1">
        {data.checkpoints.map((cp, ci) => (
          <li key={ci}>
            <button type="button" className={item(sel.k === "checkpoint" && sel.ci === ci)} onClick={() => onSelect({ k: "checkpoint", ci })}>
              <span className="h-3 w-3 shrink-0 rounded-full border-[3px] border-current" aria-hidden="true" />
              <span className="truncate">{cp.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={addCheckpoint} className={`${btn} mt-2 w-full justify-center`}>
        {A.addCheckpoint}
      </button>
    </nav>
  );
}

function MoveButtons({ index, count, onMove, label }: { index: number; count: number; onMove: (to: number) => void; label: string }) {
  const b = "h-6 w-6 shrink-0 rounded text-xs text-ink-3 hover:bg-card-2 hover:text-ink disabled:opacity-25";
  return (
    <span className="flex shrink-0">
      <button type="button" className={b} disabled={index === 0} onClick={() => onMove(index - 1)} aria-label={`${A.up}: ${label}`}>
        ↑
      </button>
      <button type="button" className={b} disabled={index === count - 1} onClick={() => onMove(index + 1)} aria-label={`${A.down}: ${label}`}>
        ↓
      </button>
    </span>
  );
}

/* ---------------- forms ---------------- */

function FormPanel({ title, children, actions }: { title: string; children: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <section className={`${panel} space-y-5 p-5`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-ink">{title}</h2>
        {actions}
      </div>
      {children}
    </section>
  );
}

function DeleteButton({ onConfirm }: { onConfirm: () => void }) {
  const [ask, setAsk] = useState(false);
  return ask ? (
    <span className="flex gap-2">
      <button type="button" className={btnDanger} onClick={onConfirm}>
        {A.confirmDelete}
      </button>
      <button type="button" className={btn} onClick={() => setAsk(false)}>
        {A.cancel}
      </button>
    </span>
  ) : (
    <button type="button" className="rounded-full border border-danger px-4 py-2 text-sm font-semibold text-danger" onClick={() => setAsk(true)}>
      {A.remove}
    </button>
  );
}

const statusField = (value: ContentStatus, onChange: (v: ContentStatus) => void) => <Select label={A.f.status} value={value} onChange={onChange} options={A.statusOpts} />;

function SubjectForm({ s, edit }: { s: Subject; edit: Edit }) {
  return (
    <FormPanel title={s.title}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={A.f.title} value={s.title} onChange={(v) => edit((d) => void (d.title = v))} />
        {statusField(s.status, (v) => edit((d) => void (d.status = v)))}
      </div>
      <Field label={A.f.audience} value={s.audience} onChange={(v) => edit((d) => void (d.audience = v))} />
      <Area label={A.f.description} value={s.description} rows={3} onChange={(v) => edit((d) => void (d.description = v))} />
    </FormPanel>
  );
}

function LevelForm({ data, li, edit, onDeleted }: { data: Subject; li: number; edit: Edit; onDeleted: () => void }) {
  const l = data.levels[li];
  const set = (fn: (l: Level) => void) => edit((d) => fn(d.levels[li]));
  return (
    <FormPanel
      title={`${l.code} · ${l.title}`}
      actions={
        <DeleteButton
          onConfirm={() => {
            edit((d) => {
              const gone = d.levels[li].id;
              d.levels.splice(li, 1);
              d.checkpoints = d.checkpoints.filter((c) => c.afterLevelId !== gone);
            });
            onDeleted();
          }}
        />
      }
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label={A.f.code} value={l.code} maxLength={8} onChange={(v) => set((x) => void (x.code = v))} />
        <Field label={A.f.title} value={l.title} onChange={(v) => set((x) => void (x.title = v))} />
        {statusField(l.status, (v) => set((x) => void (x.status = v)))}
      </div>
      <Field label={A.f.id} value={l.id} mono maxLength={64} hint={A.idWarning} onChange={(v) => set((x) => void (x.id = v.toLowerCase()))} />
      <Area label={A.f.summary} value={l.summary} rows={3} onChange={(v) => set((x) => void (x.summary = v))} />
    </FormPanel>
  );
}

function TopicForm({ data, li, ti, edit, onDeleted }: { data: Subject; li: number; ti: number; edit: Edit; onDeleted: () => void }) {
  const level = data.levels[li];
  const tp = level.topics[ti];
  const set = (fn: (x: Topic) => void) => edit((d) => fn(d.levels[li].topics[ti]));
  const promptOf = (k: PromptKind) => tp.prompts.find((p) => p.kind === k)?.text ?? "";
  const setPrompt = (k: PromptKind, text: string) =>
    set((x) => {
      const p = x.prompts.find((pp) => pp.kind === k);
      if (p) p.text = text;
      else x.prompts.push({ kind: k, text });
    });

  return (
    <div className="space-y-5">
      <FormPanel
        title={tp.title || tp.id}
        actions={
          <span className="flex flex-wrap gap-2">
            <a href={topicHref(data.id, tp.id)} target="_blank" rel="noopener noreferrer" className={btn}>
              {A.preview}
            </a>
            <DeleteButton
              onConfirm={() => {
                edit((d) => void d.levels[li].topics.splice(ti, 1));
                onDeleted();
              }}
            />
          </span>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={A.f.title} value={tp.title} onChange={(v) => set((x) => void (x.title = v))} />
          <Field label={A.f.subtitle} value={tp.subtitle ?? ""} onChange={(v) => set((x) => void (v ? (x.subtitle = v) : delete x.subtitle))} />
          {statusField(tp.status, (v) => set((x) => void (x.status = v)))}
          <Select
            label={A.f.importance}
            value={tp.importance ?? "major"}
            options={A.importanceOpts}
            onChange={(v) => set((x) => void (v === "minor" ? (x.importance = "minor") : delete x.importance))}
          />
        </div>
        <Field label={A.f.id} value={tp.id} mono maxLength={64} hint={A.idWarning} onChange={(v) => set((x) => void (x.id = v.toLowerCase()))} />
        <Area label={A.f.description} value={tp.description} rows={4} onChange={(v) => set((x) => void (x.description = v))} />
        <StringList label={A.f.shouldKnow} items={tp.shouldKnow} onChange={(v) => set((x) => void (x.shouldKnow = v))} />
      </FormPanel>

      <FormPanel title={A.f.subtopics}>
        <SubtopicsEditor items={tp.subtopics ?? []} onChange={(v) => set((x) => void (x.subtopics = v))} />
      </FormPanel>

      <FormPanel
        title={A.f.prompts}
        actions={
          <button
            type="button"
            className={btn}
            onClick={() => window.confirm(A.templateConfirm) && set((x) => void (x.prompts = draftPrompts(x.title, level.code)))}
          >
            {A.templateFill}
          </button>
        }
      >
        {PROMPT_KINDS.map((k) => (
          <Area key={k} label={A.promptKinds[k]} value={promptOf(k)} rows={8} onChange={(v) => setPrompt(k, v)} />
        ))}
      </FormPanel>

      <FormPanel title={A.f.resources}>
        <ResourcesEditor items={tp.resources} onChange={(v) => set((x) => void (x.resources = v))} />
      </FormPanel>
    </div>
  );
}

function SubtopicsEditor({ items, onChange }: { items: Subtopic[]; onChange: (v: Subtopic[]) => void }) {
  const put = (i: number, patch: Partial<Subtopic>) =>
    onChange(
      items.map((x, j) => {
        if (j !== i) return x;
        const next: Subtopic = { ...x, ...patch };
        // empty optional fields are left out of the file
        for (const k of ["note", "source", "level"] as const) if (!next[k]) delete next[k];
        return next;
      }),
    );
  return (
    <div className="space-y-3">
      <ol className="space-y-3">
        {items.map((st, i) => (
          <li key={i} className="rounded-xl border border-rule p-3">
            <div className="flex items-start gap-2">
              <span className="tabular mt-8 w-5 shrink-0 text-right text-xs text-ink-3">{i + 1}</span>
              <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-[2fr_1fr]">
                <Field label={A.f.title} value={st.title} onChange={(v) => put(i, { title: v })} />
                <Field label={A.f.subLevel} value={st.level ?? ""} maxLength={8} onChange={(v) => put(i, { level: v })} />
                <Field label={A.f.subNote} value={st.note ?? ""} maxLength={2000} onChange={(v) => put(i, { note: v })} />
                <Field label={A.f.subSource} value={st.source ?? ""} onChange={(v) => put(i, { source: v })} />
              </div>
              <ItemTools index={i} count={items.length} label={st.title} onMove={(to) => onChange(move(items, i, to))} onRemove={() => onChange(items.filter((_, j) => j !== i))} />
            </div>
          </li>
        ))}
      </ol>
      <button type="button" className={btn} onClick={() => onChange([...items, { title: "" }])}>
        + {A.add}
      </button>
    </div>
  );
}

function ResourcesEditor({ items, onChange }: { items: Resource[]; onChange: (v: Resource[]) => void }) {
  const put = (i: number, patch: Partial<Resource>) =>
    onChange(
      items.map((x, j) => {
        if (j !== i) return x;
        const next: Resource = { ...x, ...patch };
        if (!next.note) delete next.note;
        return next;
      }),
    );
  const kinds = Object.fromEntries(RESOURCE_KINDS.map((k) => [k, A.resourceKinds[k]])) as Record<Resource["kind"], string>;
  return (
    <div className="space-y-3">
      <ol className="space-y-3">
        {items.map((r, i) => (
          <li key={i} className="rounded-xl border border-rule p-3">
            <div className="flex items-start gap-2">
              <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-[2fr_1fr]">
                <Field label={A.f.title} value={r.title} onChange={(v) => put(i, { title: v })} />
                <Select label={A.f.kind} value={r.kind} options={kinds} onChange={(v) => put(i, { kind: v })} />
                <Field label={A.f.url} value={r.url} mono maxLength={2000} placeholder="https://" onChange={(v) => put(i, { url: v.trim() })} />
                <Field label={A.f.note} value={r.note ?? ""} onChange={(v) => put(i, { note: v })} />
              </div>
              <ItemTools index={i} count={items.length} label={r.title} onMove={(to) => onChange(move(items, i, to))} onRemove={() => onChange(items.filter((_, j) => j !== i))} />
            </div>
          </li>
        ))}
      </ol>
      <button type="button" className={btn} onClick={() => onChange([...items, { title: "", url: "https://", kind: "website" }])}>
        + {A.add}
      </button>
    </div>
  );
}

function CheckpointForm({ data, ci, edit, onDeleted }: { data: Subject; ci: number; edit: Edit; onDeleted: () => void }) {
  const cp = data.checkpoints[ci];
  const set = (fn: (c: Checkpoint) => void) => edit((d) => fn(d.checkpoints[ci]));
  const levels = Object.fromEntries(data.levels.map((l) => [l.id, `${l.code} · ${l.title}`]));
  return (
    <FormPanel
      title={cp.title}
      actions={
        <DeleteButton
          onConfirm={() => {
            edit((d) => void d.checkpoints.splice(ci, 1));
            onDeleted();
          }}
        />
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={A.f.title} value={cp.title} onChange={(v) => set((x) => void (x.title = v))} />
        <Field label={A.f.id} value={cp.id} mono maxLength={64} onChange={(v) => set((x) => void (x.id = v.toLowerCase()))} />
        <Select label={A.f.afterLevel} value={cp.afterLevelId} options={levels} onChange={(v) => set((x) => void (x.afterLevelId = v))} />
        <Select label={A.f.status} value={cp.status} options={A.cpStatusOpts} onChange={(v) => set((x) => void (x.status = v))} />
      </div>
      <Area label={A.f.description} value={cp.description} rows={3} onChange={(v) => set((x) => void (x.description = v))} />
    </FormPanel>
  );
}
