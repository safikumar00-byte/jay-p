import type { Metadata } from "next";
import { AvailabilityBar } from "@/components/shared";
import { ProjectIntakeForm } from "@/components/pages/start-project/ProjectIntakeForm";
import { getSeoMetadata } from "@/lib/content";

const startSeo = getSeoMetadata().routes.startProject;

export const metadata: Metadata = {
  title: startSeo.title,
  description: startSeo.description,
};

export default function StartProjectPage() {
  return (
    <div className="w-full min-h-screen bg-background">
      <AvailabilityBar />
      <main className="min-h-[calc(100vh-36px)] bg-background flex flex-col justify-center items-center py-8">
        <div className="w-full max-w-4xl mx-auto">
          <ProjectIntakeForm />
        </div>
      </main>
    </div>
  );
}
