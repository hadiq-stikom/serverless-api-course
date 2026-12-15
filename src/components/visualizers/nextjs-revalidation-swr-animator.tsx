'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Zap, Users, Database, Clock, CheckCircle2 } from 'lucide-react';

type RevalidationStrategy = 'revalidate-tag-max' | 'update-tag' | 'revalidate-path';

export function NextjsRevalidationSwrAnimator() {
  const [strategy, setStrategy] = useState<RevalidationStrategy>('revalidate-tag-max');
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);

  const configs: Record<
    RevalidationStrategy,
    {
      apiSignature: string;
      badge: string;
      where: string;
      events: { title: string; badge: string; detail: string; ms: string }[];
    }
  > = {
    'revalidate-tag-max': {
      apiSignature: "revalidateTag('tasks', 'max')",
      badge: 'Stale-While-Revalidate (SWR)',
      where: 'Server Actions & Route Handlers',
      events: [
        {
          title: 'Initial Cache State',
          badge: 'CACHE v1 (FRESH)',
          detail: "Data ber-tag 'tasks' tersimpan rapi di Data Cache Vercel.",
          ms: '14ms',
        },
        {
          title: 'Mutasi Data + revalidateTag("tasks", "max")',
          badge: 'MARKED STALE',
          detail:
            'Argumen ke-2 "max" wajib di Next.js 16 (single-arg deprecated!). Cache tidak langsung diblokir, cukup ditandai basi.',
          ms: '45ms',
        },
        {
          title: 'Pengunjung A Datang Setelah Mutasi',
          badge: 'STALE HIT + BG REFRESH',
          detail:
            'Pengunjung A menerima Cache v1 seketika (16ms, zero waiting!) sambil Next.js memicu regenerasi v2 secara asinkron di belakang layar.',
          ms: '16ms',
        },
        {
          title: 'Pengunjung B Datang Berikutnya',
          badge: 'CACHE v2 (FRESH)',
          detail: 'Regenerasi selesai! Pengunjung B dan jutaan trafik berikutnya menikmati data v2 yang segar dari cache.',
          ms: '14ms',
        },
      ],
    },
    'update-tag': {
      apiSignature: "updateTag('tasks')",
      badge: 'Immediate Read-Your-Own-Writes',
      where: 'Hanya di dalam Server Actions',
      events: [
        {
          title: 'Initial Cache State',
          badge: 'CACHE v1 (FRESH)',
          detail: "User sedang melihat daftar ber-tag 'tasks' versi v1 di browser.",
          ms: '14ms',
        },
        {
          title: 'Submit Form + updateTag("tasks")',
          badge: 'EXPIRED IMMEDIATELY',
          detail:
            'Setelah INSERT database di Server Action, updateTag("tasks") langsung menghanguskan cache v1 detik itu juga!',
          ms: '62ms',
        },
        {
          title: 'User Redirect & Melihat Halamannya Sendiri',
          badge: 'BLOCKING FRESH RENDER v2',
          detail:
            'Request langsung mengambil data terbaru v2 dari Postgres agar user melihat tugas yang baru saja ia buat (tanpa sempat melihat data lama!).',
          ms: '115ms',
        },
        {
          title: 'Pengunjung Berikutnya',
          badge: 'CACHE v2 (FRESH)',
          detail: 'Cache v2 kini tersimpan dan langsung melayani request berikutnya dengan cepat.',
          ms: '14ms',
        },
      ],
    },
    'revalidate-path': {
      apiSignature: "revalidatePath('/tasks')",
      badge: 'Path-Scoped Invalidation',
      where: 'Server Actions & Route Handlers',
      events: [
        {
          title: 'Initial Cache State',
          badge: 'MULTI-PAGE CACHE',
          detail: 'Rute /tasks dan /dashboard sama-sama menyimpan cache terpisah.',
          ms: '14ms',
        },
        {
          title: "Eksekusi revalidatePath('/tasks')",
          badge: 'PATH PURGED',
          detail:
            'Seluruh cache data dan Full Route Cache pada URL /tasks dibuang, namun rute lain (misal /dashboard) tidak ikut tersentuh.',
          ms: '40ms',
        },
        {
          title: 'Kunjungan Pertama ke /tasks',
          badge: 'RECOMPUTE ROUTE',
          detail: 'Next.js merender ulang segmen /tasks di server dan menyimpan snapshot v2.',
          ms: '125ms',
        },
        {
          title: 'Kunjungan Berikutnya ke /tasks',
          badge: 'CACHE v2 (FRESH)',
          detail: 'Rute /tasks kembali menyajikan payload v2 yang baru dengan performa penuh.',
          ms: '15ms',
        },
      ],
    },
  };

  const active = configs[strategy];
  const currentEvent = active.events[step];

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800">
            <RefreshCw className="w-3.5 h-3.5" />
            Next.js 16 On-Demand Revalidation
          </span>
          <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
            Simulasi SWR revalidateTag(tag, &apos;max&apos;) vs updateTag(tag) vs revalidatePath
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'revalidate-tag-max', label: "revalidateTag(..., 'max')" },
              { id: 'update-tag', label: 'updateTag(...) (Next 16)' },
              { id: 'revalidate-path', label: 'revalidatePath(...)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setStrategy(item.id);
                setStep(0);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                strategy === item.id
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* API Summary Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-zinc-950 border border-zinc-800 px-4 py-2.5 text-xs font-mono">
        <span className="text-cyan-300 font-bold">{active.apiSignature}</span>
        <div className="flex items-center gap-3 text-zinc-400">
          <span>Model: {active.badge}</span>
          <span className="hidden sm:inline">•</span>
          <span>Scope: {active.where}</span>
        </div>
      </div>

      {/* 4-Step Timeline Buttons */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {active.events.map((ev, idx) => {
          const isCurrent = step === idx;
          return (
            <button
              key={ev.title}
              type="button"
              onClick={() => setStep(idx as 0 | 1 | 2 | 3)}
              className={`text-left p-3 rounded-xl border transition-all cursor-pointer space-y-1 ${
                isCurrent
                  ? 'bg-indigo-50/90 dark:bg-indigo-950/50 border-indigo-500 ring-2 ring-indigo-500/20'
                  : 'bg-zinc-50 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="font-bold text-indigo-600 dark:text-indigo-400">STEP {idx + 1}</span>
                <span className="text-zinc-500">{ev.ms}</span>
              </div>
              <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 leading-tight">{ev.title}</div>
              <div className="inline-block text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-200/70 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                {ev.badge}
              </div>
            </button>
          );
        })}
      </div>

      {/* Event Detail Card */}
      <motion.div
        key={`${strategy}-${step}`}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-zinc-900 dark:text-zinc-100">
            {step === 2 ? (
              <Users className="w-4 h-4 text-indigo-500" />
            ) : step === 1 ? (
              <Database className="w-4 h-4 text-amber-500" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            )}
            <span>{currentEvent.title}</span>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{currentEvent.detail}</p>
        </div>

        <div className="shrink-0 flex items-center gap-3 bg-white dark:bg-zinc-900 px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800">
          <Clock className="w-4 h-4 text-cyan-500" />
          <div>
            <div className="text-[10px] uppercase tracking-wider text-zinc-500">Response</div>
            <div className="text-sm font-mono font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              {currentEvent.ms}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
