// @ts-ignore: allow side-effect CSS import without type declarations
import "./globals.css";
import Providers from "./providers";
import Link from "next/link";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export const metadata = {
  title: "BaseBadge",
  description: "NFT Badge Generator on Base",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <main className="min-h-screen max-w-5xl mx-auto p-6">
            <header className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-bold text-baseblue">BaseBadge</h1>
                <p className="text-sm text-gray-300">
                  Reward real contributions. Onchain, forever.
                </p>
              </div>
              <nav className="flex items-center gap-4">
                <Link href="/">Home</Link>
                <Link href="/badges">My Badges</Link>
                <Link href="/admin">Admin</Link>
                <ConnectButton showBalance={false} />
              </nav>
            </header>
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
