import type { Metadata } from "next";
import localFont from "next/font/local";
import { Shell } from "@/components/shell";
import "./globals.css";
const serif = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-italic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--serif",
});
const sans = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--sans",
});
export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL || "http://localhost:3000"),
  title: {
    default: "EyeKhanic | A Chicago cultural collective",
    template: "%s | EyeKhanic",
  },
  description:
    "Meet people in Chicago through game nights, creative workshops and live music with EyeKhanic.",
  robots: { index: false, follow: false },
  openGraph: {
    images: [
      {
        url: "/art/people.webp",
        alt: "EyeKhanic friends by the Chicago lakefront",
      },
    ],
  },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={serif.variable + " " + sans.variable}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
