"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Layers, ShieldCheck, ShieldAlert, ArrowRight, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function DefenseInDepthAnimator() {
  const [attackVector, setAttackVector] = useState<"malformed" | "unauthorized_action" | "bypass_api">("bypass_api");

  const vectors = {
    malformed: {
      title: "Vektor 1: Payload Rusak / Malformed Title",
      payload: "{ title: '', priority: 'INVALID' }",
      layer1Status: "BLOCKED",
      layer1Msg: "Ditangkap oleh Zod Schema safeParse() di Layer 1. Mengembalikan 400 Bad Request tanpa menyentuh database.",
      layer2Status: "UNREACHED",
      layer2Msg: "Database tidak pernah dipanggil, menghemat resource koneksi.",
      verdict: "Aman di Gerbang Pertama (Aplikasi)",
    },
    unauthorized_action: {
      title: "Vektor 2: Mutasi Tanpa Sesi Login (Anon)",
      payload: "createTaskAction() tanpa cookie auth",
      layer1Status: "BLOCKED",
      layer1Msg: "Ditangkap oleh createServerClient() auth.getUser() di Server Action. Mengembalikan { error: 'Unauthorized' }.",
      layer2Status: "UNREACHED",
      layer2Msg: "Kueri SQL tidak dikirim.",
      verdict: "Aman di Gerbang Pertama (Autentikasi Aplikasi)",
    },
    bypass_api: {
      title: "Vektor 3: Penyerang Melewati Next.js & Menembak REST API Langsung",
      payload: "curl -X DELETE /rest/v1/tasks?id=eq.99 -H 'apikey: anon_key'",
      layer1Status: "BYPASSED",
      layer1Msg: "Layer 1 (Server Action / Next.js) DILANGKAHI SEPENUHNYA karena hacker menembak langsung ke endpoint Supabase!",
      layer2Status: "BLOCKED",
      layer2Msg: "PostgreSQL Kernel RLS mengevaluasi auth.uid() = user_id. Baris target milik pengguna lain, kueri menghasilkan 0 row deleted!",
      verdict: "Terselamatkan oleh Kernel Database (Layer 2)!",
    },
  };

  const current = vectors[attackVector];

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold">
              <Layers className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
              Pertahanan Berlapis (Defense-in-Depth): Next.js vs PostgreSQL Kernel
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Membuktikan mengapa validasi di Layer Aplikasi (Next.js Server Actions) dan Layer Database (RLS) wajib bekerja sama
          </p>
        </div>

        <Badge variant="outline" className="border-indigo-400 text-indigo-700 dark:text-indigo-300 font-mono text-xs">
          2-Tier Shield
        </Badge>
      </div>

      {/* Vector Selector */}
      <div className="space-y-1.5">
        <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Pilih Skenario Serangan / Vektor Uji:</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <Button
            size="sm"
            variant={attackVector === "malformed" ? "default" : "outline"}
            onClick={() => setAttackVector("malformed")}
            className="text-xs h-8 cursor-pointer justify-start"
          >
            1. Payload Input Rusak
          </Button>
          <Button
            size="sm"
            variant={attackVector === "unauthorized_action" ? "default" : "outline"}
            onClick={() => setAttackVector("unauthorized_action")}
            className="text-xs h-8 cursor-pointer justify-start"
          >
            2. Server Action Tanpa Login
          </Button>
          <Button
            size="sm"
            variant={attackVector === "bypass_api" ? "default" : "outline"}
            onClick={() => setAttackVector("bypass_api")}
            className="text-xs h-8 cursor-pointer justify-start text-amber-600 dark:text-amber-400 font-bold"
          >
            3. Bypass Next.js (Direct API)
          </Button>
        </div>
      </div>

      {/* Payload Display */}
      <div className="font-mono text-xs rounded-xl p-3 bg-zinc-900 text-zinc-200 border border-zinc-800 space-y-1">
        <span className="text-zinc-500 block text-[11px]">// Vektor Serangan Aktif:</span>
        <span className="text-amber-300 font-bold">{current.title}</span>
        <div className="text-zinc-400 text-[11px] pt-1">Payload: {current.payload}</div>
      </div>

      {/* Dual Layer Inspection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Layer 1: Next.js */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2.5">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
            <span className="font-bold text-xs text-zinc-700 dark:text-zinc-300">
              Layer 1: Next.js Server Action + Zod
            </span>
            <Badge
              variant={current.layer1Status === "BLOCKED" ? "default" : "destructive"}
              className="text-[10px]"
            >
              {current.layer1Status}
            </Badge>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {current.layer1Msg}
          </p>
        </div>

        {/* Layer 2: PostgreSQL RLS */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2.5">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
            <span className="font-bold text-xs text-zinc-700 dark:text-zinc-300">
              Layer 2: PostgreSQL Kernel RLS
            </span>
            <Badge
              variant={current.layer2Status === "BLOCKED" ? "default" : "secondary"}
              className="text-[10px]"
            >
              {current.layer2Status}
            </Badge>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {current.layer2Msg}
          </p>
        </div>
      </div>

      {/* Final Verdict */}
      <div className="rounded-xl p-3.5 bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-300 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span className="font-bold">Kesimpulan Keamanan: {current.verdict}</span>
        </div>
        <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300">Zero Trust Verified</span>
      </div>
    </div>
  );
}

