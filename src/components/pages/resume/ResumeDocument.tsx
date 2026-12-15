import React from "react";
import Link from "next/link";
import { FaBehance, FaEnvelope, FaLinkedin, FaPhoneAlt } from "react-icons/fa";
import { resumeData } from "@/data/resume";
import { getResumeContent } from "@/lib/content";

const resumeCopy = getResumeContent();

export function ResumeDocument() {
  return (
    <article
      id="resume-document"
      className="print-page w-full bg-white border border-border/80 rounded-xs sm:rounded-sm shadow-2xs p-6 sm:p-10 text-[#1a1a1a] font-sans transition-all selection:bg-primary/15"
    >
      <header className="text-center mb-5">
        <h1 className="font-cormorant font-bold text-3xl sm:text-4xl uppercase tracking-[4px] sm:tracking-[5px] text-[#1a1a1a] mb-1">
          {resumeData.name}
        </h1>
        <p className="font-sans text-[11px] sm:text-xs font-medium tracking-[2.5px] uppercase text-[#4a4a4a] mb-3">
          {resumeData.roleTitle}
        </p>

        <div className="flex items-center justify-center flex-wrap gap-x-3.5 gap-y-1.5 text-[11px] text-[#1a1a1a]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <FaLinkedin className="w-3 h-3 text-[#1a1a1a] shrink-0" aria-hidden="true" />
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={resumeData.contact.linkedin.href}
              className="border-b border-[#1a1a1a] pb-0.5 hover:text-primary hover:border-primary transition-colors"
            >
              {resumeData.contact.linkedin.label}
            </a>
          </span>

          <span className="text-[#d9d9d9] font-bold select-none">•</span>

          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <FaBehance className="w-3 h-3 text-[#1a1a1a] shrink-0" aria-hidden="true" />
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={resumeData.contact.github.href}
              className="border-b border-[#1a1a1a] pb-0.5 hover:text-primary hover:border-primary transition-colors"
            >
              {resumeData.contact.github.label}
            </a>
          </span>

          <span className="text-[#d9d9d9] font-bold select-none">•</span>

          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <FaPhoneAlt className="w-2.5 h-2.5 text-[#1a1a1a] shrink-0" aria-hidden="true" />
            <a
              href={resumeData.contact.website.href}
              className="border-b border-[#1a1a1a] pb-0.5 hover:text-primary hover:border-primary transition-colors"
            >
              {resumeData.contact.website.label}
            </a>
          </span>

          <span className="text-[#d9d9d9] font-bold select-none">•</span>

          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <FaEnvelope className="w-2.5 h-2.5 text-[#1a1a1a] shrink-0" aria-hidden="true" />
            <a
              href={resumeData.contact.email.href}
              className="border-b border-[#1a1a1a] pb-0.5 hover:text-primary hover:border-primary transition-colors"
            >
              {resumeData.contact.email.label}
            </a>
          </span>

          <span className="text-[#d9d9d9] font-bold select-none">•</span>

          <span className="inline-flex items-center whitespace-nowrap text-[#4a4a4a]">
            {resumeData.location}
          </span>
        </div>

        <hr className="mt-4 border-0 border-t-[1.5px] border-[#1a1a1a]" />
      </header>

      <section className="mt-4 !pb-2">
        <h2 className="font-sans font-bold text-[12.5px] tracking-[1px] uppercase text-[#1a1a1a] pb-1 mb-2 border-b-[1.2px] border-[#1a1a1a]">
          {resumeCopy.sectionHeadings.summary}
        </h2>
        <p className="text-[11.5px] leading-relaxed text-[#1a1a1a]">
          {resumeData.summary}
        </p>
      </section>

      <section className="mt-4 !pb-2">
        <h2 className="font-sans font-bold text-[12.5px] tracking-[1px] uppercase text-[#1a1a1a] pb-1 mb-2 border-b-[1.2px] border-[#1a1a1a]">
          {resumeCopy.sectionHeadings.skills}
        </h2>
        <ul className="list-none m-0 p-0 text-[11.5px] leading-relaxed flex flex-col gap-1">
          {resumeData.skills.map((skill) => (
            <li key={skill.category} className="relative pl-3.5">
              <span className="absolute left-0.5 font-bold">•</span>
              <strong className="font-bold">{skill.category}</strong> —{" "}
              {skill.items}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-4 !pb-2">
        <h2 className="font-sans font-bold text-[12.5px] tracking-[1px] uppercase text-[#1a1a1a] pb-1 mb-2 border-b-[1.2px] border-[#1a1a1a]">
          {resumeCopy.sectionHeadings.experience}
        </h2>
        {resumeData.experience.map((exp, idx) => (
          <div
            key={exp.company}
            className={idx === 0 ? "mb-3.5" : "mb-1"}
          >
            <div className="flex justify-between items-baseline flex-wrap gap-x-3 gap-y-0.5">
              <span className="font-bold text-[12.5px] text-[#1a1a1a]">
                {exp.company}
              </span>
              <span className="font-bold text-[10.5px] text-[#4a4a4a] whitespace-nowrap">
                {exp.period}
              </span>
            </div>
            <p className="italic text-[11.5px] text-[#4a4a4a] my-0.5">
              {exp.role}
            </p>
            <ul className="list-none m-0 p-0 text-[11.3px] leading-relaxed flex flex-col gap-1 mt-1">
              {exp.bullets.map((bullet, bIdx) => (
                <li key={bIdx} className="relative pl-3.5">
                  <span className="absolute left-0.5 font-bold">•</span>
                  {bullet.includes("Level 2 Seller") ? (
                    <>
                      Reached <strong className="font-bold">Level 2 Seller</strong>{" "}
                      status on Fiverr through consistent delivery and client
                      satisfaction
                    </>
                  ) : (
                    bullet
                  )}
                </li>
              ))}
            </ul>

            {exp.subRoles && exp.subRoles.length > 0 && (
              <ul className="list-none m-0 p-0 text-[11.3px] text-[#333333] flex flex-col gap-0.5 my-1 pl-1">
                {exp.subRoles.map((sr) => (
                  <li key={sr.title} className="relative pl-3.5">
                    <span className="absolute left-0.5 font-bold">•</span>
                    {sr.title} — {sr.period}
                  </li>
                ))}
              </ul>
            )}

            <p className="text-[11px] text-[#1a1a1a] mt-1">
              <strong className="font-bold">Tech</strong> — {exp.tech}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-4 !pb-2">
        <h2 className="font-sans font-bold text-[12.5px] tracking-[1px] uppercase text-[#1a1a1a] pb-1 mb-2 border-b-[1.2px] border-[#1a1a1a]">
          {resumeCopy.sectionHeadings.projects}
        </h2>
        {resumeData.projects.map((proj, idx) => (
          <div
            key={proj.title}
            className={idx === 0 ? "mb-3" : "mb-2"}
          >
            <div className="flex justify-between items-baseline flex-wrap">
              <span className="font-bold text-[12.5px] text-[#1a1a1a]">
                {proj.title}
              </span>
            </div>
            <ul className="list-none m-0 p-0 text-[11.3px] leading-relaxed flex flex-col gap-1 mt-1">
              {proj.bullets.map((bullet, bIdx) => (
                <li key={bIdx} className="relative pl-3.5">
                  <span className="absolute left-0.5 font-bold">•</span>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <p className="text-[11px] text-[#1a1a1a] mt-2.5">
          {resumeCopy.allProjectsNotePrefix}
          <Link
            href={resumeCopy.allProjectsHref}
            className="border-b border-[#1a1a1a] pb-0.5 hover:text-primary hover:border-primary transition-colors font-medium"
          >
            {resumeCopy.allProjectsLinkLabel}
          </Link>
        </p>
      </section>

      <section className="mt-4 !pb-1">
        <h2 className="font-sans font-bold text-[12.5px] tracking-[1px] uppercase text-[#1a1a1a] pb-1 mb-2 border-b-[1.2px] border-[#1a1a1a]">
          {resumeCopy.sectionHeadings.education}
        </h2>
        {resumeData.education.map((edu) => (
          <div key={edu.degree} className="mb-2">
            <div className="flex justify-between items-baseline flex-wrap gap-x-3 gap-y-0.5">
              <span className="font-bold text-[12.5px] text-[#1a1a1a]">
                {edu.degree}
              </span>
              <span className="font-bold text-[10.5px] text-[#4a4a4a] whitespace-nowrap">
                {edu.period}
              </span>
            </div>
            {edu.institution && (
              <p className="text-[11px] text-[#4a4a4a] mt-0.5">
                {edu.institution}
              </p>
            )}
          </div>
        ))}
        {resumeData.certifications && resumeData.certifications.length > 0 && (
          <ul className="list-none m-0 p-0 text-[11px] leading-relaxed flex flex-col gap-0.5 mt-2">
            {resumeData.certifications.map((cert) => (
              <li key={cert.title} className="relative pl-3.5">
                <span className="absolute left-0.5 font-bold">•</span>
                <strong className="font-bold">{cert.title}</strong> — {cert.issuer} ({cert.date})
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  );
}
