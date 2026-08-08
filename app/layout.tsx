import type { Metadata } from "next";
import { Fraunces, Great_Vibes, Manrope } from "next/font/google";
import "./globals.css";
import Constellations from "./components/Constellations";
import Nav from "./components/Nav";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Charity Ricabo",
  description:
    "Portfolio of Charity Ricabo: Computer Engineering student at Cebu Institute of Technology — University, showcasing projects, skills, and achievements in software development and engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="grain min-h-full flex flex-col">
        <div className="galaxy" aria-hidden="true" />
        <div className="stars-far" aria-hidden="true" />
        <div className="stars" aria-hidden="true" />
        <Constellations />
        <Nav />
        {children}
      </body>
    </html>
  );
}
