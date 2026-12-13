import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "David · 曹滨山｜AI 内容与作者增长",
  description:
    "曹滨山的个人 AI 项目与工作经历：达人挖掘工作台、Choice AI、AI 视频模型评测与创作。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
