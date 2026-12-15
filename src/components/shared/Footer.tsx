import React from "react";
import Link from "next/link";
import { getFooterContent } from "@/lib/content";
import { AskMe } from "./AskMe";
import { GoatFusionAvatar } from "./GoatFusionAvatar";
import { SectionTitle } from "./SectionTitle";

export function Footer() {
  const footer = getFooterContent();

  return (
    <footer id="footer" className="portfolio-section w-full flex flex-col pt-4">
      <SectionTitle
        title={footer.sectionTitle}
        rightContentPosition="inline"
        // rightContent={<GoatFusionAvatar />}
      />

      <div id="ask-me" className="scroll-mt-24">
        <AskMe />
      </div>

      <div className="w-full pt-10 pb-6 px-4 sm:px-6 flex flex-col gap-12 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-8 sm:gap-12 w-full">
          {footer.columns.map((column) => (
            <div key={column.heading} className="flex flex-col gap-6">
              <h3 className="font-mona font-medium text-base sm:text-lg text-title">
                {column.heading}
              </h3>
              <ul className="flex flex-col gap-2 font-archivo text-xs sm:text-sm">
                {column.links.map((item) => (
                  <li key={`${column.heading}-${item.label}`}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-body hover:text-title transition-colors duration-200 dots-underline inline-block"
                      >
                        {item.label}
                      </a>
                    ) : item.href.startsWith("mailto:") ? (
                      <a
                        href={item.href}
                        className="text-body hover:text-title transition-colors duration-200 dots-underline inline-block"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-body hover:text-title transition-colors duration-200 dots-underline inline-block"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="w-full flex items-center justify-between pt-6 font-mona text-xs sm:text-sm">
          <span className="text-body hover:text-title transition-colors duration-200 cursor-default">
            {footer.bottomBar.ownerLabel}
          </span>
          <span className="text-body cursor-default select-none">
            {footer.bottomBar.statusPrefix}{" "}
            <span className="blur-xs">{footer.bottomBar.statusBlurredText}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
