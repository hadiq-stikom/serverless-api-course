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
  const [readMode, setReadMode] = useState<"raw" | "reparsed">("raw");
  const [senderHex, setSenderHex] = useState("");
  const [serverHex, setServerHex] = useState("");

  const serverInputString = (() => {
    if (readMode === "raw") return rawBody;
    try {
      // Simulasi kesalahan fatal: await request.json() lalu JSON.stringify() ulang menghilangkan spasi & indentasi asli!
      return JSON.stringify(JSON.parse(rawBody));
    } catch {
      return rawBody;
    }
  })();

  useEffect(() => {
    let active = true;
    (async () => {
      const sHash = await computeHmacSha256Hex(secret, rawBody);
      const rHash = await computeHmacSha256Hex(secret, serverInputString);
      if (active) {
        setSenderHex(sHash);
        setServerHex(rHash);
      }
    })();
    return () => {
      active = false;
    };
  }, [rawBody, serverInputString, secret]);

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
              Lab Kriptografi Live: Mengapa Wajib await request.text() Bukan request.json()?
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Hash HMAC SHA-256 dihitung per-byte menggunakan Web Crypto asli. Bandingkan pembacaan Raw Body vs hasil <code>JSON.stringify(await request.json())</code>!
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
        <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setReadMode("raw")}
            className={`px-3 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              readMode === "raw" ? "bg-emerald-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ✅ Benar: await request.text()
          </button>
          <button
            type="button"
            onClick={() => setReadMode("reparsed")}
            className={`px-3 py-1 rounded-md font-bold cursor-pointer transition-colors ${
              readMode === "reparsed" ? "bg-rose-600 text-white" : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            ❌ Salah: JSON.stringify(await request.json())
          </button>
        </div>

        <button
          type="button"
          onClick={() => setRawBody(DEFAULT_RAW_JSON)}
          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
        >
          Reset Payload Asli
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
            1. Raw Body Dikirim Pengirim (Coba ubah 1 huruf / tambah spasi!):
          </label>
          <textarea
            value={rawBody}
            onChange={(e) => setRawBody(e.target.value)}
            rows={5}
            className="w-full rounded-xl bg-zinc-950 text-cyan-300 font-mono text-xs p-3 border border-zinc-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <div className="p-2.5 rounded-lg bg-zinc-100 dark:bg-zinc-800/70 border border-zinc-200 dark:border-zinc-700 font-mono text-[10px] break-all">
            <span className="text-zinc-500 block font-sans font-bold mb-0.5">Header x-webhook-signature (dari Pengirim):</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">{senderHex || "Menghitung..."}</span>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
            2. String yang Dibaca &amp; Di-Hash Ulang oleh Server Anda:
          </label>
          <pre className="h-[116px] overflow-auto rounded-xl bg-zinc-950 text-amber-300 font-mono text-xs p-3 border border-zinc-800 whitespace-pre-wrap break-all">
            {serverInputString}
          </pre>
          <div
            className={`p-2.5 rounded-lg border font-mono text-[10px] break-all ${
              isMatch
                ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-400"
                : "bg-rose-50/70 dark:bg-rose-950/30 border-rose-400"
            }`}
          >
            <span className="text-zinc-500 block font-sans font-bold mb-0.5">Expected HMAC Hitungan Server:</span>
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
              <strong>Byte-for-Byte Identik:</strong> Dengan <code>await request.text()</code>, spasi dan format asli dari pengirim terjaga utuh sehingga verifikasi HMAC SHA-256 selalu konsisten sebelum dilanjutkan ke <code>JSON.parse(rawBody)</code>.
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 inline mr-1 text-rose-500" />
              <strong>Efek Longsoran Kriptografi (Avalanche Effect):</strong> Hanya karena spasi dan baris baru hilang saat <code>JSON.stringify()</code>, seluruh 64 karakter hash SHA-256 berubah total dan selalu ditolak 401!
            </>
          )}
        </div>
      </div>
    </div>
  );
}
