import type { Metadata } from "next";
import { Noto_Nastaliq_Urdu, Noto_Naskh_Arabic } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const nastaliq = Noto_Nastaliq_Urdu({
  variable: "--font-urdu-nastaliq",
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
});

const naskh = Noto_Naskh_Arabic({
  variable: "--font-urdu-naskh",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rffactscope.com"),
  title: "RF Factscope — Tareekh, Haqaiq aur Duniya Bhar Ki Khabrein",
  description:
    "RF Factscope — Tareekh, haqaiq aur duniya bhar ke waqiat, asaan Urdu mein. Pakistan aur duniya ki taza khabrein, tareekh aur haqaiq.",
  keywords: [
    "RF Factscope",
    "Urdu news",
    "Tareekh",
    "Haqaiq",
    "Pakistan news",
    "Duniya",
    "اردو نیوز",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "RF Factscope",
    description:
      "RF Factscope — Tareekh, haqaiq aur duniya bhar ke waqiat, asaan Urdu mein. Pakistan aur duniya ki taza khabrein, tareekh aur haqaiq.",
    type: "website",
    siteName: "RF Factscope",
    locale: "ur_PK",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "RF Factscope",
    description:
      "RF Factscope — Tareekh, haqaiq aur duniya bhar ke waqiat, asaan Urdu mein. Pakistan aur duniya ki taza khabrein, tareekh aur haqaiq.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ur" dir="rtl">
      <body className={`${nastaliq.variable} ${naskh.variable} bg-white text-black antialiased`}>
        {children}
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
