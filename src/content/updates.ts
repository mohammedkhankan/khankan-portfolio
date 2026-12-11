import type { L } from "./types";

/**
 * "Latest updates" page. Newest first.
 * To add an update: copy one entry to the top of the list and edit it, then rebuild.
 * `date` is "YYYY-MM" or "YYYY-MM-DD". `project` is a slug from content/projects (optional).
 */
export type Update = {
  date: string;
  project?: string;
  title: L;
  body: L;
  points?: { ar: string[]; en: string[] };
};

export const updatesPage = {
  meta: {
    title: { ar: "آخر التطويرات", en: "Latest updates" },
    description: {
      ar: "آخر ما تغيّر في منتجات محمد خانكان: ركن، أفق للمطاعم، معازيم، ورفد.",
      en: "What's new in Mohammed Khankan's products: RUKN, OFOQ Restaurant OS, MAAZEEM and RAFD.",
    },
  },
  title: { ar: "آخر التطويرات", en: "Latest updates" },
  lead: {
    ar: "سجلّ مختصر لما أضفته وأطلقته في منتجاتي، الأحدث أولاً.",
    en: "A short log of what I've added and shipped across my products, newest first.",
  },
};

export const updates: Update[] = [
  {
    date: "2026-11",
    project: "maazeem",
    title: { ar: "واجهة جديدة لمعازيم", en: "A new homepage for MAAZEEM" },
    body: {
      ar: "أعدت تصميم الصفحة الرئيسية لمعازيم لتشرح المنتج من أول نظرة: الدعوة كما تصل للضيف على واتساب، وبطاقة الدخول، وتأكيد الحضور.",
      en: "I redesigned MAAZEEM's homepage so the product explains itself at a glance: the invitation as the guest receives it on WhatsApp, the entry card, and RSVP tracking.",
    },
  },
  {
    date: "2026-11",
    project: "maazeem",
    title: { ar: "مزايا جديدة في معازيم", en: "New in MAAZEEM" },
    body: {
      ar: "ثلاث إضافات طلبها منظمو المناسبات:",
      en: "Three additions event organizers asked for:",
    },
    points: {
      ar: [
        "إرسال رسمي عبر واتساب Meta، أو عبر بوت خاص بمعازيم.",
        "باركود يُضبط حسب المناسبة: يظهر دائماً، أو بعد قبول الدعوة فقط.",
        "تذكير بالمناسبة يُضاف إلى تقويم الضيف.",
      ],
      en: [
        "Official sending through WhatsApp via Meta, or through MAAZEEM's own bot.",
        "A QR code set per event: always visible, or shown only after the guest accepts.",
        "Event reminders added to the guest's calendar.",
      ],
    },
  },
  {
    date: "2026-11",
    project: "rafd",
    title: { ar: "رفد تتجاوز 2,000 مشترك", en: "RAFD passes 2,000 subscribers" },
    body: {
      ar: "تعمل المنصة اليوم على موقع ويب، وتطبيق أندرويد، وتطبيق ويندوز لحضور الدروس، مع نظام مالي خاص بها لإدارة الاشتراكات.",
      en: "The platform now runs on a website, an Android app and a Windows app for attending lessons, backed by its own finance system for subscriptions.",
    },
  },
  {
    date: "2026-11",
    project: "ofoq",
    title: { ar: "أفق للمطاعم في 7 مطاعم", en: "OFOQ Restaurant OS in 7 restaurants" },
    body: {
      ar: "يعمل النظام في 7 مطاعم ضمن فترة التجربة، والتعديلات القادمة تأتي مباشرة من ملاحظات فرق العمل فيها.",
      en: "The system is running in 7 restaurants during the trial, and the next changes come straight from their staff's feedback.",
    },
  },
  {
    date: "2026-11",
    project: "rukn",
    title: { ar: "أكثر من 10 متاجر على ركن", en: "10+ stores on RUKN" },
    body: {
      ar: "تجاوز عدد المتاجر على المنصة 10 متاجر، مع الدفع عبر شام كاش والتوصيل والاستلام من المتجر.",
      en: "More than 10 stores now run on the platform, with Sham Cash payments, delivery and in-store pickup.",
    },
  },
  {
    date: "2026-09-09",
    project: "ofoq",
    title: { ar: "تأسيس شركة أفق للحلول التقنية والرقمنة", en: "OFOQ Technical Solutions & Digitalization founded" },
    body: {
      ar: "جمعت منتجاتي تحت شركة واحدة تبني تطبيقات ويب وجوال، وأنظمة تشغيل للشركات، ومنصات SaaS بأسعار معقولة.",
      en: "I brought my products under one company that builds web and mobile apps, business operating systems and fairly priced SaaS platforms.",
    },
  },
  {
    date: "2024-12-12",
    project: "rafd",
    title: { ar: "انطلاق منصة رفد التعليمية", en: "RAFD launches" },
    body: {
      ar: "بدأت رفد كمنصة تعليم مساند لطلاب الجامعة الافتراضية السورية، قائمة على فكرة «من طالب إلى الطلاب».",
      en: "RAFD started as a supplementary learning platform for Syrian Virtual University students, built on a simple idea: by a student, for students.",
    },
  },
];
