'use client';

import React, { useState } from 'react';
import { Activity, Search, AlertOctagon, Clock, MapPin } from 'lucide-react';

interface LogRow {
  id: string;
  time: string;
  level: 'ERROR' | 'WARN' | 'INFO';
  status: number;
  method: string;
  path: string;
  region: string;
  digest?: string;
  message: string;
}

const SAMPLE_LOGS: LogRow[] = [
  {
    id: 'l1',
    time: '14:22:08.114',
    level: 'INFO',
    status: 200,
    method: 'GET',
    path: '/tasks',
    region: 'sin1',
    message: 'SSR render /tasks selesai dalam 112ms (Authenticated: member@kampus.ac.id)',
  },
  {
    id: 'l2',
    time: '14:22:19.842',
    level: 'WARN',
    status: 403,
    method: 'POST',
    path: '/tasks/admin',
    region: 'sin1',
    message: 'RBAC Guard: user member mencoba mutasi admin -> ditolak 403 Forbidden',
  },
  {
    id: 'l3',
    time: '14:22:41.509',
    level: 'ERROR',
    status: 500,
    method: 'POST',
    path: '/api/media/sign',
    region: 'sin1',
    digest: '2948104721',
    message:
      'TypeError: Cannot read properties of undefined (process.env.CLOUDINARY_API_SECRET missing on Preview Scope!)',
  },
  {
    id: 'l4',
    time: '14:23:02.011',
    level: 'ERROR',
    status: 500,
    method: 'GET',
    path: '/auth/callback',
    region: 'sin1',
    digest: '991044218',
    message: 'AuthApiError: redirect_to "https://taskflow-git-feat.vercel.app/auth/callback" not in Supabase Allowlist',
  },
];

export function VercelLogsInspectorAnimator() {
  const [filterLevel, setFilterLevel] = useState<'ALL' | 'ERROR' | 'WARN' | 'INFO'>('ALL');
  const [digestSearch, setDigestSearch] = useState<string>('2948104721');
  const [selectedId, setSelectedId] = useState<string>('l3');

  const filtered = SAMPLE_LOGS.filter((row) => {
    const levelMatch = filterLevel === 'ALL' || row.level === filterLevel;
    const queryMatch =
      digestSearch.trim() === '' ||
      (row.digest ?? '').includes(digestSearch.trim()) ||
      row.path.toLowerCase().includes(digestSearch.trim().toLowerCase()) ||
      row.message.toLowerCase().includes(digestSearch.trim().toLowerCase());
    return levelMatch && queryMatch;
  });

  const activeLog = SAMPLE_LOGS.find((r) => r.id === selectedId) ?? filtered[0] ?? SAMPLE_LOGS[2];

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
            <Activity className="w-3.5 h-3.5" />
            Vercel Observability • Runtime Logs
          </span>
          <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
            Filter Vercel Runtime Logs &amp; Pelacakan Error Digest ID
          </h4>
        </div>

        {/* Search & Level Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={digestSearch}
              onChange={(e) => setDigestSearch(e.target.value)}
              placeholder="Cari Digest / Route..."
              className="pl-8 pr-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs font-mono text-zinc-900 dark:text-zinc-100 w-44"
            />
          </div>
          {(['ALL', 'ERROR', 'WARN', 'INFO'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setFilterLevel(lvl);
                if (lvl === 'ALL') setDigestSearch('');
              }}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-bold cursor-pointer ${
                filterLevel === lvl
                  ? 'bg-indigo-600 text-white'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Log Stream Table */}
      <div className="rounded-xl bg-zinc-950 border border-zinc-800 overflow-hidden">
        <div className="px-4 py-2 bg-zinc-900 border-b border-zinc-800 text-[11px] font-mono text-zinc-400 flex items-center justify-between">
          <span>Logs Stream • Region sin1 (Singapore) • Klik baris untuk bedah detail</span>
          <button
            type="button"
            onClick={() => {
              setFilterLevel('ALL');
              setDigestSearch('');
            }}
            className="text-cyan-400 hover:underline cursor-pointer"
          >
            Tampilkan Semua Log ({SAMPLE_LOGS.length})
          </button>
        </div>

        <div className="divide-y divide-zinc-800/80 font-mono text-[11px]">
          {filtered.length === 0 ? (
            <div className="p-4 text-center text-zinc-500">
              Tidak ada log cocok dengan filter &quot;{digestSearch}&quot;. Klik &quot;Tampilkan Semua Log&quot;.
            </div>
          ) : (
            filtered.map((row) => {
              const isSelected = activeLog.id === row.id;
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => setSelectedId(row.id)}
                  className={`w-full text-left px-4 py-2.5 flex flex-wrap sm:flex-nowrap items-center gap-3 transition-colors cursor-pointer ${
                    isSelected ? 'bg-indigo-950/50' : 'hover:bg-zinc-900/80'
                  }`}
                >
                  <span className="text-zinc-500 shrink-0">{row.time}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded font-bold shrink-0 ${
                      row.level === 'ERROR'
                        ? 'bg-rose-950 text-rose-400 border border-rose-800'
                        : row.level === 'WARN'
                          ? 'bg-amber-950 text-amber-400 border border-amber-800'
                          : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                    }`}
                  >
                    {row.status} {row.level}
                  </span>
                  <span className="text-cyan-400 font-bold shrink-0">
                    {row.method} {row.path}
                  </span>
                  {row.digest && (
                    <span className="px-1.5 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 shrink-0">
                      digest:{row.digest}
                    </span>
                  )}
                  <span className="text-zinc-300 truncate">{row.message}</span>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Selected Log Detail */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-4 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100">
            <AlertOctagon className="w-4 h-4 text-rose-500" />
            Detail Insiden Server ({activeLog.path})
          </span>
          <div className="flex items-center gap-3 text-[11px] font-mono text-zinc-500">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" /> {activeLog.time}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" /> Region: {activeLog.region}
            </span>
          </div>
        </div>
        <p className="font-mono text-xs text-rose-600 dark:text-rose-400 bg-white dark:bg-zinc-900 p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800">
          {activeLog.message}
        </p>
        <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
          Di layar browser user Production, pesan sensitif ini disembunyikan oleh Next.js 16 menjadi &quot;Digest:{' '}
          {activeLog.digest ?? 'N/A'}&quot;. Admin cukup mengetikkan nomor Digest tersebut ke bilah pencarian Vercel
          Runtime Logs untuk melihat stack trace penuh di sisi server.
        </p>
      </div>
    </div>
  );
}
