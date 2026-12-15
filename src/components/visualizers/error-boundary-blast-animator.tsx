'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, RefreshCw, Bomb, CheckCircle2, Lock, LayoutPanelTop } from 'lucide-react';

export function ErrorBoundaryBlastAnimator() {
  const [hasBoundary, setHasBoundary] = useState<boolean>(true);
  const [isCrashed, setIsCrashed] = useState<boolean>(false);
  const [envMode, setEnvMode] = useState<'production' | 'development'>('production');
  const [recoveryCount, setRecoveryCount] = useState<number>(0);

  const handleTriggerCrash = () => {
    setIsCrashed(true);
  };

  const handleRetrySegment = () => {
    setIsCrashed(false);
    setRecoveryCount((prev) => prev + 1);
  };

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
            <ShieldAlert className="w-3.5 h-3.5" />
            error.tsx Blast-Radius Containment
          </span>
          <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
            Isolasi Crash Segmen, Next.js 16 retry() &amp; Proteksi error.digest
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setHasBoundary((prev) => !prev)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
              hasBoundary
                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-50 dark:bg-rose-950/60 border-rose-400 text-rose-700 dark:text-rose-300'
            }`}
          >
            {hasBoundary ? 'Mode: Ada /tasks/error.tsx ✓' : 'Mode: Tanpa error.tsx ✗'}
          </button>
          <button
            type="button"
            onClick={() => setEnvMode((prev) => (prev === 'production' ? 'development' : 'production'))}
            className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 cursor-pointer"
          >
            NODE_ENV: {envMode}
          </button>
          {!isCrashed ? (
            <button
              type="button"
              onClick={handleTriggerCrash}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 text-white hover:bg-rose-700 cursor-pointer shadow-sm"
            >
              <Bomb className="w-3.5 h-3.5" />
              Suntikkan Crash DB
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRetrySegment}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white cursor-pointer shadow-sm"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset Simulasi
            </button>
          )}
        </div>
      </div>

      {/* Simulated Browser Viewport */}
      <div className="rounded-xl border border-zinc-300 dark:border-zinc-700 overflow-hidden bg-zinc-50 dark:bg-zinc-950">
        {/* Browser Chrome */}
        <div className="bg-zinc-200/80 dark:bg-zinc-900 px-3 py-2 flex items-center justify-between border-b border-zinc-300 dark:border-zinc-800 text-[11px] font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="ml-2 text-zinc-600 dark:text-zinc-400">https://taskflow.vercel.app/tasks</span>
          </div>
          <span className="text-zinc-500">Pemulihan via retry(): {recoveryCount}x</span>
        </div>

        {/* App Shell */}
        {!hasBoundary && isCrashed ? (
          <div className="p-10 text-center bg-white dark:bg-black space-y-2">
            <h5 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
              Application error: a server-side exception has occurred
            </h5>
            <p className="text-xs text-zinc-500">
              Seluruh halaman (termasuk Navbar &amp; Sidebar) runtuh total karena tidak ada error.tsx yang menangkap
              exception dari Server Component!
            </p>
          </div>
        ) : (
          <div className="flex flex-col">
            {/* Persistent Layout Navbar */}
            <div className="px-4 py-2.5 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs">
              <span className="font-bold flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100">
                <LayoutPanelTop className="w-4 h-4 text-indigo-500" />
                Root Navbar &amp; Sidebar (Tetap Hidup!)
              </span>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                Layout Tidak Runtuh
              </span>
            </div>

            {/* Segment Content wrapped by /tasks/error.tsx */}
            <div className="p-4 sm:p-5">
              {isCrashed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-xl border border-rose-200 dark:border-rose-800/80 bg-rose-50/70 dark:bg-rose-950/30 p-5 text-center space-y-3"
                >
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300 text-[11px] font-bold">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    Ditangkap oleh src/app/tasks/error.tsx (&apos;use client&apos;)
                  </div>
                  <h5 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    Gagal Memuat Daftar Tugas Sementara
                  </h5>
                  <div className="max-w-lg mx-auto rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 text-left font-mono text-[11px] space-y-1">
                    <div className="flex items-center gap-1.5 text-zinc-500">
                      <Lock className="w-3 h-3 text-amber-500" />
                      <span>error.message ({envMode}):</span>
                    </div>
                    <div className={envMode === 'production' ? 'text-amber-600 dark:text-amber-400' : 'text-rose-500'}>
                      {envMode === 'production'
                        ? '"An error occurred in the Server Components render. Specific message omitted in production builds."'
                        : '"PGRST301: connect ECONNREFUSED db.supabase.co:5432 SELECT * FROM public.tasks..."'}
                    </div>
                    <div className="text-indigo-600 dark:text-indigo-400 pt-1">
                      error.digest: &quot;2948104721&quot; (Cocokkan ID ini di Vercel Runtime Logs!)
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleRetrySegment}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer shadow-sm"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Jalankan retry() (Refresh Segmen Server Next.js 16)
                  </button>
                </motion.div>
              ) : (
                <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-white dark:bg-zinc-900 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <div>
                      <div className="font-bold text-zinc-900 dark:text-zinc-100">/tasks/page.tsx Render Sukses</div>
                      <div className="text-[11px] text-zinc-500">
                        Menampilkan 12 tugas aktif dengan aman di dalam segmen /tasks.
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">HTTP 200</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
