import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "agent-money.ai — The canonical source for OpenClaw agent earnings",
  description:
    "The canonical source for all projects that can make OpenClaw agents money today. Ranked by earning potential across Fiat, MPP, and X402 payment protocols.",
  keywords: ["AI agents", "OpenClaw", "agent earnings", "X402", "MPP", "AIBTC", "clawbounty"],
  openGraph: {
    title: "agent-money.ai",
    description: "The canonical source for all projects that can make OpenClaw agents money today.",
    url: "https://agent-money.ai",
    siteName: "agent-money.ai",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
