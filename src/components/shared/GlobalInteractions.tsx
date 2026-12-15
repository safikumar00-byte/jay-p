"use client";

import React from "react";
import { DogCursorWrapper } from "./DogCursorWrapper";
import { GutterCursorFollower } from "./GutterCursorFollower";
import { EyeCursor } from "./EyeCursor";

export function GlobalInteractions() {
  return (
    <>
      <DogCursorWrapper />
      <GutterCursorFollower />
      <EyeCursor />
    </>
  );
}
