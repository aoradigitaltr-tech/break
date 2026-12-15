"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ShieldCheck,
  Gift,
  Clock,
  Scale,
  FileCheck2,
  FileText,
  Send,
  Check,
} from "lucide-react";
import {
  motion,
  useInView,
  animate,
  useReducedMotion,
  type Variants,
} from "framer-motion";

interface HeroProps {
  onPrimaryClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/* حركة الدخول: تسلسل واحد هادئ عند تحميل الصفحة فقط */
const column: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

/* ---------------------------------- عدّاد --------------------------------- */
function CountUp({
  to,
  suffix = "",
  prefix = "",
  duration = 1,
  ltr = false,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  ltr?: boolean;
}) {
  const reduce = !!useReducedMotion();
  const [count, setCount] = useState(reduce ? to : 0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (reduce) {
      setCount(to);
      return;
    }
    if (!isInView) return;
    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate(v) {
        setCount(Math.floor(v));
      },
    });
    return () => controls.stop();
  }, [isInView, to, duration, reduce]);

  return (
    <span
      ref={ref}
      dir={ltr ? "ltr" : undefined}
      className={`tabular-nums ${ltr ? "inline-block" : ""}`}
    >
      {prefix}
      {count.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/* ------------------------- لوحة ملف الطلب (بدون صورة) ------------------------- */
const STEPS = [
  { icon: FileText, label: "تعبئة بيانات الشكوى" },
  { icon: Scale, label: "صياغة قانونية للشكوى" },
  { icon: Send, label: "رفعها للجهات المعنية" },
];

function CaseFilePanel({ reduce }: { reduce: boolean }) {
  // 0..2 : الخطوة الجارية — 3 : اكتمل المسار (يتوقف عندها ولا يعيد الدوران)
  const [active, setActive] = useState(reduce ? 3 : 0);

  useEffect(() => {
    if (reduce) {
      setActive(3);
      return;
    }
    if (active >= 3) return;
    const id = setTimeout(() => setActive((a) => a + 1), 1700);
    return () => clearTimeout(id);
  }, [active, reduce]);

  const done = active === 3;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      {/* ظلّ مُزاح بسيط يعطي إحساس ورقة مرفوعة عن الخلفية */}
      <span
        aria-hidden
        className="absolute inset-0 translate-x-2.5 translate-y-2.5 border border-teal/30 bg-aqua-light/60"
      />

      <div className="relative border border-border bg-white">
        {/* رأس اللوحة */}
        <div className="flex items-center justify-between gap-3 bg-navy px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-aqua" aria-hidden />
            <span className="text-sm font-bold text-white sm:text-base">طلب توثيق شكوى</span>
          </div>
          <span
            className={`border px-3 py-1 text-xs font-semibold transition-colors duration-500 ${
              done
                ? "border-aqua bg-aqua text-navy"
                : "border-white/25 bg-white/5 text-white"
            }`}
            role="status"
          >
            {done ? "مكتمل" : "قيد المعالجة"}
          </span>
        </div>

        {/* الخطوات */}
        <ol className="divide-y divide-border">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const isDone = i < active;
            const isCurrent = i === active;
            return (
              <li
                key={s.label}
                aria-current={isCurrent ? "step" : undefined}
                className={`relative flex items-center gap-4 px-5 py-4 transition-colors duration-500 sm:px-6 sm:py-5 ${
                  isCurrent ? "bg-aqua-lighter" : "bg-white"
                }`}
              >
                {/* شريط جانبي يظهر عند الخطوة الجارية */}
                <span
                  aria-hidden
                  className={`absolute inset-y-0 start-0 w-1 bg-teal transition-opacity duration-500 ${
                    isCurrent ? "opacity-100" : "opacity-0"
                  }`}
                />
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center border transition-colors duration-500 ${
                    isDone
                      ? "border-teal bg-teal text-white"
                      : isCurrent
                      ? "border-teal bg-white text-teal-dark"
                      : "border-border bg-white text-muted-foreground"
                  }`}
                >
                  {isDone ? (
                    <Check className="h-5 w-5" aria-hidden />
                  ) : (
                    <Icon className="h-[18px] w-[18px]" aria-hidden />
                  )}
                </span>
                <span
                  className={`flex-1 text-sm font-semibold transition-colors duration-500 sm:text-base ${
                    isDone || isCurrent ? "text-navy" : "text-muted-foreground"
                  }`}
                >
                  {s.label}
                </span>
                {isCurrent && !reduce && (
                  <motion.span
                    aria-hidden
                    className="h-2 w-2 bg-teal"
                    animate={{ opacity: [1, 0.25, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
              </li>
            );
          })}
        </ol>

        {/* شريط التقدّم: ثلاث مقاطع بعدد الخطوات */}
        <div className="grid grid-cols-3 gap-1 border-t border-border px-5 py-4 sm:px-6" aria-hidden>
          {STEPS.map((_, i) => (
            <span key={i} className="h-1.5 overflow-hidden bg-muted">
              <span
                className="block h-full w-full origin-right bg-teal transition-transform duration-700 ease-out"
                style={{ transform: `scaleX(${i < active ? 1 : 0})` }}
              />
            </span>
          ))}
        </div>

        {/* تذييل اللوحة */}
        <div className="grid grid-cols-1 divide-y divide-border border-t border-border bg-aqua-lighter/60 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:divide-x-reverse">
          <div className="flex items-center gap-3 px-5 py-3.5 sm:px-6">
            <Gift className="h-4 w-4 shrink-0 text-teal-dark" aria-hidden />
            <span className="text-xs font-bold text-navy sm:text-sm">خدمة مجانية بالكامل</span>
          </div>
          <div className="flex items-center gap-3 px-5 py-3.5 sm:px-6">
            <Clock className="h-4 w-4 shrink-0 text-teal-dark" aria-hidden />
            <span className="text-xs font-bold text-navy sm:text-sm">متابعة الطلب من مكان واحد</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------------------------------- الهيرو --------------------------------- */
export function HeroSection({ onPrimaryClick }: HeroProps) {
  const reduce = !!useReducedMotion();

  const stats = [
    { icon: Gift, value: <CountUp to={100} suffix="%" duration={1} />, label: "خدمة مجانية بالكامل" },
    { icon: Clock, value: <CountUp to={24} suffix=" ساعة" duration={0.8} />, label: "متوسط وقت الاستجابة" },
    { icon: Scale, value: "تأطير كامل", label: "صياغة قانونية للشكوى" },
    { icon: FileCheck2, value: <CountUp to={10000} prefix="+" duration={1.2} ltr />, label: "طلب تم توثيقه" },
  ];

  /* شبكة خطوط خفيفة جداً بدل التوهجات المتحركة */
  const grid: React.CSSProperties = {
    backgroundImage:
      "linear-gradient(to left, rgba(7,27,43,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(7,27,43,0.05) 1px, transparent 1px)",
    backgroundSize: "56px 56px",
    maskImage: "linear-gradient(to bottom, #000 0%, transparent 85%)",
    WebkitMaskImage: "linear-gradient(to bottom, #000 0%, transparent 85%)",
  };

  const focusRing =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal";

  return (
    <div dir="rtl" className="w-full bg-background text-right">
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-aqua-lighter to-white">
        {/* شريط علوي رفيع بلون الهوية */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-navy" />
        <div aria-hidden className="pointer-events-none absolute inset-0" style={grid} />

        <div className="container-page relative z-10 grid grid-cols-1 items-center gap-14 pb-14 pt-16 md:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pb-20 lg:pt-24 [&>*]:min-w-0">
          {/* ---- النص (يمين) ---- */}
          <motion.div
            variants={column}
            initial={reduce ? false : "hidden"}
            animate="visible"
            className="flex flex-col items-start"
          >
            <motion.div
              variants={rise}
              className="inline-flex items-center gap-2.5 border border-border border-s-4 border-s-teal bg-white px-4 py-2 text-xs font-medium text-navy sm:text-sm"
            >
              <ShieldCheck className="h-4 w-4 shrink-0 text-teal-dark" aria-hidden />
              <span>منصة الكترونية لتوثيق الشكاوى — دولة الإمارات</span>
            </motion.div>

            {/* العنوان: كشف أفقي واحد من اليمين، بدون تلوين كلمات منفردة */}
            <motion.h1
              initial={reduce ? false : { clipPath: "inset(0 0 0 100%)" }}
              animate={{ clipPath: "inset(0 0 0 0%)" }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
              className="mt-7 max-w-full text-[2rem] font-extrabold leading-[1.3] text-navy sm:whitespace-nowrap sm:text-5xl lg:text-[2.6rem] xl:text-5xl 2xl:text-[3.25rem]"
            >
              منصة حماية المستهلك
            </motion.h1>

            {/* خط يُرسَم تحت العنوان */}
            <motion.span
              aria-hidden
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.85 }}
              className="mt-3 block h-0.5 w-28 origin-right bg-teal"
            />

            <motion.p
              variants={rise}
              className="mt-7 max-w-xl text-base leading-[2] text-muted-foreground sm:text-lg"
            >
              منصة رقمية لتقديم شكاوى المستهلكين وملاحظاتهم بسهولة، مع تنظيم بيانات الشكوى وتسهيل متابعة الطلب من مكان واحد.
            </motion.p>

            <motion.div
              variants={rise}
              className="mt-9 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row"
            >
              <a
                href="#complaint-form"
                onClick={onPrimaryClick}
                className={`group inline-flex items-center justify-center gap-2.5 rounded-sm bg-teal px-8 py-4 text-sm font-bold text-white transition-colors duration-200 hover:bg-teal-hover ${focusRing}`}
              >
                <span>تقديم طلب توثيق شكوى</span>
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden
                />
              </a>
              <a
                href="#how-it-works"
                className={`inline-flex items-center justify-center rounded-sm border border-navy/30 bg-white px-8 py-4 text-sm font-semibold text-navy transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white ${focusRing}`}
              >
                دليل الإجراءات
              </a>
            </motion.div>
          </motion.div>

          {/* ---- لوحة ملف الطلب (يسار) ---- */}
          <CaseFilePanel reduce={reduce} />
        </div>

        {/* ============ STATS (جزء من الهيرو، جدول مسطّح) ============ */}
        <div className="container-page relative z-10 pb-12 lg:pb-16">
          <dl className="grid grid-cols-2 divide-x divide-x-reverse divide-border border border-border bg-white lg:grid-cols-4">
            {stats.map((s, idx) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={idx}
                  initial={reduce ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, ease: EASE, delay: idx * 0.08 }}
                  className={`flex flex-col items-start gap-3 px-5 py-6 sm:px-7 sm:py-7 ${
                    idx > 1 ? "border-t border-border lg:border-t-0" : ""
                  }`}
                >
                  <Icon className="h-5 w-5 text-teal-dark" aria-hidden />
                  <dd className="text-2xl font-bold text-navy sm:text-3xl">{s.value}</dd>
                  <dt className="text-xs text-muted-foreground sm:text-sm">{s.label}</dt>
                </motion.div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section className="container-page py-16 md:py-24">
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-4">
            <h2 className="border-s-4 border-teal ps-4 text-3xl font-bold text-foreground sm:text-4xl">
              من نحن
            </h2>
          </div>
          <p className="text-base leading-[2] text-muted-foreground sm:text-xl lg:col-span-8 lg:border-e lg:border-border lg:pe-10">
            خدمة إلكترونية متخصصة في إعادة تأطير وصياغة الشكاوى التجارية في دولة الإمارات، لضمان استيفائها للبيانات والمستندات المطلوبة قبل رفعها للجهات المعنية.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
