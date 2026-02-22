import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NA Discount Parts — OEM Brake Rotors, Pads & Axle Shafts",
    template: "%s | NA Discount Parts",
  },
  description:
    "Canada's trusted source for OEM-quality brake rotors, ceramic pads, axle shafts and filters for Honda, Toyota and Mazda. Fast Canada-wide shipping.",
  keywords: ["brake rotors", "ceramic brake pads", "axle shafts", "Honda parts", "Toyota parts", "Mazda parts", "auto parts Canada"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${jakartaSans.variable} ${jetbrainsMono.variable} bg-bg antialiased`}>
        <Providers>
          <Navbar />
          <main className="pt-[60px]">{children}</main>
          <Footer />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
