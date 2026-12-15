"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Gauge, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function RlsPerformanceIndexAnimator() {
  const [hasIndex, setHasIndex] = useState(false);
  const [isQuerying, setIsQuerying] = useState(false);
  const [queryResult, setQueryResult] = useState<{
    plan: string;
    durationMs: number;
    rowsScanned: number;
    rowsReturned: number;
  } | null>(null);

  const handleRunQuery = () => {
    setIsQuerying(true);
    setQueryResult(null);

    setTimeout(() => {
      setIsQuerying(false);
      if (hasIndex) {
        setQueryResult({
          plan: "Bitmap Index Scan on idx_tasks_user_id (B-Tree O(log N))\nIndex Cond: (user_id = 'usr_andi'::uuid)",
          durationMs: 1.2,
          rowsScanned: 8,
          rowsReturned: 8,
        });
      } else {
        setQueryResult({
          plan: "Seq Scan on tasks (cost=0.00..1820.00 rows=8)\nFilter: (user_id = 'usr_andi'::uuid)\nRows Removed by Filter: 99,992 baris",
          durationMs: 245.8,
          rowsScanned: 100000,
          rowsReturned: 8,
        });
      }
    }, 600);
  };

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold">
              <Gauge className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
              Performa RLS: Mengapa Kolom <code>user_id</code> Wajib Diindeks B-Tree
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Komparasi <code>EXPLAIN ANALYZE</code> kueri RLS pada tabel dengan 100.000 baris: Sequential Scan <code>O(N)</code> vs B-Tree Index Scan <code>O(log N)</code>
          </p>
        </div>

        <Badge
          variant="outline"
          className={`font-mono text-xs ${hasIndex ? "border-emerald-400 text-emerald-700 dark:text-emerald-300" : "border-rose-400 text-rose-700 dark:text-rose-300"}`}
        >
          {hasIndex ? "B-Tree Index ACTIVE ⚡" : "No Index (Seq Scan) 🐢"}
        </Badge>
      </div>

      {/* Switcher & Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-50 dark:bg-zinc-950/60 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Status Indeks:</span>
          <Button
            size="sm"
            variant={hasIndex ? "default" : "outline"}
            onClick={() => {
              setHasIndex(!hasIndex);
              setQueryResult(null);
            }}
            className="text-xs h-8 cursor-pointer font-bold"
          >
            {hasIndex ? "Hapus Indeks (Simulasi Lambat)" : "Pasang CREATE INDEX idx_tasks_user_id"}
          </Button>
        </div>

        <Button
          size="sm"
          onClick={handleRunQuery}
          disabled={isQuerying}
          className="text-xs font-bold h-8 cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white gap-1.5"
        >
          <Search className="w-3.5 h-3.5" />
          <span>{isQuerying ? "Menganalisis Query Plan..." : "Jalankan EXPLAIN ANALYZE"}</span>
        </Button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 text-center space-y-1">
          <span className="text-zinc-500 text-[11px] block">Waktu Eksekusi (Latensi)</span>
          <div className="text-xl font-bold font-mono">
            {queryResult ? (
              <span className={queryResult.durationMs < 10 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}>
                {queryResult.durationMs} ms
              </span>
            ) : (
              <span className="text-zinc-400">-</span>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 text-center space-y-1">
          <span className="text-zinc-500 text-[11px] block">Baris Di-Scan di Disk</span>
          <div className="text-xl font-bold font-mono">
            {queryResult ? (
              <span className={queryResult.rowsScanned < 100 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}>
                {queryResult.rowsScanned.toLocaleString()} baris
              </span>
            ) : (
              <span className="text-zinc-400">-</span>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 text-center space-y-1">
          <span className="text-zinc-500 text-[11px] block">Efisiensi Query Planner</span>
          <div className="text-xl font-bold font-mono">
            {queryResult ? (
              <span className={hasIndex ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}>
                {hasIndex ? "99.5% Faster" : "CPU Bottleneck"}
              </span>
            ) : (
              <span className="text-zinc-400">-</span>
            )}
          </div>
        </div>
      </div>

      {/* Query Plan Output */}
      {queryResult && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-zinc-300 dark:border-zinc-800 bg-zinc-900 text-zinc-100 p-4 font-mono text-xs space-y-2"
        >
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <span className="text-zinc-400 text-[11px]">PostgreSQL Execution Engine Log:</span>
            <Badge variant="outline" className="text-[10px] text-zinc-400 border-zinc-700">
              {hasIndex ? "Index Scan O(log N)" : "Sequential Scan O(N)"}
            </Badge>
          </div>
          <pre className="text-zinc-300 text-[11px] whitespace-pre-wrap leading-relaxed">
            {queryResult.plan}
          </pre>
        </motion.div>
      )}

      {/* Critical Lesson Callout */}
      <div className="rounded-xl p-3.5 bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400">
        <p className="leading-relaxed">
          💡 <strong>Kaidah Emas Database Administrator:</strong> Karena RLS menyuntikkan predikat <code>WHERE user_id = auth.uid()</code> pada setiap query, kolom <code>user_id</code> akan dievaluasi pada setiap baris. Tanpa indeks B-Tree, server database Anda akan mengalami 100% CPU lockup saat tabel berkembang melampaui 50.000 baris.
        </p>
      </div>
    </div>
  );
}

