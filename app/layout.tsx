import type { Metadata } from "next";
import "./globals.css";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { ThemeSync } from "@/components/ThemeToggle";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "경영지원",
  description: "VANAM 경영지원 시스템",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning className="h-full antialiased">
      <head>
        {/* 화면 테마: 그리기 전에 쿠키(erp-theme)를 읽어 <html data-theme> 을 정한다 */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body
        className="min-h-full"
        style={{
          fontFamily:
            "'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <ThemeSync />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
