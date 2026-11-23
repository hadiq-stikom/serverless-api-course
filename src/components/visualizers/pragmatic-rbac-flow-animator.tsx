"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Crown, User, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function PragmaticRbacFlowAnimator() {
  const [selectedRole, setSelectedRole] = useState<"member" | "admin">("member");

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold">
              <Users className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
              Pragmatic RBAC: Kolom Tunggal `role` & Unified Single-Door Login
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Arsitektur anti-overengineering: satu pintu login <code>/login</code> dengan diferensiasi wewenang melalui 1 kolom di <code>public.profiles</code>
          </p>
        </div>

        <Badge variant="outline" className="border-indigo-400 text-indigo-700 dark:text-indigo-300 font-mono text-xs">
          Admin vs Member
        </Badge>
      </div>

      {/* Role Switcher */}
      <div className="flex items-center justify-between bg-zinc-50 dark:bg-zinc-950/60 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
          Simulasikan Akun Pengguna:
        </span>
        <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-xs">
          <button
            onClick={() => setSelectedRole("member")}
            className={`px-3 py-1.5 rounded-md font-medium cursor-pointer transition-colors flex items-center gap-1.5 ${
              selectedRole === "member"
                ? "bg-indigo-600 text-white font-bold"
                : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Member Biasa (Budi)</span>
          </button>
          <button
            onClick={() => setSelectedRole("admin")}
            className={`px-3 py-1.5 rounded-md font-medium cursor-pointer transition-colors flex items-center gap-1.5 ${
              selectedRole === "admin"
                ? "bg-amber-600 text-white font-bold"
                : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            <Crown className="w-3.5 h-3.5" />
            <span>Admin Global (Siti)</span>
          </button>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Profile Card */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
            <span className="text-xs font-bold text-zinc-500">Rekaman di public.profiles:</span>
            <Badge variant={selectedRole === "admin" ? "default" : "secondary"} className="text-[10px]">
              role: &apos;{selectedRole}&apos;
            </Badge>
          </div>
          <div className="rounded-lg bg-zinc-900 p-3 font-mono text-[11px] text-zinc-300 space-y-1">
            <p>&#123;</p>
            <p className="pl-3">&quot;id&quot;: &quot;usr-882&quot;,</p>
            <p className="pl-3">&quot;full_name&quot;: &quot;{selectedRole === "admin" ? "Siti Rahma" : "Budi Santoso"}&quot;,</p>
            <p className="pl-3 text-amber-400">&quot;role&quot;: &quot;{selectedRole}&quot;,</p>
            <p className="pl-3">&quot;created_at&quot;: &quot;2026-10-01T08:00:00Z&quot;</p>
            <p>&#125;</p>
          </div>
        </div>

        {/* Permissions & Capabilities */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/40 p-4 space-y-3">
          <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block border-b border-zinc-200 dark:border-zinc-800 pb-2">
            Matriks Hak Akses Efektif di Database:
          </span>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <span className="text-zinc-600 dark:text-zinc-400">Melihat Data Tim Lain:</span>
              <span className="font-bold">
                {selectedRole === "admin" ? (
                  <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Boleh (Global Scope)
                  </span>
                ) : (
                  <span className="text-zinc-400">Hanya Milik Sendiri (user_id)</span>
                )}
              </span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <span className="text-zinc-600 dark:text-zinc-400">Menghapus Tugas Member Lain:</span>
              <span className="font-bold">
                {selectedRole === "admin" ? (
                  <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Berhak (Super Admin)
                  </span>
                ) : (
                  <span className="text-rose-600 dark:text-rose-400">Ditolak (0 Rows Deleted)</span>
                )}
              </span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <span className="text-zinc-600 dark:text-zinc-400">Mengubah Role Diri Sendiri:</span>
              <span className="font-bold text-rose-600 dark:text-rose-400">
                Dilarang Keras (Terkunci di DB)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SQL Policy Snippet */}
      <div className="rounded-xl p-3.5 bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 space-y-1">
        <div className="text-zinc-500">// Kebijakan RLS yang Mengatur Wewenang Ini:</div>
        <div className="text-indigo-400">
          USING ( auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = &apos;admin&apos;) );
        </div>
      </div>
    </div>
  );
}

