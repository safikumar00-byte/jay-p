"use client";

import React from "react";
import { DogCursorWrapper } from "./DogCursorWrapper";
import { GutterCursorFollower } from "./GutterCursorFollower";

export function GlobalInteractions() {
  return (
    <>
      <DogCursorWrapper />
      <GutterCursorFollower />
    </>
  );
}
