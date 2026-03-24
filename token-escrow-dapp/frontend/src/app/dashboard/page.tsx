"use client";

import { useDapp } from "@/components/DappWrapper";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const { address } = useDapp();
  const router = useRouter();

  useEffect(() => {
    // Basic protection
    if (address === null) {
      const timer = setTimeout(() => {
        if (!address) router.push("/connect");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [address, router]);

  if (!address) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-5rem)]">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row gap-6 md:items-end justify-between border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Escrow Dashboard
          </h1>
          <p className="text-slate-400 mt-2">Manage your active offers and trades securely.</p>
        </div>
        <button className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20">
          + Create New Offer
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-bold mb-4">Your Active Offers</h2>
            <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-slate-700/50 rounded-xl">
              <span className="text-4xl mb-3">📭</span>
              <p className="text-slate-400">You don't have any active escrow offers right now.</p>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h2 className="text-lg font-bold">Wallet Stats</h2>
            <div className="space-y-3">
              <div className="flex justify-between p-3 rounded-lg bg-slate-950/50">
                <span className="text-slate-400">EGLD Balance</span>
                <span className="font-mono font-medium">0.00</span>
              </div>
              <div className="flex justify-between p-3 rounded-lg bg-slate-950/50">
                <span className="text-slate-400">Pending Offers</span>
                <span className="font-mono font-medium">0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
