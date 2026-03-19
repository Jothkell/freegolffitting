import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Free Golf Fitting",
  description: "Upload your swing → get a 3D skeleton + key metrics.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-neutral-800">
          <nav className="container py-4 flex items-center justify-between">
            <a href="/" className="font-semibold">freegolffitting</a>
            <div className="flex gap-2">
              <a className="btn" href="/upload">Upload Swing</a>
              <a className="btn" href="/report/demo">Demo Report</a>
            </div>
          </nav>
        </header>
        <main className="container py-8">{children}</main>
        <footer className="container py-10 text-sm text-neutral-400">© {new Date().getFullYear()} Free Golf Fitting</footer>
      </body>
    </html>
  );
}
