import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { ScrollProvider } from "@/components/scroll-provider";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  style: ["normal", "italic"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Scroll | QuickSite Technologies",
  description:
    "QuickSite Technologies allows you to create jaw dropping scroll effects with minimal code for maximum impact. Explore ScrollTrigger, ScrollSmoother, ScrollTo and Observer.",
  generator: "v0.app",
  icons: {
    icon: [{ url: "/quicksite-logo.png", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0e100f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-ink">
      <body className={`${instrumentSans.variable} ${jetBrainsMono.variable} font-sans antialiased`}>
        <ScrollProvider>{children}</ScrollProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
