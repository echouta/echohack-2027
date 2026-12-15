import type { Metadata } from "next";
import theme_photo from "../assets/images/echo-hack_27_logo.png";
import absolute_bg from "../assets/images/absolute-bg.png";

import FAQ from "./components/faq";


export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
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
        <FAQ/>
      </main>
    </div>
  );
}
