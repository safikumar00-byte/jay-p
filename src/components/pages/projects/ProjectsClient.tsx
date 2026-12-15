"use client";

import React from "react";
import { AppBar, AvailabilityBar, Footer } from "@/components/shared";
import { CuratedFigmaWorks } from "@/components/pages/home/CuratedFigmaWorks";
import { FeaturedProjects } from "@/components/pages/home/FeaturedProjects";
import { SelectedClientsBrands } from "@/components/pages/home/SelectedClientsBrands";

export function ProjectsClient() {
  return (
    <div className="w-full min-h-screen bg-background">
      <AvailabilityBar />
      <AppBar />

      <div className="mx-auto w-full max-w-[52rem]">
        <main className="main-grid flex flex-col gap-[50px] mt-2">
          <h1 className="sr-only">Projects</h1>
          <CuratedFigmaWorks />
          <FeaturedProjects showCta={false} />
          <SelectedClientsBrands />
          <Footer />
        </main>
      </div>
    </div>
  );
}
