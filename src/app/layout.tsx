import type { Metadata } from "next";
import { DM_Sans, Figtree, Geist, Inter, Manrope, Urbanist } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter-face", subsets: ["latin"] });
/** Used only for the website link and account card in the sidebar. */
const manrope = Manrope({ variable: "--font-manrope-face", subsets: ["latin"] });
// Offered as site fonts in the website customiser.
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], preload: false });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], preload: false });
const urbanist = Urbanist({ variable: "--font-urbanist", subsets: ["latin"], preload: false });

export const metadata: Metadata = {
  title: "Creators.app",
  description: "Creator sign-up and bookings, built from the PurpleMerit Figma design.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [geist, inter, manrope, figtree, dmSans, urbanist].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={`${fonts} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
