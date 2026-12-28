import type { Metadata } from "next";
import { DM_Sans, DM_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "CloudStart AI Group | Enterprise Cloud & AI Architecture",
  description:
    "A cloud computing and AI technology services firm with 21+ years of enterprise architecture experience across Fortune 500, federal, healthcare, and financial sectors. AWS & Azure.",
  keywords: [
    "cloud architecture",
    "AI",
    "GenAI",
    "AWS",
    "Azure",
    "landing zone",
    "RAG",
    "agentic AI",
    "DevOps",
    "FinOps",
    "enterprise",
  ],
  openGraph: {
    title: "CloudStart AI Group | Enterprise Cloud & AI Architecture",
    description:
      "Enterprise Cloud & AI. Engineered to Run. 21+ years of architecture experience across Fortune 500, federal, healthcare, and financial sectors.",
    url: "https://www.cloudstart.ai",
    siteName: "CloudStart AI Group",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CloudStart AI Group",
    description: "Enterprise Cloud & AI. Engineered to Run.",
  },
  metadataBase: new URL("https://www.cloudstart.ai"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${dmMono.variable} ${sourceSerif.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
