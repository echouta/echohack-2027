"use client";

import { useState } from "react";
import Intro from "./components/intro";
import NavMenu from "./components/navMenu";
import About from "./components/about";
import Tracks from "./components/tracks";
import Speakers from "./components/speakers";
import Sponsors from "./components/sponsors";
import Schedule from "./components/schedule";
import Participate from "./components/participate";
import FAQ from "./components/faq";

export default function Page() {
  // null until the box has been opened
  const [dockedLogo, setDockedLogo] = useState<string | null>(null);
 
  return (
    <main className="relative isolate bg-gradient-to-t from-white to-[#adc5cf] min-h-screen flex flex-col items-center overflow-x-clip">
      <NavMenu docked={dockedLogo !== null} />
      <Intro docked={dockedLogo !== null} onDock={setDockedLogo} />
      <section id="about"><About /></section>
      <section id="tracks"><Tracks/></section>
      <section id="speakers"><Speakers /></section>
      <section id="sponsors"><Sponsors/></section>
      <section id="schedule"><Schedule /></section>
      <section id="participate"><Participate/></section>
      <section id="faq"><FAQ /></section>
    </main>
  );
}