import type { Metadata } from "next";
import { Syncopate, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syncopate = Syncopate({ 
  weight: ["400", "700"], 
  subsets: ["latin"], 
  variable: "--font-syncopate" 
});

const outfit = Outfit({ 
  subsets: ["latin"], 
  variable: "--font-outfit" 
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono"
});

export const metadata: Metadata = {
  title: "Vesper AI | Premium Travel Intelligence",
  description: "Bespoke multi-agent travel planning and orchestration.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${syncopate.variable} ${outfit.variable} ${jetbrains.variable} font-outfit antialiased overflow-x-hidden selection:bg-primary/30 selection:text-white`}>
        <div className="noise" />
        <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
        {children}
      </body>
    </html>
  );
}
