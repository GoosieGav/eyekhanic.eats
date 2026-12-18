import type { Metadata } from "next";
import localFont from "next/font/local";
import { DemoProvider } from "@/lib/store";
import "./globals.css";
const display = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-standard-normal.woff2",
      weight: "100 900",
    },
    {
      path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-standard-italic.woff2",
      style: "italic",
      weight: "100 900",
    },
  ],
  variable: "--display",
});
const sans = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--sans",
});
export const metadata: Metadata = {
  metadataBase: new URL(
    (process.env.NETLIFY && process.env.URL) ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
        : "http://localhost:3000"),
  ),
  title: {
    default: "EyeKhanic Eats • Chicago gatherings",
    template: "%s | EyeKhanic Eats",
  },
  description:
    "Pakistani supper clubs, pop-ups and game nights across Chicago. An unofficial concept for EyeKhanic Eats.",
  robots: { index: false, follow: false },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable + " " + sans.variable}>
      <body>
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}
