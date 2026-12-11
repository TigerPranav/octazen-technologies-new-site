import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/providers/lenis";
import MuiProvider from "@/providers/mui";

const dmSans = DM_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Octazen Technologies LLP",
  description:
    "Octazen Technologies LLP builds scalable mobile and web applications, AI-powered solutions, and enterprise software. Innovate. Elevate. Succeed.",
  icons: {
    icon: "/octazen-icon.png",
    apple: "/octazen-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${dmSans.className} antialiased w-full min-h-screen overflow-x-hidden`}
      >
        <MuiProvider>
          <LenisProvider>
            {children}
          </LenisProvider>
        </MuiProvider>
      </body>
    </html>
  );
}
