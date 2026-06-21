import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "NextIQ Interiors | Transforming Spaces into Experiences",
  description:
    "Premium interior design and turnkey execution in Bengaluru. Residential, commercial, and luxury home interiors by NextIQ Interiors Pvt. Ltd.",
  keywords: [
    "interior design Bengaluru",
    "turnkey interiors",
    "modular kitchen",
    "luxury home interiors",
    "NextIQ Interiors",
  ],
  openGraph: {
    title: "NextIQ Interiors | Transforming Spaces into Experiences",
    description:
      "Premium interior design and turnkey execution in Bengaluru.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-foreground">{children}</body>
    </html>
  );
}
