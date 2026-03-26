import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "TOEIC Reading Trainer",
  description: "A mobile-friendly TOEIC Reading practice app for Parts 5, 6, and 7."
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <div className="relative isolate min-h-screen overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-gradient-to-b from-white/60 to-transparent" />
          <div className="pointer-events-none absolute left-0 top-20 -z-10 h-52 w-52 rounded-full bg-glow/20 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-40 -z-10 h-64 w-64 rounded-full bg-ocean/10 blur-3xl" />
          {children}
        </div>
      </body>
    </html>
  );
}
