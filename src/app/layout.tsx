// app/layout.tsx

import type { Metadata } from "next";
import { IRANSansWebLocal } from "../fonts/IRANSansWeb";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export const metadata: Metadata = {
  title: "Personal",
  icons: {
    icon: "/logo 1.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${IRANSansWebLocal.className} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
