import type { Metadata } from "next";
import { Lora, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { ReadingProgress } from "./_components/reading-progress";

const lora = Lora({
  subsets: ["latin", "vietnamese"],
  variable: "--font-lora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin", "vietnamese"],
  variable: "--font-source-serif",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "31 Ngày Với Thánh I-Nhã",
  description:
    "Cấu trúc thần học, động lực tâm lý và tiến trình chuyển hóa của chương trình 31 Ngày Với Thánh I-Nhã. Một hành trình linh thao chuyên sâu dựa trên di sản Dòng Tên.",
  keywords: [
    "Thánh I-Nhã",
    "Linh Thao",
    "Dòng Tên",
    "31 ngày",
    "cầu nguyện",
    "phân định thần khí",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${lora.variable} ${sourceSerif.variable}`}>
      <body className="font-[family-name:var(--font-source-serif)] antialiased">
        <ReadingProgress />
        {children}
      </body>
    </html>
  );
}

