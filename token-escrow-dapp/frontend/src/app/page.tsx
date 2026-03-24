import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-5rem)] px-4 text-center">
      <div className="max-w-3xl space-y-8 mt-12 md:mt-24">
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white mb-6">
          Secure <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">P2P Token Escrow</span>
        </h1>
        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Create, manage, and complete trustless token exchanges on the MultiversX blockchain. 
          Your assets are securely locked in smart contracts until both parties fulfill the agreement.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <Link
            href="/connect"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 hover:shadow-indigo-500/30 transition-all focus:ring-2 focus:ring-indigo-500/50"
          >
            Get Started
          </Link>
          <a
            href="https://github.com/ngunh/token-escrow-dapp"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-slate-800 text-slate-300 font-semibold border border-slate-700 hover:bg-slate-700 hover:text-white transition-all focus:ring-2 focus:ring-slate-500/50"
          >
            View Documentation
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl w-full mt-24 mb-12">
        {[
          {
            title: "Create Offer",
            desc: "Lock tokens in escrow securely while setting up custom conditions for the trade.",
            icon: "🔒",
          },
          {
            title: "Trustless Exchange",
            desc: "Zero intermediaries needed. Smart contracts enforce all the rules natively.",
            icon: "🤝",
          },
          {
            title: "Instant Release",
            desc: "Funds are released atomically when the receiver claims to the escrow terms.",
            icon: "⚡",
          },
        ].map((feature, i) => (
          <div key={i} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl shadow-slate-950 hover:border-indigo-500/30 transition-colors text-left flex flex-col items-start gap-4">
            <span className="text-4xl">{feature.icon}</span>
            <h3 className="text-xl font-bold text-slate-100">{feature.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
