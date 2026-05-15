import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ELANE | Maison of Modern Handbags",
  description:
    "A cinematic luxury handbag ecommerce experience for ELANE, a modern maison of sculptural leather goods."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
