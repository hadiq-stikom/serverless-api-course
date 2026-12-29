"use client";

import { useState } from "react";
import { Shield, AlertOctagon, Clock, CheckCircle2, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type DefenseTest = "valid" | "short_crash" | "short_guarded" | "replay_expired" | "timestamp_swapped";

export function TimingSafeReplayDefenseAnimator() {
  const [testCase, setTestCase] = useState<DefenseTest>("valid");

  const scenarios: Record<
    DefenseTest,
    {
      label: string;
      sigHeader: string;
      tsAgeSeconds: number;
      useLengthGuard: boolean;
      httpStatus: string;
      outcomeColor: "emerald" | "rose" | "amber";
      detail: string;
      timingCompareNote: string;
    }
  > = {
    valid: {
      label: "Valid & Segar (< 300s)",
      sigHeader: "64 hex valid -> Buffer.from(sig, 'hex') [32 byte]",
      tsAgeSeconds: 4,
      useLengthGuard: true,
      httpStatus: "200 OK • Terverifikasi",
      outcomeColor: "emerald",
      detail:
        "Format timestamp lolos regex /^\\d+$/ & usia 4s (≤ 300s), format signature lolos regex /^[0-9a-f]{64}$/i (tepat 32 byte biner), lalu timingSafeEqual() membandingkan HMAC atas `${ts}.${rawBody}` dalam waktu konstan.",
      timingCompareNote: "Membandingkan 32-byte digest biner dalam waktu konstan menutup Timing Side-Channel Attack.",
    },
    short_crash: {
      label: "Format Bebas Tanpa Guard (500!)",
      sigHeader: '"abc" (panjang buffer beda ≠ 32 byte)',
      tsAgeSeconds: 2,
      useLengthGuard: false,
      httpStatus: "500 RangeError CRASH!",
      outcomeColor: "rose",
      detail:
        "BAHAYA! Tanpa validasi format /^[0-9a-f]{64}$/i dan cek panjang buffer terlebih dahulu, Node.js crypto.timingSafeEqual() melempar RangeError dan membuat endpoint crash HTTP 500!",
      timingCompareNote: "Selalu uji skenario signature pendek/bukan hex pada Uji Gagal Wajib agar tidak meledak 500.",
    },
    short_guarded: {
      label: "Format Guard (/^[0-9a-f]{64}$/i)",
      sigHeader: '"abc" atau "1766abc" ➔ Ditolak Regex',
      tsAgeSeconds: 2,
      useLengthGuard: true,
      httpStatus: "401 Unauthorized (Aman)",
      outcomeColor: "amber",
      detail:
        "Validasi awal !/^\\d+$/.test(ts) || !/^[0-9a-f]{64}$/i.test(sig) menolak input pendek, karakter non-hex, maupun trik parseInt('1766abc') dengan HTTP 401 sebelum menyentuh timingSafeEqual().",
      timingCompareNote: "Buffer.from(sig, 'hex') dijamin selalu tepat 32 byte sama seperti expected digest().",
    },
    replay_expired: {
      label: "Timestamp Kadaluarsa (> 300s)",
      sigHeader: "Signature Valid dari 18 Menit Lalu",
      tsAgeSeconds: 1080,
      useLengthGuard: true,
      httpStatus: "401 Timestamp Expired",
      outcomeColor: "rose",
      detail:
        "Penyerang mengirim ulang paket sadapan berumur 1.080 detik (> batas 300s). Validasi Math.abs(Date.now() / 1000 - Number(ts)) > 300 langsung memblokir dengan HTTP 401.",
      timingCompareNote: "Membatasi umur request mencegah replay paket sadapan lama.",
    },
    timestamp_swapped: {
      label: "Header Timestamp Diganti (401)",
      sigHeader: "HMAC lama ≠ HMAC(`${tsBaru}.${rawBody}`)",
      tsAgeSeconds: 1,
      useLengthGuard: true,
      httpStatus: "401 Signature Mismatch",
      outcomeColor: "rose",
      detail:
        "Penyerang mengganti header x-webhook-timestamp ke detik sekarang agar lolos cek 300s. Karena timestamp ikut di-HMAC (`${ts}.${rawBody}`), hash hitungan server tidak cocok dan ditolak 401!",
      timingCompareNote: "Catatan: penyedia nyata punya format header sendiri (Stripe/GitHub/Cloudinary); ikuti dokumentasinya.",
    },
  };

  const active = scenarios[testCase];

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <Shield className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base">
              Pertahanan Kriptografi: Regex Format + 32-Byte timingSafeEqual + Anti-Replay 300s
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Uji 5 kasus penentu kelulusan verifikasi Webhook: valid, trap <code>RangeError</code>, format guard <code>/^\\d+$/</code> &amp; 64-hex, timestamp kadaluarsa, hingga penukaran header timestamp.
          </p>
        </div>

        <Badge
          variant="outline"
          className={`font-mono text-xs ${
            active.outcomeColor === "emerald"
              ? "border-emerald-500 text-emerald-700 dark:text-emerald-300"
              : active.outcomeColor === "amber"
              ? "border-amber-500 text-amber-700 dark:text-amber-300"
              : "border-rose-500 text-rose-700 dark:text-rose-300"
          }`}
        >
          {active.httpStatus}
        </Badge>
      </div>

      {/* Scenario Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
        {(Object.keys(scenarios) as DefenseTest[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setTestCase(key)}
            className={`p-2.5 rounded-xl border text-left text-xs font-semibold cursor-pointer transition-all ${
              testCase === key
                ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                : "bg-zinc-50 dark:bg-zinc-800/70 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-indigo-400"
            }`}
          >
            {scenarios[key].label}
          </button>
        ))}
      </div>

      {/* Inspection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-5 rounded-xl bg-zinc-950 text-zinc-100 p-4 font-mono text-[11px] space-y-2 border border-zinc-800">
          <div className="text-[10px] text-zinc-400 border-b border-zinc-800 pb-1.5">Alur Pengecekan Keamanan</div>
          <div>1. Format &amp; Buffer: <span className="text-cyan-300">{active.sigHeader}</span></div>
          <div>
            2. Regex / Length Guard:{" "}
            <span className={active.useLengthGuard ? "text-emerald-400" : "text-rose-400 font-bold"}>
              {active.useLengthGuard ? "AKTIF (/^\\d+$/ & /^[0-9a-f]{64}$/i)" : "DIMATIKAN ❌"}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>3. Umur Timestamp:</span>
            <span className={active.tsAgeSeconds > 300 ? "text-rose-400 font-bold" : "text-emerald-400"}>
              {active.tsAgeSeconds}s (Batas max 300s)
            </span>
          </div>
        </div>

        <div
          className={`md:col-span-7 p-4 rounded-xl border space-y-2.5 ${
            active.outcomeColor === "emerald"
              ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
              : active.outcomeColor === "amber"
              ? "bg-amber-50/70 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800"
              : "bg-rose-50/70 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800"
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold">
            {active.outcomeColor === "emerald" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : active.outcomeColor === "amber" ? (
              <Lock className="w-4 h-4 text-amber-600" />
            ) : (
              <AlertOctagon className="w-4 h-4 text-rose-600" />
            )}
            <span>Hasil Eksekusi: {active.httpStatus}</span>
          </div>
          <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">{active.detail}</p>
          <div className="text-[11px] font-mono bg-white/80 dark:bg-zinc-900/70 p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400">
            💡 {active.timingCompareNote}
          </div>
        </div>
      </div>
    </div>
  );
}
