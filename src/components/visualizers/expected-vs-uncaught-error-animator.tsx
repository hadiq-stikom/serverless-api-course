'use client';

import React, { useState } from 'react';
import { GitFork, CheckCircle2, AlertTriangle, ShieldAlert, Bug } from 'lucide-react';

type ErrorCaseId = 'zod-form' | 'rbac-403' | 'redirect-trycatch' | 'db-outage';

export function ExpectedVsUncaughtErrorAnimator() {
  const [caseId, setCaseId] = useState<ErrorCaseId>('zod-form');

  const cases: Record<
    ErrorCaseId,
    {
      label: string;
      category: 'Expected Error' | 'Anti-Pattern Bug!' | 'Uncaught Exception';
      codeBad: string;
      codeGood: string;
      uxImpactBad: string;
      uxImpactGood: string;
    }
  > = {
    'zod-form': {
      label: 'Judul Tugas Kosong (Validasi Zod)',
      category: 'Expected Error',
      codeBad: "if (!parsed.success) throw new Error('Judul wajib diisi'); // Memicu error.tsx!",
      codeGood: "if (!parsed.success) return { error: 'Judul minimal 3 karakter' }; //useActionState",
      uxImpactBad:
        'UI form hancur digantikan layar merah error.tsx! Seluruh ketikan deskripsi panjang mahasiswa langsung hilang.',
      uxImpactGood:
        'Form tetap utuh! Pesan validasi muncul halus di bawah input judul tanpa mengganggu komponen halaman lainnya.',
    },
    'rbac-403': {
      label: 'Member A Hapus Tugas Admin (403)',
      category: 'Expected Error',
      codeBad: 'const { error } = await supabase.from("tasks").delete(); if (error) throw error;',
      codeGood: 'if (role !== "admin" && task.user_id !== user.id) return { ok: false, status: 403, message: "Akses ditolak" };',
      uxImpactBad: 'Seluruh Kanban Board crash ke Fallback Boundary hanya karena pengguna mencoba aksi terlarang.',
      uxImpactGood: 'Toast peringatan 403 muncul elegan, board tetap interaktif, dan Defense-in-Depth tetap terjaga.',
    },
    'redirect-trycatch': {
      label: 'redirect("/tasks") di dalam try/catch',
      category: 'Anti-Pattern Bug!',
      codeBad: 'try { await save(); redirect("/tasks"); } catch (e) { return { error: "Gagal" }; } // BUG!',
      codeGood: 'try { await save(); } catch (e) { return { error: "DB Gagal" }; }\nredirect("/tasks"); // Di luar try/catch!',
      uxImpactBad:
        'Next.js mengimplementasikan redirect() dengan melempar error internal NEXT_REDIRECT. Blok catch menelannya sehingga user terjebak pesan "Gagal" meski data sudah tersimpan!',
      uxImpactGood:
        'Mutasi berhasil lalu redirect() berjalan di luar try/catch (atau panggil unstable_rethrow(err)) sehingga navigasi ke /tasks mulus.',
    },
    'db-outage': {
      label: 'Koneksi Postgres Down / Env Kosong (500)',
      category: 'Uncaught Exception',
      codeBad: 'const data = tasks ?? []; // Mengembalikan array kosong [] seolah user tak punya tugas!',
      codeGood: 'if (error) throw new Error(`Supabase fatal: ${error.code}`); // Ditangkap error.tsx!',
      uxImpactBad:
        'Silent failure berbahaya: mahasiswa panik mengira semua data tugas mereka terhapus, padahal DB sedang down!',
      uxImpactGood:
        'error.tsx aktif menampilkan Fallback UI jujur + error.digest + tombol retry() Next.js 16 agar user dapat mencoba ulang setelah jaringan pulih.',
    },
  };

  const active = cases[caseId];

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            <GitFork className="w-3.5 h-3.5" />
            Next.js 16 Error Classification
          </span>
          <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
            Expected Error (Return Object) vs Uncaught Exception (Throw to Boundary)
          </h4>
        </div>

        <span
          className={`self-start lg:self-auto px-2.5 py-1 rounded-full text-[11px] font-bold ${
            active.category === 'Expected Error'
              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
              : active.category === 'Anti-Pattern Bug!'
                ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
          }`}
        >
          Kategori: {active.category}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {(Object.keys(cases) as ErrorCaseId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setCaseId(id)}
            className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
              caseId === id
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                : 'bg-zinc-50 dark:bg-zinc-950/60 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300'
            }`}
          >
            {cases[id].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Anti-pattern */}
        <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-300">
            {caseId === 'redirect-trycatch' ? <Bug className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
            Anti-Pattern (Jangan Ditiru)
          </div>
          <pre className="p-2.5 rounded-lg bg-zinc-950 text-rose-300 font-mono text-[11px] overflow-x-auto whitespace-pre-wrap">
            {active.codeBad}
          </pre>
          <p className="text-xs text-rose-800 dark:text-rose-200 leading-relaxed">{active.uxImpactBad}</p>
        </div>

        {/* Best practice */}
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
            {caseId === 'db-outage' ? <ShieldAlert className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
            Best Practice Next.js 16
          </div>
          <pre className="p-2.5 rounded-lg bg-zinc-950 text-emerald-300 font-mono text-[11px] overflow-x-auto whitespace-pre-wrap">
            {active.codeGood}
          </pre>
          <p className="text-xs text-emerald-800 dark:text-emerald-200 leading-relaxed">{active.uxImpactGood}</p>
        </div>
      </div>
    </div>
  );
}
