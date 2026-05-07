import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Privacy Policy Generator",
  description: "Scan your website, detect cookies and tracking scripts, and generate a GDPR-compliant privacy policy and cookie banner automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="56f271ae-ef14-4117-9c92-f2d57b6daa27"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
