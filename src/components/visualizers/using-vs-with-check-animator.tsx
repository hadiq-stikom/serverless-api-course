"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SplitSquareVertical, ArrowRight, ShieldCheck, ShieldAlert, CheckCircle2, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function UsingVsWithCheckAnimator() {
  const [scenario, setScenario] = useState<"read" | "insert_own" | "insert_spoof" | "update_steal">("update_steal");

  const scenarios = {
    read: {
      action: "SELECT * FROM tasks WHERE id = 'task-1'",
      desc: "User A membaca task miliknya sendiri.",
      usingEval: true,
      usingDesc: "Row di disk memiliki user_id = 'user_a'. Kondisi USING (auth.uid() = user_id) bernilai TRUE.",
      checkEval: null,
      checkDesc: "Klausa WITH CHECK tidak dievaluasi pada operasi SELECT.",
      result: "SUCCESS: Baris berhasil dibaca.",
      statusColor: "text-emerald-500",
    },
    insert_own: {
      action: "INSERT INTO tasks (title, user_id) VALUES ('Belajar RLS', 'user_a')",
      desc: "User A membuat task baru dengan user_id miliknya.",
      usingEval: null,
      usingDesc: "Klausa USING tidak dievaluasi pada INSERT baru (karena baris belum ada di disk).",
      checkEval: true,
      checkDesc: "Payload baru membawa user_id = 'user_a'. Kondisi WITH CHECK (auth.uid() = user_id) bernilai TRUE.",
      result: "SUCCESS: Baris baru berhasil disimpan ke disk.",
      statusColor: "text-emerald-500",
    },
    insert_spoof: {
      action: "INSERT INTO tasks (title, user_id) VALUES ('Fitnah Tugas', 'user_b')",
      desc: "User A mencoba menyelundupkan tugas atas nama User B (Identity Spoofing).",
      usingEval: null,
      usingDesc: "USING diabaikan untuk row baru.",
      checkEval: false,
      checkDesc: "auth.uid() adalah 'user_a', tetapi payload user_id bernilai 'user_b'. Evaluasi bernilai FALSE!",
      result: "ERROR 42501: new row violates row-level security policy for table 'tasks'",
      statusColor: "text-rose-500",
    },
    update_steal: {
      action: "UPDATE tasks SET user_id = 'user_b' WHERE id = 'task-1'",
      desc: "User A mencoba mentransfer/memindahkan kepemilikan task-1 menjadi milik User B.",
      usingEval: true,
      usingDesc: "Row eksisting di disk saat ini ber-user_id 'user_a'. USING lolos (User A berhak menargetkan baris ini).",
      checkEval: false,
      checkDesc: "Kondisi baru setelah di-update menghasilkan user_id = 'user_b'. WITH CHECK menolak hasil baru!",
      result: "ERROR: new row violates WITH CHECK expression for table 'tasks'",
      statusColor: "text-rose-500",
    },
  };

  const current = scenarios[scenario];

  return (
    <div className="rounded-2xl border border-rose-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold">
              <SplitSquareVertical className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
              Klausa USING vs WITH CHECK: Membedakan Data Eksisting vs Data Masuk
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            <strong>USING</strong> memeriksa baris yang sudah ada di disk; <strong>WITH CHECK</strong> memeriksa baris baru yang akan ditulis
          </p>
        </div>

        <Badge variant="outline" className="border-rose-400 text-rose-700 dark:text-rose-300 font-mono text-xs">
          Two-Gate Evaluation
        </Badge>
      </div>

      {/* Scenario Selector */}
      <div className="space-y-1.5">
        <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Pilih Kasus Uji Mutasi (Login sebagai User A):</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Button
            size="sm"
            variant={scenario === "read" ? "default" : "outline"}
            onClick={() => setScenario("read")}
            className="text-xs h-8 cursor-pointer"
          >
            1. SELECT Task Sendiri
          </Button>
          <Button
            size="sm"
            variant={scenario === "insert_own" ? "default" : "outline"}
            onClick={() => setScenario("insert_own")}
            className="text-xs h-8 cursor-pointer"
          >
            2. INSERT Valid
          </Button>
          <Button
            size="sm"
            variant={scenario === "insert_spoof" ? "default" : "outline"}
            onClick={() => setScenario("insert_spoof")}
            className="text-xs h-8 cursor-pointer text-amber-600 dark:text-amber-400"
          >
            3. INSERT Spoofing
          </Button>
          <Button
            size="sm"
            variant={scenario === "update_steal" ? "default" : "outline"}
            onClick={() => setScenario("update_steal")}
            className="text-xs h-8 cursor-pointer text-rose-600 dark:text-rose-400 font-bold"
          >
            4. UPDATE Transfer Hak
          </Button>
        </div>
      </div>

      {/* SQL Command Preview */}
      <div className="font-mono text-xs rounded-xl p-3 bg-zinc-900 text-zinc-200 dark:bg-black border border-zinc-800 space-y-1">
        <div className="text-zinc-500">// Kueri yang dieksekusi User A:</div>
        <div className="text-amber-300">{current.action};</div>
        <div className="text-zinc-400 font-sans text-[11px] pt-1">{current.desc}</div>
      </div>

      {/* Dual Gates Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Gate 1: USING */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 p-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
            <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">
              Gerbang 1: USING (Data Eksisting)
            </span>
            <Badge variant="outline" className="text-[10px]">
              Disk Before Read/Mutate
            </Badge>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {current.usingDesc}
          </p>
          <div className="pt-2 flex items-center gap-1.5 font-bold text-xs">
            {current.usingEval === null ? (
              <span className="text-zinc-400">Status: Tidak Dievaluasi (N/A)</span>
            ) : current.usingEval ? (
              <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Lolos Gerbang USING (TRUE)
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-400 flex items-center gap-1">
                <XCircle className="w-3.5 h-3.5" /> Gagal di USING (FALSE)
              </span>
            )}
          </div>
        </div>

        {/* Gate 2: WITH CHECK */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 p-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
            <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">
              Gerbang 2: WITH CHECK (Data Masuk)
            </span>
            <Badge variant="outline" className="text-[10px]">
              Payload Before Commit
            </Badge>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {current.checkDesc}
          </p>
          <div className="pt-2 flex items-center gap-1.5 font-bold text-xs">
            {current.checkEval === null ? (
              <span className="text-zinc-400">Status: Tidak Dievaluasi (N/A)</span>
            ) : current.checkEval ? (
              <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Lolos WITH CHECK (TRUE)
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-400 flex items-center gap-1">
                <XCircle className="w-3.5 h-3.5" /> Ditolak WITH CHECK (FALSE)
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Result Badge */}
      <div className="rounded-xl p-3.5 bg-zinc-900 border border-zinc-800 text-xs font-mono flex items-center justify-between">
        <span className="text-zinc-400">Eksekusi Transaksi:</span>
        <span className={`font-bold ${current.statusColor}`}>{current.result}</span>
      </div>
    </div>
  );
}

