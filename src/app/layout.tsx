import type { Metadata } from "next";
import Link from "next/link";
import { Playfair_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const body = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Board Games Club",
  description: "A welcoming board games club with weekly meetups and a growing library.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>
        <div className="site">
          <header className="site-header">
            <div className="container header-content">
              <Link className="brand" href="/">
                Board Games Club
              </Link>
              <nav className="nav">
                <Link href="/">Home</Link>
                <Link href="/games">Games Library</Link>
                <Link href="/contact">Contact Us</Link>
              </nav>
            </div>
          </header>
          <main className="site-main">{children}</main>
          <footer className="site-footer">
            <div className="container footer-content">
              <div>
                <p className="footer-title">Board Games Club</p>
                <p className="muted">
                  Rolling dice, making friends, and learning new worlds one
                  turn at a time.
                </p>
              </div>
              <div className="footer-meta">
                <p>Meet Mondays, 6:30 PM</p>
                <p>Social Sciences Building, Room XXX</p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
