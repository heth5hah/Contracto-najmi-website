import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AuthRedirect from "@/components/AuthRedirect";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Contracto & Hardwares - Professional Electrical & Hardware Solutions",
  description: "Leading Indian supplier of electrical equipment, hardware, and construction materials since 1987. ISO certified quality in Kalyan, Maharashtra.",
  keywords: "electrical equipment, hardware, construction materials, Kalyan, Maharashtra, India",
  authors: [{ name: "Contracto & Hardwares Private Limited" }],
  openGraph: {
    title: "Contracto & Hardwares - Professional Electrical & Hardware",
    description: "Leading Indian manufacturer and supplier of electrical equipment, hardware, and construction materials since 1987.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <AuthRedirect />
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
