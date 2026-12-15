'use client';

import React, { useState } from 'react';
import { GitBranch, Zap, Layers, Search, Clock, Cpu, Database } from 'lucide-react';

interface Module13PillarDiagramsProps {
  pillarIndex: number;
}

export function Module13PillarDiagrams({ pillarIndex }: Module13PillarDiagramsProps) {
  const [p0Focus, setP0Focus] = useState<'all' | 'success' | 'fail'>('all');
  const [p1Focus, setP1Focus] = useState<'all' | 'static' | 'dynamic'>('all');
  const [p2Focus, setP2Focus] = useState<'all' | 'expected' | 'crash'>('all');
  const [p3Focus, setP3Focus] = useState<'all' | 'gate' | 'reverse'>('all');

  if (pillarIndex === 0) {
    const dimSuccess = p0Focus === 'fail' ? 'opacity-25' : 'opacity-100';
    const dimFail = p0Focus === 'success' ? 'opacity-25' : 'opacity-100';

    return (
      <div className="rounded-2xl border border-cyan-200/80 dark:border-cyan-900/60 bg-gradient-to-br from-cyan-50/50 via-white to-indigo-50/40 dark:from-zinc-950 dark:via-zinc-900/90 dark:to-cyan-950/25 p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-200/70 dark:border-zinc-800 pb-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
            <GitBranch className="w-4 h-4" />
            <span>Flowchart Pilar 1: GitHub CI/CD, Preview Branches &amp; Atomic Swap</span>
          </div>
          <div className="flex items-center gap-1 text-[11px]">
            {(
              [
                { id: 'all', label: 'Semua Jalur' },
                { id: 'success', label: 'Jalur Lolos' },
                { id: 'fail', label: 'Jalur Gagal (Guard)' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setP0Focus(btn.id)}
                className={`px-2 py-0.5 rounded-md font-semibold transition-colors cursor-pointer ${
                  p0Focus === btn.id
                    ? 'bg-cyan-600 text-white'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 960 360"
            className="w-full min-w-[740px] h-auto select-none"
            role="img"
            aria-label="Flowchart Pipeline CI/CD GitHub ke Vercel"
          >
            <defs>
              <marker id="m13-p0-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-zinc-500 dark:fill-zinc-400" />
              </marker>
              <marker id="m13-p0-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-emerald-500" />
              </marker>
              <marker id="m13-p0-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-indigo-500" />
              </marker>
              <marker id="m13-p0-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-rose-500" />
              </marker>
              <marker id="m13-p0-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-amber-500" />
              </marker>
            </defs>

            {/* 1. Start Pill */}
            <rect x="14" y="122" width="120" height="54" rx="27" className="fill-indigo-600 dark:fill-indigo-500" />
            <text x="74" y="146" textAnchor="middle" className="fill-white text-[12px] font-bold">
              git push
            </text>
            <text x="74" y="162" textAnchor="middle" className="fill-indigo-100 text-[10px] font-mono">
              Trigger Webhook
            </text>

            <path d="M 134 149 L 166 149" fill="none" strokeWidth="2" className="stroke-zinc-400 dark:stroke-zinc-500" markerEnd="url(#m13-p0-slate)" />

            {/* 2. Process: Build Container */}
            <rect x="170" y="102" width="184" height="94" rx="12" className="fill-white dark:fill-zinc-900 stroke-indigo-300 dark:stroke-indigo-700" strokeWidth="1.8" />
            <text x="262" y="125" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[12px] font-bold">
              Vercel Build Container
            </text>
            <text x="262" y="145" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10.5px] font-mono">
              1. npm ci &amp; npx tsc --noEmit
            </text>
            <text x="262" y="162" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10.5px] font-mono">
              2. next build (Turbopack)
            </text>
            <text x="262" y="179" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[10px] font-semibold">
              3. Inline NEXT_PUBLIC_* &rarr; JS
            </text>

            {/* Sub-node: Env Separation */}
            <path d="M 262 196 L 262 224" fill="none" strokeWidth="1.6" strokeDasharray="4 3" className="stroke-amber-500" markerEnd="url(#m13-p0-amber)" />
            <rect x="164" y="228" width="196" height="62" rx="10" className="fill-amber-50 dark:fill-amber-950/35 stroke-amber-300 dark:stroke-amber-800" strokeWidth="1.4" />
            <text x="262" y="248" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[10.5px] font-bold">
              Build-Time vs Server Runtime
            </text>
            <text x="262" y="264" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10px]">
              Edit NEXT_PUBLIC_* &rarr; Wajib Redeploy
            </text>
            <text x="262" y="279" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10px] font-mono">
              SUPABASE_SECRET_KEY = Server Only
            </text>

            <path d="M 354 149 L 386 149" fill="none" strokeWidth="2" className="stroke-zinc-400 dark:stroke-zinc-500" markerEnd="url(#m13-p0-slate)" />

            {/* 3. Diamond 1: Build Lolos? */}
            <polygon points="445,103 505,149 445,195 385,149" className="fill-white dark:fill-zinc-900 stroke-cyan-500" strokeWidth="2" />
            <text x="445" y="145" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[11.5px] font-bold">
              Build &amp; TS
            </text>
            <text x="445" y="160" textAnchor="middle" className="fill-cyan-600 dark:fill-cyan-400 text-[11px] font-bold">
              Lolos?
            </text>

            {/* FAIL PATH */}
            <g className={`transition-opacity duration-200 ${dimFail}`}>
              <path d="M 445 195 L 445 294 L 540 294" fill="none" strokeWidth="2" className="stroke-rose-500" markerEnd="url(#m13-p0-rose)" />
              <rect x="405" y="232" width="80" height="20" rx="6" className="fill-rose-100 dark:fill-rose-950 stroke-rose-400" strokeWidth="1" />
              <text x="445" y="246" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[10px] font-bold">
                TIDAK (Error)
              </text>

              <rect x="546" y="260" width="396" height="68" rx="12" className="fill-rose-50 dark:fill-rose-950/40 stroke-rose-400 dark:stroke-rose-700" strokeWidth="1.8" />
              <text x="744" y="284" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[12px] font-bold">
                ABORT Otomatis — Zero-Downtime Guard!
              </text>
              <text x="744" y="302" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10.5px]">
                Build rusak ditolak; domain produksi *.vercel.app tetap menunjuk ke snapshot lama (0ms downtime)
              </text>
            </g>

            {/* PASS PATH */}
            <g className={`transition-opacity duration-200 ${dimSuccess}`}>
              <path d="M 505 149 L 552 149" fill="none" strokeWidth="2" className="stroke-emerald-500" markerEnd="url(#m13-p0-emerald)" />
              <rect x="513" y="124" width="32" height="18" rx="5" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-400" strokeWidth="1" />
              <text x="529" y="137" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold">
                YA
              </text>

              {/* Diamond 2: Branch Target? */}
              <polygon points="614,104 674,149 614,194 554,149" className="fill-white dark:fill-zinc-900 stroke-indigo-500" strokeWidth="2" />
              <text x="614" y="145" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[11px] font-bold">
                Branch
              </text>
              <text x="614" y="160" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[11px] font-bold">
                Target?
              </text>

              {/* Branch PR / feature/* -> UP */}
              <path d="M 614 104 L 614 50 L 724 50" fill="none" strokeWidth="2" className="stroke-indigo-500" markerEnd="url(#m13-p0-indigo)" />
              <rect x="628" y="28" width="76" height="18" rx="5" className="fill-indigo-100 dark:fill-indigo-950 stroke-indigo-400" strokeWidth="1" />
              <text x="666" y="40" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[10px] font-mono font-bold">
                PR feature/*
              </text>

              <rect x="730" y="16" width="212" height="68" rx="12" className="fill-indigo-50 dark:fill-indigo-950/40 stroke-indigo-400 dark:stroke-indigo-700" strokeWidth="1.8" />
              <text x="836" y="40" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[11.5px] font-bold">
                Preview Deployment (Terisolasi)
              </text>
              <text x="836" y="57" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[10px] font-mono">
                *-git-feature.vercel.app
              </text>
              <text x="836" y="72" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[9.5px]">
                Komentar vercel[bot] + Env Scope Preview
              </text>

              {/* Branch main -> RIGHT */}
              <path d="M 674 149 L 724 149" fill="none" strokeWidth="2" className="stroke-emerald-500" markerEnd="url(#m13-p0-emerald)" />
              <rect x="680" y="124" width="38" height="18" rx="5" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-400" strokeWidth="1" />
              <text x="699" y="137" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-mono font-bold">
                main
              </text>

              <rect x="730" y="112" width="212" height="72" rx="12" className="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500" strokeWidth="1.8" />
              <text x="836" y="136" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11.5px] font-bold">
                Atomic Alias Swap (Production)
              </text>
              <text x="836" y="153" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[10px] font-mono">
                Edge CDN + sin1 ➔ app.vercel.app
              </text>
              <text x="836" y="170" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[9.5px]">
                Immutable Snapshot Baru Aktif &lt;1s
              </text>

              {/* Feedback Loop: Instant Rollback */}
              <path
                d="M 885 184 C 885 224, 785 224, 785 189"
                fill="none"
                strokeWidth="1.7"
                strokeDasharray="4 3"
                className="stroke-amber-500"
                markerEnd="url(#m13-p0-amber)"
              />
              <rect x="748" y="208" width="176" height="20" rx="6" className="fill-amber-100 dark:fill-amber-950 stroke-amber-400" strokeWidth="1" />
              <text x="836" y="221" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[10px] font-bold">
                ↺ Instant Rollback (&lt;1s ke versi lama)
              </text>
            </g>
          </svg>
        </div>
      </div>
    );
  }

  if (pillarIndex === 1) {
    const dimStatic = p1Focus === 'dynamic' ? 'opacity-25' : 'opacity-100';
    const dimDynamic = p1Focus === 'static' ? 'opacity-25' : 'opacity-100';

    return (
      <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50/50 via-white to-emerald-50/35 dark:from-zinc-950 dark:via-zinc-900/90 dark:to-indigo-950/25 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-200/70 dark:border-zinc-800 pb-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
            <Zap className="w-4 h-4" />
            <span>Flowchart &amp; Grafik Pilar 2: Keputusan Rendering (○ vs ƒ), Timeline SWR &amp; Latensi sin1</span>
          </div>
          <div className="flex items-center gap-1 text-[11px]">
            {(
              [
                { id: 'all', label: 'Semua Jalur' },
                { id: 'static', label: 'Jalur Static (○)' },
                { id: 'dynamic', label: 'Jalur Dynamic (ƒ)' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setP1Focus(btn.id)}
                className={`px-2 py-0.5 rounded-md font-semibold transition-colors cursor-pointer ${
                  p1Focus === btn.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Top: True SVG Decision Flowchart */}
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 960 226"
            className="w-full min-w-[740px] h-auto select-none"
            role="img"
            aria-label="Flowchart Keputusan Static vs Dynamic dan Revalidasi Next.js 16"
          >
            <defs>
              <marker id="m13-p1-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-zinc-500 dark:fill-zinc-400" />
              </marker>
              <marker id="m13-p1-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-emerald-500" />
              </marker>
              <marker id="m13-p1-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-indigo-500" />
              </marker>
              <marker id="m13-p1-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-cyan-500" />
              </marker>
            </defs>

            {/* Start */}
            <rect x="14" y="86" width="124" height="52" rx="26" className="fill-indigo-600 dark:fill-indigo-500" />
            <text x="76" y="109" textAnchor="middle" className="fill-white text-[11.5px] font-bold">
              HTTP Request
            </text>
            <text x="76" y="124" textAnchor="middle" className="fill-indigo-100 text-[10px] font-mono">
              Masuk Rute
            </text>

            <path d="M 138 112 L 174 112" fill="none" strokeWidth="2" className="stroke-zinc-400 dark:stroke-zinc-500" markerEnd="url(#m13-p1-slate)" />

            {/* Diamond 1 */}
            <polygon points="248,60 320,112 248,164 176,112" className="fill-white dark:fill-zinc-900 stroke-indigo-500" strokeWidth="2" />
            <text x="248" y="108" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[10.5px] font-bold">
              Pakai cookies()
            </text>
            <text x="248" y="123" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[10.5px] font-bold">
              / connection()?
            </text>

            {/* TIDAK -> STATIC */}
            <g className={`transition-opacity duration-200 ${dimStatic}`}>
              <path d="M 248 60 L 248 38 L 386 38" fill="none" strokeWidth="2" className="stroke-emerald-500" markerEnd="url(#m13-p1-emerald)" />
              <rect x="282" y="19" width="54" height="18" rx="5" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-400" strokeWidth="1" />
              <text x="309" y="31" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold">
                TIDAK
              </text>

              <rect x="392" y="10" width="214" height="58" rx="12" className="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" strokeWidth="1.8" />
              <text x="499" y="32" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11.5px] font-bold">
                ○ Static Prerender (Build Time)
              </text>
              <text x="499" y="50" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[10px] font-mono">
                Cache Hit Edge CDN (~18ms)
              </text>

              <path d="M 606 39 L 680 39 L 680 65" fill="none" strokeWidth="1.8" className="stroke-cyan-500" markerEnd="url(#m13-p1-cyan)" />
            </g>

            {/* YA -> DYNAMIC */}
            <g className={`transition-opacity duration-200 ${dimDynamic}`}>
              <path d="M 248 164 L 248 186 L 386 186" fill="none" strokeWidth="2" className="stroke-indigo-500" markerEnd="url(#m13-p1-indigo)" />
              <rect x="292" y="167" width="34" height="18" rx="5" className="fill-indigo-100 dark:fill-indigo-950 stroke-indigo-400" strokeWidth="1" />
              <text x="309" y="179" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[10px] font-bold">
                YA
              </text>

              <rect x="392" y="154" width="214" height="62" rx="12" className="fill-indigo-50 dark:fill-indigo-950/35 stroke-indigo-500" strokeWidth="1.8" />
              <text x="499" y="177" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[11.5px] font-bold">
                ƒ Dynamic Serverless (Node.js)
              </text>
              <text x="499" y="195" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[10px] font-mono">
                Cold/Warm &rarr; Region sin1 &rarr; Postgres
              </text>

              <path d="M 606 185 L 680 185 L 680 159" fill="none" strokeWidth="1.8" className="stroke-cyan-500" markerEnd="url(#m13-p1-cyan)" />
            </g>

            {/* Diamond 2: Revalidation Mode? */}
            <polygon points="680,68 742,112 680,156 618,112" className="fill-white dark:fill-zinc-900 stroke-cyan-500" strokeWidth="2" />
            <text x="680" y="108" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[10.5px] font-bold">
              Mutasi Data
            </text>
            <text x="680" y="122" textAnchor="middle" className="fill-cyan-600 dark:fill-cyan-400 text-[10px] font-bold">
              Refresh Cache?
            </text>

            {/* SWR */}
            <path d="M 742 112 L 766 112 L 766 39 L 786 39" fill="none" strokeWidth="1.8" className="stroke-cyan-500" markerEnd="url(#m13-p1-cyan)" />
            <rect x="790" y="12" width="156" height="56" rx="10" className="fill-cyan-50 dark:fill-cyan-950/40 stroke-cyan-500" strokeWidth="1.6" />
            <text x="868" y="33" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-300 text-[10.5px] font-mono font-bold">
              revalidateTag(&apos;t&apos;, &apos;max&apos;)
            </text>
            <text x="868" y="51" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[9.5px]">
              SWR: Kirim Stale + Refresh BG
            </text>

            {/* UpdateTag */}
            <path d="M 742 112 L 766 112 L 766 184 L 786 184" fill="none" strokeWidth="1.8" className="stroke-indigo-500" markerEnd="url(#m13-p1-indigo)" />
            <rect x="790" y="154" width="156" height="60" rx="10" className="fill-indigo-50 dark:fill-indigo-950/40 stroke-indigo-500" strokeWidth="1.6" />
            <text x="868" y="176" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[10.5px] font-mono font-bold">
              updateTag(&apos;t&apos;)
            </text>
            <text x="868" y="193" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[9.5px]">
              Expire Seketika (Server Action)
            </text>
            <text x="868" y="206" textAnchor="middle" className="fill-zinc-500 text-[9px]">
              atau revalidatePath(&apos;/tasks&apos;)
            </text>
          </svg>
        </div>

        {/* Bottom: Quantitative Timeline & Latency Bar Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1">
          <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2.5 text-xs">
            <div className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-cyan-500" />
              <span>Grafik Garis Waktu Revalidasi: SWR vs Read-Your-Own-Writes</span>
            </div>
            <div className="space-y-2.5 text-[10px] font-mono">
              <div className="space-y-1">
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span>revalidateTag(&apos;tasks&apos;, &apos;max&apos;) [SWR]</span>
                  <span className="text-cyan-600 dark:text-cyan-400">Non-Blocking (~16ms)</span>
                </div>
                <div className="h-3.5 rounded bg-zinc-100 dark:bg-zinc-800 flex overflow-hidden">
                  <div className="w-1/4 bg-emerald-500 flex items-center justify-center text-[9px] text-white">v1</div>
                  <div className="w-1/4 bg-amber-500 flex items-center justify-center text-[9px] text-white">Stale+BG</div>
                  <div className="w-2/4 bg-cyan-500 flex items-center justify-center text-[9px] text-white">v2 Fresh</div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span>updateTag(&apos;tasks&apos;) [Server Action]</span>
                  <span className="text-indigo-600 dark:text-indigo-400">Instant Fresh (~115ms)</span>
                </div>
                <div className="h-3.5 rounded bg-zinc-100 dark:bg-zinc-800 flex overflow-hidden">
                  <div className="w-1/4 bg-emerald-500 flex items-center justify-center text-[9px] text-white">v1</div>
                  <div className="w-1/4 bg-rose-500 flex items-center justify-center text-[9px] text-white">Expire!</div>
                  <div className="w-2/4 bg-indigo-600 flex items-center justify-center text-[9px] text-white">v2 Langsung</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2.5 text-xs">
            <div className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-rose-500" />
              <span>Grafik Batang TTFB Region: iad1 (US) vs sin1 (Singapore)</span>
            </div>
            <div className="space-y-2 text-[11px]">
              <div className="space-y-1">
                <div className="flex justify-between font-semibold">
                  <span className="text-rose-700 dark:text-rose-300">iad1 (US East) + Cold Start (3x DB)</span>
                  <span className="font-mono font-bold text-rose-600 dark:text-rose-400">~1.465 ms</span>
                </div>
                <div className="h-3.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden flex">
                  <div className="w-[35%] bg-sky-500" />
                  <div className="w-[15%] bg-indigo-500" />
                  <div className="w-[48%] bg-rose-500" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-semibold">
                  <span className="text-emerald-700 dark:text-emerald-300">sin1 (Singapore) + Warm Instance</span>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">~115 ms (12x Lebih Cepat)</span>
                </div>
                <div className="h-3.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden flex">
                  <div className="w-[2%] bg-indigo-500" />
                  <div className="w-[6%] bg-emerald-500" />
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 text-[10px] text-zinc-500 dark:text-zinc-400 pt-0.5">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sky-500" /> Cold Start</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500" /> Cross-Region Penalti</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Co-located <Database className="w-2.5 h-2.5 inline" /> sin1</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (pillarIndex === 2) {
    const dimExpected = p2Focus === 'crash' ? 'opacity-25' : 'opacity-100';
    const dimCrash = p2Focus === 'expected' ? 'opacity-25' : 'opacity-100';

    return (
      <div className="rounded-2xl border border-rose-200/80 dark:border-rose-900/60 bg-gradient-to-br from-rose-50/45 via-white to-amber-50/35 dark:from-zinc-950 dark:via-zinc-900/90 dark:to-rose-950/25 p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-200/70 dark:border-zinc-800 pb-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
            <Layers className="w-4 h-4" />
            <span>Flowchart Pilar 3: Klasifikasi Error &amp; Jalur Exception Bubbling Next.js 16</span>
          </div>
          <div className="flex items-center gap-1 text-[11px]">
            {(
              [
                { id: 'all', label: 'Semua Jalur' },
                { id: 'expected', label: 'Expected & 404' },
                { id: 'crash', label: 'Uncaught Bubbling' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setP2Focus(btn.id)}
                className={`px-2 py-0.5 rounded-md font-semibold transition-colors cursor-pointer ${
                  p2Focus === btn.id
                    ? 'bg-rose-600 text-white'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 960 355"
            className="w-full min-w-[740px] h-auto select-none"
            role="img"
            aria-label="Flowchart Klasifikasi Error dan Exception Bubbling Next.js 16"
          >
            <defs>
              <marker id="m13-p2-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-zinc-500 dark:fill-zinc-400" />
              </marker>
              <marker id="m13-p2-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-emerald-500" />
              </marker>
              <marker id="m13-p2-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-cyan-500" />
              </marker>
              <marker id="m13-p2-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-indigo-500" />
              </marker>
              <marker id="m13-p2-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-rose-500" />
              </marker>
            </defs>

            {/* Start Pill */}
            <rect x="14" y="138" width="124" height="54" rx="27" className="fill-rose-600 dark:fill-rose-500" />
            <text x="76" y="162" textAnchor="middle" className="fill-white text-[11.5px] font-bold">
              Error / Failure
            </text>
            <text x="76" y="177" textAnchor="middle" className="fill-rose-100 text-[10px]">
              Terjadi di App
            </text>

            <path d="M 138 165 L 170 165" fill="none" strokeWidth="2" className="stroke-zinc-400 dark:stroke-zinc-500" markerEnd="url(#m13-p2-slate)" />

            {/* Diamond 1: Expected Error? */}
            <polygon points="236,115 302,165 236,215 170,165" className="fill-white dark:fill-zinc-900 stroke-emerald-500" strokeWidth="2" />
            <text x="236" y="161" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[11px] font-bold">
              Expected Error?
            </text>
            <text x="236" y="176" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[9.5px]">
              (Zod / RBAC 403)
            </text>

            {/* EXPECTED & 404 */}
            <g className={`transition-opacity duration-200 ${dimExpected}`}>
              {/* Top: Expected Error */}
              <path d="M 236 115 L 236 44 L 350 44" fill="none" strokeWidth="2" className="stroke-emerald-500" markerEnd="url(#m13-p2-emerald)" />
              <rect x="255" y="24" width="60" height="18" rx="5" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-400" strokeWidth="1" />
              <text x="285" y="36" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold">
                YA (Return)
              </text>

              <rect x="356" y="14" width="270" height="60" rx="12" className="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" strokeWidth="1.8" />
              <text x="491" y="37" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11.5px] font-bold">
                Return {`{ error }`} via useActionState
              </text>
              <text x="491" y="56" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[10px]">
                Form tetap utuh; jangan throw ke error.tsx!
              </text>

              {/* Next: Diamond 2 (notFound/redirect?) */}
              <path d="M 302 165 L 344 165" fill="none" strokeWidth="2" className="stroke-zinc-400 dark:stroke-zinc-500" markerEnd="url(#m13-p2-slate)" />
              <polygon points="410,119 476,165 410,211 344,165" className="fill-white dark:fill-zinc-900 stroke-cyan-500" strokeWidth="2" />
              <text x="410" y="161" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[10.5px] font-bold">
                notFound() /
              </text>
              <text x="410" y="176" textAnchor="middle" className="fill-cyan-600 dark:fill-cyan-400 text-[10.5px] font-bold">
                redirect()?
              </text>

              {/* Right from Diamond 2 -> not-found.tsx */}
              <path d="M 476 165 L 518 165 L 518 124 L 548 124" fill="none" strokeWidth="2" className="stroke-cyan-500" markerEnd="url(#m13-p2-cyan)" />
              <rect x="484" y="136" width="28" height="17" rx="4" className="fill-cyan-100 dark:fill-cyan-950 stroke-cyan-400" strokeWidth="1" />
              <text x="498" y="148" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-300 text-[9.5px] font-bold">
                YA
              </text>
              <rect x="554" y="92" width="388" height="64" rx="12" className="fill-cyan-50 dark:fill-cyan-950/35 stroke-cyan-500" strokeWidth="1.8" />
              <text x="748" y="116" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-300 text-[11.5px] font-bold">
                not-found.tsx (HTTP 404) &amp; Router Control Flow
              </text>
              <text x="748" y="135" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[10px]">
                Dilewati error.tsx! Aturan: JANGAN taruh di dalam try/catch agar tidak tertelan!
              </text>
            </g>

            {/* UNCAUGHT CRASH BUBBLING */}
            <g className={`transition-opacity duration-200 ${dimCrash}`}>
              <path d="M 410 211 L 410 278 L 486 278" fill="none" strokeWidth="2" className="stroke-rose-500" markerEnd="url(#m13-p2-rose)" />
              <rect x="416" y="236" width="64" height="20" rx="5" className="fill-rose-100 dark:fill-rose-950 stroke-rose-400" strokeWidth="1" />
              <text x="448" y="249" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[10px] font-bold">
                Uncaught!
              </text>

              {/* Diamond 3: Crash di page.tsx? */}
              <polygon points="562,232 636,278 562,324 488,278" className="fill-white dark:fill-zinc-900 stroke-indigo-500" strokeWidth="2" />
              <text x="562" y="274" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[10.5px] font-bold">
                Crash di dalam
              </text>
              <text x="562" y="289" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[10.5px] font-bold">
                page.tsx Segmen?
              </text>

              {/* YA -> segmen error.tsx */}
              <path d="M 636 278 L 664 278 L 664 222 L 690 222" fill="none" strokeWidth="2" className="stroke-indigo-500" markerEnd="url(#m13-p2-indigo)" />
              <rect x="646" y="238" width="32" height="17" rx="4" className="fill-indigo-100 dark:fill-indigo-950 stroke-indigo-400" strokeWidth="1" />
              <text x="662" y="250" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[9.5px] font-bold">
                YA
              </text>

              <rect x="696" y="186" width="246" height="72" rx="12" className="fill-indigo-50 dark:fill-indigo-950/40 stroke-indigo-500" strokeWidth="1.8" />
              <text x="819" y="209" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[11px] font-bold">
                src/app/tasks/error.tsx (&apos;use client&apos;)
              </text>
              <text x="819" y="226" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[9.5px]">
                Navbar tetap hidup! Tampilkan error.digest
              </text>
              <text x="819" y="241" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[9.5px] font-mono">
                Tombol retry() ➔ Refresh Server Segmen
              </text>

              {/* TIDAK (Layout crash) -> Bubbling up to Parent / global-error.tsx */}
              <path d="M 636 278 L 664 278 L 664 310 L 690 310" fill="none" strokeWidth="2" className="stroke-rose-500" markerEnd="url(#m13-p2-rose)" />
              <rect x="696" y="274" width="246" height="72" rx="12" className="fill-rose-50 dark:fill-rose-950/40 stroke-rose-500" strokeWidth="1.8" />
              <text x="819" y="297" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[11px] font-bold">
                ↑ Bubble Up: error.tsx Induk / global-error
              </text>
              <text x="819" y="314" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[9.5px]">
                Crash di layout.tsx tidak tertangkap segmen sama!
              </text>
              <text x="819" y="329" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[9.5px] font-mono">
                Root layout crash ➔ global-error (&lt;html&gt;&lt;body&gt;)
              </text>
            </g>
          </svg>
        </div>
      </div>
    );
  }

  // Pillar 3: Pre-Deploy Quality Gate & Observability Feedback Loop
  const dimGate = p3Focus === 'reverse' ? 'opacity-25' : 'opacity-100';
  const dimReverse = p3Focus === 'gate' ? 'opacity-25' : 'opacity-100';

  return (
    <div className="rounded-2xl border border-emerald-200/80 dark:border-emerald-900/60 bg-gradient-to-br from-emerald-50/45 via-white to-cyan-50/35 dark:from-zinc-950 dark:via-zinc-900/90 dark:to-emerald-950/25 p-4 sm:p-5 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/70 dark:border-zinc-800 pb-2.5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
          <Search className="w-4 h-4" />
          <span>Flowchart Pilar 4: Local Quality Gate &amp; Observability Feedback Loop</span>
        </div>
        <div className="flex items-center gap-1 text-[11px]">
          {(
            [
              { id: 'all', label: 'Siklus Penuh' },
              { id: 'gate', label: '1. Pre-Deploy Gate' },
              { id: 'reverse', label: '2. Reverse Prompt Loop' },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setP3Focus(btn.id)}
              className={`px-2 py-0.5 rounded-md font-semibold transition-colors cursor-pointer ${
                p3Focus === btn.id
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 960 325"
          className="w-full min-w-[740px] h-auto select-none"
          role="img"
          aria-label="Flowchart Quality Gate Lokal dan Siklus Reverse Prompting Vercel Runtime Logs"
        >
          <defs>
            <marker id="m13-p3-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-zinc-500 dark:fill-zinc-400" />
            </marker>
            <marker id="m13-p3-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-emerald-500" />
            </marker>
            <marker id="m13-p3-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-rose-500" />
            </marker>
            <marker id="m13-p3-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-amber-500" />
            </marker>
            <marker id="m13-p3-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-indigo-500" />
            </marker>
          </defs>

          {/* GATE LANE */}
          <g className={`transition-opacity duration-200 ${dimGate}`}>
            <rect x="14" y="34" width="106" height="50" rx="25" className="fill-emerald-600 dark:fill-emerald-500" />
            <text x="67" y="56" textAnchor="middle" className="fill-white text-[11px] font-bold">
              Siap Push?
            </text>
            <text x="67" y="71" textAnchor="middle" className="fill-emerald-100 text-[9.5px]">
              Cek Lokal
            </text>

            <path d="M 120 59 L 154 59" fill="none" strokeWidth="2" className="stroke-zinc-400 dark:stroke-zinc-500" markerEnd="url(#m13-p3-slate)" />

            <rect x="158" y="16" width="210" height="86" rx="12" className="fill-white dark:fill-zinc-900 stroke-emerald-400 dark:stroke-emerald-700" strokeWidth="1.8" />
            <text x="263" y="37" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11.5px] font-bold">
              3 Gerbang Kualitas Lokal
            </text>
            <text x="263" y="55" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10px] font-mono">
              1. npx tsc --noEmit
            </text>
            <text x="263" y="70" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10px] font-mono">
              2. npm run lint (ESLint CLI)
            </text>
            <text x="263" y="85" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10px] font-mono">
              3. npm run build (Turbopack)
            </text>

            <path d="M 368 59 L 402 59" fill="none" strokeWidth="2" className="stroke-zinc-400 dark:stroke-zinc-500" markerEnd="url(#m13-p3-slate)" />

            {/* Diamond 1: Lolos? */}
            <polygon points="462,16 522,59 462,102 402,59" className="fill-white dark:fill-zinc-900 stroke-emerald-500" strokeWidth="2" />
            <text x="462" y="55" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[10.5px] font-bold">
              3 Gate
            </text>
            <text x="462" y="70" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10.5px] font-bold">
              Lolos 0 Err?
            </text>

            {/* TIDAK LOOP BACK */}
            <path
              d="M 462 102 L 462 132 L 263 132 L 263 107"
              fill="none"
              strokeWidth="1.8"
              strokeDasharray="4 3"
              className="stroke-rose-500"
              markerEnd="url(#m13-p3-rose)"
            />
            <rect x="292" y="120" width="144" height="20" rx="5" className="fill-rose-100 dark:fill-rose-950 stroke-rose-400" strokeWidth="1" />
            <text x="364" y="133" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.5px] font-bold">
              TIDAK: Perbaiki Kode Lokal!
            </text>

            {/* YA -> Push & Live */}
            <path d="M 522 59 L 570 59" fill="none" strokeWidth="2" className="stroke-emerald-500" markerEnd="url(#m13-p3-emerald)" />
            <rect x="530" y="35" width="30" height="17" rx="4" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-400" strokeWidth="1" />
            <text x="545" y="47" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9.5px] font-bold">
              YA
            </text>

            <rect x="574" y="24" width="166" height="70" rx="12" className="fill-cyan-50 dark:fill-cyan-950/35 stroke-cyan-500" strokeWidth="1.8" />
            <text x="657" y="47" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-300 text-[11px] font-bold">
              Push &amp; Live Vercel
            </text>
            <text x="657" y="64" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[9.5px]">
              Build Logs + Runtime Logs
            </text>
            <text x="657" y="79" textAnchor="middle" className="fill-zinc-500 text-[9.5px]">
              (Smoke Test Rute Vital)
            </text>
          </g>

          {/* OBSERVABILITY & REVERSE PROMPTING LOOP */}
          <g className={`transition-opacity duration-200 ${dimReverse}`}>
            <path d="M 740 59 L 774 59" fill="none" strokeWidth="2" className="stroke-zinc-400 dark:stroke-zinc-500" markerEnd="url(#m13-p3-slate)" />

            {/* Diamond 2: Insiden 500? */}
            <polygon points="846,15 916,59 846,103 776,59" className="fill-white dark:fill-zinc-900 stroke-rose-500" strokeWidth="2" />
            <text x="846" y="55" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[10.5px] font-bold">
              Insiden /
            </text>
            <text x="846" y="70" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10.5px] font-bold">
              Error 500?
            </text>

            {/* NO -> HEALTHY */}
            <path d="M 916 59 L 934 59 L 934 132" fill="none" strokeWidth="2" className="stroke-emerald-500" markerEnd="url(#m13-p3-emerald)" />
            <rect x="910" y="84" width="44" height="17" rx="4" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-400" strokeWidth="1" />
            <text x="932" y="96" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-bold">
              TIDAK
            </text>
            <rect x="882" y="136" width="74" height="24" rx="6" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-500" strokeWidth="1.2" />
            <text x="919" y="151" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold">
              ✓ 200 Sehat
            </text>

            {/* YES -> DOWN TO RUNTIME LOGS */}
            <path d="M 846 103 L 846 184" fill="none" strokeWidth="2" className="stroke-rose-500" markerEnd="url(#m13-p3-rose)" />
            <rect x="828" y="128" width="36" height="17" rx="4" className="fill-rose-100 dark:fill-rose-950 stroke-rose-400" strokeWidth="1" />
            <text x="846" y="140" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.5px] font-bold">
              YA
            </text>

            {/* Step A: Digest Correlation */}
            <rect x="650" y="188" width="234" height="68" rx="12" className="fill-white dark:fill-zinc-900 stroke-cyan-500" strokeWidth="1.8" />
            <text x="767" y="210" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-300 text-[11px] font-bold">
              Cocokkan Digest ID &amp; Logs
            </text>
            <text x="767" y="227" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[10px] font-mono">
              Browser Digest &rarr; Project ➔ Logs
            </text>
            <text x="767" y="242" textAnchor="middle" className="fill-zinc-500 text-[9.5px]">
              Ambil stack trace + rute pemicu
            </text>

            {/* Arrow Left */}
            <path d="M 650 222 L 598 222" fill="none" strokeWidth="2" className="stroke-amber-500" markerEnd="url(#m13-p3-amber)" />

            {/* Diamond 3: Secret Scrub */}
            <polygon points="528,176 594,222 528,268 462,222" className="fill-white dark:fill-zinc-900 stroke-amber-500" strokeWidth="2" />
            <text x="528" y="218" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[10.5px] font-bold">
              Secret Keys
            </text>
            <text x="528" y="233" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[10.5px] font-bold">
              Disensor?
            </text>
            <rect x="442" y="274" width="174" height="22" rx="6" className="fill-rose-50 dark:fill-rose-950/60 stroke-rose-400" strokeWidth="1" />
            <text x="529" y="289" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9.5px] font-bold">
              ✗ Dilarang paste sb_secret_... ke AI!
            </text>

            {/* Arrow Left -> Reverse Prompt */}
            <path d="M 462 222 L 406 222" fill="none" strokeWidth="2" className="stroke-indigo-500" markerEnd="url(#m13-p3-indigo)" />
            <rect x="415" y="198" width="34" height="17" rx="4" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-400" strokeWidth="1" />
            <text x="432" y="210" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9.5px] font-bold">
              YA
            </text>

            <rect x="158" y="186" width="242" height="72" rx="12" className="fill-indigo-50 dark:fill-indigo-950/40 stroke-indigo-500" strokeWidth="1.8" />
            <text x="279" y="209" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[11px] font-bold">
              Structured Reverse Prompting
            </text>
            <text x="279" y="226" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[9.5px]">
              Kirim Rute + Digest Trace + Nama Key Saja
            </text>
            <text x="279" y="242" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[9.5px] font-mono">
              AI Diagnosis ➔ Patch Kode / Env Scope
            </text>

            {/* Feedback Loop Back to Quality Gate */}
            <path
              d="M 158 222 L 136 222 L 136 82 L 154 82"
              fill="none"
              strokeWidth="2"
              strokeDasharray="4 3"
              className="stroke-indigo-500"
              markerEnd="url(#m13-p3-indigo)"
            />
            <text x="76" y="158" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[9.5px] font-bold">
              Uji Ulang Fix
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
