"use client";

import { useState } from "react";
import Intro from "./components/intro";
import NavMenu from "./components/navMenu";
import About from "./components/about";
import Tracks from "./components/tracks";
import Speakers from "./components/speakers";
import Sponsors from "./components/sponsors";
import Schedule from "./components/schedule";
import FAQ from "./components/faq";

export default function Page() {
  // null until the box has been opened
  const [dockedLogo, setDockedLogo] = useState<string | null>(null);
 
  return (
    <main className="relative isolate bg-gradient-to-t from-white to-[#adc5cf] min-h-screen flex flex-col items-center overflow-x-clip">
      <a
        id="mlh-trust-badge"
        style={{
          display: "block",
          maxWidth: "100px",
          minWidth: "60px",
          position: "fixed",
          right: "50px",
          top: 0,
          width: "10%",
          zIndex: 10000,
        }}
        href="https://www.mlh.com/na?utm_source=na-hackathon&utm_medium=TrustBadge&utm_campaign=2027-season&utm_content=white"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src="https://logged-assets.s3.amazonaws.com/trust-badge/2027/mlh-trust-badge-2027-white.svg"
          alt="Major League Hacking 2027 Hackathon Season"
          style={{ width: "100%" }}
        />
      </a>
      <NavMenu docked={dockedLogo !== null} />
      <Intro docked={dockedLogo !== null} onDock={setDockedLogo} />
      <section id="about"><About /></section>
      <section id="tracks"><Tracks/></section>
      <section id="speakers"><Speakers /></section>
      <section id="sponsors"><Sponsors/></section>
      <section id="schedule"><Schedule /></section>
      <section id="faq"><FAQ /></section>
    </main>
  );
}