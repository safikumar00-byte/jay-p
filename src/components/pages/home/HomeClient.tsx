"use client";

import React from "react";
import { AppBar, AvailabilityBar, Footer } from "@/components/shared";
import { Hero } from "./Hero";
import { Experience } from "./Experience";
import { CuratedFigmaWorks } from "./CuratedFigmaWorks";
import { FeaturedProjects } from "./FeaturedProjects";
import { Businesses } from "./Businesses";
import { Skills } from "./Skills";
import { Snapshots } from "./Snapshots";
import { PreviousPortfolios } from "./PreviousPortfolios";
import { VisitorLanyardsSection } from "./VisitorLanyardsSection";
import { Playlist } from "./Playlist";

export function HomeClient({ delhiTime }: { delhiTime?: string }) {
  return (
    <div className="w-full min-h-screen bg-background relative">
      <AvailabilityBar />
      <AppBar />

      <div className="mx-auto w-full max-w-[52rem] relative -mt-[61px] md:-mt-[69px]">
        <main className="main-grid flex flex-col gap-[50px] mt-2">
          <Hero delhiTime={delhiTime} />
          <Experience />
          <CuratedFigmaWorks />
          <FeaturedProjects />
          <Businesses />
          <Skills />
          <Snapshots />
          <PreviousPortfolios />
          <VisitorLanyardsSection />
          <Playlist />
        </main>
        <Footer />
      </div>
    </div>
  );
}
