"use client";

import { useEffect, useState } from "react";
import { Wrench } from "lucide-react";

export default function Header() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="bg-slate-900 rounded-2xl p-6 relative overflow-hidden">
      {/* Dot-grid texture */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Glow blobs */}
      <div className="absolute -right-10 -top-16 w-56 h-56 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="absolute right-24 -bottom-20 w-40 h-40 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="flex items-center justify-between relative gap-4 flex-wrap">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <div className="absolute inset-0 rounded-xl bg-emerald-500/30 blur-md" />
            <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <Wrench className="w-5 h-5 text-white" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="flex items-center gap-1 text-[10px] text-emerald-400/80">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                </span>
                live
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Dashboard Admin
            </h2>
            <p className="text-slate-400 text-sm mt-0.5">
              Selamat datang untuk ....
            </p>
          </div>
        </div>

        {/* Live clock */}
        <div className="text-right border-l border-white/10 pl-4">
          <p className="font-mono text-2xl font-semibold text-white tabular-nums tracking-tight">
            {now
              ? now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
              : "--:--:--"}
          </p>
          <p className="text-xs text-slate-400 mt-0.5">
            {now
              ? now.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" })
              : ""}
          </p>
        </div>
      </div>
    </header>
  );
}
