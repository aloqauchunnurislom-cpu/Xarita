"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { t } from "@/i18n";
import { adminApi, localEditing, useAdminSession, type AdminStats } from "@/lib/admin-api";
import { botConfigured, botUsername } from "@/lib/bot-api";
import { cloudConfigured } from "@/lib/cloud";
import { PageTitle, panel } from "./ui";

export interface ContentSummary {
  id: string;
  title: string;
  levels: number;
  topics: number;
  prompts: number;
  resources: number;
  drafts: number;
}

function Stat({ value, label }: { value: number | string; label: string }) {
  return (
    <div className="border-l-[3px] border-ink pl-3">
      <p className="tabular text-2xl font-extrabold text-ink">{value}</p>
      <p className="text-sm text-ink-3">{label}</p>
    </div>
  );
}

function Check({ ok, label }: { ok: boolean; label: string }) {
  return (
    <li className="flex items-center justify-between gap-3 py-2 text-sm">
      <span className="text-ink-2">{label}</span>
      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${ok ? "bg-ok-soft text-ok" : "bg-card-2 text-ink-3"}`}>{ok ? t.admin.sys.yes : t.admin.sys.no}</span>
    </li>
  );
}

export function Dashboard({ content }: { content: ContentSummary[] }) {
  const session = useAdminSession();
  const [stats, setStats] = useState<AdminStats | null>(null);

  useEffect(() => {
    if (session?.source !== "cloud") return;
    let live = true;
    adminApi.stats().then((s) => live && setStats(s), () => {});
    return () => {
      live = false;
    };
  }, [session]);

  return (
    <>
      <PageTitle>{t.admin.dashTitle}</PageTitle>
      <div className="grid gap-5 lg:grid-cols-2">
        {content.map((c) => (
          <section key={c.id} className={`${panel} p-5`}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="font-bold text-ink">
                {t.admin.dashContent} · {c.title}
              </h2>
              <Link href="/admin/content" className="text-sm font-semibold text-ink underline-offset-4 hover:underline">
                {t.admin.dashOpen} →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <Stat value={c.levels} label={t.admin.contentStats.levels} />
              <Stat value={c.topics} label={t.admin.contentStats.topics} />
              <Stat value={c.prompts} label={t.admin.contentStats.prompts} />
              <Stat value={c.resources} label={t.admin.contentStats.resources} />
              <Stat value={c.drafts} label={t.admin.contentStats.drafts} />
            </div>
          </section>
        ))}

        <section className={`${panel} p-5`}>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-bold text-ink">{t.admin.dashBot}</h2>
            <Link href="/admin/users" className="text-sm font-semibold text-ink underline-offset-4 hover:underline">
              {t.admin.dashOpen} →
            </Link>
          </div>
          {stats ? (
            <div className="grid grid-cols-2 gap-4">
              <Stat value={stats.learners.total} label={t.admin.learnerStats.total} />
              <Stat value={stats.learners.new7d} label={t.admin.learnerStats.new7d} />
              <Stat value={stats.learners.active7d} label={t.admin.learnerStats.active7d} />
              <Stat value={stats.survey.total} label={t.admin.learnerStats.survey} />
            </div>
          ) : (
            <p className="text-sm text-ink-3">{cloudConfigured ? t.admin.remoteNeedsLogin : t.admin.noRemote}</p>
          )}
        </section>

        <section className={`${panel} p-5`}>
          <h2 className="mb-2 font-bold text-ink">{t.admin.dashSystem}</h2>
          <ul className="divide-y divide-rule">
            <Check ok={cloudConfigured} label={t.admin.sys.cloud} />
            <Check ok={Boolean(botUsername)} label={t.admin.sys.botUser} />
            <Check ok={botConfigured} label={t.admin.sys.botApi} />
            <Check ok={Boolean(session)} label={t.admin.sys.session} />
            <Check ok={localEditing} label={t.admin.sys.local} />
          </ul>
        </section>
      </div>
    </>
  );
}
