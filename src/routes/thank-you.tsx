import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpLeft,
  Check,
  Clock3,
  Mail,
  MailQuestion,
  ShieldCheck,
} from "lucide-react";
import { buildHead } from "@/components/site/seo";

export const Route = createFileRoute("/thank-you")({
  head: () =>
    buildHead({
      title: "تم استلام شكواك بنجاح | منصة حماية المستهلك",
      description:
        "شكرًا لتقديم شكواك عبر منصة حماية المستهلك. تم استلام الطلب وبدأت عملية المراجعة.",
      path: "/thank-you",
    }),
  component: ThankYouPage,
});

/* ───────── حركات الصفحة (مرة واحدة عند التحميل + تحترم تقليل الحركة) ───────── */
const css = `
@keyframes ty-draw   { to { stroke-dashoffset: 0; } }
@keyframes ty-pop    { 0% { transform: scale(0); } 100% { transform: scale(1); } }
@keyframes ty-rise   { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes ty-ripple { 0% { transform: scale(.7); opacity: 0; } 20% { opacity: .35; } 100% { transform: scale(1.9); opacity: 0; } }
@keyframes ty-sweep  { 0% { transform: translateX(120%); } 100% { transform: translateX(-260%); } }

.ty-rise   { opacity: 0; animation: ty-rise .65s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
.ty-ring   { stroke-dasharray: 1; stroke-dashoffset: 1; transform: rotate(-90deg); transform-origin: center; transform-box: fill-box; animation: ty-draw .9s .1s cubic-bezier(.65,0,.35,1) forwards; }
.ty-disc   { transform: scale(0); transform-origin: center; transform-box: fill-box; animation: ty-pop .45s .65s cubic-bezier(.34,1.56,.64,1) forwards; }
.ty-check  { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ty-draw .45s 1s ease-out forwards; }
.ty-ripple { opacity: 0; animation: ty-ripple 1.9s 1s ease-out 2 both; }
.ty-sweep  { animation: ty-sweep 2.2s ease-in-out infinite; }

@media (prefers-reduced-motion: reduce) {
  .ty-rise, .ty-ring, .ty-disc, .ty-check, .ty-sweep { animation: none !important; }
  .ty-rise  { opacity: 1; }
  .ty-ring, .ty-check { stroke-dashoffset: 0; }
  .ty-disc  { transform: none; }
  .ty-ripple { display: none; }
}
`;

const rise = (ms: number) => ({ ["--d" as string]: `${ms}ms` }) as React.CSSProperties;

function ThankYouPage() {
  return (
    <section
      dir="rtl"
      className="relative min-h-[100svh] overflow-hidden bg-[var(--color-background)] font-sans"
    >
      <style>{css}</style>

      {/* خلفية: شبكة ناعمة تتلاشى نحو الأسفل + توهّج علوي */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg,#0A0A0C 0,#0A0A0C 1px,transparent 1px,transparent 32px),repeating-linear-gradient(90deg,#0A0A0C 0,#0A0A0C 1px,transparent 1px,transparent 32px)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 55% at 50% 0%, #000 25%, transparent 80%)",
            maskImage:
              "radial-gradient(ellipse 70% 55% at 50% 0%, #000 25%, transparent 80%)",
          }}
        />
        <div className="absolute left-1/2 top-[-160px] h-[380px] w-[560px] -translate-x-1/2 rounded-full bg-neutral-300/40 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-2xl flex-col items-center justify-center px-4 py-10 sm:py-16">
        {/* ===================== علامة النجاح ===================== */}
        <div className="relative mb-6 grid h-24 w-24 place-items-center sm:mb-8">
          <span className="ty-ripple absolute inset-0 rounded-full border border-[#0A0A0C]" />
          <span
            className="ty-ripple absolute inset-0 rounded-full border border-[#0A0A0C]"
            style={{ animationDelay: "1.35s" }}
          />
          <svg viewBox="0 0 96 96" className="relative h-24 w-24" aria-hidden="true">
            <circle cx="48" cy="48" r="44" fill="none" stroke="#0A0A0C" strokeOpacity=".1" strokeWidth="2" />
            <circle
              className="ty-ring"
              cx="48"
              cy="48"
              r="44"
              fill="none"
              stroke="#0A0A0C"
              strokeWidth="2.5"
              strokeLinecap="round"
              pathLength={1}
            />
            <circle className="ty-disc" cx="48" cy="48" r="32" fill="#0A0A0C" />
            <path
              className="ty-check"
              d="M35 49.5l9 9 18-20"
              fill="none"
              stroke="#fff"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
            />
          </svg>
        </div>

        {/* ===================== العنوان ===================== */}
        <div className="ty-rise text-center" style={rise(250)}>
          <span className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#0A0A0C] backdrop-blur-sm sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            تم تسجيل الطلب بنجاح
          </span>

          <h1 className="mt-4 text-balance text-[2rem] font-black leading-[1.25] text-[var(--color-foreground)] sm:text-5xl sm:leading-[1.2]">
            وصلت شكواك
            <span className="text-gradient mt-1 block text-[1.5rem] font-extrabold leading-snug sm:text-4xl">
              وبدأنا بمراجعتها
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-md text-[15px] leading-7 text-[var(--color-muted-foreground)] sm:text-base">
            شكرًا لثقتك بـ
            <span className="font-bold text-[var(--color-foreground)]"> منصة حماية المستهلك</span>
            . سجّلنا بياناتك، وسنوافيك بكل جديد عبر بريدك الإلكتروني.
          </p>
        </div>

        {/* ===================== بطاقة الحالة (تذكرة داكنة) ===================== */}
        <div
          className="ty-rise relative mt-8 w-full overflow-hidden rounded-[var(--radius-card)] bg-[#0A0A0C] text-white shadow-[var(--shadow-soft)] sm:mt-10"
          style={rise(400)}
        >
          {/* لمسة مائلة تعكس شريط الإحصائيات في الصفحة الرئيسية */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 top-0 h-full w-28 -skew-x-12 bg-white/[0.035]"
          />

          <div className="relative p-5 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-neutral-400">حالة الطلب</p>
                <p className="mt-1 text-lg font-black sm:text-xl">قيد المراجعة والتوثيق</p>
              </div>
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/10">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>

            {/* شريط التقدّم: 3 مراحل */}
            <div className="mt-6" role="progressbar" aria-valuemin={0} aria-valuemax={3} aria-valuenow={1} aria-label="مراحل معالجة الشكوى">
              <div className="grid grid-cols-3 gap-2">
                <span className="h-1.5 rounded-full bg-white" />
                <span className="relative h-1.5 overflow-hidden rounded-full bg-white/20">
                  <span className="ty-sweep absolute inset-y-0 right-0 w-2/5 rounded-full bg-white" />
                </span>
                <span className="h-1.5 rounded-full bg-white/20" />
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2 text-xs">
                <span className="flex items-center gap-1 font-semibold text-white">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  الاستلام
                </span>
                <span className="font-semibold text-white/90">المراجعة</span>
                <span className="font-medium text-white/40">التواصل</span>
              </div>
            </div>
          </div>

          {/* فاصل التذكرة المثقوب */}
          <div className="relative h-px">
            <div className="mx-6 border-t border-dashed border-white/20" />
            <span className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[var(--color-background)]" />
            <span className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[var(--color-background)]" />
          </div>

          <div className="relative grid gap-4 p-5 sm:grid-cols-2 sm:gap-0 sm:p-7 sm:pb-6 sm:pt-6">
            <div className="flex items-start gap-3 sm:pe-6">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-neutral-400">الرقم المرجعي</p>
                <p className="mt-1 text-sm font-bold">سيصلك على بريدك الإلكتروني</p>
              </div>
            </div>
            <div className="flex items-start gap-3 border-t border-white/10 pt-4 sm:border-s sm:border-t-0 sm:ps-6 sm:pt-0">
              <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-neutral-400">أول تحديث متوقع</p>
                <p className="mt-1 text-sm font-bold">خلال 24 ساعة عمل</p>
              </div>
            </div>
          </div>
        </div>

        {/* ===================== ما الخطوات القادمة ===================== */}
        <div
          className="ty-rise mt-4 w-full rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-soft)] sm:p-7"
          style={rise(550)}
        >
          <h2 className="text-base font-black text-[var(--color-foreground)] sm:text-lg">
            ما الذي سيحدث الآن؟
          </h2>

          <ol className="mt-5">
            {/* 1 — مكتملة */}
            <li className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0A0A0C] text-white">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="mt-1.5 w-px flex-1 bg-neutral-900/80" />
              </div>
              <div className="pb-6">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-bold text-[var(--color-foreground)]">تم استلام الشكوى</p>
                  <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] font-semibold text-neutral-600">
                    مكتملة
                  </span>
                </div>
                <p className="mt-1 text-[13px] leading-6 text-[var(--color-muted-foreground)]">
                  سُجّلت بياناتك لدينا بنجاح وأُسندت إلى فريق المراجعة.
                </p>
              </div>
            </li>

            {/* 2 — الحالية */}
            <li className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-[#0A0A0C] bg-white text-[#0A0A0C]">
                  <span className="absolute inset-0 animate-ping rounded-full border border-[#0A0A0C]/40 motion-reduce:animate-none" />
                  <Clock3 className="relative h-4 w-4" aria-hidden="true" />
                </span>
                <span className="mt-1.5 w-px flex-1 border-s border-dashed border-neutral-300" />
              </div>
              <div className="pb-6">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-bold text-[var(--color-foreground)]">المراجعة والتوثيق</p>
                  <span className="rounded-full bg-[#0A0A0C] px-2 py-0.5 text-[11px] font-semibold text-white">
                    قيد التنفيذ
                  </span>
                </div>
                <p className="mt-1 text-[13px] leading-6 text-[var(--color-muted-foreground)]">
                  يتحقق فريقنا من تفاصيل الشكوى ويصنّفها لتصل إلى الجهة المناسبة.
                </p>
              </div>
            </li>

            {/* 3 — لاحقًا */}
            <li className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--color-border)] bg-[var(--color-muted)] text-[var(--color-muted-foreground)]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <div className="opacity-70">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-bold text-[var(--color-foreground)]">التواصل معك</p>
                  <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] font-semibold text-neutral-500">
                    لاحقًا
                  </span>
                </div>
                <p className="mt-1 text-[13px] leading-6 text-[var(--color-muted-foreground)]">
                  نرسل لك الرقم المرجعي وأي تحديثات على بريدك الإلكتروني.
                </p>
              </div>
            </li>
          </ol>
        </div>

        {/* ===================== تنبيه البريد ===================== */}
        <div
          className="ty-rise mt-4 flex w-full items-start gap-3 rounded-[var(--radius-box)] border border-[var(--color-border)] bg-white/70 px-4 py-3.5 backdrop-blur-sm"
          style={rise(650)}
        >
          <MailQuestion className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0C]" aria-hidden="true" />
          <p className="text-[13px] leading-6 text-[var(--color-muted-foreground)]">
            <span className="font-bold text-[var(--color-foreground)]">لم يصلك البريد؟ </span>
            تفقّد مجلد الرسائل غير المرغوب فيها (Spam)، فقد تصل الرسائل الآلية إليه أحيانًا.
          </p>
        </div>

        {/* ===================== الأزرار ===================== */}
        <div
          className="ty-rise mt-7 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center"
          style={rise(750)}
        >
          <Link
            to="/"
            className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-[var(--radius-btn)] bg-[#0A0A0C] px-7 py-3 text-[15px] font-bold text-white shadow-md transition-all hover:bg-[#1F2023] active:scale-[0.98] sm:order-2 sm:text-sm"
          >
            <span>العودة للصفحة الرئيسية</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-transform sm:group-hover:-translate-x-1">
              <ArrowUpLeft className="h-3.5 w-3.5 text-white" aria-hidden="true" />
            </span>
          </Link>

          <Link
            to="/"
            hash="complaint-form"
            className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-btn)] border border-neutral-300 bg-white px-7 py-3 text-[15px] font-semibold text-[#0A0A0C] transition-all hover:border-neutral-400 hover:bg-neutral-100 active:scale-[0.98] sm:order-1 sm:text-sm"
          >
            تقديم شكوى جديدة
          </Link>
        </div>

        {/* ===================== طمأنة ===================== */}
        <p
          className="ty-rise mt-7 flex items-center justify-center gap-2 text-center text-xs font-medium leading-5 text-[var(--color-muted-foreground)]"
          style={rise(850)}
        >
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          بياناتك محمية ويتم التعامل معها بسرية وفق معايير دولة الإمارات
        </p>
      </div>
    </section>
  );
}
