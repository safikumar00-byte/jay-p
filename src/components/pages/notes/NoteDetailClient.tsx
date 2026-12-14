"use client";

import React from "react";
import Link from "next/link";
import { FiArrowLeft, FiCalendar, FiTag } from "react-icons/fi";
import { getNotesPageContent, type NoteContent } from "@/lib/content";
import {
  AppBar,
  AvailabilityBar,
  Breadcrumb,
  Footer,
  SectionTitle,
} from "@/components/shared";
import { NoteThumbnail } from "./NoteThumbnail";

const notesCopy = getNotesPageContent();

function renderFormattedText(text: string): React.ReactNode[] {
  const tokens = text.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (!token) return null;

    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <mark key={idx} className="note-highlight">
          {token.slice(1, -1)}
        </mark>
      );
    }

    if (token.startsWith("[") && token.includes("](") && token.endsWith(")")) {
      const splitIdx = token.indexOf("](");
      const label = token.slice(1, splitIdx);
      const href = token.slice(splitIdx + 2, -1);
      const isExternal = href.startsWith("http");
      return (
        <a
          key={idx}
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-primary hover:underline font-medium transition-colors"
        >
          {label}
        </a>
      );
    }

    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-title">
          {token.slice(2, -2)}
        </strong>
      );
    }

    if (token.startsWith("*") && token.endsWith("*")) {
      return (
        <em key={idx} className="italic text-title/90 font-normal">
          {token.slice(1, -1)}
        </em>
      );
    }

    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

function renderListItemText(item: string): React.ReactNode {
  const numMatch = item.match(/^(\d+\.\s+[^.?!:]+\.)([\s\S]*)/);
  if (numMatch) {
    return (
      <>
        <strong className="font-semibold text-title">
          {renderFormattedText(numMatch[1])}
        </strong>
        {renderFormattedText(numMatch[2])}
      </>
    );
  }

  const colonIdx = item.indexOf(": ");
  if (colonIdx > 0 && colonIdx < 56) {
    const prefix = item.slice(0, colonIdx + 1);
    const rest = item.slice(colonIdx + 1);
    return (
      <>
        <strong className="font-semibold text-title">
          {renderFormattedText(prefix)}
        </strong>
        {renderFormattedText(rest)}
      </>
    );
  }

  return renderFormattedText(item);
}

interface NoteDetailClientProps {
  note: NoteContent;
  allNotes: NoteContent[];
}

export function NoteDetailClient({ note, allNotes }: NoteDetailClientProps) {
  const otherNotes = allNotes.filter((n) => n.slug !== note.slug);

  return (
    <div className="w-full min-h-screen bg-background">
      <AvailabilityBar />
      <AppBar />

      <div className="mx-auto w-full max-w-[52rem]">
        <main className="main-grid flex flex-col gap-[50px] mt-2">
          <section className="portfolio-section flex flex-col" aria-label={note.title}>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: notesCopy.breadcrumbLabel, href: "/notes" },
                { label: note.title },
              ]}
            />

            <SectionTitle
              title={notesCopy.title}
              subtitle={notesCopy.detailSubtitle}
              rightContent={note.readTime}
            />

            <div className="px-4 pt-6 pb-6 border-b border-border flex flex-col gap-5">
              <div className="flex items-center justify-between flex-wrap gap-3 text-xs font-archivo text-body">
                <div className="flex items-center gap-3 font-medium">
                  <span className="flex items-center gap-1.5 text-title">
                    <FiCalendar className="w-3.5 h-3.5 text-primary" />
                    {note.date}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {note.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xs bg-tinted border border-border text-[11px] font-archivo text-body"
                    >
                      <FiTag className="w-2.5 h-2.5 text-body/70" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <h1 className="font-mona font-bold text-2xl sm:text-3xl text-title tracking-tight leading-snug">
                {note.title}
              </h1>

              <NoteThumbnail
                src={note.thumbnail}
                alt={note.title}
                className="w-full h-48 sm:h-72 mt-1"
              />
            </div>

            <article className="px-4 py-8 flex flex-col gap-6 font-archivo text-sm sm:text-base text-body leading-relaxed max-w-none">
              {note.sections.map((section, idx) => {
                if (section.type === "callout") {
                  return (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 rounded-sm border border-primary/20 bg-primary/[0.03] flex flex-col gap-1.5 my-1"
                    >
                      <div className="font-mona font-semibold text-sm text-primary flex items-center gap-2">
                        {section.title}
                      </div>
                      <p className="text-xs sm:text-sm text-title/90 leading-relaxed font-normal">
                        {renderFormattedText(section.content)}
                      </p>
                    </div>
                  );
                }

                if (section.type === "heading") {
                  return (
                    <h2
                      key={idx}
                      className="font-mona font-semibold text-lg sm:text-xl text-title tracking-tight mt-3 border-b border-border/50 pb-2"
                    >
                      {renderFormattedText(section.content)}
                    </h2>
                  );
                }

                if (section.type === "paragraph") {
                  return (
                    <p key={idx} className="leading-relaxed text-title/80 font-normal">
                      {renderFormattedText(section.content)}
                    </p>
                  );
                }

                if (section.type === "quote") {
                  return (
                    <blockquote
                      key={idx}
                      className="relative px-4 py-3 sm:px-6 sm:py-4 border-l-2 border-primary bg-tinted/50 italic font-cormorant text-lg sm:text-xl text-title tracking-wide leading-relaxed my-2"
                    >
                      &ldquo;{renderFormattedText(section.content)}&rdquo;
                    </blockquote>
                  );
                }

                if (section.type === "list") {
                  return (
                    <ul key={idx} className="flex flex-col gap-3.5 pl-1 my-1">
                      {section.items.map((item, itemIdx) => (
                        <li
                          key={itemIdx}
                          className="flex items-start gap-2.5 text-sm sm:text-[15px] text-title/85 leading-relaxed font-normal"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          <span>{renderListItemText(item)}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }

                return null;
              })}
            </article>

            <div className="px-4 py-6 border-t border-border bg-tinted/30 flex items-center justify-between flex-wrap gap-3">
              <div className="font-sketch text-xl sm:text-2xl text-body select-none">
                {notesCopy.footerNoteSignoff}
              </div>
              <Link
                href="/notes"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-tinted border border-border font-mona text-xs font-medium text-title hover:bg-background hover:border-primary/40 transition-all"
              >
                <FiArrowLeft className="w-3.5 h-3.5" />
                {notesCopy.backButtonLabel}
              </Link>
            </div>

            <div className="border-t border-border pt-8 px-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mona font-semibold text-base sm:text-lg text-title">
                  {notesCopy.readNextHeading}
                </h3>
                <Link href="/notes" className="font-archivo text-xs text-primary hover:underline">
                  {notesCopy.viewAllLabel}
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-4">
                {otherNotes.slice(0, 3).map((other) => (
                  <Link
                    key={other.id}
                    href={`/notes/${other.slug}`}
                    className="group p-3.5 border border-border rounded-xs bg-tinted/40 hover:bg-background hover:border-primary/40 transition-all flex flex-col justify-between gap-2"
                  >
                    <h4 className="font-mona font-semibold text-xs sm:text-sm text-title group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                      {other.title}
                    </h4>
                    <div className="flex items-center justify-between text-[11px] font-archivo text-title-by mt-1">
                      <span>{other.date}</span>
                      <span>{other.readTime}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <Footer />
        </main>
      </div>
    </div>
  );
}
