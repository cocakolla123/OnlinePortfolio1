import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sai Kolla — Software Engineer & AI Builder",
  description:
    "Portfolio of Sai Kolla — Full-stack Software Engineer, AI Builder, and Creative Technologist. Building production systems, fine-tuned LLMs, and AI-powered products.",
  keywords: [
    "Sai Kolla",
    "Software Engineer",
    "AI Engineer",
    "Full Stack Developer",
    "React",
    "Spring Boot",
    "Machine Learning",
    "LLM",
  ],
  authors: [{ name: "Sai Kolla" }],
  openGraph: {
    title: "Sai Kolla — Software Engineer & AI Builder",
    description:
      "Full-stack engineer with production experience in React, Spring Boot, and LLM fine-tuning.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg text-text-primary font-body antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
