import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import { RainBackdrop } from "@/components/RainBackdrop";
import { BackToTop } from "@/components/BackToTop";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://rain-web.vercel.app"
  ),
  title: "Rain — Desktop music player for Windows",
  description:
    "A fast, quiet desktop music player for Windows. Synced lyrics, 10-band equalizer, lossless playback, and a fullscreen stage. Free, no ads, no account.",
  openGraph: {
    title: "Rain — Desktop music player for Windows",
    description:
      "Synced lyrics, 10-band equalizer, lossless playback, and a fullscreen stage. Free forever for Windows 10 & 11.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rain — Desktop music player for Windows",
    description:
      "Synced lyrics, 10-band equalizer, lossless playback, and a fullscreen stage. Free forever for Windows 10 & 11.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0b0d10] text-[#f2f4f7] relative">
        <RainBackdrop />
        <div className="relative z-10 flex-1 flex flex-col">
          <LanguageProvider>
            {children}
            <BackToTop />
          </LanguageProvider>
        </div>
      </body>
    </html>
  );
}
