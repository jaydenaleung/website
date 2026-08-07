import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bodoniModa = localFont({
  src: [
    {
      path: "../fonts/bodoni-moda/BodoniModa-VariableFont.ttf",
      weight: "400 900",
      style: "normal",
    },
    {
      path: "../fonts/bodoni-moda/BodoniModa-Italic-VariableFont.ttf",
      weight: "400 900",
      style: "italic",
    },
  ],
  variable: "--font-bodoni-moda",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: [
    {
      path: "../fonts/space-grotesk/SpaceGrotesk-VariableFont.ttf",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Your Name",
  description: "Personal site — engineering, research, and photography.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${spaceGrotesk.variable} theme-light h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
