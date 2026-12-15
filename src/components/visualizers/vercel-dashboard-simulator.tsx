'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GitBranch,
  GitPullRequest,
  Settings,
  KeyRound,
  Eye,
  EyeOff,
  Check,
  Copy,
  Plus,
  Trash2,
  MoreHorizontal,
  RefreshCw,
  RotateCcw,
  Globe,
  Activity,
  Search,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  ExternalLink,
  MapPin,
  Sparkles,
  Bot,
} from 'lucide-react';

export type VercelSimTab = 'import' | 'env' | 'region' | 'deployments' | 'logs';

interface VercelEnvEntry {
  id: string;
  key: string;
  value: string;
  scopes: ('Production' | 'Preview' | 'Development')[];
}

interface VercelDashboardSimulatorProps {
  initialTab?: VercelSimTab;
}

const INITIAL_ENVS: VercelEnvEntry[] = [
  {
    id: 'e1',
    key: 'NEXT_PUBLIC_SUPABASE_URL',
    value: 'https://xyzodyssey.supabase.co',
    scopes: ['Production', 'Preview', 'Development'],
  },
  {
    id: 'e2',
    key: 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
    value: 'sb_publishable_demo_x9K2mPqR...',
    scopes: ['Production', 'Preview', 'Development'],
  },
];

const QUICK_PRESETS: { key: string; value: string; note: string }[] = [
  { key: 'SUPABASE_SECRET_KEY', value: 'sb_secret_demo_88ZfLw91...', note: 'Server-Only' },
  { key: 'NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME', value: 'dk8odyssey_cloud', note: 'Public Client' },
  { key: 'CLOUDINARY_API_KEY', value: '839218947291847', note: 'Server-Only' },
  { key: 'CLOUDINARY_API_SECRET', value: 'cld_sec_demo_9a8f7e6d', note: 'Server-Only' },
];

function VercelTriangleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 76 65" fill="currentColor" className={className} aria-hidden="true">
      <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
    </svg>
  );
}

export function VercelDashboardSimulator({ initialTab = 'env' }: VercelDashboardSimulatorProps) {
  const [activeTab, setActiveTab] = useState<VercelSimTab>(initialTab);

  // Tab 1: Import Project state
  const [importedRepo, setImportedRepo] = useState(false);
  const [deployStarted, setDeployStarted] = useState(false);

  // Tab 2: Environment Variables state
  const [envs, setEnvs] = useState<VercelEnvEntry[]>(INITIAL_ENVS);
  const [newKey, setNewKey] = useState('SUPABASE_SECRET_KEY');
  const [newValue, setNewValue] = useState('sb_secret_demo_88ZfLw91...');
  const [scopeProd, setScopeProd] = useState(true);
  const [scopePreview, setScopePreview] = useState(true);
  const [scopeDev, setScopeDev] = useState(true);
  const [showNewValue, setShowNewValue] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [needsRedeployBanner, setNeedsRedeployBanner] = useState(false);

  // Tab 3: Function Region + Supabase URL Allowlist
  const [fnRegion, setFnRegion] = useState<'sin1' | 'iad1'>('sin1');
  const [hasWildcardPreviewUrl, setHasWildcardPreviewUrl] = useState(true);

  // Tab 4: Deployments & Redeploy / Rollback
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [redeployModalOpen, setRedeployModalOpen] = useState(false);
  const [useBuildCache, setUseBuildCache] = useState(false);
  const [currentProdId, setCurrentProdId] = useState<'dpl_new' | 'dpl_old'>('dpl_new');
  const [redeploySuccessNote, setRedeploySuccessNote] = useState<string | null>(null);

  // Tab 5: Runtime Logs
  const [logLevelFilter, setLogLevelFilter] = useState<'ALL' | 'ERROR' | 'INFO'>('ALL');
  const [logDigestQuery, setLogDigestQuery] = useState('2948104721');
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const selectedScopes: ('Production' | 'Preview' | 'Development')[] = [
    ...(scopeProd ? (['Production'] as const) : []),
    ...(scopePreview ? (['Preview'] as const) : []),
    ...(scopeDev ? (['Development'] as const) : []),
  ];

  const isForbiddenSecretPublic =
    newKey.trim().toUpperCase().startsWith('NEXT_PUBLIC_') &&
    (newKey.toUpperCase().includes('SECRET') || newKey.toUpperCase().includes('SERVICE_ROLE'));

  const handleAddEnv = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedKey = newKey.trim().toUpperCase();
    if (!cleanedKey || !newValue.trim() || selectedScopes.length === 0 || isForbiddenSecretPublic) return;

    const existing = envs.find((item) => item.key === cleanedKey);
    if (existing) {
      setEnvs((prev) =>
        prev.map((item) => (item.key === cleanedKey ? { ...item, value: newValue.trim(), scopes: selectedScopes } : item))
      );
    } else {
      setEnvs((prev) => [
        ...prev,
        {
          id: `env_${prev.length + 1}_${cleanedKey}`,
          key: cleanedKey,
          value: newValue.trim(),
          scopes: selectedScopes,
        },
      ]);
    }

    if (cleanedKey.startsWith('NEXT_PUBLIC_')) {
      setNeedsRedeployBanner(true);
    }
    setNewKey('');
    setNewValue('');
  };

  const handleRemoveEnv = (id: string) => {
    setEnvs((prev) => prev.filter((item) => item.id !== id));
  };

  const handleTriggerRedeploy = () => {
    setRedeployModalOpen(false);
    setOpenMenuId(null);
    setNeedsRedeployBanner(false);
    setRedeploySuccessNote(
      useBuildCache
        ? 'Redeploy selesai menggunakan Build Cache (hati-hati bila ada perubahan NEXT_PUBLIC_*!).'
        : 'Redeploy penuh tanpa Build Cache selesai! Nilai NEXT_PUBLIC_* terbaru berhasil di-inline ke bundle browser.'
    );
  };

  const sampleReversePrompt = `Bertindaklah sebagai Senior Next.js 16 & Vercel Observability Engineer.
Rute /api/media/sign menghasilkan HTTP 500 dengan Digest 2948104721 hanya pada Preview Deployment PR #13.
Log Server Vercel (sin1): "Missing CLOUDINARY_API_SECRET on Preview scope".
Tolong periksa cara membaca process.env.CLOUDINARY_API_SECRET dan beri panduan perbaikan Scope Env + Redeploy.`;

  const handleCopyReversePrompt = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(sampleReversePrompt).catch(() => {});
    }
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  const logsData = [
    {
      id: 'log1',
      time: '21:18:04',
      status: 200,
      level: 'INFO' as const,
      route: 'GET /tasks',
      digest: '-',
      msg: 'Rendered in 94ms (Region: sin1, Authenticated Session OK)',
    },
    {
      id: 'log2',
      time: '21:18:31',
      status: 500,
      level: 'ERROR' as const,
      route: 'POST /api/media/sign',
      digest: '2948104721',
      msg: 'Missing process.env.CLOUDINARY_API_SECRET (Preview checkbox belum dicentang di Vercel Env!)',
    },
  ].filter((item) => {
    const matchLvl = logLevelFilter === 'ALL' || item.level === logLevelFilter;
    const q = logDigestQuery.trim().toLowerCase();
    const matchQuery = q === '' || item.digest.includes(q) || item.route.toLowerCase().includes(q) || item.msg.toLowerCase().includes(q);
    return matchLvl && matchQuery;
  });

  return (
    <div className="rounded-2xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-black shadow-lg overflow-hidden text-xs">
      {/* Authentic Vercel Top Header Bar */}
      <div className="px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <VercelTriangleIcon className="w-4 h-4 text-zinc-900 dark:text-white" />
          <span className="text-zinc-300 dark:text-zinc-700">/</span>
          <span className="font-medium text-zinc-600 dark:text-zinc-400">mahasiswa-dev</span>
          <span className="text-zinc-300 dark:text-zinc-700">/</span>
          <span className="font-bold text-zinc-900 dark:text-zinc-100">taskflow-odyssey</span>
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            taskflow-odyssey.vercel.app
          </span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
          Simulasi Persis Vercel Dashboard
        </span>
      </div>

      {/* Vercel Sub-Navigation Bar */}
      <div className="px-4 bg-zinc-50/70 dark:bg-zinc-950/80 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-1 overflow-x-auto">
        {(
          [
            { id: 'import', label: '1. Import Repo', icon: GitBranch },
            { id: 'env', label: '2. Settings ➔ Environment Variables', icon: KeyRound },
            { id: 'region', label: '3. Region sin1 & Auth URLs', icon: Globe },
            { id: 'deployments', label: '4. Deployments & Redeploy', icon: RefreshCw },
            { id: 'logs', label: '5. Logs (Observability)', icon: Activity },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2.5 font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                active
                  ? 'border-zinc-900 dark:border-white text-zinc-900 dark:text-white'
                  : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="p-4 sm:p-5 space-y-4">
        {/* TAB 1: IMPORT GIT REPO */}
        {activeTab === 'import' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h5 className="text-sm font-bold text-zinc-900 dark:text-white">
                  Let&apos;s build something new — Import Git Repository
                </h5>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Pilih repositori GitHub proyek Snowballing Anda (Modul 1–12), lalu biarkan Vercel mendeteksi preset Next.js otomatis.
                </p>
              </div>
              {importedRepo && (
                <button
                  type="button"
                  onClick={() => {
                    setImportedRepo(false);
                    setDeployStarted(false);
                  }}
                  className="text-[11px] text-indigo-600 dark:text-indigo-400 hover:underline self-start cursor-pointer"
                >
                  Ulangi Simulasi Import
                </button>
              )}
            </div>

            {!importedRepo ? (
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800 bg-zinc-50/40 dark:bg-zinc-950">
                <div className="p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <GitBranch className="w-4 h-4 text-zinc-700 dark:text-zinc-300" />
                    <div>
                      <div className="font-bold text-zinc-900 dark:text-zinc-100">taskflow-odyssey</div>
                      <div className="text-[11px] text-zinc-500">Next.js 16 &bull; Updated 2m ago (Modul 12 Ready)</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setImportedRepo(true)}
                    className="px-3.5 py-1.5 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-black font-semibold hover:opacity-90 cursor-pointer"
                  >
                    Import
                  </button>
                </div>
                <div className="p-3.5 flex items-center justify-between gap-3 opacity-60">
                  <div className="flex items-center gap-2.5">
                    <GitBranch className="w-4 h-4 text-zinc-500" />
                    <div>
                      <div className="font-semibold text-zinc-700 dark:text-zinc-300">portfolio-notes</div>
                      <div className="text-[11px] text-zinc-500">Updated 14d ago</div>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded border border-zinc-300 dark:border-zinc-700 text-zinc-500">
                    Import
                  </span>
                </div>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 bg-zinc-50/50 dark:bg-zinc-950"
              >
                <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                  Configure Project: <span className="font-mono">taskflow-odyssey</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                    <div className="text-zinc-500">Framework Preset</div>
                    <div className="font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">▲ Next.js (Auto-detected)</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                    <div className="text-zinc-500">Root Directory &amp; Build Command</div>
                    <div className="font-mono font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">./ &bull; next build</div>
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/80 text-[11px] text-amber-800 dark:text-amber-200 flex items-center justify-between gap-2">
                  <span>
                    <strong>Tip Praktis:</strong> Buka dropdown <em>Environment Variables</em> sebelum klik Deploy (atau isi di tab 2 Simulator).
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('env')}
                    className="shrink-0 underline font-bold cursor-pointer"
                  >
                    Buka Form Env &rarr;
                  </button>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setDeployStarted(true)}
                    className="px-4 py-2 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-black font-bold cursor-pointer"
                  >
                    {deployStarted ? '✓ Deployment Queued (Ready!)' : 'Deploy'}
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* TAB 2: SETTINGS -> ENVIRONMENT VARIABLES (PERSIS VERCEL) */}
        {activeTab === 'env' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
              <div>
                <h5 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <Settings className="w-4 h-4" />
                  <span>Environment Variables</span>
                </h5>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Isi kolom <strong>Key</strong>, <strong>Value</strong>, dan centang ketiga Environment (<strong>Production</strong>, <strong>Preview</strong>, <strong>Development</strong>) persis seperti di Vercel Dashboard.
                </p>
              </div>
            </div>

            {/* Quick Fill Preset Bar */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-400">
                Isi Cepat Variabel Wajib Proyek (Klik untuk mengisi form di bawah):
              </div>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PRESETS.map((preset) => (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => {
                      setNewKey(preset.key);
                      setNewValue(preset.value);
                    }}
                    className="px-2 py-1 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 hover:border-indigo-400 font-mono text-[10px] text-zinc-700 dark:text-zinc-300 cursor-pointer"
                  >
                    + {preset.key} ({preset.note})
                  </button>
                ))}
              </div>
            </div>

            {/* Authentic Vercel Add Env Var Form */}
            <form
              onSubmit={handleAddEnv}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950 p-4 space-y-3"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
                    Key
                  </label>
                  <input
                    type="text"
                    value={newKey}
                    onChange={(e) => setNewKey(e.target.value)}
                    placeholder="CONTOH: SUPABASE_SECRET_KEY"
                    className="w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-xs text-zinc-900 dark:text-zinc-100"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
                    Value
                  </label>
                  <div className="relative">
                    <input
                      type={showNewValue ? 'text' : 'password'}
                      value={newValue}
                      onChange={(e) => setNewValue(e.target.value)}
                      placeholder="Tempel nilai rahasia atau URL"
                      className="w-full pl-3 pr-9 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-xs text-zinc-900 dark:text-zinc-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewValue((prev) => !prev)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                      title={showNewValue ? 'Sembunyikan Value' : 'Lihat Value'}
                    >
                      {showNewValue ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Environments Checkboxes (Persis Vercel) */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-400">Environments:</span>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer text-zinc-800 dark:text-zinc-200">
                    <input
                      type="checkbox"
                      checked={scopeProd}
                      onChange={(e) => setScopeProd(e.target.checked)}
                      className="rounded border-zinc-400"
                    />
                    <span>Production</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer text-zinc-800 dark:text-zinc-200">
                    <input
                      type="checkbox"
                      checked={scopePreview}
                      onChange={(e) => setScopePreview(e.target.checked)}
                      className="rounded border-zinc-400"
                    />
                    <span>Preview</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer text-zinc-800 dark:text-zinc-200">
                    <input
                      type="checkbox"
                      checked={scopeDev}
                      onChange={(e) => setScopeDev(e.target.checked)}
                      className="rounded border-zinc-400"
                    />
                    <span>Development</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!newKey.trim() || !newValue.trim() || selectedScopes.length === 0 || isForbiddenSecretPublic}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-black font-bold hover:opacity-90 disabled:opacity-40 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Save
                </button>
              </div>

              {isForbiddenSecretPublic && (
                <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200 flex items-center gap-2 text-[11px]">
                  <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>
                    <strong>Peringatan Keamanan!</strong> Variabel mengandung SECRET tidak boleh memakai awalan <code>NEXT_PUBLIC_</code> karena akan terbongkar ke browser!
                  </span>
                </div>
              )}

              {!scopePreview && (
                <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-200 flex items-center gap-2 text-[11px]">
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>
                    Jika <strong>Preview</strong> tidak dicentang, URL Preview Pull Request Anda akan gagal (HTTP 500) karena env ini bernilai <code>undefined</code>!
                  </span>
                </div>
              )}
            </form>

            {needsRedeployBanner && (
              <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-300 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200 flex items-center justify-between gap-3 text-[11px]">
                <span>
                  Anda baru memperbarui variabel <code>NEXT_PUBLIC_*</code>! Nilai baru belum aktif sebelum melakukan <strong>Redeploy (tanpa build cache)</strong>.
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('deployments')}
                  className="px-2.5 py-1 rounded-md bg-indigo-600 text-white font-bold shrink-0 cursor-pointer"
                >
                  Ke Deployments &rarr;
                </button>
              </div>
            )}

            {/* Saved Env List Table (Authentic Vercel Style) */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800">
              {envs.map((env) => {
                const isRevealed = !!revealedIds[env.id];
                return (
                  <div
                    key={env.id}
                    className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white dark:bg-zinc-950"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="font-mono font-bold text-zinc-900 dark:text-zinc-100 truncate">{env.key}</div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {env.scopes.map((sc) => (
                          <span
                            key={sc}
                            className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-[10px] font-medium"
                          >
                            {sc}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-[11px] px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 max-w-44 truncate">
                        {isRevealed ? env.value : '••••••••••••••••'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setRevealedIds((prev) => ({ ...prev, [env.id]: !prev[env.id] }))}
                        className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 cursor-pointer"
                        title="Tampilkan/Sembunyikan"
                      >
                        {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveEnv(env.id)}
                        className="p-1.5 rounded hover:bg-rose-50 dark:hover:bg-rose-950 text-zinc-500 hover:text-rose-500 cursor-pointer"
                        title="Hapus Variabel"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: FUNCTIONS REGION sin1 & SUPABASE REDIRECT URLS */}
        {activeTab === 'region' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 bg-zinc-50/50 dark:bg-zinc-950">
              <div className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-500" />
                <span>Vercel Settings ➔ Functions (Region Co-location)</span>
              </div>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                Pilih lokasi server eksekusi Serverless Functions agar sejajar dengan database Supabase Anda di Asia Tenggara:
              </p>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setFnRegion('sin1')}
                  className={`w-full p-3 rounded-lg border text-left flex items-center justify-between cursor-pointer ${
                    fnRegion === 'sin1'
                      ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30'
                      : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900'
                  }`}
                >
                  <div>
                    <div className="font-bold text-zinc-900 dark:text-zinc-100">Singapore (sin1) — Direkomendasikan</div>
                    <div className="text-[11px] text-zinc-500">Co-located dengan Supabase ap-southeast-1 (~14ms/query)</div>
                  </div>
                  {fnRegion === 'sin1' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                </button>
                <button
                  type="button"
                  onClick={() => setFnRegion('iad1')}
                  className={`w-full p-3 rounded-lg border text-left flex items-center justify-between cursor-pointer ${
                    fnRegion === 'iad1'
                      ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/30'
                      : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900'
                  }`}
                >
                  <div>
                    <div className="font-bold text-zinc-900 dark:text-zinc-100">Washington, D.C., USA (iad1) — Default</div>
                    <div className="text-[11px] text-zinc-500">Penalti lintas samudra (+230ms per round-trip SQL)</div>
                  </div>
                  {fnRegion === 'iad1' && <AlertTriangle className="w-4 h-4 text-rose-500" />}
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 bg-zinc-50/50 dark:bg-zinc-950">
              <div className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-indigo-500" />
                <span>Supabase Auth ➔ URL Configuration</span>
              </div>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                Wajib disinkronkan setelah URL Vercel aktif agar Login OAuth &amp; Magic Link tidak gagal dengan <code>redirect_to not allowed</code>:
              </p>
              <div className="space-y-2 font-mono text-[11px]">
                <div className="p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <div className="text-zinc-500 text-[10px]">Site URL</div>
                  <div className="text-zinc-900 dark:text-zinc-100 font-bold">https://taskflow-odyssey.vercel.app</div>
                </div>
                <div className="p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500 text-[10px]">Redirect URLs (Allowlist)</span>
                    <button
                      type="button"
                      onClick={() => setHasWildcardPreviewUrl((p) => !p)}
                      className="text-[10px] underline text-indigo-600 dark:text-indigo-400 cursor-pointer"
                    >
                      {hasWildcardPreviewUrl ? 'Simulasi Hapus Wildcard' : '+ Tambah https://*.vercel.app/**'}
                    </button>
                  </div>
                  <div className="text-emerald-600 dark:text-emerald-400">✓ https://taskflow-odyssey.vercel.app/**</div>
                  {hasWildcardPreviewUrl ? (
                    <div className="text-emerald-600 dark:text-emerald-400">✓ https://*.vercel.app/** (Preview PR Ready!)</div>
                  ) : (
                    <div className="text-rose-500">✗ https://*.vercel.app/** hilang — Login PR akan ditolak!</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: DEPLOYMENTS, PREVIEW URL, REDEPLOY & ROLLBACK */}
        {activeTab === 'deployments' && (
          <div className="space-y-4">
            {redeploySuccessNote && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-[11px] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{redeploySuccessNote}</span>
              </div>
            )}

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800">
              {/* Deployment 1 (Latest Main) */}
              <div className="p-3.5 flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-zinc-950">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100">dpl_8f4a21c</span>
                    {currentProdId === 'dpl_new' ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                        Production • Current
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                        Rolled Back
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-zinc-500 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Ready</span>
                    <span>&bull;</span>
                    <span className="font-mono">branch: main</span>
                  </div>
                </div>

                <div className="relative flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setOpenMenuId((prev) => (prev === 'dpl_new' ? null : 'dpl_new'))}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                    <span className="text-[11px] font-semibold">Menu</span>
                  </button>

                  {openMenuId === 'dpl_new' && (
                    <div className="absolute right-0 top-9 z-20 w-44 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-lg p-1.5 space-y-1">
                      <button
                        type="button"
                        onClick={() => {
                          setRedeployModalOpen(true);
                          setOpenMenuId(null);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-1.5 font-semibold cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Redeploy...
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCurrentProdId('dpl_old');
                          setOpenMenuId(null);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center gap-1.5 font-semibold cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Instant Rollback
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Deployment 2 (Preview Branch PR) */}
              <div className="p-3.5 flex flex-wrap items-center justify-between gap-3 bg-indigo-50/40 dark:bg-indigo-950/20">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <GitPullRequest className="w-3.5 h-3.5 text-indigo-500" />
                    <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
                      taskflow-git-feature-ui-odyssey.vercel.app
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300">
                      Preview (PR #13)
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-500 flex items-center gap-1.5">
                    <Bot className="w-3.5 h-3.5 text-indigo-500" />
                    <span>vercel[bot] otomatis menempelkan URL pratinjau ini pada kolom PR GitHub</span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-indigo-600 dark:text-indigo-400">
                  Visit Preview <ExternalLink className="w-3 h-3" />
                </span>
              </div>

              {/* Deployment 3 (Previous Snapshot) */}
              <div className="p-3.5 flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-zinc-950">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100">dpl_7c11e09</span>
                    {currentProdId === 'dpl_old' && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                        Production • Current (Rolled Back!)
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-zinc-500">Snapshot stabil rilis Modul 12 &bull; Ready 2 hari lalu</div>
                </div>
                {currentProdId === 'dpl_old' && (
                  <button
                    type="button"
                    onClick={() => setCurrentProdId('dpl_new')}
                    className="px-3 py-1 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-black text-[11px] font-bold cursor-pointer"
                  >
                    Promote dpl_8f4a21c Back
                  </button>
                )}
              </div>
            </div>

            {/* Authentic Vercel Redeploy Modal */}
            {redeployModalOpen && (
              <div className="rounded-xl border-2 border-indigo-400 dark:border-indigo-700 bg-white dark:bg-zinc-900 p-4 space-y-3 shadow-md">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-bold text-zinc-900 dark:text-white">Redeploy to Production</div>
                  <button
                    type="button"
                    onClick={() => setRedeployModalOpen(false)}
                    className="text-xs text-zinc-500 hover:underline cursor-pointer"
                  >
                    Tutup
                  </button>
                </div>
                <label className="flex items-center gap-2 p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useBuildCache}
                    onChange={(e) => setUseBuildCache(e.target.checked)}
                    className="rounded border-zinc-400"
                  />
                  <span className="text-xs text-zinc-800 dark:text-zinc-200">
                    Use existing Build Cache <span className="text-zinc-500">(Hilangkan centang jika Anda baru mengubah Env Var!)</span>
                  </span>
                </label>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={handleTriggerRedeploy}
                    className="px-4 py-1.5 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-black font-bold cursor-pointer"
                  >
                    Redeploy Sekarang
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: LOGS (RUNTIME LOGS) + REVERSE PROMPTING */}
        {activeTab === 'logs' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={logDigestQuery}
                  onChange={(e) => setLogDigestQuery(e.target.value)}
                  placeholder="Filter Digest ID / Route..."
                  className="pl-8 pr-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 font-mono text-xs text-zinc-900 dark:text-zinc-100 w-52"
                />
              </div>
              <div className="flex items-center gap-1.5">
                {(['ALL', 'ERROR', 'INFO'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      setLogLevelFilter(lvl);
                      if (lvl === 'ALL') setLogDigestQuery('');
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold cursor-pointer ${
                      logLevelFilter === lvl
                        ? 'bg-zinc-900 dark:bg-white text-white dark:text-black'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-zinc-950 border border-zinc-800 divide-y divide-zinc-800/80 font-mono text-[11px]">
              {logsData.map((row) => (
                <div key={row.id} className="p-3 flex flex-wrap items-center gap-3">
                  <span className="text-zinc-500">{row.time}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded font-bold ${
                      row.level === 'ERROR'
                        ? 'bg-rose-950 text-rose-400 border border-rose-800'
                        : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                    }`}
                  >
                    {row.status}
                  </span>
                  <span className="text-cyan-400 font-bold">{row.route}</span>
                  {row.digest !== '-' && (
                    <span className="px-1.5 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                      digest:{row.digest}
                    </span>
                  )}
                  <span className="text-zinc-300">{row.msg}</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/50 dark:bg-indigo-950/20 p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Ekspor Stack Trace sebagai Reverse Prompt Aman (Secret Disensor)
                </span>
                <button
                  type="button"
                  onClick={handleCopyReversePrompt}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-600 text-white text-[11px] font-bold cursor-pointer"
                >
                  {copiedPrompt ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedPrompt ? 'Tersalin!' : 'Salin Reverse Prompt'}
                </button>
              </div>
              <pre className="p-2.5 rounded-lg bg-zinc-950 text-indigo-200 font-mono text-[10px] whitespace-pre-wrap">
                {sampleReversePrompt}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
