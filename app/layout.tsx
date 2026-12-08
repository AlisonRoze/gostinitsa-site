import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Гостиница — Турниры и матчи",
  description: "Сайт турниров мини-футбола и футбола",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
