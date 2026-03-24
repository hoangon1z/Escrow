import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { DappWrapper } from "@/components/DappWrapper";
import { Navbar } from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Token Escrow | Trustless P2P Exchange",
  description: "A decentralized token escrow smart contract dapp on MultiversX.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-slate-950 text-slate-50 selection:bg-indigo-500/30`}>
        <DappWrapper>
          <div className="relative flex flex-col min-h-screen font-sans">
            <Navbar />
            <main className="flex-1 w-full mx-auto">
              {children}
            </main>
          </div>
        </DappWrapper>
      </body>
    </html>
  );
}
