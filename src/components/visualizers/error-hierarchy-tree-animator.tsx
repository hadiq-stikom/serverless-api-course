'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, FileWarning, FileQuestion, ShieldCheck, ArrowUp } from 'lucide-react';

type CrashOrigin = 'tasks-page' | 'tasks-not-found' | 'nested-layout' | 'root-layout';

export function ErrorHierarchyTreeAnimator() {
  const [origin, setOrigin] = useState<CrashOrigin>('tasks-page');

  const scenarios: Record<
    CrashOrigin,
    {
      label: string;
      catcherFile: string;
      statusCode: string;
      pathTrace: string[];
      explanation: string;
    }
  > = {
    'tasks-page': {
      label: 'Crash di /tasks/page.tsx',
      catcherFile: 'src/app/tasks/error.tsx',
      statusCode: 'Handled 200 Fallback UI',
      pathTrace: ['page.tsx (throw Error)', '➔ not-found', '➔ loading', '➔ /tasks/error.tsx (TERTANGKAP!)'],
      explanation:
        'error.tsx di segmen /tasks membungkus page.tsx dan loading.tsx. Navbar di root layout.tsx tetap utuh sementara area /tasks menampilkan fallback UI + retry().',
    },
    'tasks-not-found': {
      label: 'Panggil notFound() di /tasks/[id]',
      catcherFile: 'src/app/tasks/not-found.tsx (atau root not-found.tsx)',
      statusCode: 'HTTP 404 Not Found',
      pathTrace: ['tasks/[id]/page.tsx (notFound())', '➔ dilewati error.tsx!', '➔ not-found.tsx (TERTANGKAP!)'],
      explanation:
        'Next.js menandai error internal notFound() dengan isNextRouterError(), sehingga sengaja TIDAK ditangkap oleh error.tsx melainkan diteruskan langsung ke not-found.tsx.',
    },
    'nested-layout': {
      label: 'Crash di /tasks/layout.tsx',
      catcherFile: 'src/app/error.tsx (Parent Segment Boundary!)',
      statusCode: 'Bubbled to Parent Boundary',
      pathTrace: [
        'tasks/layout.tsx (Crash!)',
        '✗ dilewati tasks/error.tsx (karena sejajar!)',
        '➔ Naik ke src/app/error.tsx (TERTANGKAP!)',
      ],
      explanation:
        'Peringatan Arsitektur: error.tsx berada DI DALAM layout.tsx segmen yang sama, sehingga TIDAK bisa menangkap crash di layout sejajarnya. Error memantul naik (bubble up) ke error.tsx induk!',
    },
    'root-layout': {
      label: 'Crash Fatal di Root src/app/layout.tsx',
      catcherFile: 'src/app/global-error.tsx (Wajib <html> & <body>)',
      statusCode: 'Last-Resort Root Recovery',
      pathTrace: [
        'root layout.tsx (Crash!)',
        '✗ dilewati src/app/error.tsx',
        '➔ src/app/global-error.tsx (PENYELAMAT TERAKHIR!)',
      ],
      explanation:
        'Ketika root layout.tsx gagal, dokumen HTML utama ikut hancur. Hanya src/app/global-error.tsx yang aktif dan menggantikan <html> & <body> sepenuhnya (tanpa CSS global kecuali diimpor ulang).',
    },
  };

  const current = scenarios[origin];

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            <Layers className="w-3.5 h-3.5" />
            App Router Component Hierarchy
          </span>
          <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
            Hierarki Error Bubbling: not-found.tsx, error.tsx &amp; global-error.tsx
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {(Object.keys(scenarios) as CrashOrigin[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setOrigin(key)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                origin === key
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {scenarios[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Nested Tree Layers */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-center">
        <div className="lg:col-span-3 space-y-2">
          {[
            {
              file: 'src/app/global-error.tsx',
              role: 'Membungkus Root Layout (wajib tag <html><body>)',
              active: origin === 'root-layout',
              color: 'rose',
            },
            {
              file: 'src/app/layout.tsx & src/app/error.tsx',
              role: 'Root Shell + Penangkap Crash Nested Layout',
              active: origin === 'nested-layout',
              color: 'amber',
            },
            {
              file: 'src/app/tasks/layout.tsx',
              role: 'Sub-layout segmen /tasks (di luar tasks/error.tsx)',
              active: false,
              color: 'zinc',
            },
            {
              file: 'src/app/tasks/error.tsx',
              role: 'React Error Boundary segmen /tasks',
              active: origin === 'tasks-page',
              color: 'indigo',
            },
            {
              file: 'src/app/tasks/not-found.tsx',
              role: 'Penangkap khusus notFound() -> HTTP 404',
              active: origin === 'tasks-not-found',
              color: 'cyan',
            },
          ].map((node) => (
            <motion.div
              key={node.file}
              animate={{ x: node.active ? 6 : 0 }}
              className={`p-3 rounded-xl border flex items-center justify-between text-xs transition-all ${
                node.active
                  ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-500 ring-2 ring-indigo-500/20'
                  : 'bg-zinc-50 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800 opacity-75'
              }`}
            >
              <div>
                <div className="font-mono font-bold text-zinc-900 dark:text-zinc-100">{node.file}</div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{node.role}</div>
              </div>
              {node.active && (
                <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-600 text-white">
                  <ShieldCheck className="w-3 h-3" />
                  PENANGKAP AKTIF
                </span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Trace Panel */}
        <div className="lg:col-span-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100">
              {origin === 'tasks-not-found' ? (
                <FileQuestion className="w-4 h-4 text-cyan-500" />
              ) : (
                <FileWarning className="w-4 h-4 text-rose-500" />
              )}
              Jalur Bubbling Exception
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
              {current.statusCode}
            </span>
          </div>

          <div className="space-y-1.5 font-mono text-[11px]">
            {current.pathTrace.map((line) => (
              <div
                key={line}
                className="flex items-center gap-1.5 p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200"
              >
                <ArrowUp className="w-3 h-3 text-indigo-500 shrink-0" />
                <span>{line}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">{current.explanation}</p>
        </div>
      </div>
    </div>
  );
}
