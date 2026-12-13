import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IDOX | Agent Economy Portal",
  description:
    "Manage escrow vaults, builder credentials, guardrails and DeFi pools on Gno.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
