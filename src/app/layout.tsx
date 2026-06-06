import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manav Kapoor | Operations & Projects Executive",
  description:
    "Portfolio of Manav Kapoor — Operations & Projects Executive with 4+ years in the Rope Access industry. Specialising in project planning, safety auditing, and business development.",
  keywords: [
    "Manav Kapoor",
    "Operations Executive",
    "Project Management",
    "Rope Access",
    "Delhi",
    "Mekanchi Global",
  ],
  authors: [{ name: "Manav Kapoor" }],
  openGraph: {
    title: "Manav Kapoor | Operations & Projects Executive",
    description:
      "4+ years driving operational excellence in the Rope Access industry.",
    type: "website",
    url: "https://manavkapoor.in",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manav Kapoor | Operations & Projects Executive",
  },
  metadataBase: new URL("https://manavkapoor.in"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
