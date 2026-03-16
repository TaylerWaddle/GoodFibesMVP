import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "GoodFibes — Intentional Wellness, Rooted in Science",
    template: "%s | GoodFibes",
  },
  description:
    "Premium adaptogenic drink powders formulated at the intersection of ancestral wisdom and modern nutritional science. Feed your gut. Sharpen your mind. Recover fully.",
  keywords: [
    "adaptogenic mushrooms",
    "gut health",
    "lion's mane",
    "ashwagandha",
    "prebiotic fiber",
    "wellness supplements",
    "nootropics",
    "GoodFibes",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://goodfibes.com",
    siteName: "GoodFibes",
    title: "GoodFibes — Intentional Wellness, Rooted in Science",
    description:
      "Premium adaptogenic drink powders formulated at the intersection of ancestral wisdom and modern nutritional science.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1612197527762-8cfb4b634a86?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "GoodFibes wellness products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GoodFibes — Intentional Wellness, Rooted in Science",
    description:
      "Premium adaptogenic drink powders for gut health, cognition, and recovery.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-white antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
