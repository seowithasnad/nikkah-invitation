import type { Metadata, Viewport } from "next";
import { wedding } from "@/data/wedding";
import "./globals.css";

const title = `${wedding.brideName} & ${wedding.groomName} | Nikkah Invitation`;
const description = "Join us in celebrating the Nikkah of Fathima Rasla N & Asinad C on 06 December 2026. Your presence and duas mean so much to us. 🤍🌸";

export const metadata: Metadata = {
  metadataBase: new URL("https://nikkah-invitation-taupe.vercel.app"),
  title,
  description,
  applicationName: title,
  openGraph: {
    type: "website",
    title,
    description,
    siteName: title,
    images: [{ url: "/images/whatsapp-preview.png", alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/whatsapp-preview.png"],
  },
  icons: { icon: "/images/whatsapp-preview.png", apple: "/images/whatsapp-preview.png" },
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
