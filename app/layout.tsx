import "./globals.css";
import "lenis/dist/lenis.css";
import { Toaster } from "@/components/ui/sonner";
import {
  Hanken_Grotesk,
  Playfair_Display,
  Syne,
} from "next/font/google";
import { ScrollToTop } from "@/components/scroll-to-top";
import { Providers } from "@/components/providers";

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata = {
  title: "Gaurav Dadhich — Full-Stack & Mobile App Developer",
  description:
    "Portfolio of Gaurav Dadhich, a freelance full-stack and mobile app developer crafting fast, reliable digital products.",
  keywords: [
    "Gaurav Dadhich",
    "portfolio",
    "full-stack developer",
    "React Native",
    "Next.js",
    "FastAPI",
    "freelance developer",
  ],
  openGraph: {
    title: "Gaurav Dadhich — Full-Stack & Mobile App Developer",
    description:
      "Crafting high-performance digital experiences with clean architecture, intuitive design, and technical precision.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${hankenGrotesk.variable} ${playfairDisplay.variable} ${syne.variable}`}
    >
      <head>
        <meta name="theme-color" content="#0b0b0a" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
      </head>
      <body className="dark overflow-x-hidden bg-background font-sans text-foreground antialiased">
        <Providers>
          <div className="flex min-h-screen flex-col">
            {children}
            <ScrollToTop />
            <Toaster position="bottom-right" theme="dark" />
          </div>
        </Providers>
      </body>
    </html>
  );
}
