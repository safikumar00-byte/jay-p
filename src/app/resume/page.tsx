import type { Metadata } from "next";
import { ResumeClient } from "@/components/pages/resume/ResumeClient";
import { getSeoMetadata } from "@/lib/content";

const resumeSeo = getSeoMetadata().routes.resume;

export const metadata: Metadata = {
  title: resumeSeo.title,
  description: resumeSeo.description,
};

export default function ResumePage() {
  return <ResumeClient />;
}
