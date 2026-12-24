import type { Metadata, Viewport } from "next";
import {
  Averia_Sans_Libre,
  DM_Sans,
  Noto_Sans_Devanagari,
  Noto_Sans_Kannada,
  Shadows_Into_Light,
} from "next/font/google";
import "./globals.css";
import { SITE } from "@/constants/site";
import { BRAND } from "@/constants/brand";
import { SEO, organizationSchema, websiteSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const kannada = Noto_Sans_Kannada({
  variable: "--font-kn",
  subsets: ["kannada"],
  weight: ["400", "500", "600", "700"],
});

const hindi = Noto_Sans_Devanagari({
  variable: "--font-hi",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
});

/** Agriox-inspired display face for English headings. */
const display = Averia_Sans_Libre({
  variable: "--font-averia",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const script = Shadows_Into_Light({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SEO.defaultTitle,
    template: `%s | ${SITE.name}`,
  },
  description: SEO.defaultDescription,
  applicationName: SITE.name,
  keywords: [...SEO.keywords],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "shopping",
  openGraph: {
    type: "website",
    locale: SEO.locale,
    siteName: SITE.name,
    title: SEO.defaultTitle,
    description: SEO.defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.defaultTitle,
    description: SEO.defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, email: false, address: false },
  icons: {
    icon: [
      { url: BRAND.favicon.ico, sizes: "any" },
      { url: BRAND.favicon.png16, sizes: "16x16", type: "image/png" },
      { url: BRAND.favicon.png32, sizes: "32x32", type: "image/png" },
      { url: BRAND.favicon.png48, sizes: "48x48", type: "image/png" },
      { url: BRAND.favicon.png96, sizes: "96x96", type: "image/png" },
      { url: BRAND.favicon.png192, sizes: "192x192", type: "image/png" },
      { url: BRAND.favicon.png512, sizes: "512x512", type: "image/png" },
    ],
    shortcut: BRAND.favicon.ico,
    apple: [{ url: BRAND.favicon.apple180, sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: BRAND.colors.forest,
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${body.variable} ${kannada.variable} ${hindi.variable} ${display.variable} ${script.variable} h-full`}
    >
      <head>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </head>
      <body className="flex min-h-full flex-col font-sans antialiased text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}
