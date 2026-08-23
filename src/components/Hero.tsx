"use client";

import React from "react";
import Header from "./Header";
import ScrollFrameHero from "./ScrollFrameHero";

export default function Hero() {
  return (
    <>
      <Header />
      <ScrollFrameHero
        totalFrames={109}
        dirPath="/images/spiderman-frames"
        desktopMultiplier={8}
        mobileMultiplier={4}
        placeholderUrl="/images/spiderman-frames/ezgif-frame-001.jpg"
      />
    </>
  );
}
