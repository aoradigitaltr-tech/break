import { ArrowLeft } from "lucide-react";

interface CtaSectionProps {
  onPrimaryClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function CtaSection({ onPrimaryClick }: CtaSectionProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="container-page">
        <div className="rounded-3xl bg-gradient-to-br from-[var(--color-primary)] via-[var(--color-slate-navy)] to-[var(--color-slate-dark)] px-6 py-16 text-center text-white shadow-2xl md:px-16 md:py-24">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-black leading-snug tracking-tight md:text-4xl lg:text-5xl">
              لا تتنازل عن حقك
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-loose text-slate-300 md:text-lg">
              وثّق شكواك الآن بأسلوب رسمي ومعتمد، وفق الأطر النظامية بدولة قطر.
            </p>

            <a
              href="#complaint-form"
              onClick={onPrimaryClick}
              className="group mt-10 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 text-base font-extrabold text-[var(--color-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-100 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-slate-navy)]"
            >
              <span>ابدأ تقديم الشكوى الآن</span>
              <ArrowLeft
                className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:-translate-x-1.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}