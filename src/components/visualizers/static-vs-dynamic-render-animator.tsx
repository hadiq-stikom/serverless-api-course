'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Cookie, Database, Globe, Cpu, Sparkles } from 'lucide-react';

type RouteProfile = 'static-home' | 'dynamic-tasks' | 'runtime-connection';

export function StaticVsDynamicRenderAnimator() {
  const [routeMode, setRouteMode] = useState<RouteProfile>('static-home');

  const routeConfigs: Record<
    RouteProfile,
    {
      symbol: string;
      badgeColor: string;
      path: string;
      triggerApi: string;
      cdnTimeMs: number;
      computeTimeMs: number;
      dbTimeMs: number;
      buildSnippet: string;
      summary: string;
    }
  > = {
    'static-home': {
      symbol: '○',
      badgeColor: 'text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/60',
      path: '/ (Landing Page)',
      triggerApi: 'Tidak ada Request-Time API',
      cdnTimeMs: 18,
      computeTimeMs: 0,
      dbTimeMs: 0,
      buildSnippet: '○ /          Static Prerendered at Build Time (Edge CDN HTML)',
      summary:
        'HTML & RSC payload dibuat sekali saat next build dan disebar ke seluruh CDN Edge Vercel. TTFB ultra cepat (~18ms) tanpa membangunkan Serverless Function!',
    },
    'dynamic-tasks': {
      symbol: 'ƒ',
      badgeColor: 'text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-950/60',
      path: '/tasks (Dashboard Terproteksi)',
      triggerApi: 'await cookies() via createClient() Supabase SSR',
      cdnTimeMs: 15,
      computeTimeMs: 45,
      dbTimeMs: 85,
      buildSnippet: 'ƒ /tasks     Dynamic (Server-rendered on demand per request)',
      summary:
        'Karena memanggil await cookies() untuk membaca sesi JWT user, Next.js 16 otomatis menandai rute ini sebagai ƒ Dynamic agar data user A tidak bocor ke user B!',
    },
    'runtime-connection': {
      symbol: 'ƒ',
      badgeColor: 'text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-950/60',
      path: '/api/config (Runtime Feature Flag)',
      triggerApi: "await connection() dari 'next/server'",
      cdnTimeMs: 15,
      computeTimeMs: 32,
      dbTimeMs: 0,
      buildSnippet: 'ƒ /api/config Dynamic via await connection() (Live Env Read)',
      summary:
        'Di Next.js 16, memanggil await connection() menandakan kode baru dievaluasi saat request datang — menjamin pembacaan process.env atau Date.now() tidak membeku saat build.',
    },
  };

  const active = routeConfigs[routeMode];
  const totalMs = active.cdnTimeMs + active.computeTimeMs + active.dbTimeMs;

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <Sparkles className="w-3.5 h-3.5" />
            Next.js 16 Rendering Router
          </span>
          <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
            Static Prerender (○) vs Dynamic On-Demand (ƒ) &amp; API connection()
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'static-home', label: '○ Static (/)' },
              { id: 'dynamic-tasks', label: 'ƒ cookies() (/tasks)' },
              { id: 'runtime-connection', label: 'ƒ connection() (Next 16)' },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setRouteMode(btn.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                routeMode === btn.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Build Output Terminal Mirror */}
      <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-3.5 font-mono text-xs space-y-1.5">
        <div className="text-zinc-500 flex items-center justify-between">
          <span>Output `npm run build` (Next.js 16 Turbopack)</span>
          <span className="text-zinc-400">Catatan: First Load JS dihapus di Next.js 16</span>
        </div>
        <div className="text-emerald-300">{active.buildSnippet}</div>
      </div>

      {/* Pipeline Nodes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100">
              <Globe className="w-4 h-4 text-cyan-500" />
              1. Edge CDN Network
            </span>
            <span className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
              {active.cdnTimeMs}ms
            </span>
          </div>
          <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
            {routeMode === 'static-home'
              ? 'Cache HIT di Edge PoP Jakarta/Singapore! Langsung kirim HTML jadi.'
              : 'Dynamic Route Bypass: Edge meneruskan request ke Node.js Serverless Lambda.'}
          </p>
        </div>

        <div
          className={`p-3.5 rounded-xl border space-y-2 transition-opacity ${
            active.computeTimeMs > 0
              ? 'border-indigo-300 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/30 opacity-100'
              : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/30 opacity-45'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100">
              <Cpu className="w-4 h-4 text-indigo-500" />
              2. Serverless SSR (Node)
            </span>
            <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
              {active.computeTimeMs}ms
            </span>
          </div>
          <p className="text-[11px] text-zinc-600 dark:text-zinc-400 flex items-center gap-1">
            <Cookie className="w-3.5 h-3.5 shrink-0" />
            {active.triggerApi}
          </p>
        </div>

        <div
          className={`p-3.5 rounded-xl border space-y-2 transition-opacity ${
            active.dbTimeMs > 0
              ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/30 opacity-100'
              : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/30 opacity-45'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100">
              <Database className="w-4 h-4 text-emerald-500" />
              3. Supabase Postgres
            </span>
            <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
              {active.dbTimeMs}ms
            </span>
          </div>
          <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
            {active.dbTimeMs > 0
              ? 'Eksekusi kueri ber-RLS sesuai JWT session user saat itu juga.'
              : 'Tidak ada panggilan database saat user mengunjungi halaman.'}
          </p>
        </div>
      </div>

      {/* Latency Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            Estimasi TTFB (Time To First Byte) Rute <code className="font-mono">{active.path}</code>
          </span>
          <span className={`px-2 py-0.5 rounded font-mono font-bold ${active.badgeColor}`}>
            {active.symbol} Total ~{totalMs}ms
          </span>
        </div>
        <div className="h-3 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden flex">
          <motion.div
            animate={{ width: `${(active.cdnTimeMs / 160) * 100}%` }}
            className="h-full bg-cyan-500"
          />
          <motion.div
            animate={{ width: `${(active.computeTimeMs / 160) * 100}%` }}
            className="h-full bg-indigo-500"
          />
          <motion.div
            animate={{ width: `${(active.dbTimeMs / 160) * 100}%` }}
            className="h-full bg-emerald-500"
          />
        </div>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">{active.summary}</p>
      </div>
    </div>
  );
}
