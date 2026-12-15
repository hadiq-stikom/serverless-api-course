"use client";

import { useState, useEffect } from "react";
import { Radio, Webhook, RefreshCw, Zap, CheckCircle2, Play, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function PushWebhookVsPollingAnimator() {
  const [tick, setTick] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setTick((prev) => {
        if (prev >= 10) {
          setRunning(false);
          return 10;
        }
        return prev + 1;
      });
    }, 650);
    return () => clearInterval(id);
  }, [running]);

  const handleStart = () => {
    setTick(0);
    setRunning(true);
  };

  const handleReset = () => {
    setRunning(false);
    setTick(0);
  };

  const eventHappened = tick >= 7;
  const wastedPolls = tick >= 7 ? 6 : tick;

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <Webhook className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base">
              Efisiensi Arsitektur: Short Polling vs Push Webhook
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Event eksternal hanya terjadi pada detik ke-7. Bandingkan pemborosan kuota HTTP Polling versus ketenangan 0-request pola Push Webhook (sama seperti webhook Cloudinary di Modul 10).
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            type="button"
            size="sm"
            onClick={handleStart}
            disabled={running}
            className="text-xs font-bold h-8 cursor-pointer gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{running ? `Detik ke-${tick}/10...` : "Mulai Simulasi 10s"}</span>
          </Button>
          <Button type="button" size="sm" variant="outline" onClick={handleReset} className="text-xs h-8 cursor-pointer gap-1">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Polling Card */}
        <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold flex items-center gap-1.5 text-rose-700 dark:text-rose-300">
              <RefreshCw className={`w-4 h-4 ${running ? "animate-spin" : ""}`} />
              <span>Model 1: Short Polling (Tanya Tiap Detik)</span>
            </span>
            <Badge variant="outline" className="font-mono text-[10px] border-rose-400 text-rose-600 dark:text-rose-400">
              {tick} Invocation ({wastedPolls} Sia-sia)
            </Badge>
          </div>

          <div className="h-32 overflow-y-auto rounded-lg bg-zinc-950 p-3 font-mono text-[11px] space-y-1">
            {tick === 0 && <div className="text-zinc-500">Menunggu simulasi dimulai...</div>}
            {Array.from({ length: tick }, (_, i) => i + 1).map((t) => (
              <div key={t} className={t === 7 ? "text-emerald-400 font-bold" : "text-rose-300/80"}>
                t={t}s ➔ GET /external/status ➔ {t === 7 ? "200 DATA BARU DITEMUKAN!" : "204 Kosong (Kuota terbuang)"}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
            Menghabiskan resource function &amp; bandwidth terus-menerus walaupun tidak ada perubahan data di pihak eksternal.
          </p>
        </div>

        {/* Webhook Card */}
        <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
              <Radio className="w-4 h-4" />
              <span>Model 2: Push Webhook (/api/webhooks/tasks)</span>
            </span>
            <Badge variant="outline" className="font-mono text-[10px] border-emerald-500 text-emerald-700 dark:text-emerald-300">
              {eventHappened ? "1 Invocation (100% Efisien)" : "0 Invocation (Idle Gratis)"}
            </Badge>
          </div>

          <div className="h-32 overflow-y-auto rounded-lg bg-zinc-950 p-3 font-mono text-[11px] space-y-1.5">
            {tick === 0 && <div className="text-zinc-500">Server tidur hening (Scale-to-Zero)...</div>}
            {tick > 0 && tick < 7 && (
              <div className="text-zinc-400">
                t=1s..{tick}s ➔ Tidak ada polling. Serverless tidur tenang (0ms CPU terpakai).
              </div>
            )}
            {eventHappened && (
              <div className="space-y-1 text-emerald-400 font-semibold">
                <div className="flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5" /> t=7s ➔ Layanan Eksternal PUSH: POST /api/webhooks/tasks
                </div>
                <div className="text-cyan-300">  ↳ Verifikasi HMAC SHA-256 valid + Simpan DB</div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Response: 200 OK dalam 85ms! Kembali idle.
                </div>
              </div>
            )}
          </div>
          <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
            Reverse API: Sistem eksternal mengetuk pintu aplikasi Next.js kita seketika saat event lahir. Nol pemborosan kuota!
          </p>
        </div>
      </div>
    </div>
  );
}
