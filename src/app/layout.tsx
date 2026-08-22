import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "System Tours · Sampreeth Avvari",
  description:
    "Interactive, sanitized walkthroughs of AI systems I built and run in production: consultation QA, medical imaging, RAG search, reconciliation, pricing, and call coaching.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="aurora" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">{children}</div>
      </body>
    </html>
  );
}
