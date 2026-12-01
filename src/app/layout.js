import { Geist, Geist_Mono } from "next/font/google";
import AOSProvider from "@/components/AOSProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Inspirations - Build Your Dream Website",
  description:
    "Create a professional website for free. Website builder, domain names, web hosting, and ecommerce solutions included.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AOSProvider>{children}</AOSProvider>
      </body>
    </html>
  );
}
