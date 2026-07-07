import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "InterviewHub - Master Your Technical Interviews",
    template: "%s | InterviewHub",
  },
  description: "The ultimate platform for software engineers to practice coding, run mock system design interviews, and perfect their resumes.",
  keywords: ["software engineering", "coding interview", "system design", "leetcode", "resume review", "tech jobs", "mock interview"],
  authors: [{ name: "InterviewHub Team" }],
  creator: "InterviewHub",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://interviewhub.com",
    title: "InterviewHub - Master Your Technical Interviews",
    description: "The ultimate platform for software engineers to practice coding, run mock system design interviews, and perfect their resumes.",
    siteName: "InterviewHub",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

