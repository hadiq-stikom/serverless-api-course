"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Trash2, Edit3, ShieldAlert, CheckCircle2, ShieldCheck, EyeOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function RlsUpdateDeleteAnimator() {
  const [activeSession, setActiveSession] = useState<"andi" | "budi">("andi");
  const [targetAction, setTargetAction] = useState<"delete" | "update">("delete");
  const [executionLog, setExecutionLog] = useState<{ status: string; detail: string; rowsAffected: number } | null>(null);

  // Target task belongs to Budi
  const targetTask = {
    id: "task-99",
    title: "Skripsi Rahasia Budi (Budi)",
    owner: "budi",
  };

  const handleExecute = () => {
    if (activeSession === "andi") {
      // Andi attempts to delete or update Budi's task
      setExecutionLog({
        status: "UPDATE / DELETE 0 Rows (Silent No-Op)",
        detail: "Kueri dieksekusi sukses tanpa error, namun PostgreSQL mengembalikan 0 baris termutasi! RLS USING (auth.uid() = user_id) memfilter baris sebelum mutasi terjadi. Peretas tidak dapat menebak apakah ID tersebut ada atau tidak (Anti-Enumeration).",
        rowsAffected: 0,
      });
    } else {
      // Budi executes on his own task
      setExecutionLog({
        status: targetAction === "delete" ? "DELETE 1 Row (Success)" : "UPDATE 1 Row (Success)",
        detail: "Mutasi berhasil! auth.uid() ('budi') cocok dengan kolom user_id baris target.",
        rowsAffected: 1,
      });
    }
  };

  return (
    <div className="rounded-2xl border border-rose-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold">
              <ShieldAlert className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
              Proteksi UPDATE & DELETE: Mencegah Pembajakan Baris & ID Enumeration
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Bagaimana RLS menangani upaya peretas menghapus atau mengubah data pengguna lain melalui manipulasi parameter ID
          </p>
        </div>

        <Badge variant="outline" className="border-rose-400 text-rose-700 dark:text-rose-300 font-mono text-xs">
          Silent Defense (0 Rows)
        </Badge>
      </div>

      {/* Control Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-zinc-50 dark:bg-zinc-950/60 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="sm:col-span-6 flex items-center gap-2">
          <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Sesi Login:</span>
          <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-xs">
            <button
              onClick={() => {
                setActiveSession("andi");
                setExecutionLog(null);
              }}
              className={`px-3 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                activeSession === "andi"
                  ? "bg-rose-600 text-white font-bold"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              Andi (Bukan Pemilik)
            </button>
            <button
              onClick={() => {
                setActiveSession("budi");
                setExecutionLog(null);
              }}
              className={`px-3 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                activeSession === "budi"
                  ? "bg-emerald-600 text-white font-bold"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              Budi (Pemilik Sah)
            </button>
          </div>
        </div>

        <div className="sm:col-span-6 flex items-center justify-end gap-2">
          <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Operasi:</span>
          <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-xs">
            <button
              onClick={() => {
                setTargetAction("delete");
                setExecutionLog(null);
              }}
              className={`px-3 py-1 rounded-md font-medium cursor-pointer transition-colors flex items-center gap-1 ${
                targetAction === "delete" ? "bg-zinc-800 text-white" : "text-zinc-500"
              }`}
            >
              <Trash2 className="w-3 h-3" /> DELETE
            </button>
            <button
              onClick={() => {
                setTargetAction("update");
                setExecutionLog(null);
              }}
              className={`px-3 py-1 rounded-md font-medium cursor-pointer transition-colors flex items-center gap-1 ${
                targetAction === "update" ? "bg-zinc-800 text-white" : "text-zinc-500"
              }`}
            >
              <Edit3 className="w-3 h-3" /> UPDATE
            </button>
          </div>
        </div>
      </div>

      {/* Target Task Card */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40 p-4 flex items-center justify-between">
        <div>
          <span className="text-[11px] font-mono text-zinc-400 block">ID: {targetTask.id}</span>
          <h5 className="font-bold text-sm text-zinc-800 dark:text-zinc-200">{targetTask.title}</h5>
          <span className="text-xs text-indigo-600 dark:text-indigo-400 font-mono mt-0.5 block">
            Pemilik: user_id = &apos;{targetTask.owner}&apos;
          </span>
        </div>

        <Button
          size="sm"
          onClick={handleExecute}
          className={`text-xs font-bold h-9 cursor-pointer gap-1.5 ${
            activeSession === "andi"
              ? "bg-rose-600 hover:bg-rose-700 text-white"
              : "bg-emerald-600 hover:bg-emerald-700 text-white"
          }`}
        >
          {targetAction === "delete" ? <Trash2 className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
          <span>Jalankan {targetAction.toUpperCase()} Sekarang</span>
        </Button>
      </div>

      {/* Execution Result Box */}
      {executionLog && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-xl p-4 border text-xs space-y-2 font-mono ${
            executionLog.rowsAffected > 0
              ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200"
              : "bg-amber-50/80 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200"
          }`}
        >
          <div className="flex items-center justify-between font-bold text-sm">
            <span className="flex items-center gap-1.5">
              {executionLog.rowsAffected > 0 ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <EyeOff className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              )}
              {executionLog.status}
            </span>
            <Badge variant="outline" className="text-xs font-mono">
              Baris Terdampak: {executionLog.rowsAffected}
            </Badge>
          </div>
          <p className="font-sans text-[11px] leading-relaxed opacity-95">
            {executionLog.detail}
          </p>
        </motion.div>
      )}
    </div>
  );
}

