import {
  getEducationContent,
  getExperienceContent,
  getResumeContent,
  getSkillsContent,
  type ResumeExperienceEntry,
} from "@/lib/content";

export interface ResumeSkillGroup {
  category: string;
  items: string;
}

export interface ResumeSubRole {
  title: string;
  period: string;
}

export type ResumeExperienceItem = ResumeExperienceEntry;

export interface ResumeProjectItem {
  title: string;
  bullets: string[];
}

const resume = getResumeContent();
const skills = getSkillsContent();
const experience = getExperienceContent();
const education = getEducationContent();

export const resumeData = {
  name: resume.name,
  roleTitle: resume.roleTitle,
  location: resume.location,
  contact: resume.contact,
  summary: resume.summary,
  skills: skills.resumeSkillGroups,
  experience: experience.resumeHistory,
  projects: resume.projects,
  education: education.degrees.map((d) => ({
    degree: d.degree,
    period: d.period || "",
    institution: d.institution || "",
  })),
  certifications: education.certifications || [],
};
