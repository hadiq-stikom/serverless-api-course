"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Database, ArrowRight, CheckCircle2, XCircle, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function SubqueryExistsPolicyAnimator() {
  const [currentUser, setCurrentUser] = useState<"user_budi" | "user_siti">("user_budi");

  const profilesData = {
    user_budi: { name: "Budi", role: "member" },
    user_siti: { name: "Siti", role: "admin" },
  };

  const tasks = [
    { id: "1", title: "Tugas Milik Budi", owner: "user_budi" },
    { id: "2", title: "Tugas Milik Cici", owner: "user_cici" },
  ];

  const currentProfile = profilesData[currentUser];
  const isAdmin = currentProfile.role === "admin";

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold">
              <Search className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
              Evaluasi Subquery Policy: Operasi EXISTS Lintas-Tabel
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Menelusuri bagaimana PostgreSQL mengevaluasi klausa <code>auth.uid() = user_id OR EXISTS (SELECT 1 FROM profiles ...)</code>
          </p>
        </div>

        <Badge variant="outline" className="border-indigo-400 text-indigo-700 dark:text-indigo-300 font-mono text-xs">
          Cross-Table RBAC
        </Badge>
      </div>

      {/* User Session Switcher */}
      <div className="flex items-center justify-between bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
          Uji Eksekusi dengan Identitas:
        </span>
        <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-xs">
          <button
            onClick={() => setCurrentUser("user_budi")}
            className={`px-3 py-1.5 rounded-md font-medium cursor-pointer transition-colors ${
              currentUser === "user_budi" ? "bg-indigo-600 text-white font-bold" : "text-zinc-500"
            }`}
          >
            Budi (role: &apos;member&apos;)
          </button>
          <button
            onClick={() => setCurrentUser("user_siti")}
            className={`px-3 py-1.5 rounded-md font-medium cursor-pointer transition-colors ${
              currentUser === "user_siti" ? "bg-amber-600 text-white font-bold" : "text-zinc-500"
            }`}
          >
            Siti (role: &apos;admin&apos;)
          </button>
        </div>
      </div>

      {/* Step by Step Breakdown */}
      <div className="space-y-3">
        {tasks.map((task) => {
          const isDirectOwner = task.owner === currentUser;
          const subqueryPasses = isAdmin;
          const finalAllowed = isDirectOwner || subqueryPasses;

          return (
            <div
              key={task.id}
              className={`rounded-xl border p-4 space-y-3 transition-colors ${
                finalAllowed
                  ? "border-emerald-300 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20"
                  : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/30 opacity-70"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
                    Baris #{task.id}: {task.title}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500 block">
                    owner: &apos;{task.owner}&apos;
                  </span>
                </div>
                <Badge
                  variant={finalAllowed ? "default" : "secondary"}
                  className={`text-xs ${finalAllowed ? "bg-emerald-600 text-white" : ""}`}
                >
                  {finalAllowed ? "✅ Akses Diizinkan" : "🔒 Akses Ditolak"}
                </Badge>
              </div>

              {/* Logic Evaluation Steps */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
                  <span className="text-zinc-400 text-[10px] block">Kondisi 1: auth.uid() = user_id</span>
                  <div className="flex items-center justify-between">
                    <span>&apos;{currentUser}&apos; == &apos;{task.owner}&apos;</span>
                    <span className={isDirectOwner ? "text-emerald-500 font-bold" : "text-zinc-400"}>
                      {isDirectOwner ? "TRUE" : "FALSE"}
                    </span>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
                  <span className="text-zinc-400 text-[10px] block">Kondisi 2: EXISTS (admin subquery)</span>
                  <div className="flex items-center justify-between">
                    <span>role == &apos;admin&apos;</span>
                    <span className={subqueryPasses ? "text-emerald-500 font-bold" : "text-zinc-400"}>
                      {subqueryPasses ? "TRUE" : "FALSE"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

