"use client";

import { useState } from "react";
import { LockKeyhole, GitMerge, AlertTriangle, CheckCircle2, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function IdempotencyUniqueLockAnimator() {
  const [strategy, setStrategy] = useState<"select_then_insert" | "atomic_unique">("atomic_unique");
  const [raceRun, setRaceRun] = useState(false);

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <LockKeyhole className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base">
              Atomic Idempotency Lock: SELECT-Then-INSERT Race Condition vs UNIQUE Constraint (23505)
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Dua webhook identik tiba di milidetik yang sama (<code>t = 0ms</code>). Lihat mengapa pengecekan <code>SELECT</code> manual kalah oleh Race Condition dibanding <code>INSERT ... UNIQUE(event_id)</code>.
          </p>
        </div>

        <Badge variant="outline" className="font-mono text-xs border-indigo-400 text-indigo-700 dark:text-indigo-300">
          PostgreSQL Code 23505
        </Badge>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => {
              setStrategy("select_then_insert");
              setRaceRun(false);
            }}
            className={`px-3 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              strategy === "select_then_insert" ? "bg-rose-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ❌ Naive: SELECT dulu lalu INSERT
          </button>
          <button
            type="button"
            onClick={() => {
              setStrategy("atomic_unique");
              setRaceRun(false);
            }}
            className={`px-3 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              strategy === "atomic_unique" ? "bg-emerald-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ✅ Atomic: INSERT ke webhook_events (UNIQUE)
          </button>
        </div>

        <Button
          type="button"
          size="sm"
          onClick={() => setRaceRun(true)}
          className="text-xs font-bold h-8 cursor-pointer gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Uji 2 Request Paralel (t = 0ms)</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Request A & B */}
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 font-mono text-[11px] space-y-3">
          <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 border-b border-zinc-800 pb-1.5">
            <GitMerge className="w-3.5 h-3.5 text-cyan-400" />
            <span>Eksekusi Paralel Serverless Instance A &amp; B</span>
          </div>

          {!raceRun ? (
            <div className="text-zinc-500">Tekan tombol Uji 2 Request Paralel untuk melihat jalannya concurrency di PostgreSQL.</div>
          ) : strategy === "select_then_insert" ? (
            <div className="space-y-2">
              <div className="text-cyan-300">t=0ms | Instance A: SELECT * FROM webhook_events ➔ Kosong!</div>
              <div className="text-cyan-300">t=1ms | Instance B: SELECT * FROM webhook_events ➔ Juga Kosong!</div>
              <div className="text-rose-400 font-bold">t=5ms | A &amp; B sama-sama merasa aman ➔ Keduanya menulis tugas 2x (RACE CONDITION)!</div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="text-emerald-400 font-bold">
                t=0ms | Instance A: INSERT INTO webhook_events(event_id) ➔ BERHASIL mengunci slot!
              </div>
              <div className="text-amber-300">
                t=1ms | Instance B: INSERT INTO webhook_events(event_id) ➔ PostgreSQL langsung memblokir dengan error code <strong>23505 (unique_violation)</strong>!
              </div>
              <div className="text-emerald-300">
                t=2ms | Instance B mengembalikan HTTP 200 {`{ deduplicated: true }`} tanpa memutasi tasks.
              </div>
            </div>
          )}
        </div>

        {/* Verdict */}
        <div
          className={`p-4 rounded-xl border space-y-2.5 ${
            !raceRun
              ? "bg-zinc-50/70 dark:bg-zinc-950/40 border-zinc-200 dark:border-zinc-800"
              : strategy === "atomic_unique"
              ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
              : "bg-rose-50/70 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800"
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold">
            {strategy === "atomic_unique" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-600" />
            )}
            <span>
              {strategy === "atomic_unique" ? "Konstrain Unik Tingkat Kernel PostgreSQL" : "Mengapa SELECT-Then-INSERT Gagal Saat Traffic Bersamaan"}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
            {strategy === "atomic_unique"
              ? "PostgreSQL menjamin hanya SATU transaksi di seluruh dunia yang dapat menyisipkan nilai event_id unik. Transaksi kedua otomatis menerima error 23505 yang kita tangkap secara elegan sebagai deduplikasi."
              : "Di antara waktu SELECT selesai dan INSERT dimulai (jeda beberapa milidetik), container Serverless lain bisa masuk membaca kondisi yang sama-sama masih kosong."}
          </p>
        </div>
      </div>
    </div>
  );
}
