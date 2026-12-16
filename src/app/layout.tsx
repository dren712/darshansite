import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#111210",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://darshangaikwad.online"),
  title: { default: "Darshan Gaikwad — Protocol Lead & Systems Builder", template: "%s · Darshan Gaikwad" },
  description: "Protocol lead working across Web3, zero-knowledge, and cryptography. Tech lead building software for chartered accountants. Explore my work in verifiable systems, Solana, and autonomous agents.",
  keywords: ["Darshan Gaikwad", "dren712", "Protocol Engineer", "Cryptography", "Zero Knowledge", "Solana", "Systems Engineering", "PROVN", "Sentinel Finance", "FORGE"],
  authors: [{ name: "Darshan Gaikwad", url: "https://github.com/dren712" }],
  creator: "Darshan Gaikwad",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://darshangaikwad.online",
    title: "Darshan Gaikwad — Protocol Lead & Systems Builder",
    description: "Cryptography, verifiable software, and systems that work in the real world. Selected work by dren712.",
    siteName: "Darshan Gaikwad",
  },
  twitter: {
    card: "summary_large_image",
    title: "Darshan Gaikwad — Protocol Lead & Systems Builder",
    description: "Cryptography, verifiable software, and systems that work in the real world.",
    creator: "@DarshanVG712",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{document.documentElement.dataset.theme=localStorage.getItem("theme")==="light"?"light":"dark"}catch(e){}` }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Lora:ital,wght@0,400;0,500;1,400&family=Noto+Sans+Devanagari:wght@400&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
