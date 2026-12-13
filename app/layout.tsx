import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pengu Auth Form · Sign-in & sign-up template",
  description: "Open-source sign-in and sign-up form template built with Next.js and Tailwind CSS.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
