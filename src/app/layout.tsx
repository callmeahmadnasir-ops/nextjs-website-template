import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const sans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const serif = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mrsham.com | Buy Digital Tools, Subscriptions & Software",
  description:
    "Mrsham.com — buy premium digital tools, software subscriptions, and design assets with instant delivery. Canva Pro, CapCut, Nord VPN and more. Secure checkout across Pakistan.",
  keywords: [
    "Mrsham",
    "Mrsham.com",
    "buy digital tools",
    "Canva Pro",
    "CapCut Pro",
    "Nord VPN",
    "software subscriptions Pakistan",
    "buy tools online",
  ],
  authors: [{ name: "Mrsham" }],
  icons: {
    icon: "/mrsham-logo.png",
  },
  openGraph: {
    title: "Mrsham.com | Buy Digital Tools & Subscriptions",
    description:
      "Premium digital tools, software subscriptions, and design assets with instant delivery.",
    images: ["/hero-banner.png"],
    siteName: "Mrsham.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mrsham.com | Buy Digital Tools & Subscriptions",
    description:
      "Premium digital tools, software subscriptions, and design assets with instant delivery.",
    images: ["/hero-banner.png"],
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
        className={`${sans.variable} ${serif.variable} antialiased bg-background text-foreground min-h-screen`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
