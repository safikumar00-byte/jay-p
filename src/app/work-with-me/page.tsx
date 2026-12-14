import type { Metadata } from "next";
import { WorkWithMeClient } from "@/components/pages/work-with-me/WorkWithMeClient";
import { getSeoMetadata } from "@/lib/content";

const wwmSeo = getSeoMetadata().routes.workWithMe;

export const metadata: Metadata = {
  title: wwmSeo.title,
  description: wwmSeo.description,
};

export default function WorkWithMePage() {
  return <WorkWithMeClient />;
}
