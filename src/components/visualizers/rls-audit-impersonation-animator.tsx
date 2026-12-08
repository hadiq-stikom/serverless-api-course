"use client";

import { useState } from "react";
import { User, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function RlsAuditImpersonationAnimator() {
  const [impersonatedPersona, setImpersonatedPersona] = useState<"publishable_guest" | "member_andi" | "member_budi" | "admin_siti" | "secret_key">("member_andi");

  const personas = {
    publishable_guest: {
      name: "Unauthenticated (Publishable Key Only)",
      tokenType: "Publishable Key (sb_publishable_...) Tanpa JWT Sesi (Postgres role: anon, auth.uid() = NULL)",
      badge: "Public Client",
      badgeColor: "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200",
      visibleTasks: 0,
      canEditOwn: false,
      canEditAny: false,
      expl: "Hanya mengirim Publishable Key tanpa token JWT pengguna sehingga dipetakan ke peran Postgres anon. Karena RLS aktif dan tidak ada policy publik yang mengizinkan, 0 tugas dikembalikan.",
    },
    member_andi: {
      name: "Member Andi",
      tokenType: "JWT user_id: 'usr_andi', role: 'member'",
      badge: "Tenant Andi",
      badgeColor: "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300",
      visibleTasks: 3,
      canEditOwn: true,
      canEditAny: false,
      expl: "Hanya dapat melihat dan memodifikasi 3 tugas miliknya sendiri. Tugas milik Budi dan user lain terisolasi sempurna.",
    },
    member_budi: {
      name: "Member Budi",
      tokenType: "JWT user_id: 'usr_budi', role: 'member'",
      badge: "Tenant Budi",
      badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
      visibleTasks: 2,
      canEditOwn: true,
      canEditAny: false,
      expl: "Hanya dapat melihat dan memodifikasi 2 tugas miliknya sendiri. Tidak dapat menyusup ke data Andi.",
    },
    admin_siti: {
      name: "Admin Siti",
      tokenType: "JWT user_id: 'usr_siti', role: 'admin'",
      badge: "Super Admin",
      badgeColor: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
      visibleTasks: 5,
      canEditOwn: true,
      canEditAny: true,
      expl: "Lolos policy admin (EXISTS role = 'admin'). Dapat melihat dan memoderasi seluruh 5 tugas di dalam database.",
    },
    secret_key: {
      name: "Secret Key (Backend Server Only)",
      tokenType: "Server-Only Secret Key (sb_secret_... / BYPASSRLS)",
      badge: "RLS Bypass (Server Only)",
      badgeColor: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
      visibleTasks: 5,
      canEditOwn: true,
      canEditAny: true,
      expl: "Secret Key (SUPABASE_SECRET_KEY / sb_secret_...) secara otomatis mem-bypass seluruh kebijakan RLS. DILARANG KERAS diekspos ke klien atau memakai prefix NEXT_PUBLIC_!",
    },
  };

  const current = personas[impersonatedPersona];

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold">
              <Eye className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
              Playground Audit Keamanan: Simulasi Impersonasi Sesi Multi-Akun
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Beralih persona secara dinamis untuk menguji audit kebocoran data antar-pengguna dan proteksi Secret Key
          </p>
        </div>

        <Badge variant="outline" className="border-indigo-400 text-indigo-700 dark:text-indigo-300 font-mono text-xs">
          Multi-Persona Auditor
        </Badge>
      </div>

      {/* Persona Selection Bar */}
      <div className="space-y-1.5">
        <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Pilih Identitas Sesi untuk Di-impersonasi:</span>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          <Button
            size="sm"
            variant={impersonatedPersona === "publishable_guest" ? "default" : "outline"}
            onClick={() => setImpersonatedPersona("publishable_guest")}
            className="text-xs h-8 cursor-pointer"
          >
            1. Publishable Only
          </Button>
          <Button
            size="sm"
            variant={impersonatedPersona === "member_andi" ? "default" : "outline"}
            onClick={() => setImpersonatedPersona("member_andi")}
            className="text-xs h-8 cursor-pointer"
          >
            2. Member Andi
          </Button>
          <Button
            size="sm"
            variant={impersonatedPersona === "member_budi" ? "default" : "outline"}
            onClick={() => setImpersonatedPersona("member_budi")}
            className="text-xs h-8 cursor-pointer"
          >
            3. Member Budi
          </Button>
          <Button
            size="sm"
            variant={impersonatedPersona === "admin_siti" ? "default" : "outline"}
            onClick={() => setImpersonatedPersona("admin_siti")}
            className="text-xs h-8 cursor-pointer text-amber-600 dark:text-amber-400 font-bold"
          >
            4. Admin Siti
          </Button>
          <Button
            size="sm"
            variant={impersonatedPersona === "secret_key" ? "destructive" : "outline"}
            onClick={() => setImpersonatedPersona("secret_key")}
            className="text-xs h-8 cursor-pointer font-bold text-rose-600 dark:text-rose-400"
          >
            5. Secret Key
          </Button>
        </div>
      </div>

      {/* Active Persona Banner */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 p-4 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-indigo-500" />
            <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">{current.name}</span>
          </div>
          <Badge className={`text-[10px] ${current.badgeColor}`}>{current.badge}</Badge>
        </div>
        <p className="font-mono text-[11px] text-zinc-500">{current.tokenType}</p>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 pt-1 leading-relaxed">{current.expl}</p>
      </div>

      {/* Audit Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-center space-y-1">
          <span className="text-[11px] text-zinc-500 block">Tugas yang Terbaca</span>
          <div className="text-lg font-bold font-mono">
            {current.visibleTasks} dari 5 Tugas
          </div>
        </div>

        <div className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-center space-y-1">
          <span className="text-[11px] text-zinc-500 block">Edit Tugas Sendiri</span>
          <div className="text-sm font-bold">
            {current.canEditOwn ? (
              <span className="text-emerald-600 dark:text-emerald-400">✅ Diizinkan</span>
            ) : (
              <span className="text-rose-600 dark:text-rose-400">❌ Ditolak</span>
            )}
          </div>
        </div>

        <div className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-center space-y-1">
          <span className="text-[11px] text-zinc-500 block">Edit Tugas Orang Lain</span>
          <div className="text-sm font-bold">
            {current.canEditAny ? (
              <span className="text-amber-600 dark:text-amber-400">👑 Admin Override</span>
            ) : (
              <span className="text-emerald-600 dark:text-emerald-400">🔒 Terlindungi (Aman)</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

