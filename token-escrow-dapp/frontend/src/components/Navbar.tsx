"use client";

import Link from "next/link";
import { useDapp } from "./DappWrapper";

export function Navbar() {
  const { address, logout } = useDapp();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-indigo-500/10 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 group-hover:bg-indigo-500 transition-colors">
            <span className="font-bold text-white leading-none">E</span>
          </div>
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
            EscrowX
          </span>
        </Link>
        <div className="flex items-center gap-4">
          {address ? (
             <div className="flex items-center gap-4">
               <Link href="/dashboard" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                  Dashboard
               </Link>
               <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                 <span className="text-xs font-mono text-slate-300">
                   {address.slice(0, 6)}...{address.slice(-4)}
                 </span>
               </div>
               <button
                 onClick={logout}
                 className="rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-700 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
               >
                 Disconnect
               </button>
             </div>
          ) : (
            <Link
              href="/connect"
              className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-500 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            >
              Connect Wallet
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
