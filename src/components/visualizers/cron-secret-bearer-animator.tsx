"use client";

import { useState } from "react";
import { ShieldCheck, ShieldAlert, KeyRound, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type CallerScenario = "public" | "attacker" | "misconfigured" | "vercel";

export function CronSecretBearerAnimator() {
  const [scenario, setScenario] = useState<CallerScenario>("vercel");
  const [serverHasEnv, setServerHasEnv] = useState<boolean>(true);

  const evaluate = (): { code: number; label: string; body: string; note: string } => {
    if (!serverHasEnv || scenario === "misconfigured") {
      return {
        code: 500,
        label: "500 Server Misconfigured",
        body: '{ "error": "CRON_SECRET belum dikonfigurasi di server" }',
        note: "Wajib cek !process.env.CRON_SECRET sebelum memeriksa header! Jika tidak, attacker yang mengirim 'Bearer undefined' bisa lolos!",
      };
    }
    if (scenario === "public") {
      return {
        code: 401,
        label: "401 Unauthorized",
        body: '{ "error": "Unauthorized: Header Authorization tidak ditemukan" }',
        note: "Bot atau crawler internet yang menemukan URL /api/cron/archive-tasks langsung ditolak.",
      };
    }
    if (scenario === "attacker") {
      return {
        code: 401,
        label: "401 Unauthorized",
        body: '{ "error": "Unauthorized: Token CRON_SECRET tidak valid" }',
        note: "Token palsu ('Bearer asal123') ditolak secara constant-time tanpa mengeksekusi mutasi database.",
      };
    }
    return {
      code: 200,
      label: "200 OK • Cron Executed",
      body: '{ "ok": true, "archivedCount": 4, "executedAt": "2026-12-15T17:00:02.104Z" }',
      note: "Vercel Cron Scheduler otomatis menyisipkan header Authorization: Bearer <CRON_SECRET> sesuai Environment Variable di proyek Anda.",
    };
  };

  const result = evaluate();

  const headersMap: Record<CallerScenario, string> = {
    public: "(Tidak ada header Authorization)",
    attacker: "Authorization: Bearer token_palsu_123",
    misconfigured: "Authorization: Bearer undefined",
    vercel: "Authorization: Bearer c94f8a21b...e701 (CRON_SECRET)",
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
              Proteksi Endpoint Cron: Validasi Bearer CRON_SECRET &amp; Guard undefined
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Setiap file <code>/api/cron/.../route.ts</code> bersifat publik di internet. Uji bagaimana gerbang <code>CRON_SECRET</code> menyaring berbagai request.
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

      {/* Scenario Buttons & Env Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-zinc-50 dark:bg-zinc-950/60 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-wrap gap-2">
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
            variant={scenario === "public" ? "destructive" : "outline"}
            onClick={() => {
              setServerHasEnv(true);
              setScenario("public");
            }}
            className="text-xs h-8 cursor-pointer"
          >
            Bot Tanpa Header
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
            Token Asal-asalan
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
      </div>

      {/* Request -> Guard -> Response Trace */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 font-mono text-xs space-y-2.5">
          <div className="text-[10px] uppercase tracking-wider text-zinc-400">Incoming HTTP GET Request</div>
          <div className="text-cyan-400">GET /api/cron/archive-tasks HTTP/1.1</div>
          <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] text-amber-300 break-all">
            {headersMap[scenario]}
          </div>
          <div className="text-[11px] text-zinc-400">
            process.env.CRON_SECRET:{" "}
            <span className={serverHasEnv ? "text-emerald-400" : "text-rose-400 font-bold"}>
              {serverHasEnv ? '"c94f8a21b...e701"' : "undefined (BAHAYA jika tidak dicek!)"}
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
    </div>
  );
}
