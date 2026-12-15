"use client";

import React from "react";
import { ShieldCheck, Zap, FileCheck2, Headphones, ArrowLeft, LucideIcon } from "lucide-react";

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  desc: string;
  badge: string;
}

export const whyUs: FeatureItem[] = [
  { 
    icon: ShieldCheck, 
    title: "منصة معتمدة وموثوقة", 
    desc: "معايير مهنية وقانونية صارمة لضمان موثوقية وحماية كافة الأطراف والتعاملات التجارية.",
    badge: "موثوقية تامة"
  },
  { 
    icon: Zap, 
    title: "معالجة سريعة وفعالة", 
    desc: "بدء مراجعة الشكوى وتوثيق المستندات واتخاذ الإجراءات الأولية خلال 24 ساعة عمل.",
    badge: "سرعة استجابة"
  },
  { 
    icon: FileCheck2, 
    title: "توثيق قانوني متكامل", 
    desc: "إصدار ملف مرجعي موحد للشكوى يمكن اعتماده والرجوع إليه في كافة المتابعات الرسمية.",
    badge: "توثيق رسمي"
  },
  { 
    icon: Headphones, 
    title: "دعم مخصص للمستهلك", 
    desc: "فريق استشاري متفهم للأنظمة واللوائح المحلية يدعم المستهلك خطوة بخطوة.",
    badge: "متابعة مستمرة"
  },
];

interface WhyUsSectionProps {
  onPrimaryClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function WhyUsSection({ onPrimaryClick }: WhyUsSectionProps) {
  return (
    <section id="why-us" dir="rtl" className="relative bg-[var(--color-navy)] backdrop-blur-xl py-20 md:py-28 text-white overflow-hidden border-y border-[var(--color-gold)]/20">
      
      {/* توهج دافئ صحراوي بالخلفية */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[var(--color-blue-glow)]/15 blur-[120px] pointer-events-none" />

      <div className="container-page relative z-10 grid gap-12 lg:grid-cols-12 lg:items-center">
        
        {/* الجزء الأيمن: العنوان والنص التوضيحي مع الزر */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-navy-800)]/80 text-[var(--color-gold-light)] text-xs font-bold border border-[var(--color-gold)]/30 backdrop-blur-md">
            <span>مزايا الخدمات الرقمية</span>
          </div>
          
          <h2 className="text-3xl font-black text-white md:text-4xl leading-tight tracking-tight">
            لماذا تعتبر منصتنا الخيار الأفضل لتوثيق شكواك؟
          </h2>
          
          <p className="text-sm md:text-base text-[var(--color-gold-lighter)]/80 font-normal leading-relaxed">
            نوفر لك بيئة رقمية متكاملة وسلسة تجمع بين السرعة الفائقة والشفافية التامة في التعامل مع القضايا والشكاوى التجارية في كافة مدن ومناطق الدولة.
          </p>

          <div className="pt-2">
            <a
              href="#complaint-form"
              onClick={onPrimaryClick}
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[var(--color-gold)] hover:bg-[var(--color-gold-hover)] px-7 py-3.5 text-sm font-bold text-[var(--color-navy)] shadow-[var(--shadow-gold)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 border border-[var(--color-gold-light)]/40"
            >
              <span>تقديم شكوى جديدة</span>
              <ArrowLeft className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* الجزء الأيسر: شبكة الكروت */}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {whyUs.map((w, idx) => (
            <div
              key={idx}
              className="group relative bg-[var(--color-navy-800)]/50 hover:bg-[var(--color-navy-700)]/70 rounded-2xl border border-[var(--color-gold)]/15 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:border-[var(--color-gold)]/40 backdrop-blur-md flex flex-col justify-between space-y-6"
            >
              {/* رأس الكارت (الأيقونة والشارة) */}
              <div className="flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--color-navy-950)]/80 text-[var(--color-gold-light)] shadow-sm border border-[var(--color-gold)]/30 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[var(--color-gold)] group-hover:text-[var(--color-navy)] group-hover:border-transparent">
                  <w.icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[var(--color-navy-950)]/60 text-[var(--color-gold-light)] border border-[var(--color-gold)]/20 shadow-xs">
                  {w.badge}
                </span>
              </div>

              {/* محتوى الكارت */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-[var(--color-gold-light)] transition-colors">
                  {w.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[var(--color-gold-lighter)]/70 font-normal">
                  {w.desc}
                </p>
              </div>

              {/* خط تزييني سفلي خفيف يتفاعل مع الهفر */}
              <div className="h-0.5 w-full bg-[var(--color-navy-950)] rounded-full overflow-hidden">
                <div className="h-full w-0 bg-[var(--color-gold)] transition-all duration-300 group-hover:w-full" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}