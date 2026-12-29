import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dirty Dog Welding | Mobile Welding & Metal Repairs in Montreal",
  description:
    "Small welding jobs, fence and gate repairs, custom brackets and metal fabrication in Montreal and surrounding areas. Contact Dirty Dog Welding on WhatsApp.",
  metadataBase: new URL("https://dirtydogwelding.com"),
  openGraph: {
    title: "Dirty Dog Welding | Montreal",
    description: "Practical welding repairs and small custom fabrication.",
    type: "website",
    locale: "en_CA",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#20110A",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body>{children}</body>
    </html>
  );
}
