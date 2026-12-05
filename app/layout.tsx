import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/oswald";
import "@fontsource/cormorant-garamond/500-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Сити Центр — новый взгляд на дом",
  description:
    "Жилой комплекс «Сити Центр» в Нижнекамске. Архитектура, двор и планировки квартир.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
