import React from "react";
import Link from "next/link";
import { SectionTitle } from "@/components/shared";
import { getWorkWithMeContent } from "@/lib/content";

const pricingContent = getWorkWithMeContent().pricing;

function renderServiceIcon(id: string) {
  switch (id) {
    case "ui-ux":
      return (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5.5 h-5.5" aria-hidden="true">
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 21V9" />
        </svg>
      );
    case "design-research":
      return (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5.5 h-5.5" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      );
    case "mobile-responsive":
      return (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5.5 h-5.5" aria-hidden="true">
          <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
          <path d="M12 18h.01" />
        </svg>
      );
    case "performance-seo":
      return (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5.5 h-5.5" aria-hidden="true">
          <path d="m12 14 4-4" />
          <path d="M3.34 19a10 10 0 1 1 17.32 0" />
        </svg>
      );
    case "design-system":
      return (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5.5 h-5.5" aria-hidden="true">
          <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
          <path d="m6.08 9.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59" />
          <path d="m6.08 14.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59" />
        </svg>
      );
    default:
      return (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5.5 h-5.5" aria-hidden="true">
          <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
          <path d="M20 3v4" />
          <path d="M22 5h-4" />
          <path d="M4 17v2" />
          <path d="M5 18H3" />
        </svg>
      );
  }
}

export function WorkWithMePricing() {
  return (
    <section
      id="pricing"
      aria-label="Investment and Pricing"
      className="portfolio-section w-full select-none"
    >
      <SectionTitle title={pricingContent.title} subtitle={pricingContent.subtitle} />

      <div className="skh-lines w-full overflow-hidden bg-background mt-6">
        <div className="grid grid-cols-2 lg:grid-cols-3 divide-border">
          {pricingContent.services.map((card, idx) => (
            <div
              key={card.id}
              className={`p-6 sm:p-7 flex flex-col justify-start items-start gap-2.5 transition-colors duration-200 hover:bg-diagonal-pattern cursor-default ${
                idx % 2 === 0 ? "border-r" : ""
              } ${idx % 3 !== 2 ? "lg:border-r" : "lg:border-r-0"} ${
                idx < 4 ? "border-b" : ""
              } ${idx < 3 ? "lg:border-b" : "lg:border-b-0"} border-border`}
            >
              <div className="text-[#0052FF] text-xl mb-0.5">
                {renderServiceIcon(card.id)}
              </div>
              <h3 className="font-mona text-base font-semibold text-title tracking-tight">
                {card.title}
              </h3>
              <p className="font-archivo text-sm sm:text-[15px] text-body leading-[1.5] max-w-[280px]">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-border px-6 py-4.5 sm:px-7 flex flex-wrap items-center justify-between gap-4 bg-background">
          <div className="flex items-center gap-3">
            <span className="font-archivo text-sm sm:text-[15px] font-medium uppercase tracking-wider text-foreground-40">
              {pricingContent.startingLabel}
            </span>
            <span className="font-mona text-2xl sm:text-3xl font-semibold tracking-tight text-[#0052FF]">
              {pricingContent.startingPrice}
            </span>
          </div>

          <p className="font-archivo text-sm sm:text-[15px] text-foreground-60">
            {pricingContent.customCtaPrefix}{" "}
            <Link
              href={pricingContent.customCtaLinkHref}
              className="dots-underline font-medium text-title hover:text-primary transition-colors cursor-pointer"
            >
              {pricingContent.customCtaLinkLabel}
            </Link>{" "}
            {pricingContent.customCtaSuffix}
          </p>
        </div>
      </div>
    </section>
  );
}
