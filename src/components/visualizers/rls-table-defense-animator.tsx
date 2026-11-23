"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ShieldAlert, Database, Lock, Unlock, Eye, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface TaskRow {
  id: string;
  title: string;
  ownerId: string;
  ownerName: string;
}

export function RlsTableDefenseAnimator() {
  const [rlsEnabled, setRlsEnabled] = useState(false);
  const [activeUser, setActiveUser] = useState<"user_a" | "user_b">("user_a");

  const sampleTasks: TaskRow[] = [
    { id: "task-1", title: "Menyusun Proposal Proyek", ownerId: "user_a", ownerName: "User A (Andi)" },
    { id: "task-2", title: "Merancang Desain Figma", ownerId: "user_a", ownerName: "User A (Andi)" },
    { id: "task-3", title: "Rekap Keuangan Pribadi", ownerId: "user_b", ownerName: "User B (Budi)" },
    { id: "task-4", title: "Audit Kunci API Rahasia", ownerId: "user_b", ownerName: "User B (Budi)" },
    { id: "task-5", title: "Evaluasi Kontrak Vendor", ownerId: "user_c", ownerName: "User C (Cici)" },
  ];

  const visibleTasks = rlsEnabled
    ? sampleTasks.filter((t) => t.ownerId === activeUser)
    : sampleTasks;

  return (
    <div className="rounded-2xl border border-rose-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className={`p-1.5 rounded-lg font-bold ${rlsEnabled ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-rose-500/10 text-rose-600 dark:text-rose-400"}`}>
              {rlsEnabled ? <ShieldCheck className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
            </span>
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
              Anatomi RLS: Table-Level Permissions vs Row-Level Isolation
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Melihat perbedaan mendasar ketika query <code>SELECT * FROM tasks</code> dieksekusi sebelum dan sesudah <code>ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;</code>
          </p>
        </div>

        <Badge
          variant="outline"
          className={`font-mono text-xs ${rlsEnabled ? "border-emerald-400 text-emerald-700 dark:text-emerald-300" : "border-rose-400 text-rose-700 dark:text-rose-300"}`}
        >
          {rlsEnabled ? "RLS: ENABLED 🛡️" : "RLS: DISABLED ⚠️"}
        </Badge>
      </div>

      {/* Control Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center bg-zinc-50 dark:bg-zinc-950/60 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="md:col-span-6 flex items-center gap-2">
          <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Sakelar RLS:</span>
          <Button
            size="sm"
            variant={rlsEnabled ? "default" : "destructive"}
            onClick={() => setRlsEnabled(!rlsEnabled)}
            className="text-xs font-bold h-8 cursor-pointer gap-1.5"
          >
            {rlsEnabled ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            <span>{rlsEnabled ? "Matikan RLS (Simulasi Bahaya)" : "Aktifkan RLS (ENABLE RLS)"}</span>
          </Button>
        </div>

        <div className="md:col-span-6 flex items-center justify-end gap-2">
          <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Login Sebagai:</span>
          <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-xs">
            <button
              onClick={() => setActiveUser("user_a")}
              className={`px-3 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                activeUser === "user_a"
                  ? "bg-indigo-600 text-white"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              User A (Andi)
            </button>
            <button
              onClick={() => setActiveUser("user_b")}
              className={`px-3 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                activeUser === "user_b"
                  ? "bg-indigo-600 text-white"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              User B (Budi)
            </button>
          </div>
        </div>
      </div>

      {/* Query Banner */}
      <div className="font-mono text-xs rounded-xl p-3 bg-zinc-900 text-zinc-200 dark:bg-black border border-zinc-800 flex items-center justify-between">
        <div>
          <span className="text-zinc-500">Kueri Klien: </span>
          <span className="text-emerald-400">SELECT</span> * <span className="text-emerald-400">FROM</span> tasks;
        </div>
        <div className="text-[11px] text-zinc-400">
          auth.uid() = <span className="text-amber-400 font-bold">&apos;{activeUser}&apos;</span>
        </div>
      </div>

      {/* Table Visualizer */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="grid grid-cols-12 bg-zinc-100 dark:bg-zinc-800/60 px-4 py-2 text-xs font-bold text-zinc-600 dark:text-zinc-300">
          <span className="col-span-3">ID Baris</span>
          <span className="col-span-4">Judul Tugas</span>
          <span className="col-span-3">Pemilik (user_id)</span>
          <span className="col-span-2 text-right">Status Evaluasi</span>
        </div>

        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
          <AnimatePresence mode="popLayout">
            {sampleTasks.map((task) => {
              const isOwner = task.ownerId === activeUser;
              const isBlocked = rlsEnabled && !isOwner;

              return (
                <motion.div
                  key={task.id}
                  layout
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: isBlocked ? 0.35 : 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className={`grid grid-cols-12 px-4 py-3 text-xs items-center transition-colors ${
                    isBlocked
                      ? "bg-zinc-50/50 dark:bg-zinc-950/20 text-zinc-400 line-through"
                      : !rlsEnabled && !isOwner
                      ? "bg-rose-50/80 dark:bg-rose-950/20 text-rose-900 dark:text-rose-200 font-medium"
                      : "bg-white dark:bg-zinc-900"
                  }`}
                >
                  <span className="col-span-3 font-mono text-zinc-500">{task.id}</span>
                  <span className="col-span-4 font-semibold text-zinc-800 dark:text-zinc-200">{task.title}</span>
                  <span className="col-span-3 font-mono text-zinc-600 dark:text-zinc-400">{task.ownerName}</span>
                  <span className="col-span-2 text-right font-medium">
                    {rlsEnabled ? (
                      isOwner ? (
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-[11px]">
                          <CheckCircle2 className="w-3 h-3" /> Lolos RLS
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-zinc-400 text-[11px]">
                          <Lock className="w-3 h-3" /> Digembok
                        </span>
                      )
                    ) : (
                      isOwner ? (
                        <span className="text-zinc-500 text-[11px]">Milik Sendiri</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 font-bold text-[11px]">
                          <AlertTriangle className="w-3 h-3" /> BOCOR!
                        </span>
                      )
                    )}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Outcome Verdict */}
      <div className={`rounded-xl p-4 border text-xs space-y-1.5 ${
        rlsEnabled
          ? "border-emerald-300 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-200"
          : "border-rose-300 dark:border-rose-900/60 bg-rose-50/80 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200"
      }`}>
        <div className="font-bold flex items-center gap-1.5">
          {rlsEnabled ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Hasil Aman: Hanya {visibleTasks.length} baris milik {activeUser === "user_a" ? "User A" : "User B"} yang dikembalikan ke peramban.</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              <span>Bahaya Fatal (Data Breach): Seluruh 5 baris dari semua pengguna dikembalikan ke peramban siapapun yang me-request!</span>
            </>
          )}
        </div>
        <p className="text-[11px] opacity-90 leading-relaxed">
          {rlsEnabled
            ? "PostgreSQL kernel secara transparan menyuntikkan filter isolasi. Pengguna lain sama sekali tidak tahu keberadaan baris yang digembok."
            : "Tanpa RLS, izin SELECT pada tabel bersifat publik (PostgREST mengekspos semua baris ke Anon Key). Informasi sensitif pengguna lain langsung terekspos di DevTools Network."}
        </p>
      </div>
    </div>
  );
}

