"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { t } from "@/i18n";
import { localApi, localEditing } from "@/lib/admin-api";
import { SITE_TEXT_LIMITS, parseSiteTexts, type SiteTexts } from "@/lib/site-texts";
import { Area, Field, ItemTools, LocalOnly, PageTitle, SaveBar, Section, btn, move } from "./ui";

const A = t.admin;
type Home = SiteTexts["home"];

/** Admin → Sayt matnlari: the home page texts in `src/i18n/editable.json` (local file API, npm run dev only). */
export function SiteTextsEditor() {
  const [data, setData] = useState<SiteTexts | null>(null);
  const [saved, setSaved] = useState("");
  const [loadErr, setLoadErr] = useState<string[] | null>(null);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);

  const load = useCallback(async () => {
    setLoadErr(null);
    const r = await localApi<{ texts: SiteTexts }>("site-texts");
    if (!r.ok) return setLoadErr(r.errors);
    setData(r.data.texts);
    setSaved(JSON.stringify(r.data.texts));
  }, []);
  useEffect(() => {
    if (localEditing) void load();
  }, [load]);

  const dirty = data !== null && JSON.stringify(data) !== saved;
  const errors = useMemo(() => (data ? parseSiteTexts(data).errors : []), [data]);
  const set = (fn: (h: Home) => void) => {
    setNote(null);
    setData((cur) => {
      if (!cur) return cur;
      const next = structuredClone(cur);
      fn(next.home);
      return next;
    });
  };

  async function save() {
    if (!data) return;
    setSaving(true);
    const r = await localApi("site-texts", data);
    setSaving(false);
    if (r.ok) {
      setSaved(JSON.stringify(data));
      setNote({ ok: true, text: A.saved });
    } else setNote({ ok: false, text: r.errors.slice(0, 3).join(" · ") });
  }

  if (!localEditing) {
    return (
      <>
        <PageTitle>{A.siteTitle}</PageTitle>
        <LocalOnly />
      </>
    );
  }
  if (loadErr)
    return (
      <>
        <PageTitle>{A.siteTitle}</PageTitle>
        <p className="text-sm text-danger">
          {loadErr.join(" · ")}{" "}
          <button type="button" onClick={() => void load()} className={`${btn} ml-2`}>
            {A.retry}
          </button>
        </p>
      </>
    );
  if (!data) return <p className="text-sm text-ink-3">{A.loading}</p>;
  const h = data.home;
  const L = SITE_TEXT_LIMITS;

  return (
    <>
      <PageTitle>{A.siteTitle}</PageTitle>
      <SaveBar dirty={dirty} saving={saving} errors={errors} note={note} onSave={save} onDiscard={() => setData(JSON.parse(saved))} />
      <div className="max-w-4xl space-y-5">
        <Section title={A.siteHero}>
          <div className="space-y-4">
            <Field label={A.sf.eyebrow} value={h.eyebrow} maxLength={L.short} onChange={(v) => set((x) => void (x.eyebrow = v))} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={A.sf.title} value={h.title} maxLength={L.short} onChange={(v) => set((x) => void (x.title = v))} />
              <Field label={A.sf.titleEn} value={h.titleEn} lang="en" maxLength={L.short} onChange={(v) => set((x) => void (x.titleEn = v))} />
            </div>
            <Area label={A.sf.text} value={h.text} rows={3} maxLength={L.long} onChange={(v) => set((x) => void (x.text = v))} />
          </div>
        </Section>

        <Section title={A.siteFeatures}>
          <ol className="grid gap-4 md:grid-cols-3">
            {h.features.map((f, i) => (
              <li key={i} className="space-y-3">
                <Field label={`${A.sf.ftitle} ${i + 1}`} value={f.title} maxLength={L.short} onChange={(v) => set((x) => void (x.features[i].title = v))} />
                <Area label={`${A.sf.ftext} ${i + 1}`} value={f.text} rows={3} maxLength={L.long} onChange={(v) => set((x) => void (x.features[i].text = v))} />
              </li>
            ))}
          </ol>
        </Section>

        <Section title={A.siteWords}>
          <p className="-mt-2 mb-3 text-sm text-ink-3">{A.siteWordsHint}</p>
          <ol className="space-y-2">
            {h.rideWords.map((w, i) => (
              <li key={i} className="flex items-end gap-2">
                <div className="grid min-w-0 flex-1 grid-cols-3 gap-2">
                  <Field label={A.sf.en} lang="en" value={w.en} maxLength={60} onChange={(v) => set((x) => void (x.rideWords[i].en = v))} />
                  <Field label={A.sf.ipa} value={w.ipa} maxLength={60} onChange={(v) => set((x) => void (x.rideWords[i].ipa = v))} />
                  <Field label={A.sf.uz} value={w.uz} maxLength={60} onChange={(v) => set((x) => void (x.rideWords[i].uz = v))} />
                </div>
                <ItemTools index={i} count={h.rideWords.length} label={w.en} onMove={(to) => set((x) => void (x.rideWords = move(x.rideWords, i, to)))} onRemove={() => set((x) => void x.rideWords.splice(i, 1))} />
              </li>
            ))}
          </ol>
          <button type="button" className={`${btn} mt-3`} disabled={h.rideWords.length >= L.rideWords} onClick={() => set((x) => void x.rideWords.push({ en: "", ipa: "", uz: "" }))}>
            + {A.add}
          </button>
        </Section>

        <Section title={A.siteAnnouncements}>
          <ol className="space-y-2">
            {h.announcements.map((a, i) => (
              <li key={i} className="flex items-end gap-2">
                <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
                  <Field label={A.sf.en} lang="en" value={a.en} maxLength={L.short} onChange={(v) => set((x) => void (x.announcements[i].en = v))} />
                  <Field label={A.sf.uz} value={a.uz} maxLength={L.short} onChange={(v) => set((x) => void (x.announcements[i].uz = v))} />
                </div>
                <ItemTools index={i} count={h.announcements.length} label={a.en} onMove={(to) => set((x) => void (x.announcements = move(x.announcements, i, to)))} onRemove={() => set((x) => void x.announcements.splice(i, 1))} />
              </li>
            ))}
          </ol>
          <button type="button" className={`${btn} mt-3`} disabled={h.announcements.length >= L.announcements} onClick={() => set((x) => void x.announcements.push({ en: "", uz: "" }))}>
            + {A.add}
          </button>
        </Section>

        <Section title={A.siteFinal}>
          <div className="space-y-4">
            <Field label={A.sf.finalTitle} value={h.finalTitle} maxLength={L.short} onChange={(v) => set((x) => void (x.finalTitle = v))} />
            <Area label={A.sf.finalText} value={h.finalText} rows={2} maxLength={L.long} onChange={(v) => set((x) => void (x.finalText = v))} />
          </div>
        </Section>
      </div>
    </>
  );
}
