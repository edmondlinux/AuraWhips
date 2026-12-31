import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

const clash = localFont({
  variable: "--font-clash",
  src: [
    { path: "./fonts/ClashDisplay-200.woff2", weight: "200" },
    { path: "./fonts/ClashDisplay-400.woff2", weight: "400" },
    { path: "./fonts/ClashDisplay-500.woff2", weight: "500" },
    { path: "./fonts/ClashDisplay-600.woff2", weight: "600" },
  ],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: site.meta.title,
  description: site.meta.description,
  icons: { icon: site.header.logo },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${clash.variable} ${poppins.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
        <link rel="license" href="/credits" />
      </head>
      <body>
        <div className="page-root">{children}</div>
      </body>
    </html>
  );
}
