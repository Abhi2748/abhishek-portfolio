import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abhishek Reddy Gorla — AI/ML Engineer",
  description:
    "Production-grade agentic AI — multi-agent systems, RAG pipelines, and evaluation harnesses. Portfolio of Abhishek Reddy Gorla.",
  openGraph: {
    title: "Abhishek Reddy Gorla — AI/ML Engineer",
    description:
      "Agentic systems & RAG. Founder of AlterEGO. M.S. Data Science, CU Boulder.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
