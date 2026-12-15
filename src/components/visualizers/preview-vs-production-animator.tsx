'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GitPullRequest,
  GitBranch,
  ExternalLink,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Bot,
  Shield,
} from 'lucide-react';

type ReleaseState = 'v1.2-prod' | 'pr-preview' | 'v1.4-buggy' | 'rolled-back';

export function PreviewVsProductionAnimator() {
  const [releaseState, setReleaseState] = useState<ReleaseState>('pr-preview');

  const isPrOpen = releaseState === 'pr-preview';
  const isBuggyProd = releaseState === 'v1.4-buggy';
  const isRolledBack = releaseState === 'rolled-back';

  const activeProdVersion =
    isBuggyProd ? 'v1.4 (Bug RLS!)' : isRolledBack ? 'v1.2 (Instant Rollback)' : 'v1.2 (Stabil)';

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800">
            <GitPullRequest className="w-3.5 h-3.5" />
            Branch Isolation &amp; Rollback
          </span>
          <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
            Preview Deployments per Pull Request vs Production Main Branch
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setReleaseState('pr-preview')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              isPrOpen
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            1. Buka PR Branch Fitur
          </button>
          <button
            type="button"
            onClick={() => setReleaseState('v1.4-buggy')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              isBuggyProd
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            2. Simulasi Merge Bug ke Main
          </button>
          <button
            type="button"
            onClick={() => setReleaseState('rolled-back')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              isRolledBack
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            3. Instant Rollback (1-Klik)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Git Branch & Vercel Bot PR Comment */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            <span className="flex items-center gap-1.5">
              <GitBranch className="w-4 h-4 text-indigo-500" />
              GitHub Repository Branches
            </span>
            <span className="font-mono text-[11px] text-zinc-500">PR #42</span>
          </div>

          <div className="space-y-2.5">
            {/* Production Main */}
            <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <div className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-100">
                  branch: main (Production)
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  URL: https://taskflow-app.vercel.app
                </div>
              </div>
              <span
                className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                  isBuggyProd
                    ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                    : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {activeProdVersion}
              </span>
            </div>

            {/* Feature Preview Branch */}
            <motion.div
              animate={{ scale: isPrOpen ? 1.01 : 0.99, opacity: isPrOpen ? 1 : 0.7 }}
              className="p-3 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/80 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300">
                  feature/kanban-filter
                </span>
                <span className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200 text-[10px] font-bold">
                  PREVIEW ISOLATED
                </span>
              </div>
              <div className="p-2.5 rounded bg-white dark:bg-zinc-900 border border-indigo-200/70 dark:border-indigo-800/50 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-zinc-800 dark:text-zinc-200">
                  <Bot className="w-3.5 h-3.5 text-indigo-500" />
                  vercel[bot] commented on PR #42:
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-cyan-700 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/40 px-2 py-1 rounded">
                  <span className="truncate">
                    https://taskflow-git-feature-kanban-hadiq.vercel.app
                  </span>
                  <ExternalLink className="w-3 h-3 shrink-0 ml-1" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right: Immutable Deployment History & Rollback Control */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-emerald-500" />
              Immutable Vercel Deployment Registry
            </span>
            <span className="text-[11px] font-mono text-zinc-500">Zero Re-build Rollback</span>
          </div>

          <div className="space-y-2">
            <div
              className={`p-3 rounded-lg border flex items-center justify-between transition-all ${
                isBuggyProd
                  ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 dark:border-rose-700'
                  : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 opacity-75'
              }`}
            >
              <div className="space-y-0.5">
                <div className="text-xs font-bold flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100">
                  {isBuggyProd ? (
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-zinc-400" />
                  )}
                  dpl_v1_4_feature (Merged PR #42)
                </div>
                <div className="text-[11px] text-zinc-500 font-mono">
                  Status: {isBuggyProd ? 'LIVE TRAFFIC • HTTP 500 Spike!' : 'Superseded'}
                </div>
              </div>
              {isBuggyProd && (
                <button
                  type="button"
                  onClick={() => setReleaseState('rolled-back')}
                  className="px-2.5 py-1 rounded bg-emerald-600 text-white text-[11px] font-bold hover:bg-emerald-700 cursor-pointer"
                >
                  Promote v1.2
                </button>
              )}
            </div>

            <div
              className={`p-3 rounded-lg border flex items-center justify-between transition-all ${
                !isBuggyProd
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-400 dark:border-emerald-700'
                  : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <div className="space-y-0.5">
                <div className="text-xs font-bold flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  dpl_v1_2_stable (Snapshot Tersimpan)
                </div>
                <div className="text-[11px] text-zinc-500 font-mono">
                  {!isBuggyProd ? 'ACTIVE PRODUCTION ALIAS (~0.2s Swap)' : 'Ready for 1-click Rollback'}
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                Immutable
              </span>
            </div>
          </div>

          <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
            {isPrOpen
              ? 'Dosen & tim QA dapat mengetes PR #42 di URL Preview terpisah tanpa menyentuh user yang sedang membuka branch main.'
              : isBuggyProd
                ? 'Terjadi error di produksi setelah merge! Klik Promote v1.2 atau tombol Instant Rollback untuk memutar balik pointer Edge tanpa menunggu build ulang.'
                : 'Instant Rollback membalikkan alias domain ke artefak v1.2 yang sudah terkompilasi dalam <1 detik tanpa git revert atau build ulang.'}
          </p>
        </div>
      </div>
    </div>
  );
}
