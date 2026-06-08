import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shopyourbillboard.com"),
  title: {
    default: "ShopYourBillboard | Nigeria's Outdoor Advertising Marketplace",
    template: "%s | ShopYourBillboard"
  },
  description:
    "ShopYourBillboard is Nigeria's intelligent outdoor advertising marketplace for discovering, comparing, booking, and managing billboard campaigns.",
  keywords: [
    "billboard advertising Nigeria",
    "outdoor advertising marketplace",
    "OOH advertising",
    "media buying platform",
    "billboard inventory",
    "campaign planning"
  ],
  openGraph: {
    title: "ShopYourBillboard | Nigeria's Outdoor Advertising Marketplace",
    description:
      "Find, compare, book, and manage billboard campaigns across Nigeria from one intelligent marketplace.",
    url: "https://shopyourbillboard.com",
    siteName: "ShopYourBillboard",
    images: [
      {
        url: "/images/hero-billboard-marketplace.png",
        width: 1672,
        height: 1024,
        alt: "Premium billboard inventory in a Nigerian city"
      }
    ],
    locale: "en_NG",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "ShopYourBillboard | Nigeria's Outdoor Advertising Marketplace",
    description:
      "Discover, evaluate, book, and manage billboard campaigns across Nigeria.",
    images: ["/images/hero-billboard-marketplace.png"]
  },
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/apple-icon.svg"
  },
  applicationName: "ShopYourBillboard",
  appleWebApp: {
    capable: true,
    title: "SYB",
    statusBarStyle: "black-translucent"
  },
  other: {
    "theme-color": "#06483c"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NG" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
