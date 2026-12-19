import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local"
import "./styles/globals.css";
import Header from "@/app/components/Header"



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const craze = localFont({
  src: "../assets/fonts/craze/Craze.ttf",
  variable: "--font-craze"
});

const thezore = localFont({
  src: "../assets/fonts/thezore/Thezore.ttf",
  variable: "--font-thezore"
})

export const metadata: Metadata = {
  title: "ECHO-HACK 2027",
  description: "ECHO-HACK is a hardware hackathon hosted by ECHO, the IEEE Computer Society Chapter at The University of Texas at Arlington. It is welcome to all university students in DFW and beyond who range in experience from absolute beginner to hardware master.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${craze.variable} ${thezore.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <main>{children}</main>
      </body>
    </html>
  );
}