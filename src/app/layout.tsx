import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import SmoothScrollWrapper from "@/components/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "  Ali Hassan | Shopify & Wordpress Develpoper",
  description:
    "Ali Hassan builds high-performance Shopify and WordPress websites with a focus on speed, scalability, and user experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {/* Gradient lines — behind all content */}
        <div className="fixed inset-0 pointer-events-none z-50">
          <div className="gradient-line"></div>
          <div className="gradient-line"></div>
          <div className="gradient-line"></div>
        </div>

        {/* Actual UI */}
        <Header />
        <div className="relative z-10">
          <SmoothScrollWrapper>{children}</SmoothScrollWrapper>
        </div>
        <Footer />
      </body>
    </html>
  );
}
