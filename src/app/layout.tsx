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

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Ahammed Shaheedhudheen — Full Stack Developer",
  description:
    "Software Engineer & Full Stack Developer with 3+ years of experience building scalable web, mobile, and cloud applications.",
  keywords: [
    "Ahammed Shaheedhudheen",
    "Software Engineer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Flutter",
    "React Native",
    "Node.js",
    "FastAPI",
    "Dubai",
    "Portfolio",
  ],
  authors: [{ name: "Ahammed Shaheedhudheen" }],
  icons: { icon: `${basePath}/favicon.svg` },
  openGraph: {
    title: "Ahammed Shaheedhudheen — Full Stack Developer",
    description:
      "Software Engineer & Full Stack Developer building scalable web, mobile, and cloud applications.",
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
      <body>{children}</body>
    </html>
  );
}
