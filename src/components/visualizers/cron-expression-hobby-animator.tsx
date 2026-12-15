"use client";

import { useState } from "react";
import { CalendarClock, CheckCircle2, XCircle, Globe, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface CronPreset {
  id: string;
  label: string;
  expression: string;
  meaningUtc: string;
  meaningWib: string;
  hobbyAllowed: boolean;
  reason: string;
}

const PRESETS: CronPreset[] = [
  {
    id: "midnight-wib",
    label: "Tengah Malam WIB",
    expression: "0 17 * * *",
    meaningUtc: "Setiap hari pukul 17:00 UTC",
    meaningWib: "Setiap hari pukul 00:00 WIB (UTC+7)",
    hobbyAllowed: true,
    reason: "Jalan 1x/hari (interval 24 jam) ➔ Diizinkan di Hobby & Pro.",
  },
  {
    id: "midnight-utc",
    label: "Tengah Malam UTC",
    expression: "0 0 * * *",
    meaningUtc: "Setiap hari pukul 00:00 UTC",
    meaningWib: "Setiap hari pukul 07:00 WIB (UTC+7)",
    hobbyAllowed: true,
    reason: "Jalan 1x/hari (interval 24 jam) ➔ Diizinkan di Hobby & Pro.",
  },
  {
    id: "weekly-monday",
    label: "Mingguan Senin",
    expression: "0 1 * * 1",
    meaningUtc: "Tiap Senin pukul 01:00 UTC",
    meaningWib: "Tiap Senin pukul 08:00 WIB (UTC+7)",
    hobbyAllowed: true,
    reason: "Jalan 1x/minggu (kurang dari 1x/hari) ➔ Diizinkan di Hobby & Pro.",
  },
  {
    id: "every-5-min",
    label: "Tiap 5 Menit",
    expression: "*/5 * * * *",
    meaningUtc: "Setiap 5 menit sekali (288x/hari)",
    meaningWib: "Setiap 5 menit sekali sepanjang hari WIB",
    hobbyAllowed: false,
    reason: "DITOLAK di Vercel Hobby! Build gagal dengan pesan: Hobby accounts are limited to daily cron jobs.",
  },
  {
    id: "every-hour",
    label: "Tiap Jam",
    expression: "0 * * * *",
    meaningUtc: "Setiap jam pada menit :00 (24x/hari)",
    meaningWib: "Setiap 1 jam sekali di WIB",
    hobbyAllowed: false,
    reason: "DITOLAK di Vercel Hobby! Terpicu >1x dalam sehari (wajib Upgrade Pro).",
  },
];

export function CronExpressionHobbyAnimator() {
  const [selectedId, setSelectedId] = useState<string>("midnight-wib");
  const [plan, setPlan] = useState<"hobby" | "pro">("hobby");

  const active = PRESETS.find((p) => p.id === selectedId) || PRESETS[0];
  const fields = active.expression.split(" ");
  const fieldLabels = ["Menit (0-59)", "Jam UTC (0-23)", "Tgl (1-31)", "Bulan (1-12)", "Hari (0-6)"];
  const isValidOnPlan = plan === "pro" || active.hobbyAllowed;

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <CalendarClock className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base">
              Kalkulator 5-Field Cron, Konversi UTC ➔ WIB &amp; Batas Vercel Hobby
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Vercel selalu mengevaluasi cron dalam zona waktu <strong>UTC</strong> dan membatasi akun gratis (Hobby) maksimal <strong>1x/hari</strong> per cron job.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 p-0.5 text-xs shrink-0">
          <button
            type="button"
            onClick={() => setPlan("hobby")}
            className={`px-3 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              plan === "hobby" ? "bg-indigo-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            Hobby (Gratis)
          </button>
          <button
            type="button"
            onClick={() => setPlan("pro")}
            className={`px-3 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              plan === "pro" ? "bg-indigo-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            Pro Plan
          </button>
        </div>
      </div>

      {/* Preset Selector */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => setSelectedId(preset.id)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 ${
              selectedId === preset.id
                ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                : "bg-zinc-50 dark:bg-zinc-800/70 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-indigo-400"
            }`}
          >
            <span className="font-mono">{preset.expression}</span>
            <span className="opacity-80">({preset.label})</span>
          </button>
        ))}
      </div>

      {/* 5-Field Anatomy */}
      <div className="grid grid-cols-5 gap-2 sm:gap-3">
        {fields.map((val, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-xl border text-center space-y-1 ${
              idx === 1
                ? "bg-amber-50/80 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800"
                : "bg-zinc-50 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <div className="font-mono text-lg sm:text-xl font-black text-indigo-600 dark:text-indigo-400">
              {val}
            </div>
            <div className="text-[10px] font-semibold text-zinc-600 dark:text-zinc-400">
              {fieldLabels[idx]}
            </div>
          </div>
        ))}
      </div>

      {/* Timezone & Plan Validation Result */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-700 dark:text-zinc-300">
            <Globe className="w-3.5 h-3.5 text-cyan-500" />
            <span>Konversi Waktu Eksekusi</span>
          </div>
          <div className="text-xs space-y-1">
            <div className="flex justify-between gap-2">
              <span className="text-zinc-500">Waktu Vercel (UTC):</span>
              <span className="font-mono font-bold">{active.meaningUtc}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-zinc-500">Waktu Indonesia (WIB):</span>
              <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{active.meaningWib}</span>
            </div>
          </div>
          {plan === "hobby" && active.hobbyAllowed && (
            <div className="text-[11px] text-amber-700 dark:text-amber-300 flex items-start gap-1.5 pt-1 border-t border-zinc-200 dark:border-zinc-800">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>
                Akun Hobby memiliki toleransi jendela antrean hingga <strong>±59 menit</strong> (mis. 00:00 bisa dieksekusi di rentang 00:00–00:59).
              </span>
            </div>
          )}
        </div>

        <div
          className={`p-4 rounded-xl border space-y-2 ${
            isValidOnPlan
              ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
              : "bg-rose-50/80 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold flex items-center gap-1.5">
              {isValidOnPlan ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-600" />
              )}
              <span>Hasil Validasi Deploy Vercel ({plan === "hobby" ? "Hobby" : "Pro"})</span>
            </span>
            <Badge
              variant="outline"
              className={`font-mono text-[10px] ${
                isValidOnPlan ? "border-emerald-500 text-emerald-700 dark:text-emerald-300" : "border-rose-500 text-rose-700 dark:text-rose-300"
              }`}
            >
              {isValidOnPlan ? "BUILD PASSED" : "BUILD REJECTED"}
            </Badge>
          </div>
          <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
            {plan === "pro"
              ? "Pada paket Pro, seluruh ekspresi per menit (*/5) hingga per hari diizinkan dengan eksekusi presisi tinggi."
              : active.reason}
          </p>
        </div>
      </div>
    </div>
  );
}
