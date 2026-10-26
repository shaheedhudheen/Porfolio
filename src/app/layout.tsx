import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const michelangelus = localFont({
  src: [
    { path: "../fonts/Michelangelus-Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/Michelangelus-Bold.ttf", weight: "700", style: "normal" },
    { path: "../fonts/Michelangelus-Italic.ttf", weight: "400", style: "italic" },
    { path: "../fonts/Michelangelus-BoldItalic.ttf", weight: "700", style: "italic" },
  ],
  variable: "--font-michelangelus",
  display: "swap",
});

const interTight = localFont({
  src: [
    { path: "../fonts/InterTight-var.ttf", weight: "100 900", style: "normal" },
    { path: "../fonts/InterTight-Italic-var.ttf", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    { path: "../fonts/JetBrainsMono-var.ttf", weight: "100 800", style: "normal" },
    { path: "../fonts/JetBrainsMono-Italic-var.ttf", weight: "100 800", style: "italic" },
  ],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ahammed Shaheedhudheen — Software Developer",
  description:
    "Software Developer crafting clean, user-focused digital experiences. Full-stack web, mobile and geospatial products with React, Next.js, Flutter and Node.js.",
  keywords: [
    "Ahammed Shaheedhudheen",
    "Software Developer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Flutter",
    "React Native",
    "Node.js",
    "Kochi",
    "Portfolio",
  ],
  authors: [{ name: "Ahammed Shaheedhudheen" }],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Ahammed Shaheedhudheen — Software Developer",
    description:
      "Software Developer crafting clean, user-focused digital experiences.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${michelangelus.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
