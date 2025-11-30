import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Podbay",
  description: "Podbay is a podcast search engine that allows you to search for podcasts and episodes.",
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <body
        className="antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
