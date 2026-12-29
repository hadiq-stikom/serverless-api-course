"use client";

import { useState } from "react";
import { Database, Lock, Unlock, ShieldAlert, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface TaskSample {
  id: string;
  title: string;
  owner: string;
  status: "todo" | "done";
  ageDays: number;
}

const SAMPLE_TASKS: TaskSample[] = [
  { id: "t-101", title: "Setup Database Schema", owner: "Andi", status: "done", ageDays: 14 },
  { id: "t-102", title: "Integrasi Auth Proxy", owner: "Budi", status: "done", ageDays: 10 },
  { id: "t-103", title: "Deploy Ke Vercel sin1", owner: "Cici", status: "done", ageDays: 2 },
  { id: "t-104", title: "Implementasi Cron Jobs", owner: "Andi", status: "todo", ageDays: 9 },
];

export function SecretKeyRlsBypassAnimator() {
  const [keyType, setKeyType] = useState<"publishable" | "secret">("secret");

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <Database className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base">
              Eksekusi Tanpa Sesi Browser: Publishable Key vs SUPABASE_SECRET_KEY
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Cron Job &amp; Webhook berjalan tanpa cookie login user (<code>auth.uid() = NULL</code>). Bandingkan efeknya terhadap PostgreSQL RLS Modul 12.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 p-0.5 text-xs shrink-0">
          <button
            type="button"
            onClick={() => setKeyType("publishable")}
            className={`px-3 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              keyType === "publishable" ? "bg-rose-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            Publishable Key (sb_publishable_)
          </button>
          <button
            type="button"
            onClick={() => setKeyType("secret")}
            className={`px-3 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              keyType === "secret" ? "bg-emerald-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            Secret Key (sb_secret_)
          </button>
        </div>
      </div>

      {/* Table Rows Simulation */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-zinc-500">
          <span>Target Kueri Cron: Arsipkan tugas dengan status=&apos;done&apos; &amp; umur &gt; 7 hari</span>
          <Badge variant="outline" className="font-mono text-[10px]">
            {keyType === "publishable" ? "auth.uid() = NULL ➔ Terblokir RLS" : "Bypass RLS Terkendali (Server-Only)"}
          </Badge>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-xs text-left">
            <thead className="bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 font-semibold">
              <tr>
                <th className="p-2.5">ID</th>
                <th className="p-2.5">Judul Tugas</th>
                <th className="p-2.5">Pemilik</th>
                <th className="p-2.5">Status / Umur</th>
                <th className="p-2.5">Hasil Cron Query</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {SAMPLE_TASKS.map((t) => {
                const eligible = t.status === "done" && t.ageDays > 7;
                const willArchive = keyType === "secret" && eligible;
                return (
                  <tr key={t.id} className="bg-white dark:bg-zinc-900/50">
                    <td className="p-2.5 font-mono">{t.id}</td>
                    <td className="p-2.5 font-medium">{t.title}</td>
                    <td className="p-2.5">{t.owner}</td>
                    <td className="p-2.5 font-mono">
                      {t.status} ({t.ageDays} hari)
                    </td>
                    <td className="p-2.5">
                      {keyType === "publishable" ? (
                        <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 font-semibold">
                          <Lock className="w-3 h-3" /> 0 Rows (Ditolak RLS!)
                        </span>
                      ) : willArchive ? (
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                          <CheckCircle2 className="w-3 h-3" /> is_archived = true
                        </span>
                      ) : (
                        <span className="text-zinc-400">Dilewati (belum memenuhi syarat)</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Explanation & Guardrail */}
      <div
        className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
          keyType === "publishable"
            ? "bg-rose-50/70 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200"
            : "bg-amber-50/70 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200"
        }`}
      >
        {keyType === "publishable" ? (
          <>
            <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <strong>Mengapa 0 Baris Terproses?</strong> Karena Cron Job dipicu oleh server scheduler Vercel, tidak ada cookie sesi browser pengguna yang menempel. Kebijakan RLS Modul 12 membaca <code>auth.uid()</code> sebagai <code>NULL</code> dan memblokir seluruh pembaruan baris.
            </div>
          </>
        ) : (
          <>
            <Unlock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Aturan Ketat SUPABASE_SECRET_KEY:</strong> Kunci berawalan <code>sb_secret_...</code> menembus seluruh RLS lintas pengguna, sehingga wajib diinstansiasi hanya di berkas server murni dengan <code>import &quot;server-only&quot;</code>, opsi <code>persistSession: false</code>, dan <strong>HARAM diberi awalan NEXT_PUBLIC_</strong>.
            </div>
          </>
        )}
      </div>
    </div>
  );
}
