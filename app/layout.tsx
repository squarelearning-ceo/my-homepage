import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "이동규 | Forward Deployed Engineer",
  description:
    "이동규 — FDE(Forward Deployed Engineer), 한양대 컴퓨터소프트웨어학과 박사과정, 주식회사 스퀘어러닝 CEO",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
