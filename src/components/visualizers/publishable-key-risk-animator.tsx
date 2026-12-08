"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, ShieldX, ShieldCheck, Key, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function PublishableKeyRiskAnimator() {
  const [hasRls, setHasRls] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [responseOutput, setResponseOutput] = useState<string | null>(null);

  const handleSimulateAttack = () => {
    setIsExecuting(true);
    setResponseOutput(null);

    setTimeout(() => {
      setIsExecuting(false);
      if (hasRls) {
        setResponseOutput(`HTTP/1.1 200 OK
Content-Type: application/json
Content-Range: */0

[]
// ✅ Aman: PostgREST mengevaluasi RLS untuk peran Postgres 'anon'.
// Publishable Key (sb_publishable_...) tanpa token JWT pengguna hanya bisa membaca baris publik yang diizinkan policy (0 baris privat terekspos).`);
      } else {
        setResponseOutput(`HTTP/1.1 200 OK
Content-Type: application/json
Content-Range: 0-4/5

[
  { "id": "1", "user_id": "u1", "title": "Beli Token PLN", "amount": 200000 },
  { "id": "2", "user_id": "u2", "title": "Gaji Direksi Q4", "amount": 85000000 },
  { "id": "3", "user_id": "u3", "title": "Password Vault Backup", "amount": 0 }
]
// 🚨 DATA BREACH MASIF!
// Seluruh baris dari seluruh tenant berhasil di-dump memakai Publishable Key melalui DevTools Console!`);
      }
    }, 900);
  };

  return (
    <div className="rounded-2xl border border-rose-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold">
              <Key className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
              Ancaman Serverless: Mengapa Publishable Key Publik BUKAN Rahasia Keamanan
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Simulasi serangan peretas yang mengambil <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> (<code>sb_publishable_...</code>) dari bundle browser dan menembak REST API PostgREST
          </p>
        </div>

        <Badge variant="outline" className="border-amber-400 text-amber-700 dark:text-amber-300 font-mono text-xs">
          Zero Trust Client
        </Badge>
      </div>

      {/* Simulator Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Left: Attack Command */}
        <div className="md:col-span-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/40 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-zinc-500" />
              Konsol Browser Hacker (F12):
            </span>
            <span className="text-[11px] font-mono text-zinc-400">cURL / fetch()</span>
          </div>

          <div className="rounded-lg bg-zinc-900 p-3 font-mono text-xs text-zinc-200 overflow-x-auto space-y-1">
            <p className="text-zinc-400">{"// Mengambil Publishable Key dari bundle JS:"}</p>
            <p className="text-amber-300">
              const publishableKey = &quot;sb_publishable_abc123_demo&quot;;
            </p>
            <p className="text-zinc-400 mt-2">{"// Menembak PostgREST API langsung:"}</p>
            <p className="text-emerald-400">
              fetch(&quot;https://xyz.supabase.co/rest/v1/tasks&quot;, &#123;
            </p>
            <p className="pl-4 text-zinc-300">
              headers: &#123; &quot;apikey&quot;: publishableKey &#125;
            </p>
            <p className="text-emerald-400">&#125;);</p>
          </div>

          <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Status Database:</span>
              <button
                onClick={() => {
                  setHasRls(!hasRls);
                  setResponseOutput(null);
                }}
                className={`text-xs font-bold px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  hasRls
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300"
                    : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-300"
                }`}
              >
                {hasRls ? "✅ RLS Aktif (Protected)" : "❌ RLS Mati (Table Exposed)"}
              </button>
            </div>

            <Button
              size="sm"
              onClick={handleSimulateAttack}
              disabled={isExecuting}
              className="w-full text-xs font-bold h-9 cursor-pointer gap-2 bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{isExecuting ? "Mengirim Request HTTP..." : "Jalankan Eksploitasi Hacker ➔"}</span>
            </Button>
          </div>
        </div>

        {/* Right: Server Response Terminal */}
        <div className="md:col-span-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-900 text-zinc-100 p-4 font-mono text-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-zinc-800 mb-3">
              <span className="text-zinc-400 text-[11px] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Respon Supabase PostgREST Gateway
              </span>
              <span className="text-[11px] text-zinc-500">Port 443 HTTPS</span>
            </div>

            {isExecuting ? (
              <div className="py-12 text-center text-zinc-400 animate-pulse space-y-2">
                <div className="inline-block w-5 h-5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                <p>PostgreSQL engine sedang memproses query plan...</p>
              </div>
            ) : responseOutput ? (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2"
              >
                <pre className="text-zinc-300 text-[11px] whitespace-pre-wrap leading-relaxed">
                  {responseOutput}
                </pre>
              </motion.div>
            ) : (
              <div className="py-12 text-center text-zinc-500 space-y-1">
                <p>Klik tombol di sebelah kiri untuk menguji request HTTP menggunakan Publishable Key.</p>
                <p className="text-[11px] text-zinc-600">Amati bagaimana PostgREST merespons saat RLS aktif vs tidak aktif.</p>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-zinc-800 text-[11px] text-zinc-400">
            {hasRls ? (
              <span className="text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Publishable Key bertindak sebagai pintu masuk terisolasi RLS.
              </span>
            ) : (
              <span className="text-rose-400 flex items-center gap-1">
                <ShieldX className="w-3.5 h-3.5" /> Publishable Key tanpa RLS = Kunci pintu brankas yang tertinggal!
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
