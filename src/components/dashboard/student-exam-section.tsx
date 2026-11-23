"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Sparkles,
  Trophy,
  Target,
  Rocket,
  ExternalLink,
  Globe,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  RotateCcw,
  FileText,
  Layers,
  ShieldCheck,
  Terminal,
  Palette,
  Check,
  BookOpen,
  Compass,
  ArrowRight,
  HeartHandshake,
  Clock,
  Info,
  Calendar,
  UserCheck,
  Quote,
  Lightbulb,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  StudentUtsEvaluation,
  StudentUasEvaluation,
  StudentSession,
} from "@/actions/student-auth";
import { getGradeBadgeStyle, getGradePredicate } from "@/lib/academic-grades";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

interface StudentExamSectionProps {
  uts: StudentUtsEvaluation;
  uas: StudentUasEvaluation;
  student: StudentSession;
  onRefresh?: () => void;
}

export function StudentExamSection({
  uts,
  uas,
  student,
  onRefresh,
}: StudentExamSectionProps) {
  const [activeTab, setActiveTab] = useState<"all" | "uts" | "uas">("all");

  const utsPredicate = getGradePredicate(uts.final_score);
  const uasPredicate = getGradePredicate(uas.final_score);

  const utsNeedsImprovement =
    uts.is_graded && (uts.status === "revision_required" || uts.final_score < 75);
  const uasNeedsImprovement =
    uas.is_graded && (uas.status === "revision_required" || uas.final_score < 75);

  const hasAnyNeedsImprovement = utsNeedsImprovement || uasNeedsImprovement;

  return (
    <div className="space-y-8 relative z-10">
      {/* Motivational Hero Banner for Exams */}
      <section className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-amber-500/10 via-purple-500/5 to-indigo-500/10 border border-amber-500/25 dark:border-amber-500/35 relative overflow-hidden space-y-6 shadow-xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs font-semibold tracking-wide uppercase">
              <Trophy className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              Pusat Evaluasi Proyek &amp; Capaian Ujian (UTS &amp; UAS)
            </div>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
              Karya Nyata Portofolio:{" "}
              <span className="bg-gradient-to-r from-amber-600 via-rose-500 to-indigo-600 dark:from-amber-400 dark:via-rose-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Milestone 1 &amp; Final Boss 🚀
              </span>
            </h2>
            <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
              Dalam filosofi <strong className="text-zinc-900 dark:text-white font-semibold">&quot;The Serverless Odyssey&quot;</strong>, penilaian ujian proyek bukanlah vonis akhir, melainkan <strong className="text-indigo-600 dark:text-indigo-400 font-semibold">kompas navigasi dan cermin kualitas arsitektur</strong>. Pelajari rincian rubrik, resapi catatan evaluasi dari Dosen, dan manfaatkan ruang perbaikan mandiri untuk terus mengasah kodemu hingga mencapai standar kesempurnaan industri!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 w-full sm:w-auto">
            <div className="p-3.5 rounded-2xl bg-white/90 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800 text-center space-y-1 shadow-xs">
              <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 dark:text-zinc-400">
                Status Evaluasi Mahasiswa
              </span>
              <div className="flex items-center justify-center gap-2">
                <span className="font-mono font-bold text-sm text-zinc-800 dark:text-zinc-200">
                  {uts.is_graded ? `UTS: ${uts.final_score} (${utsPredicate.grade})` : "UTS: Menunggu Penilaian"}
                </span>
                <span className="text-zinc-400">•</span>
                <span className="font-mono font-bold text-sm text-zinc-800 dark:text-zinc-200">
                  {uas.is_graded ? `UAS: ${uas.final_score} (${uasPredicate.grade})` : "UAS: Sedang Berjalan"}
                </span>
              </div>
            </div>

            {onRefresh && (
              <Button
                variant="outline"
                size="sm"
                onClick={onRefresh}
                className="w-full text-xs h-9 rounded-xl border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 gap-1.5 font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-zinc-500" />
                <span>Perbarui Data Nilai</span>
              </Button>
            )}
          </div>
        </div>

        {/* Milestone Timeline Progress Header */}
        <div className="pt-4 border-t border-amber-500/15 dark:border-amber-500/25 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Milestone 1 (Week 8) */}
          <div
            onClick={() => setActiveTab("uts")}
            className={`p-4 rounded-2xl border transition-all cursor-pointer ${
              activeTab === "uts" || activeTab === "all"
                ? "bg-white/90 dark:bg-zinc-900/85 border-amber-500/40 shadow-xs"
                : "bg-white/50 dark:bg-zinc-900/50 border-zinc-200/60 dark:border-zinc-800 opacity-70 hover:opacity-100"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                  Milestone 1 • Minggu 8
                </span>
                <h4 className="text-xs font-bold text-zinc-900 dark:text-white">
                  UTS: MVP Prototipe Aplikasi
                </h4>
              </div>
              <Badge
                className={
                  uts.is_graded
                    ? uts.status === "revision_required"
                      ? "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30 text-[10px]"
                      : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 text-[10px]"
                    : "bg-zinc-500/15 text-zinc-600 dark:text-zinc-400 border-zinc-500/30 text-[10px]"
                }
              >
                {uts.is_graded
                  ? uts.status === "revision_required"
                    ? "Perlu Perbaikan"
                    : "Tuntas Dinilai"
                  : "Menunggu / Draft"}
              </Badge>
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
              Demonstrasi MVP dengan Auth terintegrasi, database relasional Supabase, Server Actions, dan alur prompt AI.
            </p>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-[11px] font-medium text-zinc-500">Nilai Akhir:</span>
              <span className="font-mono font-black text-amber-600 dark:text-amber-400 text-sm">
                {uts.is_graded ? `${uts.final_score} / 100 (${utsPredicate.grade})` : "Belum Dinilai"}
              </span>
            </div>
          </div>

          {/* Milestone 2 (Week 16) */}
          <div
            onClick={() => setActiveTab("uas")}
            className={`p-4 rounded-2xl border transition-all cursor-pointer ${
              activeTab === "uas" || activeTab === "all"
                ? "bg-white/90 dark:bg-zinc-900/85 border-indigo-500/40 shadow-xs"
                : "bg-white/50 dark:bg-zinc-900/50 border-zinc-200/60 dark:border-zinc-800 opacity-70 hover:opacity-100"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30">
                  Milestone 2 • Minggu 16
                </span>
                <h4 className="text-xs font-bold text-zinc-900 dark:text-white">
                  UAS: Final Production Live Demo
                </h4>
              </div>
              <Badge
                className={
                  uas.is_graded
                    ? uas.status === "revision_required"
                      ? "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30 text-[10px]"
                      : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 text-[10px]"
                    : "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30 text-[10px]"
                }
              >
                {uas.is_graded
                  ? uas.status === "revision_required"
                    ? "Perlu Perbaikan"
                    : "Tuntas Dinilai"
                  : "Menjelang Sidang"}
              </Badge>
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
              Peluncuran publik di Vercel, pembuktian keamanan RLS &amp; RBAC, Drag &amp; Drop / Realtime, dan rilis tag v1.0.0.
            </p>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-[11px] font-medium text-zinc-500">Nilai Akhir:</span>
              <span className="font-mono font-black text-indigo-600 dark:text-indigo-400 text-sm">
                {uas.is_graded ? `${uas.final_score} / 100 (${uasPredicate.grade})` : "Belum Dinilai"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Global Motivational Growth Banner (Muncul jika ada nilai perlu perbaikan) */}
      {hasAnyNeedsImprovement && (
        <section className="p-5 md:p-6 rounded-3xl bg-rose-50 dark:bg-rose-950/30 border-2 border-rose-300 dark:border-rose-900/60 space-y-4 shadow-sm animate-in fade-in duration-500">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 border border-rose-500/25">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm md:text-base font-bold text-rose-900 dark:text-rose-200">
                  Semangat Terus! Ruang Perbaikan Nilai (Remedial &amp; Refactoring) Terbuka Lebar 🧭
                </h3>
                <Badge className="bg-rose-500/20 text-rose-800 dark:text-rose-300 border-rose-500/40 text-[10px] font-mono">
                  Kesempatan Upgrade Nilai
                </Badge>
              </div>
              <p className="text-xs text-rose-800 dark:text-rose-300/90 leading-relaxed">
                Di dunia engineering nyata, sebuah software tidak langsung sempurna pada rilis pertama. Memperbaiki kode (*refactoring*), menutup celah keamanan RLS, dan mempercantik antarmuka adalah proses yang membentuk Anda menjadi seorang <strong>Senior Cloud Architect</strong>. Dosen Pengampu membuka kesempatan bagi Anda untuk memperbaiki proyek dan mengajukan penilaian ulang!
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/90 dark:bg-zinc-900/90 border border-rose-200 dark:border-rose-900/50 space-y-2.5">
            <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              Langkah Konkret Melakukan Perbaikan Proyek:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5 text-[11px] text-zinc-600 dark:text-zinc-400">
              <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-1">
                <span className="font-bold text-zinc-800 dark:text-zinc-200">1. Analisis Catatan</span>
                <p>Cermati masukan evaluasi dosen di bawah untuk poin-poin yang mendapat nilai di bawah target.</p>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-1">
                <span className="font-bold text-zinc-800 dark:text-zinc-200">2. Buat Git Branch</span>
                <p>Jalankan <code>git checkout -b fix/uts-revision</code> untuk merapikan kode dan fitur yang kurang.</p>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-1">
                <span className="font-bold text-zinc-800 dark:text-zinc-200">3. Push &amp; Deploy</span>
                <p>Push commit perbaikan ke GitHub dan pastikan Live Demo ter-deploy sempurna tanpa error.</p>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-1">
                <span className="font-bold text-zinc-800 dark:text-zinc-200">4. Konfirmasi Dosen</span>
                <p>Laporkan perbaikan kepada Dosen Pengampu (Bpk. Hadiq) di sesi kelas atau laboratorium.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filter Tabs Button */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-zinc-200/60 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-800">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "all"
                ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-xs"
                : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
            }`}
          >
            Semua Evaluasi (2)
          </button>
          <button
            onClick={() => setActiveTab("uts")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "uts"
                ? "bg-amber-600 text-white shadow-xs"
                : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
            }`}
          >
            UTS (Milestone 1)
          </button>
          <button
            onClick={() => setActiveTab("uas")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "uas"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
            }`}
          >
            UAS (Milestone 2)
          </button>
        </div>

        <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono flex items-center gap-2">
          <span>Identitas: {student.fullName} ({student.nim})</span>
          <span>•</span>
          <span>{student.classGroup}</span>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 1. KARTU EVALUASI PROYEK UTS (MILESTONE 1 - MINGGU 8)     */}
      {/* ======================================================== */}
      {(activeTab === "all" || activeTab === "uts") && (
        <Card className="border border-amber-500/30 dark:border-amber-500/30 bg-white dark:bg-zinc-900/90 rounded-3xl overflow-hidden shadow-xs space-y-0">
          <CardHeader className="p-6 md:p-8 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border-b border-amber-500/20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-500/40 text-xs font-bold">
                    Milestone 1 • Minggu 8
                  </Badge>
                  <Badge
                    className={
                      uts.is_graded
                        ? uts.status === "revision_required"
                          ? "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30 text-xs font-bold"
                          : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 text-xs font-bold"
                        : "bg-zinc-500/15 text-zinc-600 dark:text-zinc-400 border-zinc-500/30 text-xs"
                    }
                  >
                    {uts.is_graded
                      ? uts.status === "revision_required"
                        ? "⚠️ Status: Perlu Revisi / Perbaikan"
                        : "✅ Status: Dinilai Resmi (Graded)"
                      : "⏳ Status: Belum Dinilai / Sedang Berjalan"}
                  </Badge>
                </div>
                <CardTitle className="text-xl md:text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2.5">
                  <Award className="w-6 h-6 text-amber-500 shrink-0" />
                  <span>UTS: Demonstrasi Prototipe MVP Serverless</span>
                </CardTitle>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {uts.project_title ? (
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                      Judul Proyek: &quot;{uts.project_title}&quot;
                    </span>
                  ) : (
                    "Evaluasi prototipe MVP aplikasi web Serverless dengan Auth dan Database relasional."
                  )}
                </p>
              </div>

              {/* Big Score Box */}
              <div className="flex items-center gap-4 self-start md:self-auto bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/30 rounded-2xl p-4 px-6 text-right shrink-0">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-amber-700 dark:text-amber-400 block">
                    Nilai Tertimbang UTS
                  </span>
                  <div className="flex items-baseline justify-end gap-1.5 mt-0.5">
                    <span className="text-4xl font-black font-mono text-amber-600 dark:text-amber-400">
                      {uts.is_graded ? uts.final_score : "—"}
                    </span>
                    <span className="text-xs font-semibold text-zinc-500">/ 100</span>
                  </div>
                  {uts.is_graded && (
                    <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300 font-sans block mt-1">
                      Grade {utsPredicate.grade} • {utsPredicate.label.split("(")[1]?.replace(")", "") || ""}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Links Section (GitHub & Demo) */}
            {(uts.github_url || uts.demo_url) && (
              <div className="flex flex-wrap items-center gap-2.5 pt-4 mt-4 border-t border-amber-500/15">
                <span className="text-xs text-zinc-500 font-medium">Tautan Proyek:</span>
                {uts.github_url && (
                  <a
                    href={uts.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-zinc-900 text-white dark:bg-zinc-800 hover:bg-zinc-800 dark:hover:bg-zinc-700 transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>Repository GitHub</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                )}
                {uts.demo_url && (
                  <a
                    href={uts.demo_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Live Demo Website</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                )}
              </div>
            )}
          </CardHeader>

          <CardContent className="p-6 md:p-8 space-y-6">
            {/* 5 RPS UTS Criteria Breakdown */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-amber-500" />
                  Rincian 5 Kriteria Penilaian Berbobot Resmi RPS UTS
                </h4>
                <span className="text-[11px] text-zinc-400 font-mono">Total Bobot: 100%</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Pemahaman Konsep (25%) */}
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-500" />
                      1. Pemahaman Konsep &amp; Teori
                    </span>
                    <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                      {uts.is_graded ? `${uts.score_concept} / 100` : "—"} (Bobot 25%)
                    </span>
                  </div>
                  <Progress
                    value={uts.is_graded ? uts.score_concept : 0}
                    className="h-2 bg-zinc-200 dark:bg-zinc-700"
                  />
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Penguasaan arsitektur Serverless, siklus Server Components (RSC) vs Client Components, dan integrasi backend Supabase.
                  </p>
                </div>

                {/* 2. Kesesuaian Arsitektur (25%) */}
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-indigo-500" />
                      2. Kesesuaian Arsitektur Sistem
                    </span>
                    <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                      {uts.is_graded ? `${uts.score_architecture} / 100` : "—"} (Bobot 25%)
                    </span>
                  </div>
                  <Progress
                    value={uts.is_graded ? uts.score_architecture : 0}
                    className="h-2 bg-zinc-200 dark:bg-zinc-700"
                  />
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Pemisahan Server Actions di <code>src/actions/</code>, validasi skema Zod ketat, dan keamanan kredensial tanpa kebocoran service key.
                  </p>
                </div>

                {/* 3. Konstruksi Prompt (20%) */}
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-purple-500" />
                      3. Konstruksi Prompt AI (C-R-E-T)
                    </span>
                    <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                      {uts.is_graded ? `${uts.score_prompt} / 100` : "—"} (Bobot 20%)
                    </span>
                  </div>
                  <Progress
                    value={uts.is_graded ? uts.score_prompt : 0}
                    className="h-2 bg-zinc-200 dark:bg-zinc-700"
                  />
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Penerapan formula Context, Role, Explicit Constraints, dan Target Output saat berinteraksi dengan AI Agent IDE.
                  </p>
                </div>

                {/* 4. Kesesuaian Alur & Fitur (20%) */}
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      4. Kesesuaian Alur &amp; Fungsionalitas Fitur
                    </span>
                    <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                      {uts.is_graded ? `${uts.score_features} / 100` : "—"} (Bobot 20%)
                    </span>
                  </div>
                  <Progress
                    value={uts.is_graded ? uts.score_features : 0}
                    className="h-2 bg-zinc-200 dark:bg-zinc-700"
                  />
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Alur CRUD database berjalan mulus, feedback interaktif (optimistic UI), dan ketiadaan bug kritis saat demo berjalan.
                  </p>
                </div>

                {/* 5. Estetika UI/UX (10%) */}
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2 md:col-span-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5 text-rose-500" />
                      5. Estetika UI/UX &amp; Responsivitas Tampilan
                    </span>
                    <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                      {uts.is_graded ? `${uts.score_ui_ux} / 100` : "—"} (Bobot 10%)
                    </span>
                  </div>
                  <Progress
                    value={uts.is_graded ? uts.score_ui_ux : 0}
                    className="h-2 bg-zinc-200 dark:bg-zinc-700"
                  />
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Penerapan token semantik Tailwind/Shadcn, Dark/Light Mode konsisten, glassmorphism, dan micro-interactions yang memukau.
                  </p>
                </div>
              </div>
            </div>

            {/* Feedback & Catatan Evaluasi Dosen */}
            <div className="p-5 rounded-2xl bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/25 space-y-3">
              <div className="flex items-center justify-between">
                <h5 className="text-xs font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <Quote className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Catatan Evaluasi &amp; Umpan Balik Dosen Pengampu</span>
                </h5>
                {uts.evaluated_at && (
                  <span className="text-[10px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(uts.evaluated_at).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                )}
              </div>

              {uts.feedback_notes && uts.feedback_notes.trim().length > 0 ? (
                <div className="p-4 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap font-sans">
                  {uts.feedback_notes}
                </div>
              ) : (
                <p className="text-xs text-zinc-500 dark:text-zinc-400 italic">
                  {uts.is_graded
                    ? "Evaluasi telah disahkan oleh Dosen. Tidak ada catatan perbaikan khusus."
                    : "Belum ada catatan evaluasi dari Dosen Pengampu untuk UTS Anda."}
                </p>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-amber-500/15 text-[11px] text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  Dosen Penguji: <strong>Hadiq, ST, M.Kom</strong>
                </span>
                <span>Standar RPS 8-Tier</span>
              </div>
            </div>

            {/* Motivational Footer for UTS */}
            {utsNeedsImprovement ? (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Ingin Memperbaiki Nilai UTS Menjadi Grade A?
                  </p>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                    Perbaiki kekurangan kode di branch <code>fix/uts-revision</code>, push ke GitHub, dan mintalah jadwal re-evaluasi kepada dosen pengampu.
                  </p>
                </div>
                <Link href="/modules/8?tab=lab">
                  <Button
                    size="sm"
                    className="bg-amber-600 hover:bg-amber-700 text-white text-xs rounded-xl shadow-xs shrink-0 cursor-pointer"
                  >
                    Pelajari Panduan M8 ➔
                  </Button>
                </Link>
              </div>
            ) : uts.is_graded && uts.final_score >= 85 ? (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    Capaian Luar Biasa! Prototipe Anda Telah Memenuhi Standar Industri 🌟
                  </p>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                    Pertahankan kedisiplinan arsitektur dan kualitas kode ini menuju pengerjaan Final Boss di Minggu 16 (UAS).
                  </p>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      )}

      {/* ======================================================== */}
      {/* 2. KARTU EVALUASI PROYEK UAS (MILESTONE 2 - MINGGU 16)    */}
      {/* ======================================================== */}
      {(activeTab === "all" || activeTab === "uas") && (
        <Card className="border border-indigo-500/30 dark:border-indigo-500/30 bg-white dark:bg-zinc-900/90 rounded-3xl overflow-hidden shadow-xs space-y-0">
          <CardHeader className="p-6 md:p-8 bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-transparent border-b border-indigo-500/20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-indigo-500/20 text-indigo-800 dark:text-indigo-300 border-indigo-500/40 text-xs font-bold">
                    Milestone 2 • Minggu 16 (Final Boss)
                  </Badge>
                  <Badge
                    className={
                      uas.is_graded
                        ? uas.status === "revision_required"
                          ? "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30 text-xs font-bold"
                          : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 text-xs font-bold"
                        : "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30 text-xs font-bold"
                    }
                  >
                    {uas.is_graded
                      ? uas.status === "revision_required"
                        ? "⚠️ Status: Perlu Revisi / Perbaikan"
                        : "✅ Status: Dinilai Resmi (Graded)"
                      : "🚀 Status: Menjelang Sidang Demo Akhir"}
                  </Badge>
                </div>
                <CardTitle className="text-xl md:text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2.5">
                  <Rocket className="w-6 h-6 text-indigo-500 shrink-0" />
                  <span>UAS: Final Production Live Demo &amp; Showcase</span>
                </CardTitle>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {uas.project_title ? (
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                      Judul Portofolio: &quot;{uas.project_title}&quot;
                    </span>
                  ) : (
                    "Peluncuran aplikasi skala produksi di domain Vercel publik dengan keamanan Row Level Security."
                  )}
                </p>
              </div>

              {/* Big Score Box */}
              <div className="flex items-center gap-4 self-start md:self-auto bg-indigo-500/10 dark:bg-indigo-500/15 border border-indigo-500/30 rounded-2xl p-4 px-6 text-right shrink-0">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-700 dark:text-indigo-400 block">
                    Nilai Tertimbang UAS
                  </span>
                  <div className="flex items-baseline justify-end gap-1.5 mt-0.5">
                    <span className="text-4xl font-black font-mono text-indigo-600 dark:text-indigo-400">
                      {uas.is_graded ? uas.final_score : "—"}
                    </span>
                    <span className="text-xs font-semibold text-zinc-500">/ 100</span>
                  </div>
                  {uas.is_graded ? (
                    <span className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300 font-sans block mt-1">
                      Grade {uasPredicate.grade} • {uasPredicate.label.split("(")[1]?.replace(")", "") || ""}
                    </span>
                  ) : (
                    <span className="text-[11px] text-zinc-400 font-sans block mt-1">
                      Bobot 45% Nilai Akhir
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Links Section (GitHub & Demo) */}
            {(uas.github_url || uas.demo_url) && (
              <div className="flex flex-wrap items-center gap-2.5 pt-4 mt-4 border-t border-indigo-500/15">
                <span className="text-xs text-zinc-500 font-medium">Tautan Portofolio UAS:</span>
                {uas.github_url && (
                  <a
                    href={uas.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-zinc-900 text-white dark:bg-zinc-800 hover:bg-zinc-800 dark:hover:bg-zinc-700 transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>Repository Produksi</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                )}
                {uas.demo_url && (
                  <a
                    href={uas.demo_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Domain Vercel Publik</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                )}
              </div>
            )}
          </CardHeader>

          <CardContent className="p-6 md:p-8 space-y-6">
            {/* 5 RPS UAS Criteria Breakdown */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-indigo-500" />
                  Rincian 5 Kriteria Penilaian Berbobot Resmi RPS UAS (Sidang Akhir)
                </h4>
                <span className="text-[11px] text-zinc-400 font-mono">Total Bobot: 100%</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Arsitektur & Kompleksitas (25%) */}
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-indigo-500" />
                      1. Arsitektur &amp; Kompleksitas Serverless
                    </span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {uas.is_graded ? `${uas.score_architecture} / 100` : "—"} (Bobot 25%)
                    </span>
                  </div>
                  <Progress
                    value={uas.is_graded ? uas.score_architecture : 0}
                    className="h-2 bg-zinc-200 dark:bg-zinc-700"
                  />
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Minimal 3 tabel relasional di Supabase, Server Actions modular, inferensi tipe Zod, dan 0 tipe <code>any</code>.
                  </p>
                </div>

                {/* 2. Keamanan Database & RLS (20%) */}
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      2. Keamanan Database &amp; RLS Defense-in-Depth
                    </span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {uas.is_graded ? `${uas.score_security_rls} / 100` : "—"} (Bobot 20%)
                    </span>
                  </div>
                  <Progress
                    value={uas.is_graded ? uas.score_security_rls : 0}
                    className="h-2 bg-zinc-200 dark:bg-zinc-700"
                  />
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Pragmatic RBAC (Admin vs Member), klausa USING &amp; WITH CHECK, proteksi anon key, dan penolakan bypass mutasi.
                  </p>
                </div>

                {/* 3. Fitur Interaktif, Realtime & Media (20%) */}
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
                      3. Fitur Interaktif, Realtime &amp; Media CDN
                    </span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {uas.is_graded ? `${uas.score_features_realtime} / 100` : "—"} (Bobot 20%)
                    </span>
                  </div>
                  <Progress
                    value={uas.is_graded ? uas.score_features_realtime : 0}
                    className="h-2 bg-zinc-200 dark:bg-zinc-700"
                  />
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Penerapan Drag &amp; Drop Kanban / Realtime broadcast Supabase / optimasi media gambar via Cloudinary CDN.
                  </p>
                </div>

                {/* 4. Estetika UI/UX (15%) */}
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5 text-rose-500" />
                      4. Estetika UI/UX &amp; Responsivitas Layar
                    </span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {uas.is_graded ? `${uas.score_ui_ux} / 100` : "—"} (Bobot 15%)
                    </span>
                  </div>
                  <Progress
                    value={uas.is_graded ? uas.score_ui_ux : 0}
                    className="h-2 bg-zinc-200 dark:bg-zinc-700"
                  />
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Standar visual modern: glassmorphism, elevasi bayangan adaptif, dark/light mode mulus, dan layout ramah seluler.
                  </p>
                </div>

                {/* 5. Deployment Vercel & Git Tag (20%) */}
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2 md:col-span-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-amber-500" />
                      5. Deployment Produksi Vercel &amp; Git Tag v1.0.0
                    </span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {uas.is_graded ? `${uas.score_deployment} / 100` : "—"} (Bobot 20%)
                    </span>
                  </div>
                  <Progress
                    value={uas.is_graded ? uas.score_deployment : 0}
                    className="h-2 bg-zinc-200 dark:bg-zinc-700"
                  />
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Aplikasi live aktif di Vercel, bebas dari console error di production build, dan memiliki tag rilis <code>v1.0.0-production</code>.
                  </p>
                </div>
              </div>
            </div>

            {/* Feedback & Catatan Evaluasi Dosen */}
            <div className="p-5 rounded-2xl bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/25 space-y-3">
              <div className="flex items-center justify-between">
                <h5 className="text-xs font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <Quote className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>Catatan Evaluasi Sidang Demo Akhir UAS</span>
                </h5>
                {uas.evaluated_at && (
                  <span className="text-[10px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(uas.evaluated_at).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                )}
              </div>

              {uas.feedback_notes && uas.feedback_notes.trim().length > 0 ? (
                <div className="p-4 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap font-sans">
                  {uas.feedback_notes}
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-white/60 dark:bg-zinc-900/60 border border-dashed border-zinc-300 dark:border-zinc-700 text-xs text-zinc-500 dark:text-zinc-400 space-y-1.5">
                  <p className="font-semibold text-zinc-700 dark:text-zinc-300">
                    💡 Panduan Menjelang Sidang Live Demo UAS:
                  </p>
                  <p className="leading-relaxed">
                    Siapkan repositori GitHub publik, domain Vercel aktif, dan skenario demonstrasi 5 menit yang menonjolkan keunikan aplikasi serta pembuktian pertahanan RLS. Nilai akan diinput oleh Dosen saat sesi sidang.
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-indigo-500/15 text-[11px] text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  Penguji Sidang: <strong>Hadiq, ST, M.Kom</strong>
                </span>
                <span>Portofolio Industri Skala Produksi</span>
              </div>
            </div>

            {/* Motivational Footer for UAS */}
            {uasNeedsImprovement ? (
              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-rose-500" />
                    Perbaiki Celah Sebelum Yudisium Kelulusan
                  </p>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                    Periksa kembali celah keamanan RLS dan console error, perbaiki di branch, dan ajukan verifikasi ulang.
                  </p>
                </div>
                <Link href="/modules/16?tab=lab">
                  <Button
                    size="sm"
                    className="bg-rose-600 hover:bg-rose-700 text-white text-xs rounded-xl shadow-xs shrink-0 cursor-pointer"
                  >
                    Panduan Live Demo M16 ➔
                  </Button>
                </Link>
              </div>
            ) : uas.is_graded && uas.final_score >= 85 ? (
              <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-indigo-800 dark:text-indigo-300">
                    Selamat! Anda Telah Resmi Menjadi Full-Stack Serverless Architect 🎓
                  </p>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                    Portofolio aplikasi Anda siap dipamerkan di CV, LinkedIn, dan di hadapan perekrut industri teknologi dunia.
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                    <Rocket className="w-4 h-4 text-indigo-500" />
                    Persiapkan Pitching Demo Portofolio Minggu 16
                  </p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    Gunakan template AI Prompt di Modul 16 untuk menyusun skenario demo 5 menit yang memukau.
                  </p>
                </div>
                <Link href="/modules/16">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs rounded-xl font-semibold border-indigo-500/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/10 shrink-0 cursor-pointer"
                  >
                    Buka Modul 16 ➔
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Standar Skala Akademik Resmi & Kebijakan Perbaikan Nilai */}
      <section className="p-5 md:p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                Kebijakan Penilaian Akademik &amp; Remedial Mandiri
              </h3>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Transparansi standar kelulusan resmi mata kuliah &quot;The Serverless Odyssey&quot;
              </p>
            </div>
          </div>
          <span className="text-xs font-mono text-zinc-500">
            Dosen Pengampu: Hadiq, ST, M.Kom
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center space-y-0.5">
            <span className="text-xs font-black text-amber-700 dark:text-amber-400 font-mono">Grade A</span>
            <p className="text-[10px] text-zinc-500">90 - 100</p>
            <span className="text-[9px] font-semibold text-amber-600 dark:text-amber-400 block">Istimewa</span>
          </div>
          <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-center space-y-0.5">
            <span className="text-xs font-black text-blue-700 dark:text-blue-400 font-mono">Grade AB</span>
            <p className="text-[10px] text-zinc-500">80 - 89</p>
            <span className="text-[9px] font-semibold text-blue-600 dark:text-blue-400 block">Sangat Baik</span>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-0.5">
            <span className="text-xs font-black text-emerald-700 dark:text-emerald-400 font-mono">Grade B</span>
            <p className="text-[10px] text-zinc-500">70 - 79</p>
            <span className="text-[9px] font-semibold text-emerald-600 dark:text-emerald-400 block">Baik</span>
          </div>
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-center space-y-0.5">
            <span className="text-xs font-black text-cyan-700 dark:text-cyan-400 font-mono">Grade BC</span>
            <p className="text-[10px] text-zinc-500">60 - 69</p>
            <span className="text-[9px] font-semibold text-cyan-600 dark:text-cyan-400 block">Cukup Baik</span>
          </div>
          <div className="p-2.5 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-center space-y-0.5">
            <span className="text-xs font-black text-yellow-700 dark:text-yellow-400 font-mono">Grade C</span>
            <p className="text-[10px] text-zinc-500">50 - 59</p>
            <span className="text-[9px] font-semibold text-yellow-600 dark:text-yellow-400 block">Batas Lulus</span>
          </div>
          <div className="p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/30 text-center space-y-0.5">
            <span className="text-xs font-black text-orange-700 dark:text-orange-400 font-mono">Grade CD</span>
            <p className="text-[10px] text-zinc-500">40 - 49</p>
            <span className="text-[9px] font-semibold text-orange-600 dark:text-orange-400 block">Perlu Revisi</span>
          </div>
          <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-center space-y-0.5">
            <span className="text-xs font-black text-rose-700 dark:text-rose-400 font-mono">Grade D</span>
            <p className="text-[10px] text-zinc-500">30 - 39</p>
            <span className="text-[9px] font-semibold text-rose-600 dark:text-rose-400 block">Tidak Lulus</span>
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-500/10 border border-zinc-500/30 text-center space-y-0.5">
            <span className="text-xs font-black text-zinc-700 dark:text-zinc-400 font-mono">Grade E</span>
            <p className="text-[10px] text-zinc-500">0 - 29</p>
            <span className="text-[9px] font-semibold text-zinc-500 block">Mengulang</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
          <p className="font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-indigo-500" />
            Filosofi Remedial &amp; Proteksi Capaian Tertinggi:
          </p>
          <p className="leading-relaxed text-[11px]">
            Setiap mahasiswa berhak mendapatkan nilai terbaik sesuai potensi aslinya. Jika nilai Anda saat ini berada di bawah target pribadi Anda, jangan pernah ragu untuk berkonsultasi dan menyempurnakan portofolio Anda. Sistem kami menerapkan prinsip <em>Growth Mindset</em> di mana usaha perbaikan yang gigih selalu dihargai.
          </p>
        </div>
      </section>
    </div>
  );
}
