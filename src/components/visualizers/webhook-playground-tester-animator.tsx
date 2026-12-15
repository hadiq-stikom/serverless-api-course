"use client";

import { useState, useEffect } from "react";
import { Terminal, Send, ShieldCheck, ShieldAlert, CheckCircle2, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

async function signHmacHex(secret: string, body: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const buf = await crypto.subtle.sign("HMAC", key, enc.encode(body));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function WebhookPlaygroundTesterAnimator() {
  const [eventId, setEventId] = useState("evt_demo_101");
  const [taskTitle, setTaskTitle] = useState("Audit Laporan API Mingguan");
  const [tamperSignature, setTamperSignature] = useState(false);
  const [secret] = useState("whsec_modul14_rahasia");
  const [computedSig, setComputedSig] = useState("");
  const [demoTimestamp, setDemoTimestamp] = useState("1765770000");
  const [processedKeys, setProcessedKeys] = useState<string[]>([]);
  const [lastResponse, setLastResponse] = useState<{ status: number; msg: string } | null>(null);

  const payloadString = JSON.stringify({
    eventId,
    eventType: "task.external_create",
    data: { title: taskTitle, priority: "high" },
  });

  useEffect(() => {
    let active = true;
    (async () => {
      const hex = await signHmacHex(secret, payloadString);
      if (active) {
        setComputedSig(hex);
        setDemoTimestamp(String(Math.floor(Date.now() / 1000)));
      }
    })();
    return () => {
      active = false;
    };
  }, [secret, payloadString]);

  const sentSig = tamperSignature ? "deadbeef1234_signature_palsu" : computedSig;

  const handleDispatch = () => {
    setDemoTimestamp(String(Math.floor(Date.now() / 1000)));
    if (tamperSignature) {
      setLastResponse({
        status: 401,
        msg: '{ "error": "Invalid HMAC SHA-256 signature" } — Ditolak sebelum menyentuh database.',
      });
      return;
    }
    if (processedKeys.includes(eventId)) {
      setLastResponse({
        status: 200,
        msg: `{ "ok": true, "deduplicated": true, "eventId": "${eventId}" } — Dikenali sebagai retry, tidak ada duplikat di tasks!`,
      });
      return;
    }
    setProcessedKeys((prev) => [...prev, eventId]);
    setLastResponse({
      status: 200,
      msg: `{ "ok": true, "deduplicated": false, "createdTask": "${taskTitle}" } — Signature valid & tugas baru disimpan!`,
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
              Simulator Pengujian End-to-End (Opsi A): Signer HMAC + Replay + Generator cURL
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Simulasikan langsung pengiriman webhook bersignature ke <code>/api/webhooks/tasks</code>. Klik kirim 2x dengan <code>eventId</code> sama untuk membuktikan idempotensi!
          </p>
        </div>

        <Badge variant="outline" className="font-mono text-xs border-emerald-500 text-emerald-700 dark:text-emerald-300">
          {processedKeys.length} Event Unik Tersimpan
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

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
          <input
            type="checkbox"
            checked={tamperSignature}
            onChange={(e) => setTamperSignature(e.target.checked)}
            className="rounded border-zinc-400"
          />
          <span className={tamperSignature ? "text-rose-600 font-bold" : "text-zinc-700 dark:text-zinc-300"}>
            Simulasikan Signature Palsu / Rusak (Uji Tolak 401)
          </span>
        </label>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            onClick={handleDispatch}
            className="text-xs font-bold h-8 cursor-pointer gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Kirim Simulasi Webhook</span>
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
            <span>Kosongkan Log</span>
          </Button>
        </div>
      </div>

      {/* Generated cURL & Response */}
      <div className="space-y-3">
        <div className="rounded-xl bg-zinc-950 text-zinc-100 p-3.5 font-mono text-[11px] border border-zinc-800 space-y-1.5 overflow-x-auto">
          <div className="text-[10px] text-zinc-400">Preview Perintah HTTP / cURL Terbentuk:</div>
          <pre className="text-emerald-300 whitespace-pre-wrap break-all">{`curl -X POST http://localhost:3000/api/webhooks/tasks \\
  -H "Content-Type: application/json" \\
  -H "x-webhook-timestamp: ${demoTimestamp}" \\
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
