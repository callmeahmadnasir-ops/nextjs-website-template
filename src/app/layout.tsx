import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const poppins = Poppins({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mrsham.com | Upgrade Your Brand & Business",
  description:
    "Mrsham.com — Digital tools, physical products, courses, setup and brand services to power your brand. Instant delivery, secure checkout, real support in Pakistan.",
  keywords: [
    "Mrsham",
    "Mrsham.com",
    "digital products Pakistan",
    "ChatGPT subscription",
    "Canva Pro",
    "freebies",
    "reseller portal",
    "digital store Pakistan",
  ],
  authors: [{ name: "Mrsham" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Mrsham.com | Upgrade Your Brand & Business",
    description:
      "Digital tools, physical products, courses, setup and brand services to power your brand.",
    siteName: "Mrsham.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mrsham.com | Upgrade Your Brand & Business",
    description:
      "Digital tools, physical products, courses, setup and brand services to power your brand.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${poppins.variable} antialiased bg-background text-foreground min-h-screen`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
