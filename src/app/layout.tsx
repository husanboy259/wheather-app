import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "O'zbekiston Ob-Havo | Uzbekistan Weather",
  description:
    "Real-time weather forecasts for all regions, districts and towns of Uzbekistan. O'zbekistonning barcha viloyatlari, tumanlari va shaharlari uchun ob-havo ma'lumotlari.",
  keywords: ["Uzbekistan weather", "ob-havo", "O'zbekiston", "viloyat", "tuman"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className="h-full">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased min-h-full">{children}</body>
    </html>
  );
}
