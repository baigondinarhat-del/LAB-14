import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ballot Lab 14",
  description: "DApp for laboratory work #14 on BNB Smart Chain Testnet",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
