import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Jost } from "next/font/google";
import { Providers } from "@/components/providers/Providers";
import { couple, coupleNames, siteUrl } from "@/lib/content";
import { formatLongDate } from "@/lib/utils";
import "./globals.css";

const greatVibes = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-great-vibes", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });

const title = `Happy 6th Wedding Anniversary · ${coupleNames}`;
const description = `Celebrating six years of love — married ${formatLongDate(couple.weddingDate)}, celebrating ${formatLongDate(couple.anniversaryDate)}.`;
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? siteUrl;
const shareImage = {
  url: `${baseUrl}/og-image.jpg`,
  secureUrl: `${baseUrl}/og-image.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: `Happy 6th Wedding Anniversary, ${coupleNames}`,
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: baseUrl,
    siteName: coupleNames,
    locale: "en_IN",
    type: "website",
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>❤️</text></svg>",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0508",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${greatVibes.variable} ${cormorant.variable} ${jost.variable}`} suppressHydrationWarning>
      <body className="font-sans" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
