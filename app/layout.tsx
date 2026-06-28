import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "WorkerNearMe AI | Find Nearby Workers with an AI Guide",
  description:
    "Describe the work you need or join as a worker. WorkerNearMe AI guides both sides from confusion to clear next steps. Powered by ASI:ONE.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body className="bg-white text-gray-900 antialiased min-h-screen">
        <Navbar />
        <main>{children}</main>
        <footer className="border-t border-gray-100 py-8 mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <p className="text-sm text-gray-400">
              WorkerNearMe AI &mdash; Built for Hack-A-Agent 2025. Powered by ASI:ONE.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
