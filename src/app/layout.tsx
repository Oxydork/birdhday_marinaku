import type { Metadata } from "next";
import "./globals.css";
import { DynaPuff } from "next/font/google";


export const metadata: Metadata = {
  title: "Happy Birthday",
  description: "Birthday Messages",
  icons: {
    icon: "/favicon.ico"
  }
};
const dynaPuff = DynaPuff({ subsets: ["latin"], weight: ["400"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body
        className={`${dynaPuff.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
