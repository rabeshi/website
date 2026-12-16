import type { Metadata } from "next";
import "./globals.css";

const description =
  "George Obaido, Research Program Director at UC Berkeley, builds trustworthy AI for high-stakes decisions: healthcare AI, agentic AI and AI safety, and applied machine learning.";

export const metadata: Metadata = {
  metadataBase: new URL("https://gobaido.com"),
  title: "George Obaido | Research | Service",
  description,
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "George Obaido", url: "https://gobaido.com" }],
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "George Obaido",
    title: "George Obaido | Research | Service",
    description,
    locale: "en_US",
    firstName: "George",
    lastName: "Obaido",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@Geobaido",
    title: "George Obaido | Research | Service",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
