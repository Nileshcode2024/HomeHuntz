import { ChevronDown, HelpCircle } from "lucide-react";
import type { FaqItem } from "@/lib/cms/types";
import { buildFaqSchema } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export function FaqSection({
  title,
  subtitle,
  faqs,
}: {
  title: string;
  subtitle?: string;
  faqs: FaqItem[];
}) {
  if (!faqs.length) return null;
  const schema = buildFaqSchema(faqs);

  return (
    <section className="py-8" aria-labelledby="faq-heading">
      <JsonLd data={schema} />
      <div className="mb-6">
        <h2
          id="faq-heading"
          className="text-2xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-3xl"
        >
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 text-sm text-[var(--color-muted)]">
            {subtitle}
          </p>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {faqs.map((faq, idx) => {
          const isOrphanLast =
            faqs.length % 2 === 1 && idx === faqs.length - 1;
          const answerText = faq.answer
            .replace(/'Send Enquiry'/g, "'Contact Builder'")
            .replace(/"Send Enquiry"/g, '"Contact Builder"');

          return (
            <details
              key={faq.question}
              open
              className={`guava-card group rounded-2xl p-5 ${
                isOrphanLast ? "md:col-span-2" : ""
              }`}
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-2.5 text-base font-bold text-[var(--color-text)]">
                <span className="flex items-start gap-2.5">
                  <HelpCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>{faq.question}</span>
                </span>
                <ChevronDown
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-muted)] transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-2.5 pl-7 text-sm leading-relaxed text-[var(--color-muted)]">
                {answerText}
              </p>
            </details>
          );
        })}
      </div>
    </section>
  );
}
