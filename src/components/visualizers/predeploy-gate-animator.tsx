'use client';

import React, { useState } from 'react';
import { ShieldCheck, Terminal, XCircle, CheckCircle2, Wrench } from 'lucide-react';

type BugPreset = 'clean' | 'ts-error' | 'eslint-hook' | 'suspense-build';

export function PredeployGateAnimator() {
  const [preset, setPreset] = useState<BugPreset>('suspense-build');

  const scenarios: Record<
    BugPreset,
    {
      label: string;
      tscPass: boolean;
      lintPass: boolean;
      buildPass: boolean;
      failingCommand: string;
      terminalLog: string;
      fixAction: string;
    }
  > = {
    clean: {
      label: 'Kode Bersih (Siap Push!)',
      tscPass: true,
      lintPass: true,
      buildPass: true,
      failingCommand: 'ALL 3 GATES PASSED',
      terminalLog:
        '✓ npx tsc --noEmit (0 errors)\n✓ npm run lint (ESLint 9 Flat Config: 0 errors, 0 warnings)\n✓ npm run build (Turbopack compiled cleanly -> .next/ ready)',
      fixAction: 'Aman menjalankan git push origin main — pipeline Vercel akan sukses hijau.',
    },
    'ts-error': {
      label: 'Bug 1: Tipe `params` Synchronous',
      tscPass: false,
      lintPass: true,
      buildPass: false,
      failingCommand: 'npx tsc --noEmit',
      terminalLog:
        'ERR! src/app/tasks/[id]/page.tsx(8,25): Property "id" does not exist on type "Promise<{ id: string }>". Did you forget to await params?',
      fixAction: 'Breaking Change Next.js 16: ubah menjadi `const { id } = await params;` di Server Component.',
    },
    'eslint-hook': {
      label: 'Bug 2: Use Client di page.tsx / Unused Var',
      tscPass: true,
      lintPass: false,
      buildPass: true,
      failingCommand: 'npm run lint (ESLint CLI — next lint dihapus di Next 16)',
      terminalLog:
        'ERR! src/app/tasks/error.tsx(4,10): "useState" is defined but never used (@typescript-eslint/no-unused-vars). Catatan: di Next.js 16 jalankan `npm run lint`, bukan `next lint`.',
      fixAction: 'Bersihkan import tidak terpakai dan pisahkan interaktivitas ke leaf Client Component.',
    },
    'suspense-build': {
      label: 'Bug 3: useSearchParams() Tanpa Suspense',
      tscPass: true,
      lintPass: true,
      buildPass: false,
      failingCommand: 'npm run build (Turbopack Prerender)',
      terminalLog:
        '⨯ useSearchParams() should be wrapped in a suspense boundary at page "/login". Error occurred prerendering page "/login". Export encountered an error on /login/page.',
      fixAction:
        'Lolos di dev mode, TAPI gagalkan Vercel build! Bungkus komponen form login pemakai useSearchParams() dengan <Suspense fallback={...}>.',
    },
  };

  const active = scenarios[preset];

  const gates = [
    { name: 'Gate 1: TypeScript Check', cmd: 'npx tsc --noEmit', pass: active.tscPass },
    { name: 'Gate 2: ESLint Flat Config', cmd: 'npm run lint', pass: active.lintPass },
    { name: 'Gate 3: Production Build', cmd: 'npm run build', pass: active.buildPass },
  ];

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <ShieldCheck className="w-3.5 h-3.5" />
            Local Pre-Deploy Quality Gate
          </span>
          <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
            Simulasi 3 Gerbang Verifikasi Lokal Sebelum Push ke Vercel
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {(Object.keys(scenarios) as BugPreset[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setPreset(key)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                preset === key
                  ? key === 'clean'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-rose-600 text-white'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {scenarios[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {gates.map((gate) => (
          <div
            key={gate.name}
            className={`p-3.5 rounded-xl border space-y-1.5 ${
              gate.pass
                ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-800'
                : 'bg-rose-50/80 dark:bg-rose-950/35 border-rose-400 dark:border-rose-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{gate.name}</span>
              {gate.pass ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              )}
            </div>
            <div className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400">{gate.cmd}</div>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-4 font-mono text-xs space-y-2">
        <div className="flex items-center justify-between text-zinc-400 border-b border-zinc-800 pb-2">
          <span className="flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            {active.failingCommand}
          </span>
          <span className={preset === 'clean' ? 'text-emerald-400' : 'text-rose-400'}>
            {preset === 'clean' ? 'VERCEL READY ✓' : 'DEPLOY BLOCKED ✗'}
          </span>
        </div>
        <pre
          className={`whitespace-pre-wrap text-[11px] leading-relaxed ${
            preset === 'clean' ? 'text-emerald-300' : 'text-rose-300'
          }`}
        >
          {active.terminalLog}
        </pre>
      </div>

      <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/70 flex items-start gap-2.5 text-xs text-indigo-900 dark:text-indigo-200">
        <Wrench className="w-4 h-4 shrink-0 mt-0.5 text-indigo-600 dark:text-indigo-400" />
        <div>
          <strong>Solusi &amp; Aksi Korektif:</strong> {active.fixAction}
        </div>
      </div>
    </div>
  );
}
