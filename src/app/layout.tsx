import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Silkscreen } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { brand, siteUrl } from "@/lib/data";
import "./globals.css";

const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jb",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SARANSH.EXE",
    template: "%s · SARANSH.EXE",
  },
  description:
    "Saransh Jajoo — AI & Machine Learning, Computer Vision, Embedded Systems & IoT. Interactive pixel-art and generative ASCII engineering portfolio.",
  keywords: [
    "Saransh Jajoo",
    "AI Machine Learning Engineer",
    "Computer Vision",
    "AWS SageMaker",
    "Embedded Systems",
    "ESP32 IoT",
    "FastAPI",
  ],
  authors: [{ name: brand.name }],
  creator: brand.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: brand.id,
    title: `${brand.name} — ${brand.headline}`,
    description: brand.resumeSummary,
    images: [
      {
        url: `${siteUrl}/assets/hero-scene-clean.png`,
        width: 1672,
        height: 877,
        alt: "SARANSH.EXE — Saransh Jajoo Engineering Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} — ${brand.id}`,
    description: brand.intro,
    images: [`${siteUrl}/assets/hero-scene-clean.png`],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${silkscreen.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg text-ink">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
