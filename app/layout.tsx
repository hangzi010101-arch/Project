import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "天合人康 | 果蔬鲜选与健康生活馆",
  description:
    "天合人康门店单页官网，提供新鲜果蔬、营养保健品、节礼礼盒、会员服务和到店咨询。"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
