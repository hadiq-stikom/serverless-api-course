"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Play, RotateCcw, Skull, Zap, AlertTriangle, CheckCircle2, Server } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Mode = "daemon" | "cron";

export function ServerlessTimeoutAnimator() {
  const [mode, setMode] = useState<Mode>("daemon");
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [status, setStatus] = useState<"idle" | "running" | "killed" | "slept">("idle");

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setElapsedMs((prev) => {
        const next = prev + 250;
        if (mode === "cron" && next >= 750) {
          setIsRunning(false);
          setStatus("slept");
          return 750;
        }
        if (mode === "daemon" && next >= 10000) {
          setIsRunning(false);
          setStatus("killed");
          return 10000;
        }
        return next;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [isRunning, mode]);

  const handleStart = () => {
    setElapsedMs(0);
    setStatus("running");
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setElapsedMs(0);
    setStatus("idle");
  };

  const handleSwitchMode = (nextMode: Mode) => {
    setMode(nextMode);
    setIsRunning(false);
    setElapsedMs(0);
    setStatus("idle");
  };

  const progressPct = Math.min(100, (elapsedMs / 10000) * 100);

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <Clock className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base">
              Siklus Hidup Container Serverless: Daemon Loop vs Event-Driven Cron
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Amati mengapa <code>setInterval()</code> terbunuh pada batas timeout Vercel (10s Hobby), sedangkan Vercel Cron bangun singkat lalu tidur kembali.
          </p>
        </div>

        <Badge
          variant="outline"
          className={`font-mono text-xs ${
            status === "killed"
              ? "border-rose-400 text-rose-600 dark:text-rose-400"
              : status === "slept"
              ? "border-emerald-400 text-emerald-600 dark:text-emerald-400"
              : "border-indigo-400 text-indigo-600 dark:text-indigo-400"
          }`}
        >
          {status === "idle" && "Container Idle (0ms)"}
          {status === "running" && `Eksekusi: ${(elapsedMs / 1000).toFixed(1)}s`}
          {status === "killed" && "504 FUNCTION_INVOCATION_TIMEOUT"}
          {status === "slept" && "200 OK • Freeze Container (750ms)"}
        </Badge>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => handleSwitchMode("daemon")}
            className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer transition-colors ${
              mode === "daemon"
                ? "bg-rose-600 text-white"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            }`}
          >
            ❌ Anti-Pattern: setInterval() Loop
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode("cron")}
            className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer transition-colors ${
              mode === "cron"
                ? "bg-emerald-600 text-white"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            }`}
          >
            ✅ Pola Benar: Vercel Cron Wakeup
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            onClick={handleStart}
            disabled={isRunning}
            className="text-xs font-bold h-8 cursor-pointer gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{isRunning ? "Sedang Berjalan..." : "Picu Fungsi"}</span>
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={handleReset}
            className="text-xs h-8 cursor-pointer gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </Button>
        </div>
      </div>

      {/* Container Execution Visual */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        <div className="md:col-span-7 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5 text-indigo-500" />
              Status Serverless Function Container
            </span>
            <span className="font-mono text-xs font-bold text-zinc-700 dark:text-zinc-300">
              {(elapsedMs / 1000).toFixed(2)}s / 10.00s Limit
            </span>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="h-3.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden p-0.5">
              <motion.div
                className={`h-full rounded-full ${
                  status === "killed"
                    ? "bg-rose-600"
                    : status === "slept"
                    ? "bg-emerald-500"
                    : mode === "daemon"
                    ? "bg-amber-500"
                    : "bg-indigo-500"
                }`}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-zinc-400">
              <span>0s (Cold/Warm Start)</span>
              <span>5s</span>
              <span className="text-rose-500 font-bold">10s (Hard Timeout Hobby)</span>
            </div>
          </div>

          {/* Live Status Card */}
          <AnimatePresence mode="wait">
            {status === "idle" && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-3 rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 text-xs text-zinc-500 dark:text-zinc-400"
              >
                Tekan tombol <strong>Picu Fungsi</strong> untuk melihat perbedaan umur eksekusi di Vercel Serverless.
              </motion.div>
            )}
            {status === "running" && (
              <motion.div
                key="running"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-300 flex items-center gap-2"
              >
                <Zap className="w-4 h-4 animate-pulse shrink-0" />
                <span>
                  {mode === "daemon"
                    ? "Fungsi menahan thread untuk menunggu jadwal setInterval() berikutnya — timer timeout terus menyala!"
                    : "Vercel Cron membangunkan endpoint GET /api/cron/archive-tasks ➔ menjalankan 1 batch SQL ➔ bersiap selesai."}
                </span>
              </motion.div>
            )}
            {status === "killed" && (
              <motion.div
                key="killed"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/40 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2.5"
              >
                <Skull className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Container Dimatikan Paksa (SIGTERM / 504 Timeout)!</div>
                  <p className="mt-0.5 text-[11px] opacity-90">
                    Seluruh timer <code>setInterval</code> di RAM ikut musnah saat container dibekukan. Arsitektur daemon di dalam Route Handler tidak pernah bertahan di lingkungan serverless.
                  </p>
                </div>
              </motion.div>
            )}
            {status === "slept" && (
              <motion.div
                key="slept"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-xs text-emerald-800 dark:text-emerald-200 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Eksekusi Tuntas dalam 750ms • Biaya Komputasi Minimal!</div>
                  <p className="mt-0.5 text-[11px] opacity-90">
                    Container langsung mengembalikan <code>200 OK</code> dan kembali tidur (scale-to-zero). Tugas jadwal berikutnya diserahkan ke infrastruktur Vercel Cron Scheduler di luar Node.js.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Code Comparison Box */}
        <div className="md:col-span-5 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 font-mono text-[11px] space-y-2.5">
          <div className="flex items-center justify-between text-[10px] text-zinc-400 pb-2 border-b border-zinc-800">
            <span>{mode === "daemon" ? "route.ts (SALAH ❌)" : "vercel.json + route.ts (BENAR ✅)"}</span>
            <span>Stateless Rule</span>
          </div>
          {mode === "daemon" ? (
            <pre className="leading-relaxed text-rose-300 whitespace-pre-wrap">{`// ❌ Jangan pernah menaruh timer daemon
// di dalam Serverless Route Handler!
export async function GET() {
  setInterval(async () => {
    await archiveOldTasks();
  }, 60_000);

  // Container langsung freeze setelah respons
  // atau meledak 504 Timeout jika ditahan!
}`}</pre>
          ) : (
            <pre className="leading-relaxed text-emerald-300 whitespace-pre-wrap">{`// ✅ Jadwal disimpan di Cloud (vercel.json)
{
  "crons": [
    { "path": "/api/cron/archive-tasks",
      "schedule": "0 17 * * *" }
  ]
}
// Endpoint hanya bangun <1 detik, eksekusi
// 1 batch SQL ke Supabase, lalu 200 OK.`}</pre>
          )}
          <div className="pt-2 border-t border-zinc-800 flex items-start gap-1.5 text-[10px] text-amber-300">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>Catatan: Fungsi serverless tidak menjaga state RAM maupun interval antar-request.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
