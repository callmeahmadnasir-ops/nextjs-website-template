import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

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
  title: "Mrsham.com | Upgrade Your Brand & Business",
  description:
    "Mrsham.com — digital tools, physical products, courses, and brand services to power your brand. Trusted by creators and clients across Pakistan.",
  keywords: [
    "Mrsham",
    "Mrsham.com",
    "brand services",
    "digital store Pakistan",
    "client services",
  ],
  authors: [{ name: "Mrsham" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Mrsham.com | Upgrade Your Brand & Business",
    description:
      "Digital tools, physical products, courses, and brand services to power your brand.",
    siteName: "Mrsham.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mrsham.com | Upgrade Your Brand & Business",
    description:
      "Digital tools, physical products, courses, and brand services to power your brand.",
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
        {children}
        <Toaster />
      </body>
    </html>
  );
}
