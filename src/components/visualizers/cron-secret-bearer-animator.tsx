"use client";

import { useState } from "react";
import { ShieldCheck, ShieldAlert, KeyRound, Send, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type CallerScenario = "public" | "attacker" | "misconfigured" | "vercel" | "overlap_retry";

export function CronSecretBearerAnimator() {
  const [scenario, setScenario] = useState<CallerScenario>("vercel");
  const [serverHasEnv, setServerHasEnv] = useState<boolean>(true);

  const evaluate = (): { code: number; label: string; body: string; note: string } => {
    if (!serverHasEnv || scenario === "misconfigured") {
      return {
        code: 500,
        label: "500 Server Misconfigured",
        body: '{ "error": "CRON_SECRET belum dikonfigurasi di server" }',
        note: "Wajib cek !process.env.CRON_SECRET sebelum memeriksa header! Tanpa cek ini, penyerang yang mengirim 'Bearer undefined' akan lolos!",
      };
    }
    if (scenario === "public") {
      return {
        code: 401,
        label: "401 Unauthorized",
        body: '{ "error": "Unauthorized: Header Authorization tidak ditemukan" }',
        note: "Rute /api/cron/* mendapat Pengecualian Proxy di src/proxy.ts (tidak diarahkan ke /login), lalu langsung ditolak 401 oleh Route Handler karena tanpa CRON_SECRET.",
      };
    }
    if (scenario === "attacker") {
      return {
        code: 401,
        label: "401 Unauthorized",
        body: '{ "error": "Unauthorized: Token CRON_SECRET tidak valid" }',
        note: "Token palsu ('Bearer token_palsu_123') ditolak secara constant-time via timingSafeEqual tanpa menyentuh database.",
      };
    }
    if (scenario === "overlap_retry") {
      return {
        code: 200,
        label: "200 OK • Idempotent Safe (0 Duplikasi)",
        body: '{ "ok": true, "archivedCount": 0, "note": "Sudah terarsip pada invocation pertama" }',
        note: "Vercel TIDAK me-retry cron gagal, namun secara best-effort bisa mengirim invocation ganda. Karena query memfilter is_archived = false, eksekusi kedua aman (idempoten) dengan 0 efek samping ganda!",
      };
    }
    return {
      code: 200,
      label: "200 OK • Cron Executed",
      body: '{ "ok": true, "archivedCount": 4, "executedAt": "2026-12-29T17:00:02.104Z" }',
      note: "Vercel Cron/Schedule otomatis mengirim header Authorization: Bearer <CRON_SECRET>. Handler lolos pengecualian proxy, memvalidasi Bearer token, lalu memproses 1 batch aman.",
    };
  };

  const result = evaluate();

  const headersMap: Record<CallerScenario, string> = {
    public: "(Tidak ada header Authorization)",
    attacker: "Authorization: Bearer token_palsu_123",
    misconfigured: "Authorization: Bearer undefined",
    vercel: "Authorization: Bearer c94f8a21b...e701 (CRON_SECRET)",
    overlap_retry: "Authorization: Bearer c94f8a21b...e701 (Invocation ke-2 best-effort)",
  };

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <KeyRound className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base">
              Proteksi CRON_SECRET, Pengecualian Proxy &amp; Idempotensi Cron
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Uji bagaimana gerbang <code>CRON_SECRET</code> menjaga rute publik yang dikecualikan dari <code>/login</code> di <code>src/proxy.ts</code>, serta bagaimana idempotensi melindungi dari pemanggilan ganda.
          </p>
        </div>

        <Badge
          variant="outline"
          className={`font-mono text-xs ${
            result.code === 200
              ? "border-emerald-500 text-emerald-700 dark:text-emerald-300"
              : result.code === 500
              ? "border-amber-500 text-amber-700 dark:text-amber-300"
              : "border-rose-500 text-rose-700 dark:text-rose-300"
          }`}
        >
          {result.label}
        </Badge>
      </div>

      {/* Scenario Buttons */}
      <div className="flex flex-wrap gap-2 bg-zinc-50 dark:bg-zinc-950/60 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <Button
          type="button"
          size="sm"
          variant={scenario === "vercel" && serverHasEnv ? "default" : "outline"}
          onClick={() => {
            setServerHasEnv(true);
            setScenario("vercel");
          }}
          className="text-xs h-8 cursor-pointer gap-1.5"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Vercel Cron Resmi</span>
        </Button>
        <Button
          type="button"
          size="sm"
          variant={scenario === "overlap_retry" ? "default" : "outline"}
          onClick={() => {
            setServerHasEnv(true);
            setScenario("overlap_retry");
          }}
          className="text-xs h-8 cursor-pointer"
        >
          Uji Invocation Ganda (Idempoten)
        </Button>
        <Button
          type="button"
          size="sm"
          variant={scenario === "public" ? "destructive" : "outline"}
          onClick={() => {
            setServerHasEnv(true);
            setScenario("public");
          }}
          className="text-xs h-8 cursor-pointer"
        >
          Bot Tanpa Header (401)
        </Button>
        <Button
          type="button"
          size="sm"
          variant={scenario === "attacker" ? "destructive" : "outline"}
          onClick={() => {
            setServerHasEnv(true);
            setScenario("attacker");
          }}
          className="text-xs h-8 cursor-pointer"
        >
          Token Palsu (401)
        </Button>
        <Button
          type="button"
          size="sm"
          variant={!serverHasEnv || scenario === "misconfigured" ? "secondary" : "outline"}
          onClick={() => {
            setServerHasEnv(false);
            setScenario("misconfigured");
          }}
          className="text-xs h-8 cursor-pointer"
        >
          CRON_SECRET Lupa Diisi
        </Button>
      </div>

      {/* Trace */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 font-mono text-xs space-y-2.5">
          <div className="text-[10px] uppercase tracking-wider text-zinc-400">Alur Request Masuk</div>
          <div className="text-cyan-400">1. src/proxy.ts: /api/cron/* ➔ Pengecualian Redirect /login</div>
          <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] text-amber-300 break-all">
            2. {headersMap[scenario]}
          </div>
          <div className="text-[11px] text-zinc-400">
            3. process.env.CRON_SECRET:{" "}
            <span className={serverHasEnv ? "text-emerald-400" : "text-rose-400 font-bold"}>
              {serverHasEnv ? '"c94f8a21b...e701"' : "undefined (Tolak 500!)"}
            </span>
          </div>
        </div>

        <div
          className={`p-4 rounded-xl border space-y-2.5 ${
            result.code === 200
              ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
              : result.code === 500
              ? "bg-amber-50/70 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800"
              : "bg-rose-50/70 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800"
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold">
            {result.code === 200 ? (
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            ) : (
              <ShieldAlert className="w-4 h-4 text-rose-600" />
            )}
            <span>HTTP Response: {result.label}</span>
          </div>
          <pre className="p-2.5 rounded-lg bg-zinc-950 text-zinc-100 font-mono text-[11px] overflow-x-auto">
            {result.body}
          </pre>
          <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">{result.note}</p>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 text-xs flex items-start gap-2 text-amber-900 dark:text-amber-200">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <span>
          <strong>Ingat Perilaku Retry Cron Vercel:</strong> Vercel tidak mengulang cron yang gagal/error 500, namun pengiriman ganda dapat terjadi secara langka. Jadi endpoint Cron harus tetap idempoten dan aman dijalankan ulang berkali-kali.
        </span>
      </div>
    </div>
  );
}
