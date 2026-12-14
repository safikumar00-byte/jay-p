import type { Metadata } from "next";
import { AboutClient } from "@/components/pages/about/AboutClient";
import { getSeoMetadata } from "@/lib/content";

const aboutSeo = getSeoMetadata().routes.about;

export const metadata: Metadata = {
  title: aboutSeo.title,
  description: aboutSeo.description,
};

export default function AboutPage() {
  return <AboutClient />;
}
