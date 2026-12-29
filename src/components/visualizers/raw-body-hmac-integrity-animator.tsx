"use client";

import { useState, useEffect } from "react";
import { FileCode2, ShieldCheck, ShieldAlert, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

async function computeHmacSha256Hex(secret: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const DEFAULT_RAW_JSON = `{
  "eventId": "evt_2026_001",
  "eventType": "task.external_create",
  "data": { "title": "Review PR Modul 14" }
}`;

export function RawBodyHmacIntegrityAnimator() {
  const [rawBody, setRawBody] = useState(DEFAULT_RAW_JSON);
  const [secret] = useState("whsec_odyssey_rahasia_2026");
  const [originalTs] = useState("1766970000");
  const [readMode, setReadMode] = useState<"raw_bound" | "reparsed" | "tampered_ts">("raw_bound");
  const [senderHex, setSenderHex] = useState("");
  const [serverHex, setServerHex] = useState("");

  const receivedTimestampHeader = readMode === "tampered_ts" ? "1766980800" : originalTs;

  const serverRawBody = (() => {
    if (readMode !== "reparsed") return rawBody;
    try {
      return JSON.stringify(JSON.parse(rawBody));
    } catch {
      return rawBody;
    }
  })();

  const senderSignedPayload = `${originalTs}.${rawBody}`;
  const serverSignedPayload = `${receivedTimestampHeader}.${serverRawBody}`;

  useEffect(() => {
    let active = true;
    (async () => {
      const sHash = await computeHmacSha256Hex(secret, senderSignedPayload);
      const rHash = await computeHmacSha256Hex(secret, serverSignedPayload);
      if (active) {
        setSenderHex(sHash);
        setServerHex(rHash);
      }
    })();
    return () => {
      active = false;
    };
  }, [secret, senderSignedPayload, serverSignedPayload]);

  const isMatch = Boolean(senderHex && serverHex && senderHex === serverHex);

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <FileCode2 className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base">
              Lab Kriptografi Live: Signed Payload ${"{timestamp}"}.${"{rawBody}"} &amp; await request.text()
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            HMAC wajib menghitung <code>`${"{timestamp}"}.${"{rawBody}"}`</code> (bukan <code>rawBody</code> saja dan bukan hasil <code>JSON.stringify</code>), agar perubahan spasi maupun manipulasi header timestamp langsung membatalkan signature!
          </p>
        </div>

        <Badge
          variant="outline"
          className={`font-mono text-xs ${
            isMatch ? "border-emerald-500 text-emerald-700 dark:text-emerald-300" : "border-rose-500 text-rose-700 dark:text-rose-300"
          }`}
        >
          {isMatch ? "✅ SIGNATURE COCOK (200 OK)" : "❌ AVALANCHE MISMATCH (401)"}
        </Badge>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="inline-flex flex-wrap rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setReadMode("raw_bound")}
            className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              readMode === "raw_bound" ? "bg-emerald-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ✅ Benar: `${"{ts}"}.${"{rawBody}"}`
          </button>
          <button
            type="button"
            onClick={() => setReadMode("reparsed")}
            className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              readMode === "reparsed" ? "bg-rose-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ❌ Salah: JSON.stringify(request.json())
          </button>
          <button
            type="button"
            onClick={() => setReadMode("tampered_ts")}
            className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              readMode === "tampered_ts" ? "bg-amber-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            🕵️ Serangan: Tukar Header Timestamp
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setRawBody(DEFAULT_RAW_JSON);
            setReadMode("raw_bound");
          }}
          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
        >
          Reset Payload Asli
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
            1. Raw Body Asli + Timestamp Pengirim ({originalTs}):
          </label>
          <textarea
            value={rawBody}
            onChange={(e) => setRawBody(e.target.value)}
            rows={5}
            className="w-full rounded-xl bg-zinc-950 text-cyan-300 font-mono text-xs p-3 border border-zinc-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <div className="p-2.5 rounded-lg bg-zinc-100 dark:bg-zinc-800/70 border border-zinc-200 dark:border-zinc-700 font-mono text-[10px] break-all">
            <span className="text-zinc-500 block font-sans font-bold mb-0.5">
              x-webhook-signature = HMAC(&quot;{originalTs}.&lt;rawBody&gt;&quot;):
            </span>
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">{senderHex || "Menghitung..."}</span>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
            2. String `${"{x-webhook-timestamp}"}.${"{rawBody}"}` yang Diverifikasi Server:
          </label>
          <pre className="h-[116px] overflow-auto rounded-xl bg-zinc-950 text-amber-300 font-mono text-xs p-3 border border-zinc-800 whitespace-pre-wrap break-all">
            {serverSignedPayload}
          </pre>
          <div
            className={`p-2.5 rounded-lg border font-mono text-[10px] break-all ${
              isMatch
                ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-400"
                : "bg-rose-50/70 dark:bg-rose-950/30 border-rose-400"
            }`}
          >
            <span className="text-zinc-500 block font-sans font-bold mb-0.5">
              Expected HMAC Hitungan Server (ts={receivedTimestampHeader}):
            </span>
            <span className={`font-bold ${isMatch ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"}`}>
              {serverHex || "Menghitung..."}
            </span>
          </div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 text-xs flex items-start gap-2">
        {isMatch ? (
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
        )}
        <div className="leading-relaxed">
          {isMatch ? (
            <>
              <strong>Payload &amp; Timestamp Terikat Utuh:</strong> Karena server membaca <code>await request.text()</code> dan menggabungkan <code>`${"{ts}"}.${"{rawBody}"}`</code> sebelum verifikasi, isi JSON maupun waktu pengiriman terjamin autentik 100%.
            </>
          ) : readMode === "tampered_ts" ? (
            <>
              <strong>Serangan Replay Berhasil Digagalkan!</strong> Penyerang mencoba memakai payload &amp; signature lama sambil menukar header <code>x-webhook-timestamp</code> menjadi <code>{receivedTimestampHeader}</code>. Karena timestamp ikut di-HMAC, 64 huruf hash berubah total dan langsung ditolak <code>401</code>!
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 inline mr-1 text-rose-500" />
              <strong>Efek Longsoran Kriptografi (Avalanche Effect):</strong> Hanya karena spasi/baris baru hilang akibat <code>JSON.stringify()</code>, seluruh 64 karakter hash SHA-256 berubah total dan ditolak <code>401</code>!
            </>
          )}
        </div>
      </div>
    </div>
  );
}
