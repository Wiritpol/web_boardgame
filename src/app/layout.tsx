import type { Metadata } from "next";
import "./globals.css";
import LayoutContent from "@/components/layout/layout-content";
import { DataProvider } from "@/lib/data-context";

export const metadata: Metadata = {
  title: "Board Game Cafe - จองโต๊ะออนไลน์",
  description: "ร้านบอร์ดเกมที่คุณจองโต๊ะออนไลน์ได้ ดูสถานะโต๊ะว่างแบบ real-time",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className="antialiased min-h-screen flex flex-col">
        <DataProvider>
          <LayoutContent>{children}</LayoutContent>
        </DataProvider>
      </body>
    </html>
  );
}
