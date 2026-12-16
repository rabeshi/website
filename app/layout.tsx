import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "George Obaido | Research Scientist",
  description:
    "George Obaido is a research scientist working on AI for high-stakes applications, interpretable AI for healthcare, and applied machine learning, with an emerging focus on AI safety.",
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
