'use client';

import React, { useState } from 'react';
import { GitBranch, ShieldCheck, Webhook, LockKeyhole } from 'lucide-react';

interface Module14PillarDiagramsProps {
  pillarIndex: number;
}

export function Module14PillarDiagrams({ pillarIndex }: Module14PillarDiagramsProps) {
  const [p0Focus, setP0Focus] = useState<'all' | 'cron' | 'webhook' | 'anomaly'>('all');
  const [p1Focus, setP1Focus] = useState<'all' | 'ok' | 'reject'>('all');
  const [p2Focus, setP2Focus] = useState<'all' | 'pass' | 'reject'>('all');
  const [p3Focus, setP3Focus] = useState<'both' | 'wrong' | 'right'>('both');

  // PILAR 1: State Lifecycle Tugas (Inspirasi Diagram Halaman 1: Bird's-Eye View Cron vs Webhook)
  if (pillarIndex === 0) {
    const dimCron = p0Focus !== 'all' && p0Focus !== 'cron' ? 'opacity-25' : 'opacity-100';
    const dimWebhook = p0Focus !== 'all' && p0Focus !== 'webhook' ? 'opacity-25' : 'opacity-100';
    const dimAnomaly = p0Focus !== 'all' && p0Focus !== 'anomaly' ? 'opacity-25' : 'opacity-100';

    return (
      <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50/40 via-white to-cyan-50/30 dark:from-zinc-950 dark:via-zinc-900/90 dark:to-indigo-950/25 p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-200/70 dark:border-zinc-800 pb-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
            <GitBranch className="w-4 h-4" />
            <span>Peta Siklus Tugas: Peran Cron Terjadwal vs Push Webhook</span>
          </div>
          <div className="flex flex-wrap items-center gap-1 text-[11px]">
            {(
              [
                { id: 'all', label: 'Semua Jalur' },
                { id: 'cron', label: 'Jalur Cron (Arsip)' },
                { id: 'webhook', label: 'Jalur Webhook (Sync)' },
                { id: 'anomaly', label: 'Anomali (needs_review)' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setP0Focus(btn.id)}
                className={`px-2 py-0.5 rounded-md font-semibold transition-colors cursor-pointer ${
                  p0Focus === btn.id
                    ? 'bg-indigo-600 text-white'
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
            viewBox="0 0 920 265"
            className="w-full min-w-[700px] h-auto select-none"
            role="img"
            aria-label="Diagram siklus state tugas dengan Cron Jobs dan Webhooks"
          >
            <defs>
              <marker id="m14-p0-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-indigo-500" />
              </marker>
              <marker id="m14-p0-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-emerald-500" />
              </marker>
              <marker id="m14-p0-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-amber-500" />
              </marker>
            </defs>

            {/* Central Active Tasks Node */}
            <rect x="28" y="82" width="220" height="76" rx="14" className="fill-blue-50 dark:fill-indigo-950/60 stroke-blue-400 dark:stroke-indigo-500" strokeWidth="2" />
            <text x="138" y="114" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[14px] font-bold">
              Tugas Aktif (tasks)
            </text>
            <text x="138" y="136" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-400 text-[11px] font-mono">
              is_archived = false
            </text>

            {/* Top Path: Webhook */}
            <g className={`transition-opacity duration-200 ${dimWebhook}`}>
              <path
                d="M 248 102 L 606 102"
                fill="none"
                className="stroke-emerald-500"
                strokeWidth="2.2"
                markerEnd="url(#m14-p0-emerald)"
              />
              <rect x="308" y="76" width="248" height="22" rx="6" className="fill-white dark:fill-zinc-900" />
              <text x="432" y="91" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-semibold">
                webhook sah (HMAC valid, payload lengkap)
              </text>

              <rect x="614" y="66" width="276" height="64" rx="14" className="fill-white dark:fill-zinc-900 stroke-emerald-400 dark:stroke-emerald-600" strokeWidth="1.8" />
              <text x="752" y="94" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[13px] font-bold">
                Tugas Dibuat / Diperbarui
              </text>
              <text x="752" y="114" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-mono">
                processed (todo / in_progress / done)
              </text>
            </g>

            {/* Bottom Path: Cron */}
            <g className={`transition-opacity duration-200 ${dimCron}`}>
              <path
                d="M 248 136 L 304 136 L 304 190 L 606 190"
                fill="none"
                className="stroke-indigo-500"
                strokeWidth="2.2"
                markerEnd="url(#m14-p0-blue)"
              />
              <rect x="322" y="164" width="268" height="22" rx="6" className="fill-white dark:fill-zinc-900" />
              <text x="456" y="179" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[11px] font-semibold">
                cron/schedule: done &gt; 7 hari (batch 100)
              </text>

              <rect x="614" y="156" width="276" height="64" rx="14" className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.8" />
              <text x="752" y="184" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[13px] font-bold">
                Tugas Diarsipkan (Cron)
              </text>
              <text x="752" y="204" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-400 text-[11px] font-mono">
                is_archived = true (Idempoten)
              </text>
            </g>

            {/* Anomaly / Needs Review Footer Callout */}
            <g className={`transition-opacity duration-200 ${dimAnomaly}`}>
              <path
                d="M 752 220 L 752 238 L 580 238"
                fill="none"
                className="stroke-amber-500"
                strokeWidth="1.6"
                strokeDasharray="4 3"
                markerEnd="url(#m14-p0-amber)"
              />
              <rect x="28" y="224" width="545" height="30" rx="8" className="fill-amber-50/90 dark:fill-amber-950/40 stroke-amber-300 dark:stroke-amber-800" strokeWidth="1.2" />
              <text x="42" y="243" className="fill-amber-900 dark:fill-amber-200 text-[11px] font-medium">
                needs_review (200 OK): webhook sah datang, namun target tugas sudah terarsip (is_archived = true)
              </text>
            </g>
          </svg>
        </div>
      </div>
    );
  }

  // PILAR 2: Decision Flow Horizontal Cron Security Gate (Inspirasi Diagram Halaman 3)
  if (pillarIndex === 1) {
    const dimOk = p1Focus === 'reject' ? 'opacity-25' : 'opacity-100';
    const dimReject = p1Focus === 'ok' ? 'opacity-25' : 'opacity-100';

    return (
      <div className="rounded-2xl border border-cyan-200/80 dark:border-cyan-900/60 bg-gradient-to-br from-cyan-50/40 via-white to-emerald-50/30 dark:from-zinc-950 dark:via-zinc-900/90 dark:to-cyan-950/25 p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-200/70 dark:border-zinc-800 pb-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
            <ShieldCheck className="w-4 h-4" />
            <span>Alur Keamanan Cron: Pengecualian Proxy, CRON_SECRET &amp; SUPABASE_SECRET_KEY</span>
          </div>
          <div className="flex items-center gap-1 text-[11px]">
            {(
              [
                { id: 'all', label: 'Semua Jalur' },
                { id: 'ok', label: 'Token Valid (200 OK)' },
                { id: 'reject', label: 'Token Salah/Kosong (401/500)' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setP1Focus(btn.id)}
                className={`px-2 py-0.5 rounded-md font-semibold transition-colors cursor-pointer ${
                  p1Focus === btn.id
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
            viewBox="0 0 940 245"
            className="w-full min-w-[700px] h-auto select-none"
            role="img"
            aria-label="Diagram alur keamanan endpoint Cron dengan CRON_SECRET"
          >
            <defs>
              <marker id="m14-p1-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-zinc-500 dark:fill-zinc-400" />
              </marker>
              <marker id="m14-p1-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-emerald-500" />
              </marker>
              <marker id="m14-p1-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-rose-500" />
              </marker>
            </defs>

            {/* 1. Vercel Cron / Schedule */}
            <rect x="16" y="34" width="185" height="66" rx="12" className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.6" />
            <text x="108" y="61" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[13px] font-bold">
              Vercel Cron/Schedule
            </text>
            <text x="108" y="81" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[11px] font-mono">
              GET + Bearer secret
            </text>

            {/* Arrow 1 -> 2 */}
            <path d="M 201 67 L 252 67" fill="none" className="stroke-zinc-400 dark:stroke-zinc-500" strokeWidth="1.8" markerEnd="url(#m14-p1-slate)" />

            {/* 2. src/proxy.ts Pengecualian Proxy */}
            <rect x="260" y="34" width="160" height="66" rx="12" className="fill-zinc-50 dark:fill-zinc-900/80 stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.6" strokeDasharray="4 2" />
            <text x="340" y="61" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[12px] font-bold">
              src/proxy.ts
            </text>
            <text x="340" y="81" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[10.5px] font-semibold">
              Pengecualian /api/cron
            </text>

            {/* Arrow 2 -> 3 */}
            <path d="M 420 67 L 468 67" fill="none" className="stroke-zinc-400 dark:stroke-zinc-500" strokeWidth="1.8" markerEnd="url(#m14-p1-slate)" />

            {/* 3. Route Handler */}
            <rect x="476" y="30" width="188" height="74" rx="12" className="fill-blue-50 dark:fill-indigo-950/60 stroke-blue-500 dark:stroke-indigo-400" strokeWidth="2" />
            <text x="570" y="59" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[13px] font-bold">
              Route handler
            </text>
            <text x="570" y="79" textAnchor="middle" className="fill-blue-700 dark:fill-indigo-300 text-[11px] font-mono">
              cek CRON_SECRET + connection()
            </text>

            {/* Success Branch -> Supabase */}
            <g className={`transition-opacity duration-200 ${dimOk}`}>
              <path d="M 664 67 L 728 67" fill="none" className="stroke-emerald-500" strokeWidth="2.2" markerEnd="url(#m14-p1-emerald)" />
              <text x="696" y="57" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-bold">
                cocok
              </text>

              <rect x="736" y="30" width="188" height="74" rx="12" className="fill-white dark:fill-zinc-900 stroke-emerald-400 dark:stroke-emerald-600" strokeWidth="1.8" />
              <text x="830" y="59" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[13px] font-bold">
                Supabase (Secret Key)
              </text>
              <text x="830" y="79" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-400 text-[11px]">
                batch 100 done ➔ arsip (200)
              </text>
            </g>

            {/* Reject Branch Downward */}
            <g className={`transition-opacity duration-200 ${dimReject}`}>
              <path d="M 570 104 L 570 156" fill="none" className="stroke-rose-500" strokeWidth="2.2" markerEnd="url(#m14-p1-rose)" />
              <rect x="578" y="118" width="142" height="22" rx="6" className="fill-white dark:fill-zinc-900" />
              <text x="584" y="133" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">
                tidak cocok / kosong
              </text>

              <rect x="456" y="164" width="228" height="64" rx="12" className="fill-rose-50/70 dark:fill-rose-950/30 stroke-rose-400 dark:stroke-rose-700" strokeWidth="1.8" />
              <text x="570" y="191" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[13px] font-bold">
                401 Unauthorized / 500
              </text>
              <text x="570" y="211" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[11px]">
                database tidak disentuh
              </text>
            </g>
          </svg>
        </div>
      </div>
    );
  }

  // PILAR 3: 5-Gate Vertical Validation Funnel Webhook (Inspirasi Diagram Halaman 6)
  if (pillarIndex === 2) {
    const dimPass = p2Focus === 'reject' ? 'opacity-25' : 'opacity-100';
    const dimReject = p2Focus === 'pass' ? 'opacity-25' : 'opacity-100';

    const steps = [
      { y: 14, label: '1. Baca raw body: await request.text()', err: null },
      { y: 74, label: '2. Regex ts (/^\\d+$/), usia ≤ 300s, & hex 64 sah?', err: '401 ditolak (anti RangeError)' },
      { y: 134, label: '3. HMAC(`${ts}.${rawBody}`) cocok via timingSafeEqual?', err: '401 ditolak (tamper/header)' },
      { y: 194, label: '4. JSON.parse() dan validasi skema Zod sah?', err: '400 payload salah' },
      { y: 254, label: '5. supabase.rpc("process_task_webhook") (1 transaksi ACID)', err: '500 rollback, boleh retry' },
    ];

    return (
      <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50/40 via-white to-rose-50/30 dark:from-zinc-950 dark:via-zinc-900/90 dark:to-indigo-950/25 p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-200/70 dark:border-zinc-800 pb-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
            <Webhook className="w-4 h-4" />
            <span>Funnel 5 Gerbang Webhook: Lolos Semua Pemeriksaan Sebelum Diproses</span>
          </div>
          <div className="flex items-center gap-1 text-[11px]">
            {(
              [
                { id: 'all', label: 'Semua Gerbang' },
                { id: 'pass', label: 'Jalur Lolos (200 OK)' },
                { id: 'reject', label: 'Jalur Penolakan (401/400/500)' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setP2Focus(btn.id)}
                className={`px-2 py-0.5 rounded-md font-semibold transition-colors cursor-pointer ${
                  p2Focus === btn.id
                    ? 'bg-indigo-600 text-white'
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
            viewBox="0 0 860 390"
            className="w-full min-w-[660px] h-auto select-none"
            role="img"
            aria-label="Diagram 5 tahap pemeriksaan Webhook sebelum eksekusi transaksi"
          >
            <defs>
              <marker id="m14-p2-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-indigo-500" />
              </marker>
              <marker id="m14-p2-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-rose-500" />
              </marker>
            </defs>

            {steps.map((st, idx) => (
              <g key={idx}>
                <g className={`transition-opacity duration-200 ${dimPass}`}>
                  <rect x="44" y={st.y} width="456" height="40" rx="10" className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.6" />
                  <text x="272" y={st.y + 24} textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[12px] font-semibold">
                    {st.label}
                  </text>
                  <path
                    d={`M 272 ${st.y + 40} L 272 ${st.y + 56}`}
                    fill="none"
                    className="stroke-indigo-500"
                    strokeWidth="2"
                    markerEnd="url(#m14-p2-blue)"
                  />
                </g>

                {st.err && (
                  <g className={`transition-opacity duration-200 ${dimReject}`}>
                    <path
                      d={`M 500 ${st.y + 20} L 570 ${st.y + 20}`}
                      fill="none"
                      className="stroke-rose-500"
                      strokeWidth="1.8"
                      markerEnd="url(#m14-p2-rose)"
                    />
                    <rect x="578" y={st.y} width="246" height="40" rx="10" className="fill-rose-50/70 dark:fill-rose-950/35 stroke-rose-400 dark:stroke-rose-700" strokeWidth="1.6" />
                    <text x="701" y={st.y + 24} textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[11.5px] font-bold">
                      {st.err}
                    </text>
                  </g>
                )}
              </g>
            ))}

            {/* Final 200 OK Blue Box */}
            <g className={`transition-opacity duration-200 ${dimPass}`}>
              <rect x="44" y="316" width="456" height="58" rx="12" className="fill-blue-50 dark:fill-indigo-950/60 stroke-blue-500 dark:stroke-indigo-400" strokeWidth="2" />
              <text x="272" y="341" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[14px] font-bold">
                200 OK
              </text>
              <text x="272" y="360" textAnchor="middle" className="fill-blue-700 dark:fill-indigo-300 text-[11.5px] font-mono">
                processed, duplicate, atau needs_review
              </text>
            </g>
          </svg>
        </div>
      </div>
    );
  }

  // PILAR 4: Paired Sequence Diagram (Inspirasi Diagram Halaman 7)
  const showWrong = p3Focus !== 'right';
  const showRight = p3Focus !== 'wrong';

  return (
    <div className="rounded-2xl border border-emerald-200/80 dark:border-emerald-900/60 bg-gradient-to-br from-emerald-50/40 via-white to-indigo-50/30 dark:from-zinc-950 dark:via-zinc-900/90 dark:to-emerald-950/25 p-4 sm:p-5 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/70 dark:border-zinc-800 pb-2.5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
          <LockKeyhole className="w-4 h-4" />
          <span>Sequence Diagram Concurrency: Unique Key &amp; 1 Transaksi ACID RPC</span>
        </div>
        <div className="flex items-center gap-1 text-[11px]">
          {(
            [
              { id: 'both', label: 'Bandingkan Keduanya' },
              { id: 'wrong', label: '❌ Salah: SELECT ➔ INSERT' },
              { id: 'right', label: '✅ Benar: 1 Transaksi ACID' },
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

      <div className="overflow-x-auto space-y-4">
        {showWrong && (
          <svg viewBox="0 0 820 205" className="w-full min-w-[640px] h-auto select-none" role="img" aria-label="Sequence diagram pola salah SELECT lalu INSERT">
            <defs>
              <marker id="m14-seq-grey" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-zinc-500" />
              </marker>
              <marker id="m14-seq-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-rose-500" />
              </marker>
            </defs>

            <text x="16" y="20" className="fill-rose-700 dark:fill-rose-400 text-[12px] font-bold">
              ❌ Salah: SELECT dulu lalu INSERT (tanpa unique key / beda transaksi)
            </text>

            {/* Headers & Lifelines */}
            <text x="110" y="46" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[12px] font-bold">Request A</text>
            <text x="410" y="46" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[12px] font-bold">Database</text>
            <text x="710" y="46" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[12px] font-bold">Request B</text>
            <line x1="110" y1="54" x2="110" y2="174" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.5" />
            <line x1="410" y1="54" x2="410" y2="174" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.5" />
            <line x1="710" y1="54" x2="710" y2="174" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.5" />

            {/* 1. A -> DB: SELECT belum ada */}
            <line x1="110" y1="80" x2="404" y2="80" className="stroke-zinc-500" strokeWidth="1.8" markerEnd="url(#m14-seq-grey)" />
            <text x="260" y="73" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[11px]">1. SELECT: belum ada</text>

            {/* 2. B -> DB: SELECT belum ada */}
            <line x1="710" y1="104" x2="416" y2="104" className="stroke-zinc-500" strokeWidth="1.8" markerEnd="url(#m14-seq-grey)" />
            <text x="560" y="97" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[11px]">2. SELECT: belum ada</text>

            {/* 3. A -> DB: INSERT lalu proses (RED) */}
            <line x1="110" y1="132" x2="404" y2="132" className="stroke-rose-500" strokeWidth="2.2" markerEnd="url(#m14-seq-rose)" />
            <text x="260" y="125" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[11px] font-bold">3. INSERT, lalu proses</text>

            {/* 4. B -> DB: INSERT lalu proses lagi (RED) */}
            <line x1="710" y1="158" x2="416" y2="158" className="stroke-rose-500" strokeWidth="2.2" markerEnd="url(#m14-seq-rose)" />
            <text x="560" y="151" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[11px] font-bold">4. INSERT, lalu proses lagi</text>

            <text x="410" y="196" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[12px] font-bold">
              Hasil: transaksi diproses dua kali (Race Condition)
            </text>
          </svg>
        )}

        {showRight && (
          <svg viewBox="0 0 820 225" className="w-full min-w-[640px] h-auto select-none" role="img" aria-label="Sequence diagram pola benar INSERT unique key dalam satu transaksi ACID">
            <defs>
              <marker id="m14-seq2-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-emerald-500" />
              </marker>
              <marker id="m14-seq2-grey" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-zinc-500" />
              </marker>
            </defs>

            <text x="16" y="20" className="fill-emerald-700 dark:fill-emerald-400 text-[12px] font-bold">
              ✅ Benar: INSERT ke unique key + mutasi tasks dalam SATU transaksi ACID RPC
            </text>

            {/* Headers & Lifelines */}
            <text x="110" y="46" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[12px] font-bold">Request A</text>
            <text x="410" y="46" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[12px] font-bold">PostgreSQL RPC</text>
            <text x="710" y="46" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[12px] font-bold">Request B</text>
            <line x1="110" y1="54" x2="110" y2="174" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.5" />
            <line x1="410" y1="54" x2="410" y2="174" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.5" />
            <line x1="710" y1="54" x2="710" y2="174" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.5" />

            {/* 1. A -> DB: INSERT berhasil */}
            <line x1="110" y1="80" x2="404" y2="80" className="stroke-emerald-500" strokeWidth="2.2" markerEnd="url(#m14-seq2-green)" />
            <text x="260" y="73" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-bold">1. INSERT lock berhasil</text>

            {/* 2. B -> DB: menunggu lock A */}
            <line x1="710" y1="104" x2="416" y2="104" className="stroke-zinc-500" strokeWidth="1.8" markerEnd="url(#m14-seq2-grey)" />
            <text x="560" y="97" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[11px]">2. INSERT menunggu A</text>

            {/* 3. A -> DB: Mutasi tasks + COMMIT */}
            <line x1="110" y1="132" x2="404" y2="132" className="stroke-emerald-500" strokeWidth="2.2" markerEnd="url(#m14-seq2-green)" />
            <text x="260" y="125" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-bold">3. Mutasi tasks, COMMIT (gagal = ROLLBACK!)</text>

            {/* 4. DB -> B: 23505 duplicate */}
            <line x1="416" y1="158" x2="704" y2="158" className="stroke-zinc-500" strokeWidth="1.8" markerEnd="url(#m14-seq2-grey)" />
            <text x="560" y="151" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[11px] font-semibold">4. B ditolak: 23505 (duplicate)</text>

            <text x="410" y="196" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[12px] font-bold">
              Hasil: B menjawab duplicate (200), proses terjadi tepat sekali; gagal mutasi = ROLLBACK penuh (500)
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
