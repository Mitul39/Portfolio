import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mitul | AI Engineer & Full-Stack Developer",
  description:
    "Portfolio of Mitul — 3rd-year Computer Science Engineering student specializing in AI, Machine Learning, and full-stack development. Explore projects, skills, and experience.",
  keywords: [
    "Mitul",
    "AI Engineer",
    "Machine Learning",
    "Full-Stack Developer",
    "Portfolio",
    "Computer Science",
    "React",
    "Next.js",
    "Python",
    "Deep Learning",
  ],
  authors: [{ name: "Mitul" }],
  openGraph: {
    title: "Mitul | AI Engineer & Full-Stack Developer",
    description:
      "Explore the portfolio of Mitul — AI/ML specialist and full-stack developer building innovative solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-dark text-white font-body antialiased noise-bg">
        {children}
      </body>
    </html>
  );
}
