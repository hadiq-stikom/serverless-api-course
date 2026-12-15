'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Server, Flame, Snowflake, MapPin, AlertTriangle, CheckCircle2 } from 'lucide-react';

export function ColdStartRegionAnimator() {
  const [region, setRegion] = useState<'iad1' | 'sin1'>('sin1');
  const [containerState, setContainerState] = useState<'cold' | 'warm'>('cold');
  const [dbQueries, setDbQueries] = useState<number>(2);

  const coldStartPenaltyMs = containerState === 'cold' ? 520 : 0;
  const userToVercelMs = region === 'sin1' ? 28 : 210; // From Indonesia
  const vercelToSupabaseMs = region === 'sin1' ? 14 : 230; // Supabase Singapore ap-southeast-1
  const dbComputeMs = 15;
  const totalNetworkDbMs = dbQueries * (vercelToSupabaseMs + dbComputeMs);
  const totalMs = coldStartPenaltyMs + userToVercelMs + totalNetworkDbMs;

  const isOptimal = region === 'sin1' && containerState === 'warm';
  const hasCrossRegionPenalty = region === 'iad1';

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            <MapPin className="w-3.5 h-3.5" />
            Serverless Runtime &amp; Region Co-location
          </span>
          <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
            Kalkulator Cold Start &amp; Dampak Region Co-location (Vercel ↔ Supabase)
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRegion('sin1')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
              region === 'sin1'
                ? 'bg-emerald-600 text-white'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            Vercel sin1 (Singapore)
          </button>
          <button
            type="button"
            onClick={() => setRegion('iad1')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
              region === 'iad1'
                ? 'bg-rose-600 text-white'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            Vercel iad1 (US East Default)
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 space-y-2.5">
          <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Kondisi Serverless Container</div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setContainerState('cold')}
              className={`flex items-center justify-center gap-1.5 p-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                containerState === 'cold'
                  ? 'bg-sky-100 dark:bg-sky-950/70 border-sky-500 text-sky-800 dark:text-sky-200'
                  : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Snowflake className="w-3.5 h-3.5" />
              Cold Start (+520ms)
            </button>
            <button
              type="button"
              onClick={() => setContainerState('warm')}
              className={`flex items-center justify-center gap-1.5 p-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                containerState === 'warm'
                  ? 'bg-amber-100 dark:bg-amber-950/70 border-amber-500 text-amber-800 dark:text-amber-200'
                  : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              Warm Instance (0ms)
            </button>
          </div>
        </div>

        <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-zinc-900 dark:text-zinc-100">
            <span>Jumlah Round-Trip Kueri SQL ke Supabase (sin1)</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">{dbQueries}x Kueri</span>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => setDbQueries(count)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                  dbQueries === count
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {count}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Latency Breakdown Visualization */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 font-bold text-zinc-900 dark:text-zinc-100">
            <Server className="w-4 h-4 text-indigo-500" />
            User Indonesia ➔ Vercel ({region}) ➔ Supabase Postgres (ap-southeast-1 Singapore)
          </div>
          <span
            className={`px-2.5 py-0.5 rounded-full font-mono font-bold ${
              totalMs > 700
                ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                : totalMs > 300
                  ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                  : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
            }`}
          >
            Total Latency: {totalMs} ms
          </span>
        </div>

        <div className="h-4 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden flex">
          {coldStartPenaltyMs > 0 && (
            <motion.div
              animate={{ width: `${(coldStartPenaltyMs / 1800) * 100}%` }}
              className="h-full bg-sky-500"
              title={`Cold Start: ${coldStartPenaltyMs}ms`}
            />
          )}
          <motion.div
            animate={{ width: `${(userToVercelMs / 1800) * 100}%` }}
            className="h-full bg-indigo-500"
            title={`User -> Vercel: ${userToVercelMs}ms`}
          />
          <motion.div
            animate={{ width: `${(totalNetworkDbMs / 1800) * 100}%` }}
            className="h-full bg-rose-500"
            title={`Vercel <-> Supabase (${dbQueries}x): ${totalNetworkDbMs}ms`}
          />
        </div>

        <div className="flex flex-wrap gap-4 text-[11px] text-zinc-600 dark:text-zinc-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
            Cold Start: <strong>{coldStartPenaltyMs}ms</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
            User ➔ Function: <strong>{userToVercelMs}ms</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            Function ↔ Supabase ({dbQueries}x): <strong>{totalNetworkDbMs}ms</strong>
          </span>
        </div>

        <div
          className={`p-3 rounded-lg border text-xs flex items-start gap-2 ${
            hasCrossRegionPenalty
              ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
              : isOptimal
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-200'
          }`}
        >
          {hasCrossRegionPenalty ? (
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
          )}
          <span>
            {hasCrossRegionPenalty
              ? `Peringatan Cross-Region Latency! Vercel default (iad1 US East) memaksa setiap ${dbQueries} kueri SQL menempuh perjalanan bolak-balik Amerika ⇄ Singapura. Ubah Function Region di Vercel Settings ke sin1 (Singapore) atau pasang export const preferredRegion = 'sin1'!`
              : isOptimal
                ? 'Optimal Co-location! Vercel sin1 berada di satu kota dengan Supabase Singapore sehingga latency antar-server hanya ~14ms per round-trip.'
                : 'Region sudah co-located di Singapore (sin1), namun instance baru bangkit dari kondisi idle (Cold Start) sehingga ada jeda inisialisasi runtime Node.js ~520ms pada request pertama.'}
          </span>
        </div>
      </div>
    </div>
  );
}
