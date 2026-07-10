import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "M. ILHAM | Full Stack Software Engineer",
  description: "Portfolio of M. Ilham - Full Stack Software Engineer specializing in Laravel, Flutter, Next.js, and scalable architecture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <nav className="navbar scrolled">
          <div className="container nav-container">
            <div className="logo text-gradient">Ilham</div>
            <div className="nav-links">
              <a href="#about" className="nav-link">About</a>
              <a href="#experience" className="nav-link">Experience</a>
              <a href="#projects" className="nav-link">Projects</a>
              <a href="#contact" className="nav-link btn btn-outline" style={{ padding: '0.4rem 1rem' }}>Contact</a>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
