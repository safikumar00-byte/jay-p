import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { SectionTitle } from "@/components/shared";
import { getAboutContent } from "@/lib/content";

export function PersonalProjects() {
  const personal = getAboutContent().personalProjects;

  return (
    <section id="personal-projects" className="portfolio-section">
      <SectionTitle title={personal.title} subtitle={personal.subtitle} />

      <div className="mt-6 flex flex-col w-full border-t border-b border-border/80">
        <div className="hidden sm:grid skh-lines grid-cols-12 gap-4 py-2.5 px-4 font-archivo text-xs text-foreground-40 uppercase tracking-wider bg-background select-none">
          <div className="col-span-1">{personal.headers[0]}</div>
          <div className="col-span-3">{personal.headers[1]}</div>
          <div className="col-span-8">{personal.headers[2]}</div>
        </div>

        {personal.items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:grid sm:grid-cols-12 gap-1.5 sm:gap-4 py-3.5 px-4 border-t border-border/60 transition-colors duration-200 hover:bg-diagonal-pattern items-start cursor-default"
          >
            <div className="flex sm:hidden items-baseline gap-2.5">
              <span className="font-archivo text-xs text-foreground-40 tracking-wider select-none shrink-0 font-normal">
                {item.number}
              </span>
              <span className="font-mona font-semibold text-title text-sm">
                {item.title}
              </span>
            </div>
            <div className="hidden sm:block sm:col-span-1 font-archivo text-xs text-foreground-40 pt-0.5">
              {item.number}
            </div>
            <div className="hidden sm:block sm:col-span-3 font-mona font-medium text-title text-xs sm:text-sm">
              {item.title}
            </div>
            <div className="sm:col-span-8 font-archivo text-xs sm:text-sm text-foreground-40 leading-relaxed">
              {item.summary}{" "}
              <span className="text-[#0052FF]">{item.highlight}</span>.{" "}
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="dots-underline font-medium text-title hover:text-primary inline-flex items-center gap-1 ml-1"
              >
                <span>{item.linkLabel}</span>
                <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
