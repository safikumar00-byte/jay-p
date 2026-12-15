"use client";

import React from "react";
import { AppBar, AvailabilityBar, Footer } from "@/components/shared";
import { WorkWithMeHero } from "@/components/pages/work-with-me/WorkWithMeHero";
import { CuratedFigmaWorks } from "./CuratedFigmaWorks";
import { FeaturedProjects } from "./FeaturedProjects";
import { SelectedClientsBrands } from "./SelectedClientsBrands";
import { Snapshots } from "./Snapshots";
import { PreviousPortfolios } from "./PreviousPortfolios";

export function HomeClient() {
  return (
    <div className="w-full min-h-screen bg-background relative">
      <AvailabilityBar />
      <AppBar />

      <div className="mx-auto w-full max-w-[52rem] relative -mt-[61px] md:-mt-[69px]">
        <main className="main-grid flex flex-col gap-[50px] mt-2">
          <WorkWithMeHero />
          <CuratedFigmaWorks />
          <FeaturedProjects />
          <SelectedClientsBrands />
          <Snapshots />
          <PreviousPortfolios />
        </main>
        <Footer />
      </div>
    </div>
  );
}
