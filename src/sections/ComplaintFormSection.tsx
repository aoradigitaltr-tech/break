"use client";

import React from "react";
import { FileCheck2 } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { ComplaintForm } from "@/components/site/ComplaintForm";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function ComplaintFormSection() {
  return (
    <section
      aria-label="قسم تقديم الشكوى التجارية"
      className="relative overflow-hidden bg-slate-50/80 pt-20 pb-16 md:pt-28 md:pb-24"
    >
      {/* المحتوى الرئيسي */}
      <div className="container-page relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* العناوين والشارة */}
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeInUp}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/15 px-3.5 py-1 text-xs font-semibold text-amber-900"
          >
            <FileCheck2 className="h-3.5 w-3.5 text-[var(--color-gold)]" />
            <span>معالجة فورية وتوثيق محمي</span>
          </motion.div>

          <motion.h2
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeInUp}
            className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight leading-[1.3] text-slate-900"
          >
            قدّم شكواك التجارية الآن
          </motion.h2>

          <motion.div
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeInUp}
            className="mt-4 flex items-center gap-2.5"
          >
            <span className="h-px w-12 bg-gradient-to-l from-[var(--color-gold)] to-transparent" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--color-gold)]" />
            <span className="h-px w-12 bg-gradient-to-r from-[var(--color-gold)] to-transparent" />
          </motion.div>

          <motion.p
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeInUp}
            className="mt-4 max-w-lg text-xs sm:text-sm leading-relaxed text-slate-600"
          >
            يرجى تعبئة النموذج بدقة. سيتم توثيق الشكوى ومعالجتها وفق الأنظمة واللوائح الخاصة بحماية المستهلك.
          </motion.p>
        </div>

        {/* بطاقة النموذج */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-10 max-w-2xl"
        >
          {/* توهج ذهبي ناعم يناسب الخلفية الفاتحة */}
          <div
            aria-hidden
            className="absolute -inset-5 rounded-[2.5rem] bg-[var(--color-gold)]/10 blur-2xl opacity-70"
          />
          <div
            aria-hidden
            className="absolute -inset-2.5 rounded-[2rem] border border-[var(--color-gold)]/30"
          />

          <div
            id="complaint-form"
            aria-label="نموذج توثيق الشكاوى"
            data-webmcp-tool="complaint_submission"
            className="relative min-h-[450px] scroll-mt-24 overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white p-5 sm:p-8 text-slate-900 shadow-xl shadow-slate-200/60"
          >
            <ComplaintForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}