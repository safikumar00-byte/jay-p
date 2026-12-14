"use client";

import React from "react";
import { AppBar, AvailabilityBar, Footer } from "@/components/shared";
import { AboutHero } from "./AboutHero";
import { Approach } from "./Approach";
import { Capabilities } from "./Capabilities";
import { PersonalProjects } from "./PersonalProjects";
import { Statistics } from "./Statistics";
import { TechStack } from "./TechStack";

export function AboutClient() {
  return (
    <div className="w-full min-h-screen bg-background">
      <AvailabilityBar />
      <AppBar />

      <div className="mx-auto w-full max-w-[52rem]">
        <main className="main-grid flex flex-col gap-[50px] mt-2">
          <AboutHero />
          <Statistics />
          <Approach />
          <TechStack />
          <PersonalProjects />
          <Capabilities />
          <Footer />
        </main>
      </div>
    </div>
  );
}
