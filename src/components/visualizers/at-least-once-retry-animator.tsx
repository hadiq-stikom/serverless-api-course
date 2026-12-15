"use client";

import { useState } from "react";
import { Repeat, CheckCircle2, AlertTriangle, Send, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function AtLeastOnceRetryAnimator() {
  const [idempotentMode, setIdempotentMode] = useState(true);
  const [attempts, setAttempts] = useState<number>(0);

  const eventId = "evt_retry_demo_882";

  const handleSendAttempt = () => {
    setAttempts((prev) => Math.min(4, prev + 1));
  };

  const handleReset = () => {
    setAttempts(0);
  };

  const insertedTasksCount = attempts === 0 ? 0 : idempotentMode ? 1 : attempts;

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <Repeat className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base">
              Network Retries &amp; At-Least-Once Delivery: Bahaya Mutasi Ganda
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Jika balasan <code>200 OK</code> lambat atau putus di jaringan, pengirim webhook mengirim ulang event yang sama. Simulasikan klik <strong>Kirim Ulang Event</strong> berkali-kali!
          </p>
        </div>

        <Badge
          variant="outline"
          className={`font-mono text-xs ${
            insertedTasksCount <= 1
              ? "border-emerald-500 text-emerald-700 dark:text-emerald-300"
              : "border-rose-500 text-rose-700 dark:text-rose-300"
          }`}
        >
          Baris Tugas Tercipta: {insertedTasksCount}
        </Badge>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => {
              setIdempotentMode(false);
              setAttempts(0);
            }}
            className={`px-3 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              !idempotentMode ? "bg-rose-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ❌ Tanpa Idempotensi
          </button>
          <button
            type="button"
            onClick={() => {
              setIdempotentMode(true);
              setAttempts(0);
            }}
            className={`px-3 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              idempotentMode ? "bg-emerald-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ✅ Dengan Idempotency Key
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            onClick={handleSendAttempt}
            disabled={attempts >= 4}
            className="text-xs font-bold h-8 cursor-pointer gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            <Send className="w-3.5 h-3.5" />
            <span>
              {attempts === 0
                ? "Kirim Event #1"
                : attempts >= 4
                ? "Batas Simulasi (4x)"
                : `Simulasi Retry Ke-${attempts + 1} (${eventId})`}
            </span>
          </Button>
          <Button type="button" size="sm" variant="outline" onClick={handleReset} className="text-xs h-8 cursor-pointer gap-1">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </Button>
        </div>
      </div>

      {/* Results Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 font-mono text-[11px] space-y-2">
          <div className="text-[10px] text-zinc-400 border-b border-zinc-800 pb-1.5">Log Pengiriman HTTP POST /api/webhooks/tasks</div>
          {attempts === 0 && <div className="text-zinc-500">Belum ada request dikirim. Tekan tombol Kirim Event #1.</div>}
          {Array.from({ length: attempts }, (_, i) => i + 1).map((n) => (
            <div key={n} className="space-y-0.5">
              <div className="text-cyan-300">
                Attempt #{n} (eventId: {eventId}):
              </div>
              {n === 1 ? (
                <div className="text-emerald-400 pl-2">↳ 200 OK • Berhasil INSERT 1 tugas baru (ACK sempat putus di jaringan).</div>
              ) : idempotentMode ? (
                <div className="text-amber-300 pl-2">↳ 200 OK {`{ deduplicated: true }`} • Dikenali sudah pernah diproses, mutasi dilewati!</div>
              ) : (
                <div className="text-rose-400 pl-2">↳ 200 OK • BAHAYA! Menjalankan INSERT ulang sehingga tugas terduplikasi!</div>
              )}
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span>Isi Tabel public.tasks di PostgreSQL</span>
            {insertedTasksCount > 1 ? (
              <span className="text-rose-600 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> DATA DUPLIKAT ({insertedTasksCount} baris)!
              </span>
            ) : (
              <span className="text-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> KONSISTEN (Maks. 1 baris)
              </span>
            )}
          </div>

          <div className="space-y-1.5">
            {insertedTasksCount === 0 && (
              <div className="p-3 rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 text-xs text-zinc-400 text-center">
                (Tabel masih kosong)
              </div>
            )}
            {Array.from({ length: insertedTasksCount }, (_, i) => i + 1).map((rowNum) => (
              <div
                key={rowNum}
                className={`p-2.5 rounded-lg border text-xs font-mono flex items-center justify-between ${
                  rowNum === 1
                    ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
                    : "bg-rose-50/80 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800"
                }`}
              >
                <span>Row #{rowNum}: &quot;Audit Webhook Integrasi&quot;</span>
                <span className="text-[10px] opacity-75">{rowNum === 1 ? "Valid" : "Duplikat ❌"}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
