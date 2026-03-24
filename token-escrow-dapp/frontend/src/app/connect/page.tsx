"use client";

import { useRouter } from "next/navigation";
import { useDapp } from "@/components/DappWrapper";
import { useEffect } from "react";

export default function ConnectPage() {
  const router = useRouter();
  const { login, loginWebWallet, address } = useDapp();

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (address) {
      router.push("/dashboard");
    }
  }, [address, router]);

  const handleExtensionLogin = async () => {
    try {
      await login();
    } catch (err) {
      console.error("Extension Login failed:", err);
    }
  };

  const handleWebWalletLogin = async () => {
    try {
      await loginWebWallet();
    } catch (err) {
      console.error("Web Wallet Login failed:", err);
    }
  };

  const commonClasses = "w-full flex items-center justify-center gap-4 px-6 py-4 rounded-xl font-semibold bg-slate-900 border border-slate-800 text-white hover:bg-slate-800 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 transform hover:-translate-y-1 active:scale-95";

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center p-4 bg-slate-950 font-sans">
      <div className="w-full max-w-md p-10 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-xl shadow-2xl space-y-10">
        <div className="text-center space-y-3">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-indigo-500 to-cyan-400 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-xl shadow-indigo-500/20">
            🛡️
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Connect Wallet</h1>
          <p className="text-slate-400 text-sm leading-relaxed max-w-[280px] mx-auto">
            Choose your preferred connection method to start using EscrowX safely.
          </p>
        </div>
        
        <div className="space-y-4 flex flex-col">
          <div className="relative group">
            <button 
              onClick={handleExtensionLogin} 
              className={commonClasses}
              title="Recommended for browser users"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">🦊</span>
              <div className="flex flex-col items-start translate-y-0.5">
                <span className="text-sm font-bold">MultiversX DeFi Wallet</span>
                <span className="text-[10px] text-slate-500 font-medium whitespace-nowrap">
                  Browser Extension (Recommended)
                </span>
              </div>
            </button>
            <p className="mt-2 text-[10px] text-slate-500 font-medium text-center px-2">
              Requires HTTPS and the extension to be installed & enabled.
            </p>
          </div>

          <button 
            onClick={handleWebWalletLogin} 
            className={`${commonClasses} group border-indigo-500/20 shadow-indigo-500/5`}
          >
            <span className="text-2xl group-hover:scale-110 transition-transform">🌐</span>
            <div className="flex flex-col items-start translate-y-0.5">
              <span className="text-sm font-bold">MultiversX Web Wallet</span>
              <span className="text-[10px] text-slate-500 font-medium font-mono uppercase tracking-wider italic">Cross-Window Connection</span>
            </div>
          </button>
          
          <div className="pt-6 relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-slate-800"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-slate-900 px-3 text-slate-500 font-bold tracking-widest">coming soon</span>
            </div>
          </div>

          <button disabled className={`${commonClasses} opacity-40 grayscale cursor-not-allowed border-dashed`}>
            <span className="text-2xl">📱</span>
            <div className="flex flex-col items-start translate-y-0.5">
              <span className="text-sm font-bold">xPortal Mobile App</span>
            </div>
          </button>
        </div>

        <p className="text-[10px] text-center text-slate-600 font-medium">
          By connecting, you agree to our Terms and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
