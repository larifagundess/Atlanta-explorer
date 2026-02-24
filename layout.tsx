import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "City Guide",
  description: "Weekly city guide",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
