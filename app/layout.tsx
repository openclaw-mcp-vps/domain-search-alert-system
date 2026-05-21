import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DomainWatch – Alert When Someone Searches Your Domain Ideas",
  description: "Monitor domain registrars for searches of your potential domain names and get instant alerts via email or SMS."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a2887197-0571-47ed-85ad-0bfe8fe605ec"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
