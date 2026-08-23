"use client";

import React from "react";
import Image from "next/image";

export function BehindTheMaskSection() {
  return (
    <section
      id="about"
      className="relative w-full h-screen overflow-hidden select-none bg-black"
    >
      <Image
        src="/images/billboard-bg.png"
        alt="Billboard About Section"
        fill
        priority
        className="object-cover object-center w-full h-full"
      />
    </section>
  );
}

export default BehindTheMaskSection;
