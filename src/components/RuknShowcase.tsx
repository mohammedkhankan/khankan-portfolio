import type { L, Locale } from "@/content/types";
import { getMedia } from "@/lib/media";
import { MediaImg } from "./Media";
import { ExternalLink } from "./Footer";
import { ArrowUpRight } from "./Icons";

const STORE = "https://rawan.ruknshop.com/";

const t = {
  eyebrow: { ar: "من الواجهة إلى الطلب", en: "From storefront to order" },
  title: { ar: "متجر حقيقي يعمل على ركن", en: "A real store running on RUKN" },
  lead: {
    ar: "متجر روان للخدمات المكتبية واحد من المتاجر المبنية على ركن: هوية خاصة، ورابط خاص، وتجربة شراء مصممة للجوال أولاً.",
    en: "Rawan Office Services is one of the stores built on RUKN: its own brand, its own link, and a buying flow designed for mobile first.",
  },
  visit: { ar: "زُر متجر روان", en: "Visit Rawan's store" },
  stepsTitle: { ar: "ثلاث خطوات من الفكرة إلى أول طلب", en: "Three steps from idea to first order" },
} satisfies Record<string, L>;

const badges: { text: L; pos: string; ltr?: boolean }[] = [
  { text: { ar: "هوية المتجر وألوانه", en: "The store's own brand" }, pos: "top-[6%] start-[2%]" },
  { text: { ar: "rawan.ruknshop.com", en: "rawan.ruknshop.com" }, pos: "top-[2%] end-[8%]", ltr: true },
  { text: { ar: "أقسام وعروض وخصومات", en: "Categories, offers, discounts" }, pos: "bottom-[30%] start-[24%]" },
  { text: { ar: "زر شراء ثابت على الجوال", en: "Sticky buy bar on mobile" }, pos: "bottom-[12%] end-[22%]" },
];

const steps: { title: L; body: L }[] = [
  {
    title: { ar: "أنشئ متجرك", en: "Open your store" },
    body: { ar: "حساب جديد وتجربة مجانية 30 يوماً، بلا بطاقة بنكية ولا سجل تجاري.", en: "A new account and a 30-day free trial, no bank card or trade licence needed." },
  },
  {
    title: { ar: "خصّصه بهويتك", en: "Make it yours" },
    body: { ar: "محرر بصري وثيمات، مع معاينة حية على الكمبيوتر والجوال.", en: "A visual editor and themes, with a live preview on desktop and mobile." },
  },
  {
    title: { ar: "استقبل الطلبات", en: "Take orders" },
    body: { ar: "طلبات بمراحل واضحة، ودفع عبر شام كاش مع إيصال التحويل، وتوصيل أو استلام.", en: "Orders in clear stages, Sham Cash payments with the transfer receipt, delivery or pickup." },
  },
];

/** RUKN-only stage: the live storefront on desktop and mobile, then the merchant journey. */
export function RuknShowcase({ locale, features }: { locale: Locale; features: L[] }) {
  const media = getMedia("rukn-stage");
  const [browser, home, product] = ["00-browser", "01-phone-home", "02-phone-product"].map((f) => media.find((m) => m.file === f));
  if (!browser || !home || !product) return null;
  const rtl = locale === "ar";
  const loop = [...features, ...features];

  return (
    <section aria-labelledby="stage-h" data-theme="dark" className="rukn-stage relative overflow-hidden py-20 text-[#eef5ef] md:py-28">
      <div className="container-page relative">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="text-sm text-[#9fd3ab]">{t.eyebrow[locale]}</p>
            <h2 id="stage-h" className="mt-3 text-h1">{t.title[locale]}</h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-[#c4d8c9]">{t.lead[locale]}</p>
            <ExternalLink locale={locale} href={STORE} className="btn mt-6 bg-[#f0c75e] text-[#1d1a10] hover:bg-white">
              {t.visit[locale]} <ArrowUpRight className={rtl ? "-scale-x-100" : ""} />
            </ExternalLink>
          </div>
        </div>

        {/* The stage itself: browser in the back, two phones in front. */}
        <div className="relative mx-auto mt-14 max-w-6xl md:mt-20">
          <div className="relative mx-auto w-[86%] md:w-[74%]">
            <div className="stage-glow" aria-hidden />
            <MediaImg slug="rukn-stage" item={browser} locale={locale} sizes="(min-width: 1280px) 850px, 74vw" className="relative h-auto w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.45)]" />
          </div>
          <div className="floaty absolute -bottom-6 start-0 w-[30%] md:-bottom-10 md:w-[21%]" style={{ ["--r" as string]: rtl ? "4deg" : "-4deg" }}>
            <MediaImg slug="rukn-stage" item={home} locale={locale} sizes="(min-width: 768px) 240px, 30vw" className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]" />
          </div>
          <div className="floaty floaty-late absolute -bottom-10 end-0 w-[28%] md:-bottom-16 md:w-[19%]" style={{ ["--r" as string]: rtl ? "-5deg" : "5deg" }}>
            <MediaImg slug="rukn-stage" item={product} locale={locale} sizes="(min-width: 768px) 220px, 28vw" className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]" />
          </div>
          <ul className="pointer-events-none absolute inset-0 hidden lg:block" aria-label={t.title[locale]}>
            {badges.map((b, i) => (
              <li key={i} className={`stage-badge absolute ${b.pos}`} style={{ animationDelay: `${i * 0.9}s` }}>
                <span className="size-2 rounded-full bg-[#f0c75e]" aria-hidden />
                <span dir={b.ltr ? "ltr" : undefined}>{b.text[locale]}</span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="mt-20 flex flex-wrap gap-2 lg:hidden">
          {badges.map((b, i) => (
            <li key={i} className="stage-badge static"><span className="size-2 rounded-full bg-[#f0c75e]" aria-hidden /><span dir={b.ltr ? "ltr" : undefined}>{b.text[locale]}</span></li>
          ))}
        </ul>

        {/* The merchant journey. */}
        <h3 className="mt-20 font-display text-h3 md:mt-32">{t.stepsTitle[locale]}</h3>
        <ol className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius-lg)] bg-white/10 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={i} className="relative bg-[#0f2f1f] p-7 md:p-9">
              <span className="step-num block font-display text-[4.5rem] font-semibold leading-none tabular-nums" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-6 font-display text-h4">{s.title[locale]}</p>
              <p className="mt-2 text-sm text-[#b7cdbd]">{s.body[locale]}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Everything inside the merchant dashboard, as a slow ticker. */}
      <div className="mt-16 overflow-hidden border-y border-white/10 py-5 md:mt-24" aria-hidden>
        <div className={`marquee flex w-max gap-10 whitespace-nowrap font-display text-h4 text-[#d7e7da] ${rtl ? "marquee-rtl" : ""}`}>
          {loop.map((f, i) => (
            <span key={i} className="flex items-center gap-10">{f[locale]}<span className="size-1.5 rounded-full bg-[#f0c75e]" /></span>
          ))}
        </div>
      </div>
      <ul className="sr-only">{features.map((f, i) => <li key={i}>{f[locale]}</li>)}</ul>
    </section>
  );
}
