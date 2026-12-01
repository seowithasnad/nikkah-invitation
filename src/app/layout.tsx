import type { Metadata, Viewport } from "next";
import { wedding } from "@/data/wedding";
import "./globals.css";

const title = `${wedding.brideName} & ${wedding.groomName} | Nikkah Invitation`;
const description = `Join us in celebrating the blessed Nikkah of ${wedding.brideName} and ${wedding.groomName} on ${wedding.displayDate}. Your presence and duas mean everything to us.`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain.vercel.app"),
  title,
  description,
  applicationName: "Fathima Rasla N & Asinad C — Nikkah Invitation",
  openGraph: {
    type: "website",
    title,
    description,
    siteName: title,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
  icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#171719",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
