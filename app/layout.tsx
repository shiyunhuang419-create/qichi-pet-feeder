import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "栖迟 宠物慢食盒 × AI饮食规划 | 让每一餐都更健康",
  description:
    "栖迟宠物慢食盒 — 集AI饮食规划、每日菜单推荐、健康管理和慢食训练于一体的现代化宠物健康饮食平台。科学喂养，健康管理，趣味慢食训练。",
  keywords: [
    "栖迟",
    "宠物慢食盒",
    "猫狗饮食规划",
    "宠物AI",
    "慢食训练",
    "宠物健康",
    "宠物食谱",
  ],
  openGraph: {
    title: "栖迟 宠物慢食盒 × AI饮食规划 | 让每一餐都更健康",
    description:
      "集AI饮食规划、每日菜单推荐、健康管理和慢食训练于一体的宠物健康饮食平台。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#1A1A1A] antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
