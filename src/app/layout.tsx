import type { Metadata } from "next";

import "./globals.css";
import { geistMono, geistSans } from "@/config/fonts";
import { Provider } from "@/components";



export const metadata: Metadata = {
  title: {
    template: '%s - Agents Shop',
    default:'Home - Agents Shop'
  },
  description: "a shop for ai agents",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-black to-emerald-500`}
      >
        <Provider>
          {children}
        </Provider>
      </body>
    </html>
  );
}
