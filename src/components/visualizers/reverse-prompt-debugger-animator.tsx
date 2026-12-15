'use client';

import React, { useState } from 'react';
import { Sparkles, ShieldAlert, CheckCircle2, Copy, Check } from 'lucide-react';

type IncidentPreset = 'env-missing' | 'oauth-mismatch' | 'next-public-frozen';

export function ReversePromptDebuggerAnimator() {
  const [incident, setIncident] = useState<IncidentPreset>('oauth-mismatch');
  const [copied, setCopied] = useState(false);

  const presets: Record<
    IncidentPreset,
    {
      label: string;
      rawLog: string;
      secretScrubbedNote: string;
      reversePrompt: string;
      rootCauseFix: string;
    }
  > = {
    'oauth-mismatch': {
      label: 'Login Preview PR Mental ke localhost:3000!',
      rawLog: `[Runtime Log] GET /auth/callback 500
AuthApiError: redirect_to "https://taskflow-git-feature-ui-hadiq.vercel.app/auth/callback" not allowed
Note: emailRedirectTo was built from http://localhost:3000
SUPABASE_SECRET_KEY=sb_secret_REDACTED_DO_NOT_PASTE`,
      secretScrubbedNote: 'Nilai asli sb_secret_... & CLOUDINARY_API_SECRET otomatis disensor sebelum dikirim ke AI!',
      reversePrompt: `Bertindaklah sebagai Senior Next.js 16 & Supabase Auth Engineer.
Konteks: Preview Deployment di Vercel (*.vercel.app) mengalami kegagalan redirect saat login OAuth/Magic Link karena callback URL mengarah ke http://localhost:3000.
Log Server: "AuthApiError: redirect_to not allowed" pada rute /auth/callback.
Instruksi:
1. Periksa fungsi helper auth/origin di src/app/login & src/app/auth/callback/route.ts agar otomatis membaca origin aktif (window.location.origin / request.nextUrl.origin / NEXT_PUBLIC_SITE_URL) tanpa hardcode localhost.
2. Jelaskan wildcard Redirect URL (https://*.vercel.app/**) yang harus saya tambahkan di Supabase Authentication -> URL Configuration.`,
      rootCauseFix:
        'Tambahkan https://*.vercel.app/** pada Redirect URLs di Supabase Dashboard dan buat resolver origin dinamis untuk browser & Server Route Handler.',
    },
    'env-missing': {
      label: '500 Missing CLOUDINARY_API_SECRET di Preview',
      rawLog: `[Runtime Log] POST /api/media/sign status=500 region=sin1 digest=2948104721
Error: Missing required environment variable CLOUDINARY_API_SECRET
Scope: Preview (only checked for Production in Vercel Settings!)`,
      secretScrubbedNote: 'Jangan pernah paste nilai API Secret ke prompt AI — cukup sebutkan NAMA KEY variabelnya.',
      reversePrompt: `Bertindaklah sebagai DevOps & Next.js 16 Reliability Engineer.
Rute /api/media/sign menghasilkan HTTP 500 dengan Digest 2948104721 hanya pada URL Preview Deployment, padahal Production berjalan normal.
Log Vercel: "Missing required environment variable CLOUDINARY_API_SECRET".
Instruksi:
1. Periksa cara pembacaan process.env.CLOUDINARY_API_SECRET di route handler tersebut dan tambahkan validasi error eksplisit yang informatif tanpa membocorkan nilai key.
2. Berikan checklist langkah perbaikan scope Environment Variables (centang Preview & Production) di Vercel Dashboard.`,
      rootCauseFix:
        'Centang ketiga scope (Production, Preview, Development) pada Environment Variables di Vercel Dashboard lalu trigger Redeploy.',
    },
    'next-public-frozen': {
      label: 'URL Supabase Lama Nyangkut Meski Env Sudah Diedit',
      rawLog: `[Browser Console] Failed to load resource: net::ERR_NAME_NOT_RESOLVED
https://old-deleted-project.supabase.co/rest/v1/tasks
(Padahal di Vercel Env Settings sudah diganti ke project baru 5 menit lalu!)`,
      secretScrubbedNote: 'Hanya menggunakan nama variabel NEXT_PUBLIC_SUPABASE_URL — zero credential leakage.',
      reversePrompt: `Bertindaklah sebagai Next.js 16 Build & Deployment Specialist.
Setelah saya memperbarui NEXT_PUBLIC_SUPABASE_URL di Vercel Dashboard, aplikasi live di *.vercel.app masih menembak URL Supabase lama di browser DevTools.
Instruksi:
1. Jelaskan bagaimana mekanisme build-time inlining Next.js membekukan variabel NEXT_PUBLIC_* ke bundle JS.
2. Pastikan file src/lib/supabase/client.ts & server.ts mengakses env key secara langsung (bukan dynamic process.env[key]) dan berikan langkah Redeploy without Build Cache di Vercel.`,
      rootCauseFix:
        'Lakukan Redeploy (tanpa build cache) di Vercel Deployments agar Turbopack meng-inline nilai NEXT_PUBLIC_* yang baru ke client JS bundle.',
    },
  };

  const active = presets[incident];

  const handleCopyPrompt = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(active.reversePrompt).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            <Sparkles className="w-3.5 h-3.5" />
            Structured Reverse Prompting
          </span>
          <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
            Ekstraksi Log Error Vercel ➔ Reverse Prompt Presisi Tanpa Bocor Secret
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {(Object.keys(presets) as IncidentPreset[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setIncident(id);
                setCopied(false);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                incident === id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {presets[id].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Raw Log + Security Scrub Warning */}
        <div className="space-y-3">
          <div className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
            1. Potongan Vercel Runtime Log Mentah
          </div>
          <pre className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-[11px] text-rose-300 whitespace-pre-wrap overflow-x-auto">
            {active.rawLog}
          </pre>
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-start gap-2 text-[11px] text-amber-800 dark:text-amber-200">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
            <span>
              <strong>Secret Hygiene Rule:</strong> {active.secretScrubbedNote}
            </span>
          </div>
        </div>

        {/* Structured Reverse Prompt Output */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
              2. Reverse Prompt Terstruktur (Siap Kirim ke AI Agent)
            </span>
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-indigo-100 dark:hover:bg-indigo-950 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Tersalin!' : 'Salin Prompt'}
            </button>
          </div>
          <pre className="p-3.5 rounded-xl bg-zinc-950 border border-indigo-900/60 font-mono text-[11px] text-indigo-200 whitespace-pre-wrap overflow-x-auto">
            {active.reversePrompt}
          </pre>
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-start gap-2 text-[11px] text-emerald-800 dark:text-emerald-200">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
            <span>
              <strong>Root Cause &amp; Resolusi:</strong> {active.rootCauseFix}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
