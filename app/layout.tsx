import type { Metadata } from "next";
import { Montserrat, Figtree } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner"
import { cn } from "@/lib/utils";

const figtree = Figtree({subsets:['latin'],variable:'--font-sans'});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Rena | Awaken Your New Life",
  description: "Awaken Your New Life",
  icons: {
    icon: "/lena_logo.png", // or /favicon.png
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en" className={cn("font-sans", figtree.variable)}
    >
      <body className={`${montserrat.className} min-h-full flex flex-col`}>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
