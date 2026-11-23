"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FilePlus, ShieldCheck, UserCheck, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function RlsReadInsertAnimator() {
  const [currentUser, setCurrentUser] = useState<"user_1" | "user_2">("user_1");
  const [targetUserId, setTargetUserId] = useState<"user_1" | "user_2">("user_1");
  const [taskTitle, setTaskTitle] = useState("Menyiapkan Slide Kuliah M12");
  const [simResult, setSimResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleTestInsert = () => {
    if (currentUser === targetUserId) {
      setSimResult({
        success: true,
        message: `✅ INSERT BERHASIL (HTTP 201 Created)! auth.uid() ('${currentUser}') cocok dengan payload user_id ('${targetUserId}'). Policy WITH CHECK terpenuhi.`,
      });
    } else {
      setSimResult({
        success: false,
        message: `❌ INSERT DITOLAK (Error 42501)! auth.uid() adalah '${currentUser}', namun payload membawa user_id '${targetUserId}'. PostgreSQL menolak spoofing identitas.`,
      });
    }
  };

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold">
              <FilePlus className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
              Isolasi Baca & Tulis: SELECT USING & INSERT WITH CHECK
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Mencegah kebocoran data saat membaca dan memblokir upaya menyelundupkan data atas nama akun lain saat membuat baris baru
          </p>
        </div>

        <Badge variant="outline" className="border-indigo-400 text-indigo-700 dark:text-indigo-300 font-mono text-xs">
          Anti-Spoofing
        </Badge>
      </div>

      {/* Interactive Testing Panel */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Left: Input Form */}
        <div className="md:col-span-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/40 p-4 space-y-4">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">1. Sesi Login Aktif (auth.uid()):</span>
            <div className="grid grid-cols-2 gap-2">
              <Button
                size="sm"
                variant={currentUser === "user_1" ? "default" : "outline"}
                onClick={() => {
                  setCurrentUser("user_1");
                  setSimResult(null);
                }}
                className="text-xs h-8 cursor-pointer"
              >
                Andi (user_1)
              </Button>
              <Button
                size="sm"
                variant={currentUser === "user_2" ? "default" : "outline"}
                onClick={() => {
                  setCurrentUser("user_2");
                  setSimResult(null);
                }}
                className="text-xs h-8 cursor-pointer"
              >
                Budi (user_2)
              </Button>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">2. Judul Tugas Baru:</span>
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="w-full px-3 py-1.5 text-xs rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900"
            />
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">3. Target user_id di Payload:</span>
            <div className="grid grid-cols-2 gap-2">
              <Button
                size="sm"
                variant={targetUserId === "user_1" ? "secondary" : "outline"}
                onClick={() => {
                  setTargetUserId("user_1");
                  setSimResult(null);
                }}
                className={`text-xs h-8 cursor-pointer font-mono ${targetUserId === "user_1" ? "border-indigo-400 font-bold" : ""}`}
              >
                user_id: &apos;user_1&apos;
              </Button>
              <Button
                size="sm"
                variant={targetUserId === "user_2" ? "secondary" : "outline"}
                onClick={() => {
                  setTargetUserId("user_2");
                  setSimResult(null);
                }}
                className={`text-xs h-8 cursor-pointer font-mono ${targetUserId === "user_2" ? "border-indigo-400 font-bold" : ""}`}
              >
                user_id: &apos;user_2&apos;
              </Button>
            </div>
            {currentUser !== targetUserId && (
              <p className="text-[11px] text-amber-600 dark:text-amber-400 flex items-center gap-1 mt-1">
                <AlertTriangle className="w-3 h-3" /> Anda sedang mencoba menyisipkan tugas untuk orang lain!
              </p>
            )}
          </div>

          <Button
            size="sm"
            onClick={handleTestInsert}
            className="w-full text-xs font-bold h-9 cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            Uji Eksekusi INSERT ke Supabase
          </Button>
        </div>

        {/* Right: Policy & Execution Code */}
        <div className="md:col-span-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-900 text-zinc-100 p-4 font-mono text-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="text-zinc-400 text-[11px] block border-b border-zinc-800 pb-2">
              // Definisi Policy PostgreSQL di Database:
            </span>
            <pre className="text-zinc-300 text-[11px] leading-relaxed">
{`CREATE POLICY "Users can insert own tasks"
ON public.tasks
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);`}
            </pre>
          </div>

          {simResult ? (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-3 rounded-lg border text-[11px] font-sans leading-relaxed ${
                simResult.success
                  ? "bg-emerald-950/40 border-emerald-800 text-emerald-200"
                  : "bg-rose-950/40 border-rose-800 text-rose-200"
              }`}
            >
              <div className="font-bold mb-1 flex items-center gap-1.5">
                {simResult.success ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-rose-400" />}
                {simResult.success ? "Status: 201 Created" : "Status: 403 Forbidden / Error"}
              </div>
              <p>{simResult.message}</p>
            </motion.div>
          ) : (
            <div className="p-4 rounded-lg bg-black/40 text-center text-zinc-500 text-[11px]">
              Klik tombol &apos;Uji Eksekusi INSERT&apos; untuk memverifikasi evaluasi policy RLS.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

