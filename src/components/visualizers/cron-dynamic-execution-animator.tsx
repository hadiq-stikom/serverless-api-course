"use client";

import { useState } from "react";
import { Cpu, Clock, CheckCircle2, AlertTriangle, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function CronDynamicExecutionAnimator() {
  const [hasConnection, setHasConnection] = useState<boolean>(true);
  const [runCount, setRunCount] = useState<number>(1);

  const buildTimestamp = "2026-12-01T00:00:00.000Z";
  const runtimeTimestamps = [
    "2026-12-29T17:00:01.120Z",
    "2026-12-30T17:00:01.408Z",
    "2026-12-31T17:00:00.912Z",
  ];
  const currentRuntimeTs = runtimeTimestamps[(runCount - 1) % runtimeTimestamps.length];

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <Cpu className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base">
              Handler Cron Dinamis &amp; Idempoten: await connection() + Batch Limit
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Pada Next.js 16, memanggil <code>await connection()</code> menjamin <code>new Date()</code> selalu aktual, sementara <code>.limit(100)</code> dan filter <code>is_archived = false</code> menjaga durasi &amp; idempotensi Cron.
          </p>
        </div>

        <Badge
          variant="outline"
          className={`font-mono text-xs ${
            hasConnection ? "border-emerald-500 text-emerald-700 dark:text-emerald-300" : "border-rose-500 text-rose-700 dark:text-rose-300"
          }`}
        >
          {hasConnection ? "ƒ (Dynamic + Batch 100)" : "○ (Static Prerender Trap)"}
        </Badge>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setHasConnection(false)}
            className={`px-3 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              !hasConnection ? "bg-rose-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ❌ Tanpa await connection()
          </button>
          <button
            type="button"
            onClick={() => setHasConnection(true)}
            className={`px-3 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              hasConnection ? "bg-emerald-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ✅ connection() + Batch Idempoten
          </button>
        </div>

        <button
          type="button"
          onClick={() => setRunCount((c) => c + 1)}
          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Simulasikan Trigger Hari Ke-{runCount + 1}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 font-mono text-[11px] space-y-2">
          <div className="text-[10px] text-zinc-400 pb-1 border-b border-zinc-800">
            src/app/api/cron/archive-tasks/route.ts
          </div>
          <pre className="leading-relaxed whitespace-pre-wrap">{`import { connection } from "next/server";

export async function GET(request: NextRequest) {
${hasConnection ? "  await connection(); // Runtime segar setiap invocation!" : "  // ⚠️ Tidak memanggil connection()!"}
  const cutoff = new Date(Date.now() - 168 * 3600_000).toISOString();
  // Ambil max 100 ID (Batching agar tidak menyentuh Function timeout)
  // lalu UPDATE ... WHERE id IN (...) AND is_archived = false (Idempoten!)
}`}</pre>
        </div>

        <div
          className={`p-4 rounded-xl border space-y-3 ${
            hasConnection
              ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
              : "bg-rose-50/70 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800"
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold">
            {hasConnection ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-600" />
            )}
            <span>Timestamp Dievaluasi (Trigger Ke-{runCount})</span>
          </div>

          <div className="p-3 rounded-lg bg-white/80 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1 text-xs font-mono">
            <div className="flex items-center gap-1.5 text-zinc-500">
              <Clock className="w-3.5 h-3.5" />
              <span>new Date().toISOString():</span>
            </div>
            <div className={`text-sm font-black ${hasConnection ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
              {hasConnection ? currentRuntimeTs : buildTimestamp}
            </div>
          </div>

          <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
            {hasConnection
              ? "Cutoff dihitung akurat per eksekusi, dibatasi per 100 baris agar tahan batas timeout Function, dan aman jika terpicu dua kali karena syarat is_archived = false."
              : "Tanpa await connection() atau pembacaan request dinamis, tanggal cutoff berisiko membeku pada tanggal saat next build dijalankan!"}
          </p>
        </div>
      </div>
    </div>
  );
}
