"use client";

import { useState } from "react";
import { FileJson, CheckCircle2, AlertTriangle, Globe2, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function VercelJsonCronMergeAnimator() {
  const [strategy, setStrategy] = useState<"overwrite" | "merge">("merge");

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <FileJson className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base">
              Konsistensi Snowballing: Menggabungkan crons ke vercel.json (Menjaga sin1)
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Pada Modul 13 Anda memasang <code>&quot;regions&quot;: [&quot;sin1&quot;]</code>. Jangan menimpa berkas <code>vercel.json</code> hingga region Singapore hilang!
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 p-0.5 text-xs shrink-0">
          <button
            type="button"
            onClick={() => setStrategy("overwrite")}
            className={`px-3 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              strategy === "overwrite" ? "bg-rose-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ❌ Overwrite (Lupa sin1)
          </button>
          <button
            type="button"
            onClick={() => setStrategy("merge")}
            className={`px-3 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              strategy === "merge" ? "bg-emerald-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ✅ Merge Hybrid (sin1 + crons)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-7 rounded-xl bg-zinc-950 text-zinc-100 p-4 font-mono text-xs border border-zinc-800 space-y-2">
          <div className="flex items-center justify-between text-[10px] text-zinc-400 border-b border-zinc-800 pb-2">
            <span>vercel.json (Root Repository)</span>
            <Badge
              variant="outline"
              className={`text-[10px] font-mono ${
                strategy === "merge" ? "border-emerald-500 text-emerald-400" : "border-rose-500 text-rose-400"
              }`}
            >
              {strategy === "merge" ? "Co-Located sin1 + Cron" : "Regresi Region iad1"}
            </Badge>
          </div>
          {strategy === "overwrite" ? (
            <pre className="leading-relaxed text-rose-300 whitespace-pre-wrap">{`{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  // ⚠️ "regions": ["sin1"] dari Modul 13 TERHAPUS!
  "crons": [
    {
      "path": "/api/cron/archive-tasks",
      "schedule": "0 17 * * *"
    }
  ]
}`}</pre>
          ) : (
            <pre className="leading-relaxed text-emerald-300 whitespace-pre-wrap">{`{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["sin1"],
  "crons": [
    {
      "path": "/api/cron/archive-tasks",
      "schedule": "0 17 * * *"
    }
  ]
}`}</pre>
          )}
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-3">
          <div
            className={`p-4 rounded-xl border space-y-2.5 flex-1 ${
              strategy === "merge"
                ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
                : "bg-rose-50/70 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800"
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-bold">
              {strategy === "merge" ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-rose-600" />
              )}
              <span>Dampak di Produksi Vercel</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-white/80 dark:bg-zinc-900/70 border border-zinc-200/70 dark:border-zinc-800">
                <span className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
                  <Globe2 className="w-3.5 h-3.5" /> Region Function:
                </span>
                <span className={`font-mono font-bold ${strategy === "merge" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                  {strategy === "merge" ? "sin1 (Singapore)" : "iad1 (Default US East)"}
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-white/80 dark:bg-zinc-900/70 border border-zinc-200/70 dark:border-zinc-800">
                <span className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
                  <Clock className="w-3.5 h-3.5" /> Latensi ke Supabase:
                </span>
                <span className={`font-mono font-bold ${strategy === "merge" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                  {strategy === "merge" ? "~18ms (Co-located)" : "~720ms (Lintas Benua)"}
                </span>
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-300">
              {strategy === "merge"
                ? "Seluruh rute Next.js tetap cepat di Singapore, sementara Scheduler Vercel rutin menembak GET /api/cron/archive-tasks pukul 00:00 WIB."
                : "Cron memang terdaftar, namun seluruh aplikasi Anda mengalami kemunduran performa karena kehilangan region sin1."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
