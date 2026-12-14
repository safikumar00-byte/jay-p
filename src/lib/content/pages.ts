import homeJson from "@/content/pages/home.json";
import aboutJson from "@/content/pages/about.json";
import projectsPageJson from "@/content/pages/projects.json";
import resumeJson from "@/content/pages/resume.json";
import workWithMeJson from "@/content/pages/work-with-me.json";
import notesPageJson from "@/content/pages/notes.json";
import startProjectJson from "@/content/pages/start-project.json";
import type {
  AboutPageContent,
  HomePageContent,
  NotesPageContent,
  ProjectsPageContent,
  ResumePageContent,
  StartProjectPageContent,
  WorkWithMePageContent,
} from "./types";

export function getHomeContent(): HomePageContent {
  return homeJson as HomePageContent;
}

export function getAboutContent(): AboutPageContent {
  return aboutJson as AboutPageContent;
}

export function getProjectsPageContent(): ProjectsPageContent {
  return projectsPageJson as ProjectsPageContent;
}

export function getResumeContent(): ResumePageContent {
  return resumeJson as ResumePageContent;
}

export function getWorkWithMeContent(): WorkWithMePageContent {
  return workWithMeJson as WorkWithMePageContent;
}

export function getNotesPageContent(): NotesPageContent {
  return notesPageJson as NotesPageContent;
}

export function getStartProjectContent(): StartProjectPageContent {
  return startProjectJson as StartProjectPageContent;
}
