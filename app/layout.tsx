import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import { profile } from "@/lib/profile";
import "./globals.css";

const text = Instrument_Sans({ subsets: ["latin"], variable: "--font-text" });

const title = `${profile.name}, ${profile.title}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://lamberto15.github.io"),
  title,
  description: profile.intro,
  openGraph: { title, description: profile.intro, type: "website", url: "/", images: [profile.photo] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={text.variable}>
      <body>{children}</body>
    </html>
  );
}
