"use client";

import React from "react";
import { FiDownload } from "react-icons/fi";
import {
  AppBar,
  AvailabilityBar,
  Breadcrumb,
  Footer,
  SectionTitle,
} from "@/components/shared";
import { getResumeContent } from "@/lib/content";
import { ResumeDocument } from "./ResumeDocument";

const resumeCopy = getResumeContent();

export function ResumeClient() {
  const handleDownloadPdf = () => {
    if (resumeCopy.printableHtmlPath.toLowerCase().endsWith(".pdf")) {
      const link = document.createElement("a");
      link.href = resumeCopy.printableHtmlPath;
      link.download = "Sunil_Kumar_Reddy.pdf";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "none";
    iframe.setAttribute("aria-hidden", "true");
    iframe.src = resumeCopy.printableHtmlPath;
    document.body.appendChild(iframe);

    let printed = false;
    iframe.onload = () => {
      printed = true;
      setTimeout(() => {
        try {
          iframe.contentWindow?.focus();
          iframe.contentWindow?.print();
        } catch {
          window.print();
        }
        setTimeout(() => {
          iframe.parentNode?.removeChild(iframe);
        }, 2000);
      }, 250);
    };

    iframe.onerror = () => {
      if (!printed) {
        iframe.parentNode?.removeChild(iframe);
        window.print();
      }
    };
  };

  return (
    <div className="w-full min-h-screen bg-background">
      <div className="no-print">
        <AvailabilityBar />
      </div>
      <div className="no-print">
        <AppBar />
      </div>

      <div className="mx-auto w-full max-w-[52rem]">
        <main className="main-grid flex flex-col gap-[30px] mt-2">
          <section
            id="resume"
            className="portfolio-section"
            aria-label={`Resume of ${resumeCopy.name}`}
          >
            <div className="no-print">
              <Breadcrumb items={[{ label: resumeCopy.breadcrumbLabel }]} />
            </div>

            <div className="no-print">
              <SectionTitle
                isH1
                title={resumeCopy.title}
                subtitle={resumeCopy.subtitle}
                rightContent={
                  <div className="flex">
                    <button
                      type="button"
                      onClick={handleDownloadPdf}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-transparent bg-title text-white text-xs font-mona font-medium hover:bg-title/90 active:scale-95 transition-all shadow-2xs cursor-pointer select-none"
                      title="Save / Download as PDF"
                    >
                      <FiDownload className="w-3.5 h-3.5 pointer-events-none" />
                      <span>{resumeCopy.downloadPdfLabel}</span>
                    </button>
                  </div>
                }
              />
            </div>

            <div className="px-4 mt-6">
              <ResumeDocument />
            </div>
          </section>

          <div className="no-print">
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}
