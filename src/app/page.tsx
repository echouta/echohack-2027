"use client";

import { useState } from "react";
import Intro from "./components/intro";


export default function Page() {
  return (
    <main className="relative isolate min-h-screen flex flex-col items-center overflow-x-clip">
      <Intro />
    </main>
  );
}