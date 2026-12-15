'use client';

import React, { useState } from 'react';
import { KeyRound, Eye, EyeOff, RefreshCw, AlertTriangle, CheckCircle2, Server, Globe } from 'lucide-react';

type EnvVarKey =
  | 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY'
  | 'SUPABASE_SECRET_KEY'
  | 'NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME'
  | 'CLOUDINARY_API_SECRET';

interface EnvVarMeta {
  key: EnvVarKey;
  sampleValue: string;
  scopeNote: string;
  isPublic: boolean;
  layer: string;
}

const ENV_VARS: EnvVarMeta[] = [
  {
    key: 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
    sampleValue: 'sb_publishable_x9K2mPqR...',
    scopeNote: 'Aman diekspos ke browser karena dilindungi RLS PostgreSQL.',
    isPublic: true,
    layer: 'Build-Time JS Bundle (Browser & Server)',
  },
  {
    key: 'SUPABASE_SECRET_KEY',
    sampleValue: 'sb_secret_88ZfLw91...',
    scopeNote: 'DILARANG diberi prefix NEXT_PUBLIC_! Bypass RLS, khusus Server/Cron.',
    isPublic: false,
    layer: 'Server Runtime Only (Node.js Lambda)',
  },
  {
    key: 'NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME',
    sampleValue: 'dk8odyssey_cloud',
    scopeNote: 'Dibutuhkan komponen gambar Client & Direct Upload widget.',
    isPublic: true,
    layer: 'Build-Time JS Bundle (Browser & Server)',
  },
  {
    key: 'CLOUDINARY_API_SECRET',
    sampleValue: 'cld_sec_9a7b6c5d...',
    scopeNote: 'Khusus Route Handler/Server Action untuk tanda tangan upload & delete.',
    isPublic: false,
    layer: 'Server Runtime Only (Node.js Lambda)',
  },
];

export function VercelEnvScopesAnimator() {
  const [selectedEnv, setSelectedEnv] = useState<EnvVarKey>('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY');
  const [targetScope, setTargetScope] = useState<'Production' | 'Preview' | 'Development'>('Preview');
  const [editedWithoutRedeploy, setEditedWithoutRedeploy] = useState(false);

  const activeMeta = ENV_VARS.find((item) => item.key === selectedEnv) ?? ENV_VARS[0];
  const hasStaleInlineTrap = activeMeta.isPublic && editedWithoutRedeploy;

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            <KeyRound className="w-3.5 h-3.5" />
            Env Scopes &amp; Build-Time Inlining
          </span>
          <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
            Vercel Environment Scopes &amp; Jebakan Pembekuan Nilai NEXT_PUBLIC_*
          </h4>
        </div>

        {/* Scope selector */}
        <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
          {(['Production', 'Preview', 'Development'] as const).map((scope) => (
            <button
              key={scope}
              type="button"
              onClick={() => setTargetScope(scope)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                targetScope === scope
                  ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {scope}
            </button>
          ))}
        </div>
      </div>

      {/* Env Variable Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {ENV_VARS.map((item) => {
          const isSelected = item.key === selectedEnv;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setSelectedEnv(item.key);
                setEditedWithoutRedeploy(false);
              }}
              className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                  : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40 hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-100 truncate">
                  {item.key}
                </span>
                <span
                  className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                    item.isPublic
                      ? 'bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300'
                      : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {item.isPublic ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  {item.isPublic ? 'PUBLIC (Browser)' : 'SERVER ONLY'}
                </span>
              </div>
              <div className="text-[11px] text-zinc-600 dark:text-zinc-400">{item.scopeNote}</div>
            </button>
          );
        })}
      </div>

      {/* Build-time Inlining vs Runtime Read Simulator */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 p-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
              Simulasi Edit Nilai di Dashboard Vercel ({targetScope} Scope)
            </div>
            <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Uji apa yang terjadi jika Anda mengubah value variabel ini lalu lupa menekan tombol Redeploy:
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setEditedWithoutRedeploy(true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                editedWithoutRedeploy
                  ? 'bg-amber-600 text-white'
                  : 'bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200'
              }`}
            >
              Simulasikan Edit (Tanpa Redeploy)
            </button>
            {editedWithoutRedeploy && (
              <button
                type="button"
                onClick={() => setEditedWithoutRedeploy(false)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Redeploy Build
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 font-mono space-y-1.5">
            <div className="text-zinc-400 flex items-center gap-1.5">
              {activeMeta.isPublic ? (
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
              ) : (
                <Server className="w-3.5 h-3.5 text-rose-400" />
              )}
              <span>Hasil Kompilasi ({activeMeta.layer})</span>
            </div>
            {activeMeta.isPublic ? (
              <div className="text-cyan-300">
                const key = &quot;
                {hasStaleInlineTrap ? `${activeMeta.sampleValue}_OLD_FROZEN` : `${activeMeta.sampleValue}_ACTIVE`}
                &quot;;
              </div>
            ) : (
              <div className="text-emerald-300">
                {`// Dibaca dinamis via process.env.${activeMeta.key}`}
                <br />
                {`// Client bundle: undefined (Aman 100%!)`}
              </div>
            )}
          </div>

          <div
            className={`p-3 rounded-lg border flex items-start gap-2.5 ${
              hasStaleInlineTrap
                ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
            }`}
          >
            {hasStaleInlineTrap ? (
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
            )}
            <div className="text-[11px] leading-relaxed">
              {hasStaleInlineTrap ? (
                <>
                  <strong>Jebakan Build-Time Inlining!</strong> Variabel <code>NEXT_PUBLIC_*</code> sudah dibekukan
                  ke dalam JS browser saat <code>next build</code> lampau. Nilai baru Anda TIDAK akan aktif sebelum
                  melakukan <strong>Redeploy</strong>!
                </>
              ) : !activeMeta.isPublic && editedWithoutRedeploy ? (
                <>
                  <strong>Aman &amp; Terisolasi!</strong> Variabel server dibaca dari <code>process.env</code> di Node.js
                  runtime (jika memakai Dynamic API / <code>connection()</code>). Tetap disarankan redeploy agar konsisten
                  di seluruh Edge &amp; Serverless instances.
                </>
              ) : (
                <>
                  <strong>Konfigurasi Valid ({targetScope}):</strong>{' '}
                  {activeMeta.isPublic
                    ? `Jika Preview memakai project Supabase staging berbeda, atur nilai khusus pada scope Preview lalu rebuild.`
                    : `Rahasia ${activeMeta.key} tidak pernah masuk ke client chunk browser.`}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
