"use client";

import { useState } from "react";
import Intro from "./components/intro";
import NavMenu from "./components/navMenu";
import About from "./components/about";
import Tracks from "./components/tracks";
import Speakers from "./components/speakers";
import Sponsors from "./components/sponsors";
import Schedule from "./components/schedule";
import Livestream from "./components/livestream";
import Participate from "./components/participate";
import FAQ from "./components/faq";
import Footer from "./components/footer"

export default function Page() {
  // null until the box has been opened
  const [dockedLogo, setDockedLogo] = useState<string | null>(null);
 
  return (
    <main className="relative isolate min-h-screen flex flex-col items-center overflow-x-clip">
      <NavMenu docked={dockedLogo !== null} />
      <Intro docked={dockedLogo !== null} onDock={setDockedLogo} />
      <section id="about"><About /></section>
      <section id="tracks"><Tracks/></section>
      <section id="speakers"><Speakers/></section>
      <section id="sponsors"><Sponsors/></section>
      <section id="schedule"><Schedule/></section>
      <section id="livestream"><Livestream/></section>
      <section id="participate"><Participate/></section>
      <section id="faq"><FAQ/></section>
      <Footer/>
    </main>
  );
}