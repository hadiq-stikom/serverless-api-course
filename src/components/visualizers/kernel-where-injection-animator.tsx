"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, ArrowRight, CheckCircle2, Filter, Layers, Database } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function KernelWhereInjectionAnimator() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: "1. Klien Mengirim Query Asli",
      desc: "Pengembang menulis query standar tanpa filter kepemilikan manual.",
      code: "SELECT id, title, status FROM tasks;",
      status: "Raw AST Generated",
      color: "text-blue-400",
    },
    {
      title: "2. PostgreSQL Query Rewrite Hook",
      desc: "PostgreSQL mendeteksi tabel 'tasks' memiliki flag 'rowsecurity = true'. Engine membaca policy aktif untuk peran 'authenticated'.",
      code: "-- Policy yang ditemukan di pg_policy:\nCREATE POLICY \"Users own tasks\" ON tasks FOR SELECT\nUSING (auth.uid() = user_id);",
      status: "Policy Lookup: Found 1 Matched Rule",
      color: "text-amber-400",
    },
    {
      title: "3. Sintesis Predikat AST Transparan",
      desc: "Query Rewriter menyuntikkan predikat USING langsung ke dalam klausa WHERE dari pohon sintaks (AST) query secara transparan.",
      code: "SELECT id, title, status FROM tasks\nWHERE (auth.uid() = user_id); -- [INJECTED BY RLS ENGINE]",
      status: "AST Modified: Injected Security Predicate",
      color: "text-indigo-400",
    },
    {
      title: "4. Eksekusi Physical Plan pada Disk",
      desc: "Query Planner mengeksekusi rencana dengan filter keamanan. Baris milik pengguna lain dipangkas di level engine sebelum masuk memori.",
      code: "-> Seq Scan on tasks (cost=0.00..18.50 rows=3)\n     Filter: (auth.uid() = user_id)\n     Rows Removed by Filter: 42 baris milik user lain",
      status: "Execution Finished: Zero Data Leak",
      color: "text-emerald-400",
    },
  ];

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-5 text-zinc-900 dark:text-zinc-100 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold">
              <Cpu className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100">
              Mekanisme Kernel: Injeksi Predikat WHERE Otomatis oleh Query Planner
            </h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            RLS bukan filter di lapisan aplikasi (Node.js), melainkan modifikasi Abstract Syntax Tree (AST) di dalam kernel PostgreSQL C-engine
          </p>
        </div>

        <Badge variant="outline" className="border-indigo-400 text-indigo-700 dark:text-indigo-300 font-mono text-xs">
          Kernel-Level Rewrite
        </Badge>
      </div>

      {/* Stepper Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-1.5">
          {steps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`w-7 h-7 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                currentStep === idx
                  ? "bg-indigo-600 text-white shadow-sm"
                  : currentStep > idx
                  ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400"
                  : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500"
              }`}
            >
              {idx + 1}
            </button>
          ))}
          <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 ml-2">
            Langkah {currentStep + 1} dari {steps.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            disabled={currentStep === 0}
            onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
            className="text-xs h-8 cursor-pointer"
          >
            Kembali
          </Button>
          <Button
            size="sm"
            disabled={currentStep === steps.length - 1}
            onClick={() => setCurrentStep((prev) => Math.min(steps.length - 1, prev + 1))}
            className="text-xs h-8 cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            Lanjut ➔
          </Button>
        </div>
      </div>

      {/* Pipeline Visualizer Box */}
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="rounded-xl border border-zinc-300 dark:border-zinc-800 bg-zinc-900 text-zinc-100 p-5 space-y-4 font-mono text-xs"
      >
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
            <span className="font-bold text-sm text-zinc-200">{steps[currentStep].title}</span>
          </div>
          <Badge variant="outline" className="text-[11px] border-zinc-700 text-zinc-400">
            {steps[currentStep].status}
          </Badge>
        </div>

        <p className="font-sans text-xs text-zinc-300 leading-relaxed">
          {steps[currentStep].desc}
        </p>

        <div className="rounded-lg bg-black/60 p-3.5 border border-zinc-800/80 text-zinc-200 overflow-x-auto">
          <pre className={`whitespace-pre-wrap ${steps[currentStep].color}`}>
            {steps[currentStep].code}
          </pre>
        </div>
      </motion.div>

      {/* Key Takeaway */}
      <div className="rounded-xl p-3.5 bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/60 text-xs text-indigo-900 dark:text-indigo-200 flex items-start gap-2.5">
        <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
        <p className="text-[11px] leading-relaxed">
          <strong>Keunggulan Arsitektur:</strong> Karena modifikasi dilakukan di dalam C-parser PostgreSQL, pengembang tidak mungkin &quot;lupa&quot; menambahkan <code>WHERE user_id = ...</code>. Bahkan jika ada bug di kode frontend atau Node.js API, kernel database tetap menjamin isolasi data 100%.
        </p>
      </div>
    </div>
  );
}

