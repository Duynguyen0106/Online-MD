import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Online MD",
  description:
    "A structured medical curriculum from basic science to organ systems and core clinical rotations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
