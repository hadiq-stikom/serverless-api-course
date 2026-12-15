'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GitBranch,
  Terminal,
  CheckCircle2,
  XCircle,
  Globe,
  ShieldCheck,
  RefreshCw,
  ArrowRight,
  Cpu,
  Layers,
  Play,
} from 'lucide-react';

type ScenarioMode = 'success' | 'build-fail';

interface PipelineStage {
  id: number;
  title: string;
  subtitle: string;
  duration: string;
  logSuccess: string;
  logFail?: string;
}

const STAGES: PipelineStage[] = [
  {
    id: 0,
    title: '1. Git Push & Webhook',
    subtitle: 'GitHub mengirim payload commit ke Vercel',
    duration: '0.4s',
    logSuccess: 'POST /webhooks/github -> commit 8f4a21c on main detected. Queuing ephemeral build container...',
  },
  {
    id: 1,
    title: '2. Install & Type Check',
    subtitle: 'npm ci & npx tsc --noEmit di Build Container',
    duration: '14.2s',
    logSuccess: 'Dependencies installed cleanly (Node 22). Running TypeScript compiler... 0 type errors found.',
    logFail: 'ERR! src/app/tasks/page.tsx(42,11): Type "string | undefined" is not assignable to type "string".',
  },
  {
    id: 2,
    title: '3. Turbopack Build',
    subtitle: 'next build memproduksi Static Shells & Serverless Functions',
    duration: '18.6s',
    logSuccess: 'Compiled with Turbopack. Generated ○ Static (/) and ƒ Dynamic (/tasks, /api/health) chunks.',
    logFail: 'BUILD ABORTED: Compilation failed at Stage 2. Existing Production Edge Alias remains untouched!',
  },
  {
    id: 3,
    title: '4. Upload Edge Assets',
    subtitle: 'Distribusi JS/CSS CDN & Node.js Serverless Bundles ke Global PoP',
    duration: '3.1s',
    logSuccess: 'Uploaded 18 immutable static chunks to Vercel Edge Network + deployed Serverless lambdas to sin1.',
    logFail: 'SKIPPED: Atomic safety barrier prevented broken assets from reaching Edge CDN.',
  },
  {
    id: 4,
    title: '5. Atomic Alias Swap',
    subtitle: 'Pengalihan domain produksi *.vercel.app tanpa downtime',
    duration: '0.1s',
    logSuccess: 'Atomic pointer flipped: taskflow.vercel.app -> dpl_8f4a21c (Zero-Downtime, HTTP 200 OK).',
    logFail: 'PROTECTED: taskflow.vercel.app still points to healthy previous build dpl_7c11e09 (Zero Downtime!).',
  },
];

export function VercelCicdPipelineAnimator() {
  const [scenario, setScenario] = useState<ScenarioMode>('success');
  const [activeStage, setActiveStage] = useState<number>(4);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const handleRunAnimation = (targetScenario: ScenarioMode) => {
    setScenario(targetScenario);
    setActiveStage(0);
    setIsAutoPlaying(true);

    STAGES.forEach((_, idx) => {
      if (idx === 0) return;
      setTimeout(() => {
        setActiveStage(idx);
        if (idx === STAGES.length - 1) {
          setIsAutoPlaying(false);
        }
      }, idx * 700);
    });
  };

  const currentStage = STAGES[activeStage];
  const isFailureStage = scenario === 'build-fail' && activeStage >= 1;

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-5 sm:p-6 shadow-sm space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              <GitBranch className="w-3.5 h-3.5" />
              Atomic CI/CD Pipeline
            </span>
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              {scenario === 'success' ? 'Status: Healthy Deploy' : 'Status: Build Guard Active'}
            </span>
          </div>
          <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
            Alur Otomasi Git Push ➔ Build Container ➔ Atomic Alias Swap
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isAutoPlaying}
            onClick={() => handleRunAnimation('success')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer disabled:opacity-60 ${
              scenario === 'success'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            Simulasikan Build Sukses
          </button>
          <button
            type="button"
            disabled={isAutoPlaying}
            onClick={() => handleRunAnimation('build-fail')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer disabled:opacity-60 ${
              scenario === 'build-fail'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-rose-50 dark:hover:bg-rose-950/40'
            }`}
          >
            <XCircle className="w-3.5 h-3.5" />
            Simulasikan Error TypeScript
          </button>
        </div>
      </div>

      {/* Pipeline Visual Track */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5">
        {STAGES.map((stage, index) => {
          const isReached = index <= activeStage;
          const isCurrent = index === activeStage;
          const stageFailed = scenario === 'build-fail' && index === 1 && isReached;
          const stageAborted = scenario === 'build-fail' && index > 1 && index < 4 && isReached;
          const stageProtected = scenario === 'build-fail' && index === 4 && isReached;

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStage(index)}
              className={`relative text-left p-3 rounded-xl border transition-all cursor-pointer ${
                isCurrent
                  ? stageFailed
                    ? 'bg-rose-50/90 dark:bg-rose-950/50 border-rose-500 ring-2 ring-rose-500/20'
                    : stageProtected
                      ? 'bg-amber-50/90 dark:bg-amber-950/50 border-amber-500 ring-2 ring-amber-500/20'
                      : 'bg-indigo-50/90 dark:bg-indigo-950/50 border-indigo-500 ring-2 ring-indigo-500/20'
                  : isReached
                    ? 'bg-zinc-50 dark:bg-zinc-800/70 border-zinc-300 dark:border-zinc-700'
                    : 'bg-zinc-50/40 dark:bg-zinc-900/40 border-zinc-200 dark:border-zinc-800 opacity-50'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono font-bold text-zinc-500 dark:text-zinc-400">
                  {stage.duration}
                </span>
                {isReached ? (
                  stageFailed ? (
                    <XCircle className="w-4 h-4 text-rose-500" />
                  ) : stageAborted ? (
                    <RefreshCw className="w-4 h-4 text-zinc-400" />
                  ) : stageProtected ? (
                    <ShieldCheck className="w-4 h-4 text-amber-500" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  )
                ) : (
                  <div className="w-3.5 h-3.5 rounded-full border border-zinc-300 dark:border-zinc-700" />
                )}
              </div>
              <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 leading-snug">
                {stage.title}
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
                {stage.subtitle}
              </div>
              {index < STAGES.length - 1 && (
                <ArrowRight className="hidden md:block w-3.5 h-3.5 text-zinc-400 absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-zinc-900 rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Live Terminal Output + Edge State Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-xl bg-zinc-950 border border-zinc-800 p-4 font-mono text-xs space-y-2.5">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2 text-zinc-400">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-indigo-400" />
              vercel-build-container.log — Stage {activeStage + 1}/5
            </span>
            <span className={isFailureStage ? 'text-rose-400' : 'text-emerald-400'}>
              {isFailureStage ? 'EXIT 1 (SAFE GUARD)' : 'EXIT 0'}
            </span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${scenario}-${activeStage}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-2"
            >
              <p className="text-zinc-400">
                $ stage: <span className="text-zinc-100 font-semibold">{currentStage.title}</span>
              </p>
              <p
                className={
                  scenario === 'build-fail' && activeStage >= 1
                    ? activeStage === 4
                      ? 'text-amber-300 bg-amber-950/40 p-2.5 rounded-lg border border-amber-800/50'
                      : 'text-rose-300 bg-rose-950/40 p-2.5 rounded-lg border border-rose-800/50'
                    : 'text-emerald-300 bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-800/50'
                }
              >
                {scenario === 'build-fail' && currentStage.logFail
                  ? currentStage.logFail
                  : currentStage.logSuccess}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Live Production Domain Pointer */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-4 flex flex-col justify-between space-y-3">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-cyan-500" />
              Production Edge Pointer
            </span>
            <div className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-100">
              https://taskflow.vercel.app
            </div>
          </div>

          <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5" /> Active Build:
              </span>
              <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                {scenario === 'success' && activeStage === 4 ? 'dpl_8f4a21c (BARU)' : 'dpl_7c11e09 (LAMA)'}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                <Cpu className="w-3.5 h-3.5" /> User Impact:
              </span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                0ms Downtime (200 OK)
              </span>
            </div>
          </div>

          <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {scenario === 'build-fail'
              ? 'Karena build baru gagal di Stage 2, Atomic Swap dibatalkan. Pengunjung tetap dilayani oleh container dpl_7c11e09 yang sehat.'
              : 'Pointer domain hanya berpindah secara atomik setelah seluruh artefak Static & Serverless lolos verifikasi penuh.'}
          </p>
        </div>
      </div>
    </div>
  );
}
