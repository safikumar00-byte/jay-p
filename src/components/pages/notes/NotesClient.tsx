"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCalendar, FiClock } from "react-icons/fi";
import { getNotesPageContent, type NoteContent } from "@/lib/content";
import {
  AppBar,
  AvailabilityBar,
  Breadcrumb,
  Footer,
  SectionTitle,
} from "@/components/shared";
import { NoteThumbnail } from "./NoteThumbnail";

interface NotesClientProps {
  notes: NoteContent[];
}

const notesPageCopy = getNotesPageContent();

export function NotesClient({ notes }: NotesClientProps) {
  return (
    <div className="w-full min-h-screen bg-background">
      <AvailabilityBar />
      <AppBar />

      <div className="mx-auto w-full max-w-[52rem]">
        <main className="main-grid flex flex-col gap-[50px] mt-2">
          <section id="notes" className="portfolio-section" aria-label="Technical Notes and Articles">
            <Breadcrumb
              items={[{ label: "Home", href: "/" }, { label: notesPageCopy.breadcrumbLabel }]}
            />

            <SectionTitle
              title={notesPageCopy.title}
              subtitle={notesPageCopy.subtitle}
              rightContent={`${notes.length} Notes`}
              isH1
            />

            <div className="mt-4 w-full divide-y divide-border border-b border-border">
              {notes.length === 0 ? (
                <div className="px-4 py-10 text-center font-archivo text-sm text-body">
                  Design and engineering notes are currently being curated. Explore verified brand &amp; UI case studies on{" "}
                  <Link href="/projects" className="dots-underline text-title hover:text-primary font-medium">
                    Projects
                  </Link>{" "}
                  or view work on{" "}
                  <a
                    href="https://www.behance.net/8fc59bee"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dots-underline text-title hover:text-primary font-medium"
                  >
                    Behance
                  </a>
                  .
                </div>
              ) : (
                notes.map((note) => (
                <article
                  key={note.id}
                  className="group relative px-4 py-5 sm:py-6 transition-colors duration-200 hover:bg-diagonal-pattern"
                >
                  <Link href={`/notes/${note.slug}`} className="block">
                    <div className="flex flex-row items-stretch gap-4 sm:gap-5">
                      <div className="relative w-20 h-20 sm:w-22 sm:h-22 aspect-square shrink-0">
                        <NoteThumbnail
                          src={note.thumbnail}
                          alt={`${note.title} — Note thumbnail`}
                          className="w-full h-full"
                        />
                      </div>

                      <div className="flex flex-col justify-between h-20 sm:h-22 min-w-0 flex-1 py-0.5">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between gap-2">
                            <h2 className="font-mona text-sm sm:text-base font-medium text-title tracking-tight group-hover:text-primary transition-colors leading-snug truncate">
                              {note.title}
                            </h2>
                            <FiArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-title-by group-hover:text-title group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0" />
                          </div>

                          <p className="font-archivo text-xs sm:text-sm text-body leading-relaxed line-clamp-1 font-normal">
                            {note.excerpt}
                          </p>
                        </div>

                        <div className="flex items-center gap-2.5 text-xs font-archivo text-title-by font-normal">
                          <span className="flex items-center gap-1.5">
                            <FiCalendar className="w-3.5 h-3.5 text-title-by/70" />
                            {note.date}
                          </span>
                          <span className="text-border">•</span>
                          <span className="flex items-center gap-1.5">
                            <FiClock className="w-3.5 h-3.5 text-title-by/70" />
                            {note.readTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
                ))
              )}
            </div>
          </section>

          <Footer />
        </main>
      </div>
    </div>
  );
}
