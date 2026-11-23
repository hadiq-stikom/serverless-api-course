"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw, AlertOctagon, CheckCircle2, ShieldCheck, ArrowRight, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function InfiniteRecursionAnimator() {
  const [approach, setApproach] = useState<"buggy" | "fixed">("buggy");
  const [recursionDepth, setRecursionDepth] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleSimulate = () => {
    setIsSimulating(true);
    setRecursionDepth(0);

    if (approach === "buggy") {
      let depth = 0;
      const interval = setInterval(() => {
        depth += 1;
        setRecursionDepth(depth);
        if (depth >= 6) {
          clearInterval(interval);
          setIsSimulating(false);
        }
      }, 250);
    } else {
      setTimeout(() => {
        setRecursionDepth(1);
        setIsSimulating(false);
      }, 400);
    }
  };

  return (
    <div className="rounded-2xl border border-rose-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold">
              <RefreshCw className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
              Jebakan Infinite Recursion (Error 42P17) vs SECURITY DEFINER
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Mengapa policy pada tabel <code>profiles</code> yang membaca <code>profiles</code> menyebabkan stack overflow loop, dan bagaimana fungsi <code>SECURITY DEFINER</code> mengatasinya
          </p>
        </div>

        <Badge
          variant="outline"
          className={`font-mono text-xs ${approach === "fixed" ? "border-emerald-400 text-emerald-700 dark:text-emerald-300" : "border-rose-400 text-rose-700 dark:text-rose-300"}`}
        >
          {approach === "fixed" ? "SECURITY DEFINER 🛡️" : "Infinite Loop Risk ⚠️"}
        </Badge>
      </div>

      {/* Switcher */}
      <div className="flex items-center justify-between bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Pilih Implementasi:</span>
        <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-xs">
          <button
            onClick={() => {
              setApproach("buggy");
              setRecursionDepth(0);
            }}
            className={`px-3 py-1.5 rounded-md font-medium cursor-pointer transition-colors ${
              approach === "buggy" ? "bg-rose-600 text-white font-bold" : "text-zinc-500"
            }`}
          >
            ❌ Naif: Subquery Langsung ke profiles
          </button>
          <button
            onClick={() => {
              setApproach("fixed");
              setRecursionDepth(0);
            }}
            className={`px-3 py-1.5 rounded-md font-medium cursor-pointer transition-colors ${
              approach === "fixed" ? "bg-emerald-600 text-white font-bold" : "text-zinc-500"
            }`}
          >
            ✅ Solusi: Helper Function is_admin()
          </button>
        </div>
      </div>

      {/* Simulation Stage */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Left: Code Box */}
        <div className="md:col-span-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-900 text-zinc-100 p-4 font-mono text-xs space-y-3">
          <span className="text-zinc-400 text-[11px] block border-b border-zinc-800 pb-2">
            {approach === "buggy" ? "-- KODE RUSAK (Pemicu Rekursi 42P17):" : "-- SOLUSI AMAN (Bypass RLS internal):"}
          </span>
          <pre className="text-zinc-300 text-[11px] leading-relaxed whitespace-pre-wrap">
            {approach === "buggy"
              ? `CREATE POLICY "Admin read all profiles"
ON public.profiles FOR SELECT
USING (
  -- BAHAYA: Query ke profiles memicu
  -- evaluasi policy ini lagi secara rekursif!
  (SELECT role FROM public.profiles 
   WHERE id = auth.uid()) = 'admin'
);`
              : `CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER -- Eksekusi dengan wewenang pembuat
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;`}
          </pre>

          <Button
            size="sm"
            onClick={handleSimulate}
            disabled={isSimulating}
            className={`w-full text-xs font-bold h-9 cursor-pointer gap-2 ${
              approach === "buggy"
                ? "bg-rose-600 hover:bg-rose-700 text-white"
                : "bg-emerald-600 hover:bg-emerald-700 text-white"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>{isSimulating ? "Mengevaluasi Kueri..." : "Uji Eksekusi Kueri Sekarang"}</span>
          </Button>
        </div>

        {/* Right: Call Stack Inspector */}
        <div className="md:col-span-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 p-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                PostgreSQL Execution Call Stack:
              </span>
              <Badge variant="outline" className="text-[10px] font-mono">
                Depth: {recursionDepth}
              </Badge>
            </div>

            {recursionDepth === 0 ? (
              <div className="py-8 text-center text-zinc-400 text-xs">
                Klik tombol di sebelah kiri untuk melihat visualisasi stack pemanggilan kernel.
              </div>
            ) : approach === "buggy" ? (
              <div className="space-y-1.5 font-mono text-[11px]">
                {Array.from({ length: recursionDepth }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-1.5 rounded bg-rose-100 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300 flex items-center justify-between"
                  >
                    <span>Stack #{i + 1}: Policy profiles -&gt; SELECT profiles</span>
                    <span className="text-[10px] font-bold">RECURSING</span>
                  </motion.div>
                ))}
                {recursionDepth >= 6 && (
                  <div className="p-3 rounded-lg bg-rose-600 text-white font-sans text-xs font-bold flex items-center gap-2 mt-2">
                    <AlertOctagon className="w-4 h-4 shrink-0" />
                    <span>ERROR 42P17: infinite recursion detected in policy for relation &quot;profiles&quot;</span>
                  </div>
                )}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-xs space-y-2"
              >
                <div className="font-bold flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Eksekusi Bersih 1 Langkah (Zero Recursion)</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  Fungsi <code>is_admin()</code> memiliki atribut <code>SECURITY DEFINER</code>, sehingga membaca tabel <code>profiles</code> dengan hak akses superuser internal tanpa memicu evaluasi policy RLS berulang. Hasil boolean langsung dikembalikan seketika!
                </p>
              </motion.div>
            )}
          </div>

          <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-500">
            Pencegahan: Selalu gunakan fungsi <code>SECURITY DEFINER</code> saat policy butuh memeriksa data di tabel yang sama.
          </div>
        </div>
      </div>
    </div>
  );
}

