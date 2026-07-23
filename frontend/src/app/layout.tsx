import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "CampusPilot AI - Your Autonomous Academic Agent",
  description: "Manage academics, projects, internships, hackathons, certifications, and career growth from one premium dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased min-h-screen selection:bg-primary selection:text-primary-foreground`}>
        {children}
      </body>
    </html>
  );
}
