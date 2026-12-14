"use client";

import React from "react";
import { AppBar, AvailabilityBar, Footer } from "@/components/shared";
import { WorkWithMeHero } from "./WorkWithMeHero";
import { SelectedProjects } from "./SelectedProjects";
import { Approach } from "./Approach";
import { WorkWithMeReviews } from "./WorkWithMeReviews";
import { WorkWithMeMosaic } from "./WorkWithMeMosaic";
import { WorkWithMePricing } from "./WorkWithMePricing";

export function WorkWithMeClient() {
  return (
    <div className="w-full min-h-screen bg-background relative">
      <AvailabilityBar />
      <AppBar />

      <div className="mx-auto w-full max-w-[52rem] relative -mt-[61px] md:-mt-[69px]">
        <main className="main-grid flex flex-col gap-[50px]">
          <WorkWithMeHero />
          <SelectedProjects />
          <Approach />
          <WorkWithMeReviews />
          <WorkWithMeMosaic />
          <WorkWithMePricing />
        </main>
        <Footer />
      </div>
    </div>
  );
}
