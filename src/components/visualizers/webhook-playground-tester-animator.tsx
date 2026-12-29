"use client";

import { useState, useEffect } from "react";
import { Terminal, Send, ShieldCheck, ShieldAlert, CheckCircle2, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

async function signHmacHex(secret: string, signedInput: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const buf = await crypto.subtle.sign("HMAC", key, enc.encode(signedInput));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

type TestMode = "valid" | "tampered_sig" | "expired_ts" | "tampered_ts_header" | "needs_review" | "missing_id_500";

export function WebhookPlaygroundTesterAnimator() {
  const [eventId, setEventId] = useState("evt_demo_101");
  const [taskTitle, setTaskTitle] = useState("Audit Laporan API Mingguan");
  const [testMode, setTestMode] = useState<TestMode>("valid");
  const [secret] = useState("whsec_modul14_rahasia");
  const [computedSig, setComputedSig] = useState("");
  const [demoTimestamp, setDemoTimestamp] = useState("1766970000");
  const [processedKeys, setProcessedKeys] = useState<string[]>([]);
  const [lastResponse, setLastResponse] = useState<{ status: number; msg: string } | null>(null);

  const payloadObject =
    testMode === "needs_review"
      ? {
          eventId,
          eventType: "task.sync_status",
          data: { taskId: "11111111-1111-4111-8111-111111111111", status: "done" },
        }
      : testMode === "missing_id_500"
      ? {
          eventId,
          eventType: "task.sync_status",
          data: { taskId: "99999999-9999-4999-8999-999999999999", status: "done" },
        }
      : {
          eventId,
          eventType: "task.external_create",
          data: { title: taskTitle, priority: "high" },
        };

  const payloadString = JSON.stringify(payloadObject);

  const sentTimestamp =
    testMode === "expired_ts"
      ? String(Number(demoTimestamp) - 900)
      : testMode === "tampered_ts_header"
      ? String(Number(demoTimestamp) + 30)
      : demoTimestamp;

  useEffect(() => {
    let active = true;
    const nowTs = String(Math.floor(Date.now() / 1000));
    (async () => {
      const baseTs = testMode === "expired_ts" ? String(Number(nowTs) - 900) : nowTs;
      const hex = await signHmacHex(secret, `${baseTs}.${payloadString}`);
      if (active) {
        setDemoTimestamp(nowTs);
        setComputedSig(hex);
      }
    })();
    return () => {
      active = false;
    };
  }, [secret, payloadString, testMode]);

  const sentSig = testMode === "tampered_sig" ? "deadbeef_short_sig" : computedSig;

  const handleDispatch = () => {
    if (testMode === "tampered_sig") {
      setLastResponse({
        status: 401,
        msg: '{ "ok": false, "error": "Invalid signature format (/^[0-9a-f]{64}$/i)" } — Ditolak elegan 401 tanpa RangeError 500!',
      });
      return;
    }
    if (testMode === "expired_ts") {
      setLastResponse({
        status: 401,
        msg: '{ "ok": false, "error": "Timestamp expired (> 300s)" } — Paket sadapan lama berhasil ditolak 401!',
      });
      return;
    }
    if (testMode === "tampered_ts_header") {
      setLastResponse({
        status: 401,
        msg: '{ "ok": false, "error": "HMAC mismatch (timestamp diubah tanpa re-sign)" } — Header palsu terdeteksi 401!',
      });
      return;
    }
    if (testMode === "missing_id_500") {
      setLastResponse({
        status: 500,
        msg: `{ "ok": false, "error": "task tidak ditemukan" } — Transaksi di-ROLLBACK! Event '${eventId}' TIDAK tersimpan di webhook_events sehingga retry tetap dapat diproses.`,
      });
      return;
    }
    if (processedKeys.includes(eventId)) {
      setLastResponse({
        status: 200,
        msg: `{ "ok": true, "result": "duplicate", "eventId": "${eventId}" } — RPC ACID mengenali eventId sama, 0 duplikasi di tasks!`,
      });
      return;
    }
    setProcessedKeys((prev) => [...prev, eventId]);
    if (testMode === "needs_review") {
      setLastResponse({
        status: 200,
        msg: `{ "ok": true, "result": "needs_review", "eventId": "${eventId}" } — Tugas target sudah terarsip! Event dicatat (stop retry) & ditandai perlu tinjauan admin.`,
      });
      return;
    }
    setLastResponse({
      status: 200,
      msg: `{ "ok": true, "result": "processed", "createdTask": "${taskTitle}" } — Signature (ts.rawBody) valid & transaksi RPC sukses!`,
    });
  };

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <Terminal className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base">
              Simulator Skenario Uji Lengkap: 401 Tolak, 200 Processed/Duplicate/Needs Review &amp; 500 Rollback
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Uji seluruh matriks penilaian akhir: sukses (200), kiriman ganda (`duplicate`), anomali terarsip (`needs_review`), ID tidak ada (500 + ROLLBACK), signature salah (401), dan timestamp kedaluwarsa/diubah (401).
          </p>
        </div>

        <Badge variant="outline" className="font-mono text-xs border-emerald-500 text-emerald-700 dark:text-emerald-300">
          {processedKeys.length} Event Tersimpan di webhook_events
        </Badge>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Idempotency Event ID:</label>
          <input
            type="text"
            value={eventId}
            onChange={(e) => setEventId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 font-mono text-xs"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Judul Tugas Masuk:</label>
          <input
            type="text"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
          />
        </div>
      </div>

      {/* Test Mode Switcher */}
      <div className="space-y-2.5 bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="text-[11px] font-bold text-zinc-500">Pilih Skenario Uji Penilaian:</div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTestMode("valid")}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
              testMode === "valid" ? "bg-emerald-600 text-white border-emerald-600" : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700"
            }`}
          >
            ✅ Valid / Uji Kiriman Ganda (200)
          </button>
          <button
            type="button"
            onClick={() => setTestMode("tampered_sig")}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
              testMode === "tampered_sig" ? "bg-rose-600 text-white border-rose-600" : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700"
            }`}
          >
            ❌ Signature Salah/Cacat (401)
          </button>
          <button
            type="button"
            onClick={() => setTestMode("expired_ts")}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
              testMode === "expired_ts" ? "bg-rose-600 text-white border-rose-600" : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700"
            }`}
          >
            ⏳ Timestamp &gt;300s (401)
          </button>
          <button
            type="button"
            onClick={() => setTestMode("tampered_ts_header")}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
              testMode === "tampered_ts_header" ? "bg-amber-600 text-white border-amber-600" : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700"
            }`}
          >
            🕵️ Header Timestamp Ditukar (401)
          </button>
          <button
            type="button"
            onClick={() => setTestMode("needs_review")}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
              testMode === "needs_review" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700"
            }`}
          >
            ⚠️ Tugas Sudah Terarsip (200 needs_review)
          </button>
          <button
            type="button"
            onClick={() => setTestMode("missing_id_500")}
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
              testMode === "missing_id_500" ? "bg-rose-700 text-white border-rose-700" : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700"
            }`}
          >
            ↩️ Task ID Tidak Ada (500 Rollback)
          </button>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Button
            type="button"
            size="sm"
            onClick={handleDispatch}
            className="text-xs font-bold h-8 cursor-pointer gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Kirim Simulasi Request</span>
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => {
              setProcessedKeys([]);
              setLastResponse(null);
            }}
            className="text-xs h-8 cursor-pointer gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset Event</span>
          </Button>
        </div>
      </div>

      {/* Generated cURL & Response */}
      <div className="space-y-3">
        <div className="rounded-xl bg-zinc-950 text-zinc-100 p-3.5 font-mono text-[11px] border border-zinc-800 space-y-1.5 overflow-x-auto">
          <div className="text-[10px] text-zinc-400">
            Preview Perintah cURL (HMAC dihitung dari &quot;${"{x-webhook-timestamp}"}.${"{rawBody}"}&quot;):
          </div>
          <pre className="text-emerald-300 whitespace-pre-wrap break-all">{`curl -X POST http://localhost:3000/api/webhooks/tasks \\
  -H "Content-Type: application/json" \\
  -H "x-webhook-timestamp: ${sentTimestamp}" \\
  -H "x-webhook-signature: ${sentSig}" \\
  -d '${payloadString}'`}</pre>
        </div>

        {lastResponse && (
          <div
            className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
              lastResponse.status === 200
                ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-400 text-emerald-900 dark:text-emerald-200"
                : "bg-rose-50/80 dark:bg-rose-950/30 border-rose-400 text-rose-900 dark:text-rose-200"
            }`}
          >
            {lastResponse.status === 200 ? (
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1 flex-1">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>HTTP Status: {lastResponse.status}</span>
              </div>
              <div className="font-mono text-[11px] break-all">{lastResponse.msg}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
