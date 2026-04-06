import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "./providers/CartProvider";
import { SessionProvider } from "./providers/SessionProvider";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import FloatingRazorpay from "@/components/FloatingRazorpay";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aryamadam - Authentic Indian Products",
  description: "Shop authentic Indian handicrafts and traditional products",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <SessionProvider>
          <CartProvider>
            {/* ✅ PAGE CONTENT */}
            <main className="relative z-0">
              {children}
            </main>

            {/* ✅ FLOATING RAZORPAY BUTTON */}
            <FloatingRazorpay />

            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: "#363636",
                  color: "#fff",
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: "#10b981",
                    secondary: "#fff",
                  },
                },
                error: {
                  duration: 4000,
                  iconTheme: {
                    primary: "#ef4444",
                    secondary: "#fff",
                  },
                },
              }}
            />
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  );
}