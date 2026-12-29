"use client";

import { useState } from "react";
import { LockKeyhole, GitMerge, AlertTriangle, CheckCircle2, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type LockStrategy = "select_then_insert" | "two_http_calls" | "acid_rpc";

export function IdempotencyUniqueLockAnimator() {
  const [strategy, setStrategy] = useState<LockStrategy>("acid_rpc");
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
              Idempotensi ACID: 1 Transaksi PostgreSQL RPC vs 2 Request HTTP Terpisah
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Jika <code>INSERT webhook_events</code> dan mutasi <code>tasks</code> terpisah, kegagalan di tengah jalan membuat retry dianggap duplikat dan <strong>transaksi bisnis hilang</strong>! Solusinya: satukan di <strong>1 fungsi PostgreSQL RPC</strong>.
          </p>
        </div>

        <Badge variant="outline" className="font-mono text-xs border-indigo-400 text-indigo-700 dark:text-indigo-300">
          PostgreSQL ACID Transaction
        </Badge>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="inline-flex flex-wrap rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => {
              setStrategy("select_then_insert");
              setRaceRun(false);
            }}
            className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              strategy === "select_then_insert" ? "bg-rose-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ❌ Naive: SELECT ➔ INSERT
          </button>
          <button
            type="button"
            onClick={() => {
              setStrategy("two_http_calls");
              setRaceRun(false);
            }}
            className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              strategy === "two_http_calls" ? "bg-amber-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ⚠️ 2 Request HTTP Terpisah
          </button>
          <button
            type="button"
            onClick={() => {
              setStrategy("acid_rpc");
              setRaceRun(false);
            }}
            className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              strategy === "acid_rpc" ? "bg-emerald-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ✅ 1 Transaksi ACID (supabase.rpc)
          </button>
        </div>

        <Button
          type="button"
          size="sm"
          onClick={() => setRaceRun(true)}
          className="text-xs font-bold h-8 cursor-pointer gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Simulasikan Insiden Concurrency / Crash</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Trace */}
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 font-mono text-[11px] space-y-2.5">
          <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 border-b border-zinc-800 pb-1.5">
            <GitMerge className="w-3.5 h-3.5 text-cyan-400" />
            <span>Jejak Eksekusi Database</span>
          </div>

          {!raceRun ? (
            <div className="text-zinc-500">Tekan tombol simulasi untuk menguji bagaimana sistem menghadapi request paralel maupun kegagalan di tengah mutasi.</div>
          ) : strategy === "select_then_insert" ? (
            <div className="space-y-2">
              <div className="text-cyan-300">t=0ms | Worker A: SELECT webhook_events ➔ Kosong</div>
              <div className="text-cyan-300">t=1ms | Worker B: SELECT webhook_events ➔ Kosong</div>
              <div className="text-rose-400 font-bold">t=5ms | Keduanya menyisipkan tugas yang sama ➔ DATA DUPLIKAT 2x!</div>
            </div>
          ) : strategy === "two_http_calls" ? (
            <div className="space-y-2">
              <div className="text-cyan-300">1. HTTP Call #1: INSERT webhook_events(evt_101) ➔ SUKSES TERSIMPAN.</div>
              <div className="text-rose-400 font-bold">2. HTTP Call #2: INSERT tasks ➔ GAGAL (Timeout / Serverless Crash)!</div>
              <div className="text-amber-300">3. Retry Pengirim datang: melihat evt_101 sudah ada ➔ membalas 200 deduplicated! Tugas selamanya HILANG!</div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="text-emerald-400 font-bold">
                1. supabase.rpc(&quot;process_task_webhook&quot;) memulai 1 Transaksi ACID:
              </div>
              <div className="text-cyan-300">   • INSERT INTO webhook_events ON CONFLICT DO NOTHING</div>
              <div className="text-cyan-300">   • Mutasi INSERT/UPDATE public.tasks di blok SQL yang sama</div>
              <div className="text-emerald-300">
                2. Jika ID tidak ada / gagal ➔ RAISE EXCEPTION (HTTP 500 + ROLLBACK penuh, event TIDAK tersimpan)! Jika tugas target sudah terarsip ➔ status &apos;needs_review&apos; (200 OK). Jika retry paralel datang ➔ terkunci 23505 (&apos;duplicate&apos;).
              </div>
            </div>
          )}
        </div>

        {/* Verdict */}
        <div
          className={`p-4 rounded-xl border space-y-2.5 ${
            !raceRun
              ? "bg-zinc-50/70 dark:bg-zinc-950/40 border-zinc-200 dark:border-zinc-800"
              : strategy === "acid_rpc"
              ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
              : strategy === "two_http_calls"
              ? "bg-amber-50/70 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800"
              : "bg-rose-50/70 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800"
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold">
            {strategy === "acid_rpc" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-600" />
            )}
            <span>
              {strategy === "acid_rpc"
                ? "Solusi Standar ACID: Atomic PostgreSQL RPC"
                : strategy === "two_http_calls"
                ? "Risiko Split-Transaction: Kunci Tersimpan, Data Hilang!"
                : "Race Condition SELECT-Then-INSERT"}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
            {strategy === "acid_rpc"
              ? "Dalam satu fungsi PL/pgSQL yang dipanggil lewat rpc(), pencatatan webhook_events dan perubahan tasks bersifat All-or-Nothing. Tidak mungkin ada lock yatim piatu maupun mutasi ganda."
              : strategy === "two_http_calls"
              ? "Karena setiap panggilan PostgREST Supabase adalah transaksi HTTP terpisah, crash di antara insert lock dan insert task menyebabkan retry resmi berikutnya salah mengira pekerjaan sudah tuntas."
              : "Dua container yang menerima request di milidetik sama membaca hasil SELECT kosong sebelum salah satunya menulis lock."}
          </p>
        </div>
      </div>
    </div>
  );
}
