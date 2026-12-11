import type { Metadata } from "next";
import Link from "next/link";
import type { Locale } from "@/content/types";
import { updates, updatesPage } from "@/content/updates";
import { getProject } from "@/content/projects";
import { ProjectLink } from "@/components/ProjectLink";
import { ArrowUpRight } from "@/components/Icons";
import { href, isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const l = (isLocale(locale) ? locale : "ar") as Locale;
  return pageMeta({ locale: l, path: "/updates", title: updatesPage.meta.title[l], description: updatesPage.meta.description[l] });
}

function formatDate(date: string, locale: Locale) {
  const [y, m, d] = date.split("-").map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  const tag = locale === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB";
  return new Intl.DateTimeFormat(tag, d ? { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" } : { month: "long", year: "numeric", timeZone: "UTC" }).format(dt);
}

export default async function UpdatesPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return (
    <div className="container-page pb-24 pt-12 md:pt-20">
      <div className="container-text">
        <h1 className="text-h1">{updatesPage.title[locale]}</h1>
        <p className="mt-4 text-lead text-muted">{updatesPage.lead[locale]}</p>

        <ol className="mt-12 border-s border-line-strong">
          {updates.map((u, i) => {
            const p = u.project ? getProject(u.project) : undefined;
            return (
              <li key={i} className="relative ps-6 pb-12 last:pb-0">
                <span
                  className="absolute -start-[5px] top-2 size-[9px] rounded-full"
                  style={{ background: p ? p.accent.dark : "var(--color-ink)" }}
                  aria-hidden
                />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
                  <time dateTime={u.date}>{formatDate(u.date, locale)}</time>
                  {p && (
                    <ProjectLink p={p} locale={locale} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line-strong px-3 text-ink transition-colors hover:border-ink">
                      {p.name[locale]}
                      {p.url && <ArrowUpRight className="size-3.5 opacity-60" />}
                    </ProjectLink>
                  )}
                </div>
                <h2 className="mt-3 text-h3">{u.title[locale]}</h2>
                <p className="mt-2 text-ink/85">{u.body[locale]}</p>
                {u.points && (
                  <ul className="mt-3 grid gap-2 text-ink/85">
                    {u.points[locale].map((t) => (
                      <li key={t} className="flex gap-2">
                        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-muted" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {p && p.slug !== "rafd-finance" && (
                  <Link href={href(locale, `/projects/${p.slug}`)} className="mt-3 inline-flex min-h-9 items-center text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
                    {locale === "ar" ? "دراسة الحالة" : "Case study"}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
