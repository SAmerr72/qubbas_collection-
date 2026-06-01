import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { LiveUpdatesPanel } from "@/components/layout/live-updates";
import { BackgroundEffects } from "@/components/home/background-effects";

export const metadata: Metadata = {
  title: "Qubba's Collection | Luxury Women's Fashion",
  description: "Dark luxury 3D women’s fashion storefront with premium editorial experience.",
  keywords: ["luxury fashion", "women clothing", "3d storefront", "Qubba's Collection"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <BackgroundEffects />
        <Navbar />
        <LiveUpdatesPanel />
        {children}
      </body>
    </html>
  );
}
