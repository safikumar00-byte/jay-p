import type { Metadata } from "next";
import { HomeClient } from "@/components/pages/home/HomeClient";
import { getSeoMetadata } from "@/lib/content";

const homeSeo = getSeoMetadata().routes.home;

export const metadata: Metadata = {
  title: homeSeo.title,
  description: homeSeo.description,
};

export default function HomePage() {
  return <HomeClient />;
}
