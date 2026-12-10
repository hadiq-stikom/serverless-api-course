export const COURSE_METADATA = {
  courseName: "Pengembangan Aplikasi Serverless API",
  courseCode: "KK112112",
  practicumName: "Praktikum Pengembangan Aplikasi Serverless API",
  practicumCode: "KK112113",
  lecturerName: "Hadiq, ST, M.Kom",
  institution: "STIKOM PGRI Banyuwangi",
  programStudy: "Teknik Informatika",
  semester: "Genap 2024/2025",
} as const;

export interface CpmkPoint {
  code: string;
  badge?: string;
  title: string;
  desc: string;
  keywords?: string[];
}

export interface ManualActionItem {
  required: boolean;
  title: string;
  location?: string;
  description: string;
  codeSnippet?: {
    code: string;
    language: string;
  };
  simulatorKey?: string;
  note?: string;
}

export interface PromptDeliverable {
  item: string;
  description: string;
}

export interface PromptOutcome {
  hasUiImpact: boolean;
  summary: string;
  deliverables: PromptDeliverable[];
  whereToSee?: string;
  uiDescription: string;
}

export interface SteppedPromptItem {
  stepNumber: number;
  title: string;
  badge: string;
  description: string;
  targetFiles: string[];
  prompt: string;
  checkpoint: string;
  tip?: string;
  manualAction?: ManualActionItem;
  outcome?: PromptOutcome;
}

export interface ModuleData {
  id: number;
  worldId: "world-1" | "boss-1" | "world-2" | "boss-2";
  worldTitle: string;
  weekNumber: number;
  title: string;
  subtitle: string;
  cpmk: string;
  cpmkPoints?: CpmkPoint[];
  duration: string;
  xp: number;
  
  // Pilar 1: Konsep & Teori
  concepts: {
    summary: string;
    points: { title: string; desc: string }[];
    diagramNote?: string;
    deepDiveSections?: {
      title: string;
      badge?: string;
      content: string;
      subpoints?: {
        label: string;
        text: string;
        code?: string;
        language?: string;
        caption?: string;
      }[];
      comparisonTable?: {
        headers: string[];
        rows: string[][];
      };
      callout?: {
        type: "warning" | "tip" | "info";
        title: string;
        text: string;
      };
    }[];
  };
  references: { title: string; url: string; source: string }[];
  
  // Pilar 2: Lab & Prompting AI
  lab: {
    prerequisites: string[];
    steps: {
      stepNumber: number;
      instruction: string;
      code?: string;
      language?: string;
      explanation?: string;
      badge?: string;
      actionType?: "manual" | "prompt" | "hybrid";
      targetPromptStep?: number;
    }[];
    aiPromptTemplate: {
      role: string;
      prompt: string;
      tip: string;
      outcome?: PromptOutcome;
      steppedPrompts?: SteppedPromptItem[];
    };
    warningZone?: {
      title: string;
      desc: string;
    };
  };

  // Pilar 3: Misi Proyek Akhir (Bola Salju)
  mission: {
    taskTitle: string;
    taskDesc: string;
    definitionOfDone: string[];
    gitBranchTask: string;
  };

  // Pilar 4: Uji Pemahaman Konsep AI (Mastery Learning)
  quiz?: {
    totalQuestions: number;
    passingScore: number; // default: 80
    questions: {
      id: number;
      question: string;
      rubric: string;
      keyConcepts: string[];
      weight: number;
      socraticHint: string;
    }[];
  };
}

export const MODULES: ModuleData[] = [
  // ==================== DUNIA 1: FONDASI & BACKEND (M1 - M7) ====================
  {
    id: 1,
    worldId: "world-1",
    worldTitle: "Dunia 1: Fondasi & Backend Serverless",
    weekNumber: 1,
    title: "Pengantar Serverless & AI-Assisted Workflow",
    subtitle: "Memahami ekosistem komputasi awan modern, keamanan Git, dan berkolaborasi dengan AI.",
    cpmk: "Mahasiswa mampu membedakan BaaS vs FaaS, mengonfigurasi repository Git yang aman (.gitignore & .env.local), serta mempraktikkan prompting AI berkonteks tinggi.",
    cpmkPoints: [
      {
        code: "CPMK 1.1",
        badge: "Paradigma Serverless",
        title: "Komparasi Arsitektur BaaS vs FaaS",
        desc: "Membedakan model komputasi Backend-as-a-Service (BaaS) dan Function-as-a-Service (FaaS) dalam ekosistem modern berbasis event-driven dan scale-to-zero.",
        keywords: ["BaaS vs FaaS", "Serverless Architecture", "Scale-to-Zero", "4 Pilar Odyssey"]
      },
      {
        code: "CPMK 1.2",
        badge: "Git & Secrets Hygiene",
        title: "Konfigurasi Repositori Git & Keamanan Secrets",
        desc: "Mengonfigurasi repositori Git yang aman dengan isolasi berkas sensitif (.gitignore dan .env.local) untuk mencegah kebocoran kredensial API ke repositori publik.",
        keywords: ["Git 3-Trees", "Gitignore Protection", ".env.local Secrets", "Branch Lifecycle"]
      },
      {
        code: "CPMK 1.3",
        badge: "AI Engineering",
        title: "Metodologi Prompting AI Berkonteks Tinggi (C-R-E-T)",
        desc: "Menerapkan formula prompting AI 4 pilar (Context, Role, Explicit Constraints, Target Output) untuk scaffolding kode teruji dan bebas halusinasi arsitektur.",
        keywords: ["Formula C-R-E-T", "Role-Based Persona", "Explicit Constraints", "All-in-One Prompt"]
      }
    ],
    duration: "150 Menit Lab + 180 Menit Mandiri",
    xp: 150,
    concepts: {
      summary: "Serverless membebaskan developer dari manajemen infrastruktur server manual. Kita berfokus pada dua pilar: FaaS (Vercel Serverless Functions) dan BaaS (Supabase), yang dipadukan dengan manajemen repositori Git yang disiplin dan aman.",
      points: [
        { title: "BaaS vs FaaS", desc: "FaaS mengeksekusi kode per-event on-demand. BaaS menyediakan database, auth, dan storage siap pakai via API." },
        { title: "The Tech Stack", desc: "Next.js (Frontend & Server Logic), Supabase (Postgres & Auth), Cloudinary (Media CDN), Vercel (CI/CD Deploy)." },
        { title: "Arsitektur 3 Area Git", desc: "Working Tree (file yang diedit) ➔ Staging Area (git add untuk memilih berkas) ➔ Local Repository (git commit untuk snapshot permanen) ➔ Remote GitHub (git push)." },
        { title: "Identitas & Git Hygiene", desc: "Identitas global vs lokal (git config) menentukan pencatatan author. File .env.local berisi kunci rahasia yang wajib masuk .gitignore agar tidak terunggah ke publik." }
      ],
      diagramNote: "Client Browser ↔️ Next.js (Vercel Serverless) ↔️ Supabase (Data/Auth) & Cloudinary (Media CDN)",
      deepDiveSections: [
        {
          title: "1. Paradigma Serverless: FaaS vs BaaS vs Monolith VPS",
          badge: "Pilar 1: Komputasi Cloud Modern",
          content: "Di era web tradisional, developer harus menyewa VPS (Virtual Private Server), menginstal OS Linux, memasang web server Nginx, PM2 process manager, dan memelihara database 24 jam sehari meskipun tidak ada pengguna yang aktif. Serverless mengubah paradigma ini: server tetap ada di cloud, namun seluruh provisioning, auto-scaling, dan maintenance dikelola secara otomatis oleh penyedia platform.",
          subpoints: [
            {
              label: "FaaS (Function as a Service) & Event-Driven Execution",
              text: "Model komputasi berbasis event (event-driven). Kode backend dipecah menjadi fungsi-fungsi modular yang hanya 'bangun' saat dipanggil (misal: saat request HTTP masuk), mengeksekusi logika dalam milidetik, lalu otomatis mati kembali (scale-to-zero). Anda hanya membayar per milidetik eksekusi (Rp 0 saat idle).",
              code: `// Contoh Server Action di Next.js 16 (FaaS on Vercel)
"use server";

export async function submitTask(formData: FormData) {
  // Hanya aktif saat ada HTTP request, lalu mati otomatis
  const title = formData.get("title");
  return { success: true, message: \`Tugas "\${title}" berhasil disimpan!\` };
}`,
              language: "tsx",
              caption: "Contoh Logika Serverless Function"
            },
            {
              label: "BaaS (Backend as a Service) & Layanan Cloud Terkelola",
              text: "Layanan penyedia seluruh infrastruktur backend siap pakai berbasis API & SDK. Menyediakan Database PostgreSQL terkelola penuh, Autentikasi Pengguna (OAuth GitHub/JWT), File Storage CDN, dan WebSocket Realtime tanpa perlu merakit Linux server database manual.",
              code: `// Mengakses Database PostgreSQL via Supabase SDK
import { supabase } from "@/lib/supabase";

const { data: tasks, error } = await supabase
  .from("tasks")
  .select("*")
  .order("created_at", { ascending: false });`,
              language: "typescript",
              caption: "Konsumsi SDK BaaS Supabase"
            },
            {
              label: "Ekosistem 4 Pilar di Perkuliahan Kita",
              text: "Next.js 16 (Frontend & Server Actions) ↔️ Vercel (Edge/Serverless CI/CD Hosting) ↔️ Supabase (Database PostgreSQL & Auth) ↔️ Cloudinary (AI Media CDN).",
              code: `Next.js 16 (Frontend & Server Actions)
   ↕️ (Hosting & Edge CI/CD)
Vercel Serverless Platform
   ↕️ (Database PostgreSQL & Auth)
Supabase Cloud BaaS
   ↕️ (Media Optimization CDN)
Cloudinary AI Image Pipeline`,
              language: "text",
              caption: "Arsitektur Integrasi 4 Pilar"
            }
          ],
          comparisonTable: {
            headers: ["Dimensi", "Monolith VPS Tradisional", "FaaS (Function as a Service)", "BaaS (Backend as a Service)"],
            rows: [
              ["Manajemen Server", "Manual (Install Linux, Nginx, PM2)", "Zero Server (Dikelola Vercel)", "Zero Server (Dikelola Supabase)"],
              ["Skalabilitas", "Manual / Perlu Setup Load Balancer", "Auto-scale Instan per Event Masuk", "Auto-scale Cloud PostgreSQL Native"],
              ["Model Biaya", "Sewa Tetap 24/7 (Bayar meski idle)", "Pay-per-execution (Rp 0 saat sepi)", "Freemium / Berbasis Kuota Database"],
              ["Fokus Pengembang", "Mengurus Infrastruktur + Kode", "Fokus Murni Logika Server Actions", "Fokus Konsumsi SDK & Skema Data"]
            ]
          },
          callout: {
            type: "tip",
            title: "Prinsip Scale-to-Zero: Mengapa Startup Modern Memilih Serverless?",
            text: "Dengan FaaS dan BaaS, startup tidak perlu mengeluarkan biaya infrastruktur ribuan dolar per bulan saat pengguna masih sedikit. Arsitektur serverless otomatis membesar saat viral dan mengecil ke Rp 0 saat sepi pengunjung."
          }
        },
        {
          title: "2. Sistem Kontrol Versi Terdistribusi & Siklus Kerja Git",
          badge: "Pilar 2: Manajemen Riwayat Kode",
          content: "Git adalah sistem pelacak versi terdistribusi yang membagi status file ke dalam 3 wilayah kerja lokal dan 1 repositori remote di cloud. Memahami siklus ini sangat krusial agar kolaborasi tim berjalan mulus dan riwayat commit tetap bersih.",
          subpoints: [
            {
              label: "Arsitektur 3 Wilayah Kerja Git",
              text: "Git membagi tahapan perubahan file secara teratur sebelum dikirim ke remote cloud:",
              code: `Working Tree (Ketik Kode di VS Code)
   ➔ [git add] ➔ Staging Area (Seleksi Berkas Siap Simpan)
   ➔ [git commit] ➔ Local Repository / HEAD (Snapshot Permanen)
   ➔ [git push] ➔ Remote GitHub (Penyimpanan Cloud Terdistribusi)`,
              language: "text",
              caption: "Siklus 3 Wilayah Kerja Git"
            },
            {
              label: "Identitas Author (Konfigurasi Global vs Local Override)",
              text: "Git mewajibkan setiap commit memiliki user.name dan user.email. Konfigurasi '--global' berlaku untuk seluruh komputer (~/.gitconfig), sedangkan konfigurasi lokal (tanpa --global) memungkinkan override identitas per-folder untuk memisahkan akun kampus dan akun pribadi:",
              code: `# 1. Konfigurasi Global (berlaku untuk semua proyek di laptop ini):
git config --global user.name "Nama Lengkap Anda"
git config --global user.email "email-utama@example.com"

# 2. Konfigurasi Lokal (override hanya untuk repositori folder ini):
git config user.name "Nama Mahasiswa Kuliah"
git config user.email "nim@kampus.ac.id"`,
              language: "bash",
              caption: "Perintah Konfigurasi Identitas Git"
            },
            {
              label: "Filosofi Feature Branch & Siklus Merge Git (4 Langkah Baku)",
              text: "Cabang utama 'main' selalu dijaga dalam kondisi stabil dan siap rilis. Seluruh pengerjaan tugas mingguan wajib dilakukan di cabang terpisah sebelum digabungkan kembali via merge:",
              code: `# 1. Langkah 1: Buat dan berpindah ke branch fitur:
git checkout -b feature/sandbox-init

# 2. Langkah 2: Kerjakan tugas dan simpan commit:
git add . && git commit -m "feat: inisialisasi sandbox"

# 3. Langkah 3: Gabungkan kembali ke branch main:
git checkout main && git merge feature/sandbox-init

# 4. Langkah 4: Hapus branch fitur yang sudah selesai:
git branch -d feature/sandbox-init`,
              language: "bash",
              caption: "Siklus 4 Langkah Git Workflow"
            }
          ],
          comparisonTable: {
            headers: ["Zona Git", "Lokasi Fisik", "Status File", "Tujuan Utama"],
            rows: [
              ["Working Tree", "Folder proyek di komputer", "Untracked / Modified", "Tempat mengetik dan mengedit kode aplikasi"],
              ["Staging Area", "Indeks memori internal Git", "Staged (Changes to be committed)", "Memilih berkas yang siap dipotret ke riwayat"],
              ["Local Repo", "Folder tersembunyi .git/objects", "Committed (Snapshot Permanen)", "Menyimpan versi riwayat utuh di mesin lokal"],
              ["Remote GitHub", "Cloud Server GitHub", "Pushed (Origin Main)", "Kolaborasi tim, backup aman & trigger auto-deploy Vercel"]
            ]
          },
          callout: {
            type: "tip",
            title: "Aturan Emas: Jangan Pernah Ngoding Langsung di Branch Main!",
            text: "Selalu buat branch fitur baru untuk setiap pengerjaan misi. Jika terjadi kesalahan fatal atau kode error, branch main tetap aman dan dapat dipulihkan dengan mudah."
          }
        },
        {
          title: "3. Keamanan Repositori & Higienitas Kredensial Rahasia (Secrets Hygiene)",
          badge: "Pilar 3: Keamanan Data Sensitif",
          content: "File .env.local memuat API Secret (seperti Supabase Service Role Key) yang memberi akses penuh ke database cloud. Bot scraper otomatis di internet memindai setiap commit publik setiap detik. Menjaga higienitas repositori adalah garis pertahanan pertama bagi software engineer.",
          subpoints: [
            {
              label: "Mekanisme Proteksi .gitignore & File .env.local",
              text: "File .env.local menyimpan kredensial rahasia database. Mendaftarkan aturan '.env*.local' ke dalam file .gitignore memastikan Git mengabaikan file tersebut secara otomatis:",
              code: `# .gitignore
# Berkas kredensial rahasia (DILARANG di-commit)
.env*.local
.env

# Dependensi & Cache Turbopack
node_modules/
.next/`,
              language: "gitignore",
              caption: "Aturan Proteksi di .gitignore"
            },
            {
              label: "Ancaman Bot Scraper & Jejak Digital Commit History",
              text: "Jika file rahasia terlanjur ter-push ke GitHub publik, menghapusnya di commit berikutnya TIDAK AKAN MENGHAPUS kunci dari riwayat Git. Bot scraper hanya butuh 2 detik untuk mencuri kunci Anda dari histori commit:",
              code: `# ⚠️ SALAH KAPRAH: Menghapus file di commit berikutnya
git rm .env.local
git commit -m "fix: hapus secret" 
# Hasil: Kunci API TETAP BISA DILIHAT di riwayat commit sebelumnya!

# ✅ SOLUSI BENAR: Segera rotate (ganti) API Key di Dashboard Cloud Provider!`,
              language: "bash",
              caption: "Mengapa History Commit Menyimpan Data Permanen"
            }
          ],
          comparisonTable: {
            headers: ["Jenis Berkas", "Contoh File", "Status Git", "Risiko Jika Terunggah"],
            rows: [
              ["Kode Sumber Publik", "src/app/page.tsx, components/*", "Wajib di-commit & di-push", "Tidak ada (merupakan logika aplikasi publik)"],
              ["Konfigurasi Dependensi", "package.json, tsconfig.json", "Wajib di-commit", "Aman (hanya daftar nama pustaka)"],
              ["Environment Variables", ".env.local, .env.production", "WAJIB DIABAIKAN (.gitignore)", "FATAL (Database bisa disusupi, kuota jebol)"]
            ]
          },
          callout: {
            type: "warning",
            title: "Hukum Keamanan Industri: Anggap Secret yang Ter-push Sudah Dicuri!",
            text: "Jika Anda tidak sengaja mengunggah .env.local ke GitHub publik, jangan hanya menghapus file tersebut. Anda WAJIB membuka dashboard Supabase dan menekan tombol 'Roll / Rotate Secret Key' agar kunci lama dimatikan seketika."
          }
        },
        {
          title: "4. Metodologi Rekayasa AI Berkonteks Tinggi (Framework C-R-E-T)",
          badge: "Pilar 4: AI-Assisted Engineering",
          content: "Model bahasa besar (LLM seperti Claude, ChatGPT, Cursor, Copilot) dilatih menggunakan miliaran baris kode lama di internet. Tanpa batasan konteks presisi (C-R-E-T), AI akan menghasilkan kode usang React 18 atau Pages Router yang memicu error fatal di Next.js 16.",
          subpoints: [
            {
              label: "C — Context & R — Role (Mengarahkan Domain & Persona Pakar)",
              text: "Mendefinisikan peran profesional senior dan konteks domain aplikasi untuk mengarahkan gaya arsitektur dan standar rekayasa yang dihasilkan AI:",
              code: `// [ROLE]: Persona Pakar di baris teratas
"Bertindaklah sebagai Senior Cloud Software Engineer & Next.js 16 Specialist."

// [CONTEXT]: Domain aplikasi & arsitektur sistem
"Saya sedang membangun portal perkuliahan Serverless menggunakan Next.js 16 App Router, Tailwind CSS v4, dan Supabase PostgreSQL."`,
              language: "text",
              caption: "Komponen Context & Role"
            },
            {
              label: "E — Explicit Constraints & Versi Teknologi (Next.js 16 & React 19)",
              text: "Sebutkan versi spesifik dan batasan teknis yang dilarang/diharuskan secara tegas guna menangkal kode usang:",
              code: `// [EXPLICIT CONSTRAINTS]: Batasan teknis tegas
- Wajib Next.js 16 App Router (params adalah Promise async yang wajib di-await).
- Gunakan React 19 hook (useActionState, useFormStatus).
- Dilarang menambahkan direktif 'use client' di file page.tsx.
- Dilarang menggunakan tipe 'any' (wajib strict TypeScript).
- Gunakan Server Actions 'use server' (dilarang membuat /api/* terpisah).`,
              language: "text",
              caption: "Komponen Explicit Constraints"
            },
            {
              label: "T — Target Output Structure & Standar Review Kode AI",
              text: "Minta arsitektur berkas terpisah yang modular dan selalu lakukan review mandiri sebelum kode disalin ke codebase:",
              code: `// [TARGET OUTPUT]: Struktur file modular
"Hasilkan 3 file terpisah:
 1. src/app/tasks/page.tsx (Server Component untuk fetch data)
 2. src/components/tasks/task-form.tsx (Client Component form)
 3. src/actions/tasks.ts (Server Action dengan validasi Zod)"`,
              language: "text",
              caption: "Komponen Target Output"
            }
          ],
          comparisonTable: {
            headers: ["Aspek", "Vague Prompt (Asal-asalan) ❌", "High-Context Prompt (Presisi C-R-E-T) ✅"],
            rows: [
              ["Spesifikasi Versi", "\"Buatkan form input data tugas\"", "\"Buatkan form input di Next.js 16 App Router dengan React 19\""],
              ["Logika & Backend", "\"Pakai validasi form\"", "\"Validasi FormData menggunakan skema Zod dan Server Actions 'use server'\""],
              ["State Management", "Menghasilkan useState / API routes usang", "Menggunakan useActionState untuk umpan balik instan tanpa reload"],
              ["Hasil Kode", "Beresiko error / deprecated di Next.js 16", "Kompatibel 100%, modern, aman, dan siap produksi"]
            ]
          },
          callout: {
            type: "tip",
            title: "Filosofi Human in the Loop: Pahami Kode AI Anda!",
            text: "Kalian diizinkan dan diwajibkan memanfaatkan AI sebagai co-pilot pemrograman. Namun, Anda tetaplah kaptennya. Selalu review setiap baris kode yang dihasilkan AI menggunakan checklist verifikasi sebelum melakukan commit."
          }
        }
      ]
    },
    references: [
      { title: "Next.js Official Documentation", url: "https://nextjs.org/docs", source: "Next.js" },
      { title: "Tailwind CSS Documentation", url: "https://tailwindcss.com/docs", source: "Tailwind CSS" },
      { title: "Supabase Architecture Overview", url: "https://supabase.com/docs/guides/getting-started/architecture", source: "Supabase" },
      { title: "Git Basics & Architecture Guide", url: "https://git-scm.com/book/en/v2/Getting-Started-Git-Basics", source: "Git SCM" }
    ],
    lab: {
      prerequisites: ["Node.js v20+ LTS", "Git terinstal (Git Bash disarankan di Windows)", "Akun GitHub aktif", "VS Code / Cursor"],
      steps: [
        {
          stepNumber: 1,
          instruction: "Setel Identitas Pengembang Git (Global vs Local)",
          code: `# 1. Setel identitas global (berlaku untuk semua proyek di laptop ini):
git config --global user.name "Nama Lengkap Anda"
git config --global user.email "email-github-anda@example.com"

# 2. Periksa apakah konfigurasi identitas sudah tersimpan:
git config --list`,
          language: "bash",
          explanation: "Git mewajibkan setiap commit memiliki nama & email pembuat agar tercatat di riwayat GitHub. Tips Multi-Akun: Jika Anda menggunakan akun GitHub khusus kuliah/kantor di folder tertentu, Anda bisa menimpanya di dalam folder proyek tersebut dengan 'git config user.name ...' (tanpa --global)."
        },
        {
          stepNumber: 2,
          instruction: "Inisialisasi Proyek Next.js & Masuk ke Direktori Kerja",
          code: `npx create-next-app@latest my-serverless-app --typescript --tailwind --eslint --app --src-dir
cd my-serverless-app`,
          language: "bash",
          explanation: "Perintah create-next-app secara otomatis membuatkan folder tersembunyi .git/ (database pelacak versi lokal) dan file .gitignore bawaan yang sudah terkonfigurasi untuk mengabaikan node_modules dan file .env."
        },
        {
          stepNumber: 3,
          instruction: "Eksperimen Git Hygiene: Buat .env.local dan Verifikasi .gitignore",
          code: `# 1. Buat file kredensial rahasia (pilih sesuai OS/Terminal Anda):
# Linux / macOS / Git Bash:  touch .env.local
# Windows PowerShell:        New-Item .env.local
# Windows CMD:               type nul > .env.local

# 2. Verifikasi status Git (berlaku di semua OS):
git status`,
          language: "bash",
          explanation: "Perhatikan output 'git status'. File .env.local TIDAK BOLEH muncul di daftar 'Untracked files'. Warnanya akan memudar (abu-abu) di VS Code. Ini membuktikan aturan .gitignore berhasil melindungi API Key rahasia agar tidak bocor ke publik."
        },
        {
          stepNumber: 4,
          instruction: "Hubungkan Repositori Lokal ke GitHub Cloud (Pilih 1 dari 3 Metode)",
          code: `# =========================================================================
# OPSI A: Cara Standar (Web GitHub + Git CLI) - [Rekomendasi Pemula]
# =========================================================================
# 1. Buka https://github.com/new dan buat repo baru
#    (PENTING: JANGAN centang Add README atau .gitignore agar tidak konflik!)
# 2. Standarisasi branch utama & hubungkan remote URL:
git branch -M main
git remote add origin https://github.com/USERNAME/my-serverless-app.git
git push -u origin main

# =========================================================================
# OPSI B: Cara Modern (GitHub CLI 'gh') - [Satu Perintah 3-in-1 Otomatis]
# =========================================================================
# 💡 Panduan Instalasi GitHub CLI (jika belum terpasang):
# - Windows (PowerShell/CMD) : winget install --id GitHub.cli
# - macOS (Homebrew)         : brew install gh
# - Linux (Ubuntu/Debian)    : sudo apt install gh
# - Login akun (sekali saja) : gh auth login (Pilih GitHub.com -> HTTPS -> Browser)
#
# Eksekusi 1 baris (otomatis buat repo di cloud, pasang remote, dan push):
gh repo create my-serverless-app --public --source=. --remote=origin --push

# =========================================================================
# OPSI C: Cara Visual (VS Code / Cursor GUI) - [Tanpa Terminal]
# =========================================================================
# 1. Buka tab Source Control di kiri VS Code (Ctrl + Shift + G)
# 2. Klik tombol "Publish to GitHub" -> Pilih "Publish to GitHub Public Repository"`,
          language: "bash",
          explanation: "Opsi A melatih pemahaman alur remote URL dan flag '-u' (upstream locking). Opsi B adalah standar efisiensi industri modern dengan GitHub CLI (lengkap dengan panduan instalasi multi-platform). Opsi C memanfaatkan integrasi grafis editor. Ketiganya menghasilkan repositori aktif yang sama di akun GitHub Anda."
        }
      ],
      aiPromptTemplate: {
        role: "Formula Prompt AI Teruji (C-R-E-T Framework)",
        prompt: `Bertindaklah sebagai Senior Cloud Software Engineer & DevSecOps Specialist.

[CONTEXT]
Saya sedang menginisialisasi repositori proyek perkuliahan "The Serverless Odyssey" berbasis Full-Stack Serverless (Next.js 16 App Router, Supabase Cloud PostgreSQL, Cloudinary CDN, dan Vercel Edge). Repositori ini akan dipublikasikan ke GitHub publik, sehingga memerlukan standar fondasi keamanan kredensial dan dokumentasi repositori yang profesional.

[EXPLICIT CONSTRAINTS]
1. DETEKSI INSTALASI NEXT.JS 16:
   - Jika direktori proyek ini belum memiliki Next.js (belum ada file package.json), EKSEKUSI (jika memiliki tool terminal) atau BERIKAN instruksi perintah CLI resmi berikut untuk inisialisasi:
     npx -y create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --yes
2. HIGIENITAS DEVSECOPS & SECRETS:
   - Dilarang keras membocorkan file kredensial rahasia (.env, .env.local, .env*.local), cache Turbopack (.next/), log error, dan folder dependensi (node_modules).
3. TEMPLATE PUBLIK:
   - Buatkan file .env.example yang AMAN untuk di-commit publik (hanya menyertakan key variabel tanpa nilai/token asli).
4. DOKUMENTASI RESMI:
   - Buatkan file README.md bergaya profesional standar industri menggunakan Markdown dengan tech stack badges (Next.js 16, Supabase, Cloudinary, Vercel), ringkasan arsitektur 4 pilar, panduan setup lokal (.env.example -> .env.local), dan aturan 4 langkah Git branch.

[TARGET OUTPUT STRUCTURE]
Hasilkan luaran yang terstruktur dan lengkap:
1. Inisialisasi: Perintah terminal Next.js 16 (eksekusi atau panduan jika belum diinstal)
2. Berkas 1: .gitignore (Konfigurasi pengabaian komprehensif untuk Next.js 16, Supabase, OS temporary files, dan secrets)
3. Berkas 2: .env.example (Template variabel lingkungan publik aman untuk Supabase & Cloudinary)
4. Berkas 3: README.md (Dokumentasi resmi proyek The Serverless Odyssey lengkap dengan badges dan panduan instalasi)
5. CLI Script: Perintah terminal bash 1 baris untuk menguji proteksi gitignore sebelum commit pertama.`,
        tip: "Salin formula C-R-E-T ini ke Antigravity, OpenCode, atau AI coding assistant pilihan Anda untuk otomatisasi setup proyek atau panduan instalasi lengkap.",
        outcome: {
          hasUiImpact: false,
          summary: "Menginisialisasi proyek Next.js 16 (bila direktori kosong) dan menghasilkan 3 berkas fondasi repositori aman beserta perintah uji proteksi Git.",
          deliverables: [
            {
              item: "Next.js 16 Starter (package.json, src/app/*)",
              description: "Instalasi Next.js 16 App Router (TypeScript, Tailwind, ESLint, src-dir) bila proyek belum ada."
            },
            {
              item: ".gitignore",
              description: "Aturan pengabaian ketat untuk .env, .env.local, node_modules/, dan .next/."
            },
            {
              item: ".env.example",
              description: "Template variabel environment publik Supabase & Cloudinary tanpa nilai kredensial asli."
            },
            {
              item: "README.md & Script Uji CLI",
              description: "Dokumentasi awal berstandar industri serta skrip terminal 1-baris penguji proteksi .gitignore."
            }
          ],
          whereToSee: "Tidak membuat tampilan fitur web kustom (hanya starter Next.js default di http://localhost:3000/ jika baru init). Hasilnya dicek pada folder root proyek dan terminal via git status.",
          uiDescription: "Berfokus pada struktur repositori dan keamanan secrets sebelum coding fitur. Pastikan berkas .env.local terabaikan oleh Git (git check-ignore) dan README.md tampil rapi di preview Markdown."
        }
      },
      warningZone: {
        title: "Zona Bahaya: Kebocoran API Key!",
        desc: "JANGAN PERNAH melakukan git commit pada file .env atau .env.local yang berisi service_role key. Kunci rahasia yang ter-push ke GitHub publik dapat disalahgunakan oleh bot scraper dalam hitungan detik."
      }
    },
    mission: {
      taskTitle: "Misi Minggu 1: Setup Repository & Sandbox Proyek",
      taskDesc: "Inisialisasi repositori GitHub publik proyek perkuliahan Anda, amankan berkas .env.local via .gitignore, dan eksekusi siklus 4 langkah Git.",
      definitionOfDone: [
        "Langkah 1: Berpindah ke branch fitur baru ('git checkout -b feature/sandbox-init')",
        "Langkah 2: Inisialisasi Next.js 16 App Router dan buat file .env.local dengan proteksi .gitignore",
        "Langkah 3: Simpan commit pertama yang bersih ('git add . && git commit -m \"feat: init sandbox\"')",
        "Langkah 4: Gabungkan ke branch main dan push ke repositori GitHub publik"
      ],
      gitBranchTask: "git checkout -b feature/sandbox-init"
    },
    quiz: {
      totalQuestions: 5,
      passingScore: 80,
      questions: [
        {
          id: 1,
          question: "Jelaskan perbedaan mendasar antara Function-as-a-Service (FaaS) dan Backend-as-a-Service (BaaS) dalam arsitektur serverless, serta sebutkan layanan konkret yang mewakili masing-masing pilar dalam perkuliahan ini!",
          rubric: "Mahasiswa harus menjelaskan FaaS sebagai komputasi on-demand per event (Vercel Functions / Next.js Server Actions) dan BaaS sebagai penyedia infrastruktur backend siap pakai via API/SDK (Supabase untuk DB, Auth, Realtime).",
          keyConcepts: ["FaaS", "BaaS", "on-demand event", "Supabase", "Vercel"],
          weight: 20,
          socraticHint: "Coba renungkan siapa yang bertugas mengeksekusi logika fungsi komputasi vs siapa yang menyimpan data dan otentikasi. Layanan apa di teknologi kuliah kita yang mewakili masing-masing pilar tersebut?"
        },
        {
          id: 2,
          question: "Mengapa model scale-to-zero pada arsitektur FaaS jauh lebih menguntungkan dari sisi efisiensi biaya dibanding menyewa server Virtual Private Server (VPS) tradisional?",
          rubric: "Mahasiswa harus membandingkan biaya $0 saat idle pada FaaS dengan biaya sewa flat bulanan 24/7 pada VPS tradisional meskipun tidak ada request pengunjung yang masuk.",
          keyConcepts: ["scale-to-zero", "idle $0", "VPS flat cost", "bayar per eksekusi"],
          weight: 20,
          socraticHint: "Pikirkan apa yang terjadi dengan tagihan listrik atau biaya sewa server saat aplikasi Anda tidak ada pengunjung sama sekali di tengah malam. Mengapa FaaS tidak menagih biaya pada kondisi tersebut?"
        },
        {
          id: 3,
          question: "Uraikan alur perpindahan berkas pada arsitektur 3 area Git (Working Tree, Staging Area, Local Repository), dan jelaskan mengapa pemisahan Staging Area sangat penting sebelum melakukan commit!",
          rubric: "Mahasiswa harus menjelaskan fungsi Working Tree (tempat edit), Staging Area (seleksi snapshot berkas via git add), dan Local Repo (snapshot permanen via git commit), serta pentingnya menyusun commit yang atomik dan rapi.",
          keyConcepts: ["Working Tree", "Staging Area", "Local Repository", "git add", "git commit", "atomik"],
          weight: 20,
          socraticHint: "Mengapa developer tidak langsung meng-commit seluruh file yang diubah sekaligus? Apa peran penting staging area dalam memilih file mana yang siap dipotret ke riwayat?"
        },
        {
          id: 4,
          question: "Mengapa file .env.local DILARANG KERAS di-commit ke repositori publik GitHub, dan apa bahaya yang dapat terjadi jika kunci rahasia (secrets) di dalamnya bocor ke publik?",
          rubric: "Mahasiswa harus menjelaskan bahaya kebocoran kredensial rahasia (seperti Supabase Service Role Key) yang dapat dieksploitasi oleh bot scraper peretas untuk mencuri, merusak, atau menghapus database.",
          keyConcepts: [".env.local", ".gitignore", "service_role key", "bot scraper", "eksploitasi database"],
          weight: 20,
          socraticHint: "Apa yang tersimpan di dalam file .env.local yang tidak boleh diketahui orang lain? Apa dampak terburuk bagi database Anda jika orang tak dikenal memegang token service role?"
        },
        {
          id: 5,
          question: "Jelaskan peran masing-masing 4 komponen dalam framework prompting C-R-E-T (Context, Role, Explicit Constraints, Target Output) dalam memandu AI coding assistant menghasilkan kode yang berkualitas produksi!",
          rubric: "Mahasiswa harus menjelaskan C (konteks domain aplikasi), R (persona pakar), E (batasan teknologi dan dependensi tegas), dan T (struktur berkas target yang modular dan siap pakai).",
          keyConcepts: ["Context", "Role", "Explicit Constraints", "Target Output", "C-R-E-T"],
          weight: 20,
          socraticHint: "Bagaimana cara Anda mencegah AI memberikan solusi usang atau potongan kode komentar singkatan yang belum selesai? Elemen C-R-E-T mana yang bertugas mengunci aturan tersebut?"
        }
      ]
    }
  },
  {
    id: 2,
    worldId: "world-1",
    worldTitle: "Dunia 1: Fondasi & Backend Serverless",
    weekNumber: 2,
    title: "Next.js 16 App Router, RSC & Arsitektur Komponen Shadcn UI",
    subtitle: "Menguasai paradigma Server vs Client Components, sistem routing file-system lengkap, dan merakit antarmuka modern dengan Shadcn UI.",
    cpmk: "Mahasiswa mampu merancang arsitektur halaman web hibrida (Server & Client Components), mengimplementasikan routing bersarang dan dinamis di Next.js 16, serta mengintegrasikan sistem komponen Shadcn UI yang responsif dan accessible.",
    cpmkPoints: [
      {
        code: "CPMK 2.1",
        badge: "Arsitektur RSC",
        title: "Komposisi Hibrida Server & Client Components",
        desc: "Merancang arsitektur rendering Next.js 16 dengan memprioritaskan React Server Components (0 kB JS bundle) dan mengisolasi Client Components ('use client') menggunakan pola interleaving children.",
        keywords: ["Server Components (RSC)", "Client Rehydration", "Interleaving Pattern", "0 kB Bundle"]
      },
      {
        code: "CPMK 2.2",
        badge: "App Router Routing",
        title: "Routing Bersarang, Dinamis, & Route Groups",
        desc: "Mengimplementasikan sistem routing Next.js 16 App Router dengan rute dinamis [id], rute catch-all [...slug], dan route groups bersarang (auth) tanpa mengacaukan struktur URL publik.",
        keywords: ["Dynamic Routing [id]", "Catch-All [...slug]", "Route Groups (auth)", "Special Files Hierarchy"]
      },
      {
        code: "CPMK 2.3",
        badge: "Design System",
        title: "Integrasi Komponen Shadcn UI & Desain Aksesibel",
        desc: "Mengintegrasikan primitif Radix UI dan styling Tailwind CSS berbasis semantic tokens (CVA merge) untuk menghasilkan antarmuka web modern yang responsif dan berstandar aksesibilitas tinggi.",
        keywords: ["Shadcn UI Primitives", "Radix Primitives", "Semantic HSL Tokens", "CVA Class Variance"]
      }
    ],
    duration: "150 Menit Lab + 180 Menit Mandiri",
    xp: 200,
    concepts: {
      summary: "Next.js 16 App Router memadukan arsitektur React Server Components (RSC) untuk efisiensi komputasi server dengan Client Components untuk interaktivitas dinamis. Didukung oleh sistem routing hierarki folder dan ekosistem komponen terbuka Shadcn UI, developer dapat membangun antarmuka web skala produksi berkecepatan tinggi tanpa overhead bundle JavaScript berlebih.",
      points: [
        { title: "Server Components (RSC) by Default", desc: "Dieksekusi 100% di server dengan payload streaming HTML, 0 kB JavaScript bundle ke klien, aman mengakses environment secrets dan database langsung." },
        { title: "Client Components ('use client')", desc: "Komponen interaktif yang mengirim bundle JavaScript ke browser untuk proses hydration saat membutuhkan state (useState), event listener (onClick), atau API browser." },
        { title: "Anatomi File-System Routing", desc: "Hierarki konvensi file khusus (layout.tsx, page.tsx, loading.tsx, error.tsx, not-found.tsx) beserta rute dinamis [id] dan route groups (auth)." },
        { title: "Filosofi Open Architecture Shadcn UI", desc: "Bukan library NPM tertutup, melainkan komponen berbasis Radix UI Primitives & Tailwind CSS yang disalin langsung ke folder proyek untuk kepemilikan kode 100%." }
      ],
      diagramNote: "Browser Client (Hydrated UI) ↔️ Next.js 16 (App Router + RSC Streaming) ↔️ Shadcn Components (Radix + Tailwind) ↔️ Backend Database",
      deepDiveSections: [
        {
          title: "1. Paradigma Komputasi Next.js 16: Server Components (RSC) vs Client Components ('use client')",
          badge: "Pilar 1: Arsitektur Rendering React 19",
          content: "Secara default di Next.js App Router, setiap file komponen (.tsx) adalah React Server Component (RSC). Komponen ini dieksekusi 100% di server dan hanya mengirimkan hasil komputasi berupa HTML siap pakai dan RSC payload ringan ke browser. Ini menghemat kuota pengguna, mempercepat waktu muat (FCP), dan melindungi kunci rahasia backend dari kebocoran.",
          subpoints: [
            {
              label: "Kapan Wajib Menggunakan Server Component (Default)",
              text: "Server Components adalah pilihan default ideal untuk membaca data dari backend, menjaga kredensial database tetap aman di server, dan memastikan browser pengguna menerima HTML instan tanpa beban bundle JavaScript.",
              code: `// src/app/dashboard/page.tsx (Server Component secara default)
import { supabase } from "@/lib/supabase";

export default async function DashboardPage() {
  // 🔒 Query database langsung di server — Kunci API rahasia 100% aman
  const { data: projects } = await supabase.from("projects").select("*");
  return <ProjectGrid items={projects} />;
}`,
              language: "tsx",
              caption: "Contoh Server Component Data Fetching"
            },
            {
              label: "Kapan Wajib Menggunakan Client Component ('use client')",
              text: "Tambahkan direktif 'use client' hanya pada komponen yang secara langsung menangani interaktivitas pengguna, state reaktif, atau API khusus browser.",
              code: `// src/components/counter-button.tsx (Client Component)
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CounterButton() {
  // ✨ Memerlukan state dan onClick handler di browser
  const [count, setCount] = useState(0);
  return <Button onClick={() => setCount(count + 1)}>Diklik: {count}x</Button>;
}`,
              language: "tsx",
              caption: "Contoh Client Component Interaktif"
            },
            {
              label: "Aturan Emas Komposisi (Interleaving Pattern)",
              text: "Anda dapat mengimpor Client Component ke dalam Server Component. Namun, Anda DILARANG mengimpor Server Component secara langsung di dalam Client Component. Solusinya: lewati Server Component sebagai prop 'children' agar ServerList tetap dieksekusi di server tanpa menjadi bundle client.",
              code: `// src/app/page.tsx (Server Component)
import { ClientModal } from "@/components/client-modal";
import { ServerTaskList } from "@/components/server-task-list";

export default function Page() {
  return (
    <ClientModal> {/* Client Component: menangani tombol buka/tutup */}
      <ServerTaskList /> {/* Server Component: tetap 0 kB JS di server! */}
    </ClientModal>
  );
}`,
              language: "tsx",
              caption: "Pola Komposisi Props Children (Interleaving)"
            }
          ],
          comparisonTable: {
            headers: ["Dimensi / Fitur", "Server Component (RSC) ⚡", "Client Component ('use client') 🚀"],
            rows: [
              ["Tempat Eksekusi", "100% di Server (Node.js / Edge)", "Pre-render di Server + Hydration di Browser"],
              ["Ukuran JS Bundle", "0 kB (Zero Client Bundle Overhead)", "Sesuai ukuran kode komponen & pustaka (30-60 kB)"],
              ["Akses Database & Secrets", "✅ Langsung & Aman via process.env", "❌ DILARANG (Kredensial rahasia bisa bocor ke publik)"],
              ["State (useState / useEffect)", "❌ Tidak Didukung", "✅ Penuh & Responsif"],
              ["Event Listener (onClick, onChange)", "❌ Tidak Didukung", "✅ Penuh untuk Interaktivitas Pengguna"],
              ["Akses Browser APIs (window, storage)", "❌ Tidak Ada (Berjalan di Server)", "✅ Dapat Mengakses DOM & Web APIs"]
            ]
          },
          callout: {
            type: "tip",
            title: "Prinsip Desain: Pushing 'use client' to the Leaves (Daun Terluar)",
            text: "Jangan letakkan direktif 'use client' di file layout atau page utama. Buatlah halaman utama sebagai Server Component untuk data fetching, lalu pisahkan bagian interaktif kecil (seperti tombol toggle, modal pop-up, atau search input) ke dalam komponen Client tersendiri di folder components/."
          }
        },
        {
          title: "2. Anatomi Sistem Routing Next.js 16 App Router (File-System Based Routing)",
          badge: "Pilar 2: Navigasi & Struktur URL",
          content: "Next.js menggunakan hierarki folder di dalam direktori /src/app untuk mendefinisikan rute URL secara otomatis. Setiap folder merepresentasikan segmen URL, dan konvensi nama file khusus mengontrol perilaku tampilan, layout bersama, status loading, dan penanganan error.",
          subpoints: [
            {
              label: "Konvensi File Khusus (Special Files Hierarchy)",
              text: "App Router membaca struktur file khusus secara hierarkis per folder untuk merakit pengalaman navigasi halaman secara otomatis:",
              code: `src/app/
├── layout.tsx     # Shell bersama (Header/Sidebar, persistent state)
├── loading.tsx    # Fallback skeleton instan (React Suspense)
├── error.tsx      # Boundary penanganan crash runtime ('use client')
├── not-found.tsx  # Tampilan HTTP 404 kustom saat rute tidak ditemukan
└── page.tsx       # Tampilan konten unik untuk segmen URL ini`,
              language: "bash",
              caption: "Hierarki Berkas Khusus App Router"
            },
            {
              label: "Dynamic Routes & Parameter Asinkron Next.js 16",
              text: "Folder bernama [id] menangani parameter URL dinamis (misal /tasks/123). Pada Next.js 16, params adalah Promise asinkron yang wajib di-await sebelum nilainya dibaca:",
              code: `// src/app/tasks/[id]/page.tsx
export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // ⚠️ Breaking Change Next.js 16: params wajib di-await!
  const { id } = await params;
  return <h1>Detail Tugas ID: #{id}</h1>;
}`,
              language: "tsx",
              caption: "Implementasi Async Params di Next.js 16"
            },
            {
              label: "Catch-all ([...slug]) & Optional Catch-all ([[...slug]])",
              text: "Gunakan tanda kurung siku tiga titik untuk menangani rute bersarang tak terbatas (seperti hierarki artikel dokumentasi atau kategori katalog):",
              code: `# Catch-all ([...slug]):
/app/docs/[...slug]/page.tsx   ➔ Menangkap /docs/a, /docs/a/b, /docs/a/b/c

# Optional Catch-all ([[...slug]]):
/app/shop/[[...slug]]/page.tsx  ➔ Menangkap /shop DAN /shop/kategori/sepatu`,
              language: "text",
              caption: "Pemetaan URL Catch-All Segments"
            },
            {
              label: "Route Groups '(namaFolder)' & Private Folders '_namaFolder'",
              text: "Atur struktur arsitektur folder kode Anda tanpa mengotori atau mengubah path URL publik pengguna:",
              code: `# Route Groups: Folder dalam tanda kurung diabaikan dari URL publik
src/app/(auth)/login/page.tsx       ➔ URL: /login (folder (auth) dilewati)
src/app/(dashboard)/tasks/page.tsx  ➔ URL: /tasks

# Private Folders: Awalan underscore dikecualikan dari routing sistem
src/app/_components/task-card.tsx   ➔ File internal (tidak bisa diakses browser)`,
              language: "text",
              caption: "Organisasi Berkas vs Path URL Publik"
            },
            {
              label: "Strategi Navigasi & Pengiriman Parameter/Query: <Link> vs useRouter() vs redirect()",
              text: "Next.js 16 menyediakan **3 mekanisme navigasi utama** dengan batas arsitektur, metode pengiriman parameter rute (`route params`), dan query string (`searchParams`) yang berbeda secara fundamental:\n\n" +
                "1. `<Link>` (Deklaratif & Link UI): Pilihan utama untuk **90% navigasi tautan antarmuka** (Navbar, Card, Sidebar). Mengunduh rute target secara asinkron saat elemen masuk ke viewport (**automatic prefetching**), sepenuhnya **ramah SEO** (dirender sebagai tag HTML native `<a>`), dan mendukung transmisi query string via **string template literals** maupun **Objek URL**.\n\n" +
                "2. `useRouter()` (Navigasi Programatik Client): Hook khusus Client Component (`'use client'`) untuk navigasi yang dipicu oleh **event non-anchor** (misal: submit form client, debounce input pencarian, dropdown filter, timer). Memungkinkan manipulasi query params dinamis tanpa *full page reload* via utilitas `URLSearchParams` bersama hook `usePathname()` dan `useSearchParams()`, lengkap dengan opsi `{ scroll: false }` agar posisi layar tidak melompat.\n\n" +
                "3. `redirect()` (Server-Side Navigation): Fungsi navigasi server yang **wajib digunakan** di Server Components, Server Actions (`'use server'`), atau Route Handlers. Mengirimkan respons **HTTP 307 (Temporary Redirect)** atau **303 (See Other)** langsung dari server sebelum payload HTML dikirimkan ke browser. Menjadi standar industri untuk **Server Auth Guards** (mencegah *Flash of Unauthorized Content* / FOUC) dan implementasi pola **Post-Redirect-Get (PRG)** pasca mutasi basis data berhasil.\n\n" +
                "4. Pembacaan Parameter & Query di Sisi Penerima (Breaking Change Next.js 16): Di Server Component (`page.tsx`), parameter dan query **WAJIB di-await secara asinkron**: `const { id } = await params;` dan `const { status, sort } = await searchParams;`. Sedangkan di Client Component, gunakan hook `useParams()` dan `useSearchParams()` yang **wajib dibungkus komponen `<Suspense>`** agar tidak merusak streaming SSR.",
              code: `// ============================================================================
// 1. PENGIRIMAN PARAMS & QUERY STRING DENGAN <Link> (Deklaratif)
// ============================================================================
import Link from "next/link";

export function ProjectNavLinks({ projectId }: { projectId: string }) {
  return (
    <div className="flex gap-4">
      {/* Opsi A: Format String Interpolation Langsung */}
      <Link href={\`/projects/\${projectId}/tasks?status=in_progress&sort=priority\`}>
        Tugas Aktif (String Literal)
      </Link>

      {/* Opsi B: Format Objek URL Bersih & Terstruktur */}
      <Link
        href={{
          pathname: \`/projects/\${projectId}/tasks\`,
          query: { status: "completed", sort: "deadline" },
        }}
      >
        Tugas Selesai (URL Object)
      </Link>
    </div>
  );
}

// ============================================================================
// 2. PENGIRIMAN & PEMBARUAN QUERY DENGAN useRouter() (Client Component)
// ============================================================================
"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";

export function TaskFilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Memperbarui query parameter tanpa menghapus parameter URL yang sudah ada
  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    // Navigasi programatik tanpa melompat ke atas halaman ({ scroll: false })
    router.push(\`\${pathname}?\${params.toString()}\`, { scroll: false });
  };

  return (
    <select onChange={(e) => handleFilterChange("status", e.target.value)}>
      <option value="all">Semua Status</option>
      <option value="in_progress">Sedang Dikerjakan</option>
      <option value="completed">Selesai</option>
    </select>
  );
}

// ============================================================================
// 3. SERVER-SIDE REDIRECT DENGAN redirect() (Server Actions & Auth Guards)
// ============================================================================
// src/actions/task-actions.ts ('use server')
import { redirect } from "next/navigation";

export async function createProjectTask(formData: FormData) {
  "use server";
  const projectId = formData.get("projectId") as string;
  const title = formData.get("title") as string;

  // 1. Eksekusi mutasi basis data...
  // await db.tasks.create({ projectId, title });

  // 2. Terapkan pola Post-Redirect-Get (PRG) dengan query notifikasi
  redirect(\`/projects/\${projectId}/tasks?status=all&toast=created_success\`);
}

// ============================================================================
// 4. PEMBACAAN PARAMS & QUERY DI NEXT.JS 16 SERVER COMPONENT (page.tsx)
// ============================================================================
// src/app/projects/[id]/tasks/page.tsx
export default async function ProjectTasksPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ status?: string; sort?: string; toast?: string }>;
}) {
  // Breaking Change Next.js 16: WAJIB di-await secara asinkron!
  const { id } = await params;
  const { status = "all", sort = "newest", toast } = await searchParams;

  return (
    <main className="p-6">
      <h1 className="text-xl font-bold">Proyek ID: {id}</h1>
      <p className="text-sm">Filter: {status} | Sort: {sort}</p>
      {toast && <div className="alert alert-success">Operasi Berhasil!</div>}
    </main>
  );
}`,
              language: "tsx",
              caption: "Sintaks Lengkap Pengiriman & Pembacaan Params/Query di Next.js 16"
            }
          ],
          comparisonTable: {
            headers: ["File Spesial", "Tipe Default", "Fungsi Utama & Perilaku Navigasi"],
            rows: [
              ["page.tsx", "Server Component", "Mendefinisikan UI unik yang dapat diakses publik pada path URL terkait."],
              ["layout.tsx", "Server Component", "Membungkus halaman anak (children). Mempertahankan state & tidak me-re-render saat navigasi."],
              ["loading.tsx", "Server Component", "Menampilkan skeleton/spinner instan menggunakan React Suspense saat page.tsx memproses data."],
              ["error.tsx", "Client Component ('use client')", "Menangkap runtime error pada segmen rute agar seluruh aplikasi tidak crash."],
              ["not-found.tsx", "Server Component", "UI fallback khusus saat fungsi notFound() dipanggil atau rute tidak terdaftar (HTTP 404)."],
              ["(group)/", "Folder Pengelompok", "Mengelompokkan rute secara logis tanpa menambahkan nama folder ke dalam path URL."]
            ]
          },
          callout: {
            type: "warning",
            title: "Breaking Change Next.js 16: Params & SearchParams adalah Asinkron!",
            text: "Pada Next.js 16, mengakses params dan searchParams secara langsung (misal: props.params.id) akan memicu runtime error. Anda WAJIB menggunakan 'await params' atau 'await searchParams' di dalam Server Components! Untuk Client Components, bungkus komponen yang menggunakan 'useSearchParams()' dengan <Suspense> agar tidak membatalkan streaming HTML dari server."
          }
        },
        {
          title: "3. Revolusi Shadcn UI: Filosofi Open Architecture, Radix Primitives & Tailwind CVA",
          badge: "Pilar 3: Modern UI Engineering",
          content: "Shadcn UI mendisrupsi paradigma library UI konvensional. Daripada mengunci developer ke dalam paket NPM tertutup yang sulit dimodifikasi (black-box), Shadcn menyalin kode sumber komponen TypeScript langsung ke dalam direktori proyek (@/components/ui/*). Ini memberikan 100% kepemilikan kode tanpa dependency lock-in.",
          subpoints: [
            {
              label: "Pilar 1: Radix UI Primitives (Headless Accessibility)",
              text: "Menyediakan logika antarmuka yang kompleks, navigasi keyboard (keyboard navigation), fokus manajemen (focus trap pada modal), dan kepatuhan standar WAI-ARIA kelas dunia tanpa menyertakan styling CSS kaku."
            },
            {
              label: "Pilar 2: Tailwind CSS & Semantic CSS Variables",
              text: "Styling diatur menggunakan utility classes dan CSS variables HSL (seperti bg-background, text-foreground, bg-primary). Tema Dark Mode dan Light Mode dapat berganti secara mulus tanpa penulisan style terpisah."
            },
            {
              label: "Pilar 3: CVA (Class Variance Authority) & Utilitas cn()",
              text: "CVA memungkinkan pembuatan varian komponen secara type-safe, sedangkan fungsi helper cn() menggabungkan clsx dan tailwind-merge untuk mencegah konflik class CSS:",
              code: `// src/lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  // Otomatis menggabungkan class dan menyelesaikan konflik utilitas Tailwind
  return twMerge(clsx(inputs));
}`,
              language: "typescript",
              caption: "Utilitas cn() Pemersatu Class Tailwind"
            },
            {
              label: "Anatomi Folder Shadcn UI di Proyek",
              text: "Struktur berkas yang rapi memberikan kontrol dan kustomisasi 100% pada antarmuka aplikasi Anda:",
              code: `my-serverless-app/
├── components.json          # Konfigurasi skema & direktori alias Shadcn
├── src/
│   ├── components/ui/       # Komponen copy-paste (button.tsx, card.tsx, dll)
│   └── lib/utils.ts         # Fungsi helper cn() penggabung Tailwind class
└── tailwind.config.ts       # Definisi token tema warna & CSS variables`,
              language: "bash",
              caption: "Arsitektur Folder Shadcn UI"
            }
          ],
          comparisonTable: {
            headers: ["Karakteristik", "Library NPM Konvensional (MUI / AntD) 📦", "Arsitektur Shadcn UI 🚀"],
            rows: [
              ["Metode Distribusi", "Paket NPM ter-bundle di node_modules", "Scaffolding source code via CLI langsung ke src/components/ui/"],
              ["Kepemilikan Kode", "Tertutup (Black-box), sulit diubah", "100% Milik Anda, bebas diedit langsung di file .tsx"],
              ["Kustomisasi Desain", "Memerlukan override style / theme provider yang rumit", "Cukup ubah Tailwind utility class di kode komponen"],
              ["Ukuran Bundle", "Sering memuat kode komponen yang tidak terpakai", "Hanya menyertakan komponen yang Anda install via CLI"],
              ["Aksesibilitas (a11y)", "Bervariasi antar vendor", "Sempurna (Didukung Radix UI Primitives WAI-ARIA)"]
            ]
          },
          callout: {
            type: "info",
            title: "Standar Industri: Mengapa Perusahaan Modern Memilih Shadcn UI?",
            text: "Dengan kepemilikan kode penuh, tim rekayasa perangkat lunak tidak perlu menunggu update dari maintainer open-source jika ingin menambahkan fitur kustom atau memperbaiki bug internal."
          }
        },
        {
          title: "4. Strategi Clean Component Scaffolding & Komposisi Antarmuka Responsif",
          badge: "Pilar 4: Best Practices",
          content: "Membangun aplikasi web skala besar membutuhkan struktur komponen yang rapi dan modular. Memisahkan container logika backend dari elemen interaktif adalah kunci arsitektur Next.js 16 yang bersih dan mudah dirawat.",
          subpoints: [
            {
              label: "Pemisahan Container (RSC) vs Presentational Widget (Client)",
              text: "Terapkan prinsip separation of concerns agar komponen pengambilan data tetap aman di server dan widget interaktif tetap ringan di browser:",
              code: `// 1. Server Container: src/app/(dashboard)/tasks/page.tsx (0 kB JS bundle)
export default async function TasksPage() {
  const data = await getTasksFromSupabase();
  return <TaskFilterWidget initialData={data} />;
}

// 2. Client Widget: src/components/tasks/task-filter.tsx ('use client')
"use client";
export function TaskFilterWidget({ initialData }: Props) {
  const [filter, setFilter] = useState("all");
  return <div>{/* Tombol filter & event listener onClick */}</div>;
}`,
              language: "tsx",
              caption: "Arsitektur Server Container vs Client Widget"
            },
            {
              label: "Pemanfaatan Semantic CSS Tokens Shadcn",
              text: "Gunakan class semantic seperti text-muted-foreground untuk teks sekunder dan bg-card / border-border untuk kontainer kartu agar otomatis harmonis di mode gelap maupun terang:",
              code: `<Card className="bg-card border-border text-card-foreground shadow-sm">
  <p className="text-muted-foreground text-xs">Otomatis adaptif dark/light mode</p>
</Card>`,
              language: "tsx",
              caption: "Contoh Penggunaan Semantic Tokens"
            }
          ],
          callout: {
            type: "tip",
            title: "Tips AI Workflow: Menjaga Komponen Tetap Modular",
            text: "Saat meminta AI membuat tampilan dengan Shadcn UI, selalu instruksikan AI untuk membuat file terpisah antara Server Page utama dengan Client Interactive Components agar struktur kode tetap bersih."
          }
        }
      ]
    },
    references: [
      { title: "Next.js Server and Client Components", url: "https://nextjs.org/docs/app/building-your-application/rendering/server-components", source: "Next.js" },
      { title: "Next.js App Router File Conventions", url: "https://nextjs.org/docs/app/building-your-application/routing", source: "Next.js" },
      { title: "Shadcn UI Installation & Concepts", url: "https://ui.shadcn.com/docs/installation/next", source: "Shadcn UI" },
      { title: "Radix UI Primitives Philosophy", url: "https://www.radix-ui.com/primitives/docs/overview/introduction", source: "Radix UI" }
    ],
    lab: {
      prerequisites: ["Proyek Minggu 1 yang sudah berjalan di http://localhost:3000", "Node.js v20+ LTS", "Git workspace aktif"],
      steps: [
        {
          stepNumber: 1,
          instruction: "Inisialisasi Shadcn UI di Proyek Next.js 16",
          code: `npx shadcn@latest init -d`,
          language: "bash",
          explanation: "Perintah ini otomatis mengonfigurasi file components.json, membuat direktori src/lib/utils.ts dengan utilitas cn(), dan menyuntikkan variabel CSS warna HSL ke dalam globals.css."
        },
        {
          stepNumber: 2,
          instruction: "Tambahkan Komponen Inti Shadcn UI yang Dibutuhkan",
          code: `npx shadcn@latest add button card badge input label separator tabs dialog`,
          language: "bash",
          explanation: "CLI akan menyalin kode TypeScript murni untuk masing-masing komponen ke dalam folder src/components/ui/. Komponen ini sepenuhnya menjadi milik Anda dan dapat diedit secara bebas."
        },
        {
          stepNumber: 3,
          instruction: "Buat Struktur Rute Dashboard Bersama (Route Groups & Nested Layout)",
          code: `// src/app/(dashboard)/layout.tsx (Server Component)
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-black text-lg tracking-tight">CloudTask Pro</span>
          <nav className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
            <Link href="/tasks" className="hover:text-foreground transition-colors">Tugas</Link>
            <Link href="/analytics" className="hover:text-foreground transition-colors">Analitik</Link>
          </nav>
        </div>
        <ThemeToggle />
      </header>
      <main className="flex-1 p-6 md:p-10 max-w-6xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}`,
          language: "tsx",
          explanation: "Route group (dashboard) mengelompokkan halaman tanpa mengubah URL publik (URL tetap /tasks). File layout.tsx membungkus konten dan mempertahankan state saat berpindah halaman."
        },
        {
          stepNumber: 4,
          instruction: "Rakit Server Page dengan Komposisi Client Component",
          code: `// 1. Client Component: src/components/task-status-filter.tsx
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function TaskStatusFilter() {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <div className="flex items-center gap-2">
      {["all", "pending", "completed"].map((status) => (
        <Button
          key={status}
          size="sm"
          variant={activeFilter === status ? "default" : "outline"}
          onClick={() => setActiveFilter(status)}
          className="capitalize text-xs"
        >
          {status}
        </Button>
      ))}
    </div>
  );
}

// 2. Server Component: src/app/(dashboard)/tasks/page.tsx
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TaskStatusFilter } from "@/components/task-status-filter";
import Link from "next/link";

export default async function TasksPage() {
  // Simulasi data fetch di server (0 KB JS ke browser!)
  const tasks = [
    { id: "1", title: "Setup Database PostgreSQL Supabase", status: "Selesai", xp: 150 },
    { id: "2", title: "Rancang Layout Dashboard dengan Shadcn", status: "Berjalan", xp: 200 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Daftar Tugas Serverless</h1>
          <p className="text-sm text-muted-foreground">Kelola progres tugas kuliah Anda secara real-time.</p>
        </div>
        <TaskStatusFilter />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tasks.map((task) => (
          <Link key={task.id} href={\`/tasks/\${task.id}\`}>
            <Card className="hover:border-primary/50 transition-all cursor-pointer">
              <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between">
                <CardTitle className="text-base font-semibold">{task.title}</CardTitle>
                <Badge variant={task.status === "Selesai" ? "default" : "secondary"}>
                  {task.status}
                </Badge>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-xs text-muted-foreground">
                Hadiah: +{task.xp} XP • Klik untuk melihat detail & rute dinamis
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}`,
          language: "tsx",
          explanation: "Perhatikan pemisahan tanggung jawab: Page utama adalah Server Component (data fetch cepat & aman), sedangkan TaskStatusFilter adalah Client Component terisolasi yang menangani event onClick dan hook useState."
        },
        {
          stepNumber: 5,
          instruction: "Buat Dynamic Route dengan Parameter Asinkron Next.js 16 & Loading Fallback",
          code: `// 1. Loading UI: src/app/(dashboard)/tasks/[id]/loading.tsx
export default function TaskDetailLoading() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-8 w-1/3 bg-muted rounded-lg" />
      <div className="h-32 bg-muted rounded-2xl" />
    </div>
  );
}

// 2. Dynamic Page: src/app/(dashboard)/tasks/[id]/page.tsx
import { notFound } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // PENTING: Di Next.js 16, params adalah Promise asinkron
  const { id } = await params;

  if (id !== "1" && id !== "2") {
    notFound();
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <Link href="/tasks" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
        <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Tugas
      </Link>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Badge variant="outline">ID Tugas: #{id}</Badge>
            <Badge>Next.js 16 Async Params</Badge>
          </div>
          <CardTitle className="text-xl mt-2">Detail Modul Perkuliahan #{id}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground leading-relaxed">
          Halaman ini membuktikan cara kerja Dynamic Route [id] dengan async params dan streaming React Suspense otomatis via loading.tsx.
        </CardContent>
      </Card>
    </div>
  );
}`,
          language: "tsx",
          explanation: "File loading.tsx otomatis membungkus rute dengan React Suspense. Di Next.js 16, params wajib di-await sebelum membaca nilainya."
        }
      ],
      aiPromptTemplate: {
        role: "Senior Frontend UI/UX Designer & Next.js 16 Specialist",
        prompt: `Bertindaklah sebagai Senior Frontend UI/UX Designer & Next.js 16 Specialist.

Saya sedang membangun antarmuka web modern berskala produksi untuk aplikasi "The Serverless Odyssey" menggunakan Next.js 16 App Router, Tailwind CSS, dan Shadcn UI. Desain antarmuka harus memiliki estetika premium (modern typography, subtle gradients, glassmorphism, dan micro-interactions yang memukau).

Instruksi Pengerjaan:
1. Periksa ketersediaan berkas 'components.json'. Jika Shadcn UI belum terpasang, eksekusi CLI terminal berikut secara otomatis:
   npx -y shadcn@latest init -d
   npx -y shadcn@latest add button card badge input label separator avatar

2. Rakitlah arsitektur 5 berkas antarmuka yang saling terintegrasi penuh:
   - Berkas 1: 'src/app/page.tsx' (Landing Hero Page di Root /)
     Halaman utama (/) dengan desain hero yang memikat, badge "The Serverless Odyssey • Minggu 02", judul tebal modern, deskripsi singkat arsitektur, dan tombol Call-to-Action (CTA) beranimasi hover yang mengarahkan pengguna langsung ke rute "/tasks".
   - Berkas 2: 'src/app/(dashboard)/layout.tsx' (Shell Layout Dashboard)
     Layout bersama dengan navbar sticky glassmorphism (backdrop-blur-md), logo brand "CloudTask Pro", navigasi link (/tasks, /analytics), ThemeToggle, dan profil user avatar ringkas.
   - Berkas 3: 'src/app/(dashboard)/tasks/page.tsx' (Server Component RSC)
     Halaman utama tugas: 
     a. Tiga kartu metrik ringkasan (Total Tugas, Berjalan, Selesai) dengan ikon tematik bergradien halus (Indigo, Amber, Emerald) dan persentase capaian.
     b. Bilah kontrol atas yang memuat Client Component filter status dan tombol "Tambah Tugas".
     c. Grid tugas responsif (1 kolom mobile, 2 kolom desktop) dengan kartu tugas interaktif yang memiliki hover elevasi halus (hover:-translate-y-1 hover:shadow-lg transition-all), badge status semantik yang kontras, reward XP, dan tautan Link deklaratif ke detail tugas.
   - Berkas 4: 'src/components/task-status-filter.tsx' (Client Component 'use client')
     Bilah filter status tab pill (Semua, Berjalan, Selesai) dengan interaksi klik aktif visual yang kontras dan badge jumlah tugas.
   - Berkas 5: 'src/app/(dashboard)/tasks/[id]/page.tsx' (Dynamic Route RSC)
     Halaman detail tugas menggunakan Next.js 16 async params ('const { id } = await params;'), breadcrumb navigasi kembali ke /tasks, detail deskripsi tugas, dan badge status lengkap.

Batasan Teknis Wajib:
- DILARANG menambahkan 'use client' di file page.tsx atau layout.tsx utama (Server Components by default).
- Desain UI wajib terasa PREMIUM: gunakan semantic Tailwind tokens (bg-background, text-muted-foreground, border-border, bg-card) yang adaptif terhadap Dark Mode dan Light Mode.
- Di Next.js 16, wajib menggunakan 'const { id } = await params;' karena params bersifat Promise asinkron.
- Pastikan seluruh tipe TypeScript didefinisikan secara eksplisit dan bebas dari tipe any.
- Kode yang dihasilkan harus utuh, fungsional, dan siap jalan tanpa placeholder komentar singkatan.`,
        tip: "Formula prompt All-in-One ini menghubungkan rute utama (/) ke dashboard (/tasks), menginisialisasi Shadcn UI via CLI secara otomatis jika belum ada, dan menghasilkan antarmuka premium 5 berkas yang menuntaskan 100% kriteria Definition of Done Misi Minggu 2.",
        outcome: {
          hasUiImpact: true,
          summary: "Menginisialisasi Shadcn UI dan merakit 5 berkas UI penuh meliputi Landing Page root (/), Layout Dashboard, Dashboard Tugas (/tasks), Filter Status, dan Detail Tugas (/tasks/[id]).",
          deliverables: [
            {
              item: "components.json & src/components/ui/*",
              description: "Instalasi Shadcn UI beserta komponen button, card, badge, input, label, separator, dan avatar."
            },
            {
              item: "src/app/page.tsx",
              description: "Landing Page root '/' dengan Hero section dan tombol CTA beranimasi hover menuju '/tasks'."
            },
            {
              item: "src/app/(dashboard)/layout.tsx",
              description: "Layout bersama dengan Navbar sticky glassmorphism, brand 'CloudTask Pro', navigasi, dan ThemeToggle."
            },
            {
              item: "src/app/(dashboard)/tasks/page.tsx & task-status-filter.tsx",
              description: "Dashboard /tasks berisi 3 kartu metrik (Total, Berjalan, Selesai), tab filter status, dan grid kartu tugas."
            },
            {
              item: "src/app/(dashboard)/tasks/[id]/page.tsx",
              description: "Halaman detail tugas dinamis berbasis Next.js 16 async params lengkap dengan breadcrumb kembali ke /tasks."
            }
          ],
          whereToSee: "Buka http://localhost:3000/ (Landing Hero), klik tombol ke http://localhost:3000/tasks (Dashboard), dan klik kartu tugas ke http://localhost:3000/tasks/1.",
          uiDescription: "Antarmuka dashboard langsung aktif dengan tema gelap/terang, navbar glassmorphism, 3 kartu ringkasan berikon gradien, tab filter status, serta grid kartu interaktif dengan efek hover elevasi."
        }
      },
      warningZone: {
        title: "Zona Bahaya: Menjadikan Seluruh Halaman 'use client'!",
        desc: "Kesalahan paling fatal developer pemula adalah menaruh direktif 'use client' di baris teratas file page.tsx atau layout.tsx hanya karena ada 1 tombol interaktif. Tindakan ini merusak seluruh keunggulan Server Components (RSC) dan membengkakkan ukuran bundle JavaScript ke browser pengguna. Selalu isolasi 'use client' ke komponen terkecil di daun terluar (leaves)!"
      }
    },
    mission: {
      taskTitle: "Misi Minggu 2: Scaffolding Dashboard & Shell UI Proyek Akhir",
      taskDesc: "Rancang kerangka antarmuka (Wireframe & Shell UI) untuk Proyek Akhir Anda menggunakan Route Groups, Server & Client Components, serta komponen Shadcn UI yang responsif.",
      definitionOfDone: [
        "Shadcn UI terinisialisasi dan minimal 4 komponen terpasang (@/components/ui/*)",
        "Struktur rute menggunakan Route Group (dashboard) dengan layout.tsx bersama",
        "Halaman utama dashboard dibuat sebagai Server Component dengan pemisahan Client Component untuk interaktivitas",
        "Terdapat minimal 1 rute dinamis [id] dengan file loading.tsx skeleton",
        "Tampilan responsif di mobile & desktop serta mendukung Dark/Light mode"
      ],
      gitBranchTask: "git checkout -b feature/ui-scaffolding-shadcn"
    },
    quiz: {
      totalQuestions: 6,
      passingScore: 80,
      questions: [
        {
          id: 1,
          question: "Jelaskan perbedaan mendasar antara React Server Component (RSC) dan Client Component ('use client') dari sisi tempat eksekusi dan dampaknya terhadap ukuran bundle JavaScript yang dikirim ke browser pengguna!",
          rubric: "Mahasiswa harus menjelaskan RSC dieksekusi 100% di server dengan bundle 0 kB JS ke browser, sedangkan Client Component mengirim JavaScript ke browser untuk proses hydration dan interaktivitas event listener.",
          keyConcepts: ["React Server Component", "Client Component", "0 kB bundle", "hydration", "use client"],
          weight: 15,
          socraticHint: "Pikirkan apa yang terjadi saat browser mengunduh halaman. Mana komponen yang mengirim kode JS untuk dijalankan di HP/laptop pengguna, dan mana yang hanya mengirim HTML murni hasil render dapur server?"
        },
        {
          id: 2,
          question: "Apa yang dimaksud dengan proses Hydration pada Client Component, dan mengapa arsitektur Next.js 16 mewajibkan kita membatasi penggunaan direktif 'use client' hanya pada komponen daun terluar (leaf components)?",
          rubric: "Mahasiswa harus menjelaskan hydration sebagai proses pemasangan event listener ke HTML statis, dan pentingnya leaf component untuk menjaga performa loading dan mempertahankan manfaat 0 kB JS RSC pada sisa halaman.",
          keyConcepts: ["Hydration", "leaf components", "event listener", "performa loading", "bundle size"],
          weight: 15,
          socraticHint: "Jika Anda meletakkan 'use client' di layout.tsx atau page.tsx teratas, apa dampaknya terhadap seluruh komponen anak di bawahnya? Mengapa kita sebaiknya hanya menaruhnya di tombol atau form interaktif saja?"
        },
        {
          id: 3,
          question: "Mengapa Server Component DILARANG diimpor secara langsung di dalam Client Component, dan bagaimana cara mengatasi batasan tersebut menggunakan pola komposisi (Interleaving Pattern / children prop)?",
          rubric: "Mahasiswa harus menjelaskan bahwa mengimpor RSC ke dalam file 'use client' otomatis mengubah RSC menjadi Client Component. Solusinya adalah melewatkan RSC sebagai prop children dari parent Server Component.",
          keyConcepts: ["Interleaving Pattern", "children prop", "larangan import RSC di Client", "komposisi komponen"],
          weight: 20,
          socraticHint: "Ingat kembali analogi donat dan selai. Bagaimana cara kita memasukkan selai server ke dalam donat klien tanpa merusak adonan donatnya?"
        },
        {
          id: 4,
          question: "Bandingkan skenario penggunaan komponen <Link>, hook useRouter(), dan fungsi redirect() di Next.js 16. Kapan Anda wajib memilih masing-masing metode navigasi tersebut?",
          rubric: "Mahasiswa harus menjelaskan <Link> untuk navigasi deklaratif SEO-friendly dengan prefetching, useRouter() untuk navigasi programatik berbasis event di Client Component, dan redirect() untuk server-side guard dan pasca-mutasi Server Action.",
          keyConcepts: ["<Link>", "useRouter()", "redirect()", "prefetching", "server guard"],
          weight: 20,
          socraticHint: "Kapan Anda membutuhkan navigasi yang bisa diindeks Google vs navigasi setelah menekan tombol submit form vs pengecekan auth di server sebelum halaman dirender?"
        },
        {
          id: 5,
          question: "Jelaskan breaking change terkait pembacaan parameter rute dinamis (params dan searchParams) di Server Component Next.js 16 dibanding versi sebelumnya, serta tunjukkan cara penulisan sintaksnya yang benar!",
          rubric: "Mahasiswa harus menjelaskan bahwa params dan searchParams sekarang berupa Promise asinkron dan wajib di-await ('const { id } = await params;').",
          keyConcepts: ["Promise asinkron", "await params", "await searchParams", "Next.js 16 breaking change"],
          weight: 15,
          socraticHint: "Mengapa kode lama 'const id = params.id' sekarang memunculkan error atau warning di Next.js 16? Kata kunci apa yang wajib ditambahkan sebelum membaca properti params?"
        },
        {
          id: 6,
          question: "Mengapa Shadcn UI tidak didistribusikan sebagai pustaka komponen monolitik via NPM (seperti Material UI atau Bootstrap), dan apa keuntungan arsitektur kepemilikan kode sumber lokal (code ownership) bagi pengembang?",
          rubric: "Mahasiswa harus menjelaskan filosofi Shadcn UI yang menyalin kode komponen (Radix UI + Tailwind) langsung ke folder proyek, memberikan 100% kendali kustomisasi tanpa ketergantungan versi dependensi tertutup.",
          keyConcepts: ["Code Ownership", "Radix UI Primitives", "Tailwind CSS", "kustomisasi bebas", "non-monolithic"],
          weight: 15,
          socraticHint: "Apa bedanya jika kode tombol ada langsung di folder components/ui/button.tsx proyek Anda dibanding terkunci di dalam folder node_modules?"
        }
      ]
    }
  },
  {
    id: 3,
    worldId: "world-1",
    worldTitle: "Dunia 1: Fondasi & Backend Serverless",
    weekNumber: 3,
    title: "Server Actions, React 19 Form Hooks & Validasi Data (Zod)",
    subtitle: "Mutasi data aman tanpa membuat API route manual, divalidasi dengan skema Zod dan dikelola dengan useActionState.",
    cpmk: "Mahasiswa mampu mengimplementasikan Server Actions ('use server') untuk mutasi data form, mengelola lifecycle state dengan React 19 useActionState, dan memvalidasi integritas data dengan Zod.",
    cpmkPoints: [
      {
        code: "CPMK 3.1",
        badge: "Server Actions RPC",
        title: "Mutasi Data Form via Server Actions ('use server')",
        desc: "Mengimplementasikan mutasi data aman langsung di server tanpa API endpoints terpisah, mengelola penempatan berkas aksi, serta mengeksekusi revalidasi cache on-demand.",
        keywords: ["Server Actions RPC", "'use server' Directive", "Revalidation Cache", "RPC Protocol"]
      },
      {
        code: "CPMK 3.2",
        badge: "Validasi Skema",
        title: "Pertahanan Integritas Data Menggunakan Zod",
        desc: "Membangun skema validasi Zod ketat dengan safeParse, type coercion, refine kustom, serta pemformatan pesan kesalahan field-level (ActionState) yang terstruktur.",
        keywords: ["Zod safeParse", "Type Coercion", "Refine Constraints", "fieldErrors Formatting"]
      },
      {
        code: "CPMK 3.3",
        badge: "React 19 Form Hooks",
        title: "Manajemen Siklus Form & Optimistic UI",
        desc: "Mengelola siklus state form menggunakan useActionState React 19, memanfaatkan useFormStatus untuk tombol submit mandiri, dan menghadirkan responsifitas 0ms via useOptimistic.",
        keywords: ["useActionState", "useFormStatus", "useOptimistic (0ms)", "ActionState<T> Contract"]
      }
    ],
    duration: "150 Menit Lab + 180 Menit Mandiri",
    xp: 250,
    concepts: {
      summary: "Server Actions merevolusi mutasi data di Next.js 16 dengan memungkinkan pemanggilan fungsi server langsung dari form JSX tanpa membuat file API endpoint manual di /api/*. Dipadukan dengan validasi skema Zod yang ketat dan hook terpadu React 19 useActionState, developer dapat membangun alur pengiriman formulir yang aman, bebas runtime crash, dan responsif secara instan.",
      points: [
        { title: "Direktif 'use server' & Eksekusi RPC", desc: "Mengeksekusi fungsi mutasi langsung di server Node.js/Edge melalui protokol RPC terenkripsi, menjaga logic dan database keys tetap tersembunyi dari peramban." },
        { title: "Pertahanan Input Berlapis dengan Zod", desc: "Memvalidasi seluruh input pengguna di server menggunakan schema.safeParse() untuk menjamin integritas tipe data dan mencegah payload anomali." },
        { title: "React 19 Form Lifecycle (useActionState)", desc: "Mengelola status loading pending, data return state, dan trigger formAction dalam 1 hook terpadu tanpa boilerplate useState manual." },
        { title: "Revalidasi Cache On-Demand (revalidatePath)", desc: "Memperbarui cache data server seketika setelah mutasi berhasil agar antarmuka pengguna tersinkronisasi tanpa reload halaman penuh." }
      ],
      diagramNote: "Browser Form JSX ➔ React 19 useActionState ➔ RPC POST (__rsc) ➔ Next.js 'use server' ➔ Zod safeParse() ➔ Supabase DB ➔ revalidatePath()",
      deepDiveSections: [
        {
          title: "1. Paradigma Mutasi Data Next.js 16: Server Actions vs API Routes Tradisional",
          badge: "Pilar 1: Arsitektur RPC Serverless",
          content: "Sebelum Server Actions, setiap mutasi data di aplikasi React membutuhkan pembuatan endpoint API terpisah (misal POST /api/tasks), parsing request body manual, serta manajemen state loading terpisah. Next.js 16 menghadirkan Server Actions yang mengubah paradigma ini menjadi Remote Procedure Call (RPC) yang aman dan deklaratif.",
          subpoints: [
            {
              label: "Direktif 'use server' & Eksekusi RPC Otomatis",
              text: "1. Protokol Eksekusi RPC POST Otomatis: Menandai fungsi dengan direktif `'use server'` menginstruksikan Next.js untuk secara otomatis membuat endpoint RPC POST internal dengan hash Action ID terenkripsi tanpa perlu membuat file `/api/*` manual.\n\n" +
                    "2. Proteksi Kredensial 100% Aman: Kunci API rahasia backend (seperti `SUPABASE_SERVICE_ROLE_KEY`) hanya dieksekusi di runtime server dan tidak pernah dikirim atau dibocorkan ke bundle browser pengguna.\n\n" +
                    "3. Integrasi Deklaratif Formulir: Server Action dapat dilewatkan langsung ke atribut `action={formAction}` pada tag `<form>`, mengeliminasi kebutuhan penulisan `fetch()` dan `event.preventDefault()` manual.",
              code: `// src/actions/tasks.ts
"use server";

import { revalidatePath } from "next/cache";

export async function createTaskAction(formData: FormData) {
  // 🔒 Eksekusi 100% aman di Server Node.js / Edge
  const title = formData.get("title");
  
  // Mutasi database langsung tanpa ekspos API key
  await db.tasks.create({ data: { title } });
  
  // Revalidasi cache halaman seketika
  revalidatePath("/tasks");
}`,
              language: "tsx",
              caption: "Deklarasi Server Action dengan 'use server'"
            },
            {
              label: "Pola Penempatan: Inline vs Berkas Terpisah (src/actions/*)",
              text: "1. Berkas Terpisah (`src/actions/*.ts` - Standar Industri): Server Action didefinisikan pada berkas khusus dengan `'use server'` di baris teratas. Berkas ini dapat diimpor bebas oleh Server Component maupun Client Component (`'use client'`).\n\n" +
                    "2. Inline Action (Khusus Server Component): Ditulis langsung di dalam fungsi Server Component. DILARANG KERAS menuliskan inline `'use server'` di dalam berkas Client Component.\n\n" +
                    "3. Arsitektur Terisolasi: Memisahkan berkas actions menjaga kode tetap modular, mudah diuji via unit testing, dan dapat digunakan kembali lintas halaman.",
              code: `// ✅ REKOMENDASI: Berkas Terpisah (src/actions/tasks.ts)
"use server";
export async function updateTask(id: string, formData: FormData) {
  // Dapat diimpor oleh Server Component maupun Client Component
}

// ⚠️ INLINE: Hanya di Server Component (src/app/tasks/page.tsx)
export default function TasksPage() {
  async function inlineAction(formData: FormData) {
    "use server"; // Dilarang di Client Component!
  }
  return <form action={inlineAction}>...</form>;
}`,
              language: "tsx",
              caption: "Pola Penempatan Berkas Terpisah vs Inline"
            },
            {
              label: "Revalidasi Cache Instan (revalidatePath & revalidateTag)",
              text: "1. Pembersihan Cache Seketika (`revalidatePath`): Memerintahkan Next.js menghapus cache halaman server setelah mutasi sukses, sehingga browser menerima data terbaru seketika via Soft Navigation.\n\n" +
                    "2. Revalidasi Granular (`revalidateTag`): Membersihkan cache data spesifik berdasarkan tag tanpa harus merender ulang rute yang tidak terdampak.\n\n" +
                    "3. Pola Post-Redirect-Get (PRG): Gabungkan dengan `redirect('/tasks')` pasca mutasi untuk mencegah pengiriman form berulang saat pengguna me-refresh peramban.",
              code: `import { revalidatePath, revalidateTag } from "next/cache";

export async function deleteTask(id: string) {
  "use server";
  await db.tasks.delete({ where: { id } });

  // 1. Revalidasi path spesifik:
  revalidatePath("/dashboard/tasks");

  // 2. Revalidasi berdasarkan cache tag:
  revalidateTag("user-tasks");
}`,
              language: "tsx",
              caption: "Purge Cache On-Demand dengan revalidatePath"
            }
          ],
          comparisonTable: {
            headers: ["Karakteristik", "API Route Tradisional (/api/*) 📦", "Server Actions ('use server') ⚡"],
            rows: [
              ["File Endpoint", "Wajib membuat file route.ts terpisah", "Cukup tulis fungsi TypeScript dengan 'use server'"],
              ["Metode Pemanggilan", "fetch('/api/tasks', { method: 'POST', body })", "Dilewatkan langsung ke prop action={formAction}"],
              ["Type Safety", "Rentan desinkronisasi tipe antara client & API", "100% Type-Safe dari input form hingga backend"],
              ["Revalidasi Cache", "Harus memanggil router.refresh() manual di client", "Otomatis di server via revalidatePath()"],
              ["Keamanan Secrets", "Bisa bocor jika endpoint publik tidak diproteksi", "Otomatis terisolasi di server tanpa endpoint publik terbuka"]
            ]
          },
          callout: {
            type: "tip",
            title: "Keamanan Database: Mengapa Server Actions Kebal dari Kebocoran Secrets?",
            text: "Kunci API rahasia (seperti SUPABASE_SERVICE_ROLE_KEY) hanya dibaca di dalam runtime server. Karena kode Server Action tidak pernah dikirim ke browser pengguna, risiko kebocoran kunci kredensial menjadi nol."
          }
        },
        {
          title: "2. Validasi Skema & Pertahanan Input Ketat dengan Zod",
          badge: "Pilar 2: Data Integrity & Security",
          content: "Validasi form di browser (HTML5 required, minlength) hanyalah untuk kenyamanan pengalaman pengguna (UX), bukan untuk keamanan. Pengguna jahat dapat dengan mudah mem-bypass form menggunakan Postman, Curl, atau script eksternal. Server Actions WAJIB memvalidasi ulang seluruh data menggunakan skema Zod.",
          subpoints: [
            {
              label: "Prinsip 'Never Trust Client Input' & schema.safeParse()",
              text: "1. Celah Keamanan Validasi Browser: Atribut HTML5 seperti `required` atau `minlength` mudah di-bypass via Curl, Postman, atau skrip eksternal. Validasi sisi server adalah pertahanan mutlak.\n\n" +
                    "2. Pertahanan Tangguh dengan `schema.safeParse()`: Hindari `.parse()` yang melempar exception crash runtime. Selalu gunakan `.safeParse()` yang mengembalikan objek diskriminatif `{ success: true, data }` atau `{ success: false, error }`.\n\n" +
                    "3. Inferensi Tipe TypeScript Otomatis: Ekstrak tipe statis dengan `z.infer<typeof Schema>` agar antarmuka TypeScript selalu tersinkronisasi 100% dengan aturan validasi.",
              code: `import { z } from "zod";

export const TaskSchema = z.object({
  title: z.string().min(3, "Judul minimal 3 karakter").max(100),
  priority: z.enum(["low", "medium", "high"], {
    errorMap: () => ({ message: "Pilih prioritas yang valid" })
  }),
});

// Di dalam Server Action:
const result = TaskSchema.safeParse({
  title: formData.get("title"),
  priority: formData.get("priority"),
});

if (!result.success) {
  // Tangani error tanpa membuat server crash!
  return { success: false, errors: result.error.flatten().fieldErrors };
}`,
              language: "tsx",
              caption: "Validasi Defensif dengan safeParse Zod"
            },
            {
              label: "Transformasi Tipe Data (z.coerce) & Validasi Logika (.refine())",
              text: "1. Type Coercion Otomatis (`z.coerce`): Input `FormData` dari form HTML selalu bertipe string. Gunakan `z.coerce.number()` atau `z.coerce.date()` untuk mengonversi string angka atau tanggal secara aman.\n\n" +
                    "2. Validasi Logika Bisnis Lanjutan (`.refine()`): Menambahkan aturan bisnis kustom (misal: tanggal deadline harus di masa depan, atau validasi cross-field antar dua input).\n\n" +
                    "3. Penargetan Path Pesan Error: Properti `path: ['deadline']` memastikan pesan kesalahan menempel tepat pada field input yang bermasalah di antarmuka.",
              code: `export const CreateProjectSchema = z.object({
  name: z.string().min(3),
  // ⚡ Otomatis mengonversi string "25" menjadi number 25:
  budget: z.coerce.number().positive("Budget harus lebih dari 0"),
  deadline: z.coerce.date(),
}).refine((data) => data.deadline > new Date(), {
  message: "Deadline harus tanggal di masa depan!",
  path: ["deadline"], // Tempelkan error ke field deadline
});`,
              language: "tsx",
              caption: "Type Coercion & Validasi Bisnis Refinement"
            },
            {
              label: "Format Error Ramah Pengguna (error.flatten().fieldErrors)",
              text: "1. Ekstraksi Struktur ZodError: Objek error bawaan Zod berbentuk array bersarang yang sulit dibaca form UI. Gunakan `.flatten()` untuk mengubahnya menjadi dictionary `fieldErrors`.\n\n" +
                    "2. Pemetaan Langsung ke Field Input: Menghasilkan format `{ title: ['Judul minimal 3 karakter'], budget: ['Budget harus > 0'] }` yang siap ditampilkan di bawah komponen `<Input>`.\n\n" +
                    "3. Pesan Error Ramah Pengguna: Selalu berikan pesan kesalahan spesifik berbahasa Indonesia agar pengguna memahami langkah perbaikan yang harus dilakukan.",
              code: `if (!result.success) {
  const { fieldErrors } = result.error.flatten();
  // Hasil: { title: ["Judul minimal 3 karakter"], budget: ["Budget harus > 0"] }
  return {
    success: false,
    message: "Validasi formulir gagal",
    errors: fieldErrors,
  };
}`,
              language: "tsx",
              caption: "Ekstraksi Dictionary Field Errors"
            }
          ],
          comparisonTable: {
            headers: ["Aspek Validasi", "Validasi Browser (HTML5) 🌐", "Validasi Skema Zod (Server) 🛡️"],
            rows: [
              ["Lokasi Eksekusi", "Browser pengguna (Client-side)", "Server Node.js/Edge (Server-side)"],
              ["Tingkat Keamanan", "Rendah (Dapat di-bypass lewat Inspect Element/Curl)", "Maksimal (Menjamin integritas database)"],
              ["Tipe Data", "Semua nilai diperlakukan sebagai string", "Type coercion kuat (Number, Boolean, Date, Enum)"],
              ["Logika Bisnis", "Terbatas pada regex dan atribut min/max", "Tak terbatas (.refine untuk cek ke database / cross-field)"],
              ["Tujuan Utama", "Memberikan feedback instan saat mengetik", "Mencegah injeksi dan kerusakan integritas data"]
            ]
          },
          callout: {
            type: "warning",
            title: "Peringatan Keamanan: Jangan Gunakan Tipe 'any' pada Payload Input!",
            text: "Mengabaikan validasi skema di Server Action dan langsung menyimpan input FormData ke database adalah celah keamanan kritis yang dapat merusak data atau memicu SQL injection."
          }
        },
        {
          title: "3. Ekosistem Hook Form React 19: useActionState, useFormStatus & useOptimistic",
          badge: "Pilar 3: Modern React 19 State",
          content: "React 19 memperkenalkan pembaruan revolusioner pada manajemen antarmuka formulir. Hook useActionState menyederhanakan pengelolaan loading state dan pesan error, useFormStatus meniadakan kebutuhan prop drilling, sedangkan useOptimistic memberikan ilusi responsivitas 0 milidetik.",
          subpoints: [
            {
              label: "Pengelolaan State Form Modern dengan useActionState",
              text: "1. Standar Mutasi Form React 19: Menggantikan hook `useFormState` (react-dom) yang telah deprecated. Hook `useActionState` diimpor langsung dari package inti `'react'`.\n\n" +
                    "2. Anatomi Nilai Kembalian Tuple: Mengembalikan `[state, formAction, isPending]` di mana `state` memuat data return terakhir dari server, `formAction` disematkan ke `<form action={...}>`, dan `isPending` menandakan proses transmisi aktif.\n\n" +
                    "3. Eliminasi Boilerplate Loading Manual: Tidak perlu lagi membuat state `const [isLoading, setIsLoading] = useState(false)` secara terpisah.",
              code: `// src/components/tasks/create-task-form.tsx ('use client')
"use client";

import { useActionState } from "react";
import { createTaskAction } from "@/actions/tasks";

export function CreateTaskForm() {
  // state: data return terakhir dari server
  // formAction: fungsi yang disematkan ke tag <form action={...}>
  // isPending: boolean true saat Server Action sedang berjalan
  const [state, formAction, isPending] = useActionState(createTaskAction, null);

  return (
    <form action={formAction}>
      <input name="title" disabled={isPending} />
      {state?.errors?.title && <p className="text-red-500">{state.errors.title[0]}</p>}
      <button disabled={isPending}>{isPending ? "Menyimpan..." : "Kirim"}</button>
    </form>
  );
}`,
              language: "tsx",
              caption: "Penerapan Hook useActionState di React 19"
            },
            {
              label: "Tombol Submit Sadar Status Form dengan useFormStatus",
              text: "1. Zero Prop Drilling: Hook `useFormStatus` (dari `'react-dom'`) dipanggil di dalam komponen anak tag `<form>` dan otomatis mendeteksi status pending form induk tanpa perlu passing props.\n\n" +
                    "2. Status Pending Otomatis: Menghasilkan boolean `{ pending }` yang langsung dapat digunakan untuk menonaktifkan tombol submit (`disabled={pending}`) dan menampilkan ikon spinner animasi.\n\n" +
                    "3. Pencegahan Klik Ganda (Double-Submit): Mengunci tombol saat permintaan sedang diproses untuk mencegah data ganda tersimpan ke database.",
              code: `// src/components/ui/submit-button.tsx ('use client')
"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";

export function SubmitButton({ children }: { children: React.ReactNode }) {
  // pending: true jika form induk sedang proses kirim
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Memproses..." : children}
    </Button>
  );
}`,
              language: "tsx",
              caption: "Komponen Tombol Mandiri dengan useFormStatus"
            },
            {
              label: "Pembaruan Antarmuka Cepat dengan useOptimistic",
              text: "1. Responsivitas 0 Milidetik: Hook `useOptimistic` menampilkan data baru di antarmuka seketika sebelum server merespons, memberikan ilusi aplikasi yang berjalan tanpa latensi jaringan.\n\n" +
                    "2. State Reducer Sementara: Menerima daftar data saat ini dan payload tugas baru, lalu menggabungkannya dengan penanda status sementara (misal: `isPending: true`).\n\n" +
                    "3. Pemulihan Otomatis (*Auto-Rollback*): Jika Server Action gagal atau melempar error, React secara otomatis mengembalikan tampilan ke data riil tanpa glitch.",
              code: `const [optimisticTasks, setOptimisticTasks] = useOptimistic(
  tasks,
  (currentTasks, newTask: Task) => [...currentTasks, { ...newTask, isPending: true }]
);

async function handleAction(formData: FormData) {
  const title = formData.get("title") as string;
  // ⚡ Render instan di UI (0ms delay):
  setOptimisticTasks({ id: "temp", title, status: "pending" });
  // Simpan permanen ke server:
  await createTaskAction(formData);
}`,
              language: "tsx",
              caption: "Pola Optimistic UI dengan useOptimistic"
            }
          ],
          comparisonTable: {
            headers: ["Fitur", "Pola Lama (React 18 / Next.js 14) 📦", "Pola Baru (React 19 / Next.js 16) 🚀"],
            rows: [
              ["Import Hook", "useFormState dari 'react-dom'", "useActionState dari 'react'"],
              ["Status Loading", "Harus membuat state const [isPending, startTransition]", "isPending otomatis dikembalikan dari useActionState"],
              ["Handling Pending", "Memerlukan pembungkus useTransition ganda", "Tersedia out-of-the-box pada tuple posisi ke-3"],
              ["UI Optimistic", "Memerlukan custom state reducer yang rumit", "Disediakan native via hook useOptimistic()"],
              ["Kompatibilitas", "Rentan hydration mismatch", "Terintegrasi penuh dengan Server Actions async"]
            ]
          },
          callout: {
            type: "warning",
            title: "Breaking Change React 19: Migrasi dari useFormState ke useActionState",
            text: "Pada React 19, hook 'useFormState' dari package 'react-dom' telah deprecated. Anda WAJIB menggunakan 'useActionState' yang diimpor langsung dari package 'react'."
          }
        },
        {
          title: "4. Arsitektur Produksi: Standarisasi ActionState<T> & Integrasi Shadcn Form",
          badge: "Pilar 4: Enterprise Production Standards",
          content: "Membangun aplikasi skala besar memerlukan konsistensi kontrak pengembalian data dari Server Actions. Menggunakan interface ActionState generik dan mengintegrasikannya dengan komponen Shadcn UI menghasilkan pengalaman form kelas enterprise.",
          subpoints: [
            {
              label: "Standarisasi Kontrak Respons: ActionState<T>",
              text: "1. Tipe Kontrak Generik `ActionState<T>`: Menstandarisasi struktur respons seluruh Server Actions dengan properti `{ success: boolean, message: string, errors?: Record<string, string[]>, data?: T }`.\n\n" +
                    "2. Prediktabilitas Komponen Klien: Setiap Client Component form memiliki ekspektasi tipe data yang seragam sehingga penanganan error dan notifikasi menjadi konsisten.\n\n" +
                    "3. Kompatibilitas Notifikasi Toast: Properti `message` dapat langsung dihubungkan ke library toast (seperti Sonner) untuk memberikan umpan balik visual instan.",
              code: `// src/types/actions.ts
export type ActionState<T = unknown> = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
  data?: T;
};

// Penggunaan di Server Action:
export async function addTask(
  prevState: ActionState | null,
  formData: FormData
): Promise<ActionState<Task>> {
  // Selalu return objek yang sesuai dengan ActionState
  return { success: true, message: "Tugas disimpan!", data: newTask };
}`,
              language: "tsx",
              caption: "Tipe Generik Kontrak ActionState"
            },
            {
              label: "Integrasi Komponen Input & Feedback Error Shadcn UI",
              text: "1. Komposisi Elemen Form Shadcn UI: Memadukan komponen `<Label>`, `<Input>`, `<Textarea>`, dan `<Button>` untuk tata letak formulir modern yang accessible (WAI-ARIA).\n\n" +
                    "2. Penanda Validasi Visual: Terapkan class `border-destructive focus-visible:ring-destructive` secara kondisional jika field memiliki error pada `state?.errors`.\n\n" +
                    "3. Feedback Error Inline: Tampilkan pesan kesalahan pertama `state.errors[field][0]` dengan teks merah semantik (`text-destructive text-xs`) tepat di bawah elemen input.",
              code: `<div className="space-y-2">
  <Label htmlFor="title">Judul Tugas</Label>
  <Input
    id="title"
    name="title"
    className={state?.errors?.title ? "border-destructive focus-visible:ring-destructive" : ""}
  />
  {state?.errors?.title && (
    <p className="text-xs text-destructive font-medium">
      {state.errors.title[0]}
    </p>
  )}
</div>`,
              language: "tsx",
              caption: "Integrasi Input Shadcn dengan Feedback Validasi"
            }
          ],
          callout: {
            type: "tip",
            title: "Tips Workflow AI: Pola 3 Berkas Modular untuk Form Mutasi Data",
            text: "Saat membangun fitur mutasi data dengan bantuan AI, selalu bagi kode ke dalam 3 berkas terpisah: 1) Berkas skema validasi (schemas/task.ts), 2) Berkas Server Action ('use server' di actions/task.ts), dan 3) Komponen Client Form ('use client' di components/task-form.tsx)."
          }
        }
      ]
    },
    references: [
      { title: "Next.js Server Actions & Mutations", url: "https://nextjs.org/docs/app/building-your-application/data-mutation/server-actions-and-mutations", source: "Next.js" },
      { title: "React 19 useActionState Documentation", url: "https://react.dev/reference/react/useActionState", source: "React" },
      { title: "Zod: TypeScript-first Schema Validation", url: "https://zod.dev", source: "Zod" },
      { title: "Shadcn UI Form & Input Documentation", url: "https://ui.shadcn.com/docs/components/form", source: "Shadcn UI" }
    ],
    lab: {
      prerequisites: ["Proyek Minggu 2 yang telah berjalan di http://localhost:3000", "Komponen button, input, label Shadcn UI terpasang"],
      steps: [
        {
          stepNumber: 1,
          instruction: "Instalasi Pustaka Zod & Komponen Form Shadcn UI Tambahan",
          code: `npm install zod && npx shadcn@latest add alert textarea`,
          language: "bash",
          explanation: "Zod bertindak sebagai mesin validasi data defensif di server, sedangkan komponen Alert dan Textarea melengkapi antarmuka entri formulir."
        },
        {
          stepNumber: 2,
          instruction: "Buat Definisi Skema Validasi & Tipe ActionState di src/lib/schemas.ts",
          code: `import { z } from "zod";

export const TaskSchema = z.object({
  title: z.string().min(3, "Judul tugas minimal harus 3 karakter").max(100, "Judul tugas maksimal 100 karakter"),
  description: z.string().optional(),
  priority: z.enum(["low", "medium", "high"], {
    errorMap: () => ({ message: "Pilih prioritas yang valid (low, medium, high)" })
  }).default("medium"),
});

export type TaskInput = z.infer<typeof TaskSchema>;

export type ActionState<T = unknown> = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
  data?: T;
};`,
          language: "typescript",
          explanation: "File ini mendefinisikan aturan validasi dan tipe data kontrak respons bersama yang akan digunakan oleh Server Action maupun Client Component."
        },
        {
          stepNumber: 3,
          instruction: "Buat Berkas Server Action di src/actions/tasks.ts",
          code: `"use server";

import { revalidatePath } from "next/cache";
import { TaskSchema, ActionState } from "@/lib/schemas";

export async function createTaskAction(
  prevState: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  const rawData = {
    title: formData.get("title"),
    description: formData.get("description"),
    priority: formData.get("priority") || "medium",
  };

  const validation = TaskSchema.safeParse(rawData);

  if (!validation.success) {
    return {
      success: false,
      message: "Validasi formulir gagal. Periksa kembali input Anda.",
      errors: validation.error.flatten().fieldErrors,
    };
  }

  // Simulasi penyimpanan mutasi basis data serverless
  console.log("Menyimpan tugas baru ke server:", validation.data);

  // Revalidasi cache halaman tugas seketika
  revalidatePath("/tasks");

  return {
    success: true,
    message: "Tugas berhasil dibuat dan disimpan ke database!",
  };
}`,
          language: "typescript",
          explanation: "Fungsi ini dieksekusi murni di server ('use server'), memvalidasi data dengan safeParse(), dan merevalidasi cache halaman secara instan."
        },
        {
          stepNumber: 4,
          instruction: "Rakit Komponen Client Form dengan useActionState di src/components/tasks/create-task-form.tsx",
          code: `"use client";

import { useActionState } from "react";
import { createTaskAction } from "@/actions/tasks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CheckCircle2, AlertCircle, PlusCircle } from "lucide-react";

export function CreateTaskForm() {
  const [state, formAction, isPending] = useActionState(createTaskAction, null);

  return (
    <Card className="border border-border/80 shadow-sm">
      <CardHeader className="p-4 pb-2">
        <CardTitle className="text-base font-bold flex items-center gap-2">
          <PlusCircle className="w-4 h-4 text-indigo-500" />
          <span>Tambah Tugas Baru</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-2">
        <form action={formAction} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="title" className="text-xs font-semibold">Judul Tugas</Label>
            <Input
              id="title"
              name="title"
              placeholder="Contoh: Implementasi RLS Supabase..."
              disabled={isPending}
              className={state?.errors?.title ? "border-destructive focus-visible:ring-destructive" : ""}
            />
            {state?.errors?.title && (
              <p className="text-xs text-destructive font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{state.errors.title[0]}</span>
              </p>
            )}
          </div>

          <Button type="submit" disabled={isPending} className="w-full h-9 text-xs font-bold gap-2">
            {isPending ? "Menyimpan ke Server..." : "Simpan Tugas"}
          </Button>

          {state?.success && (
            <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{state.message}</span>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}`,
          language: "tsx",
          explanation: "Komponen interaktif 'use client' menggunakan hook useActionState dari React 19 untuk menangani loading state pending dan feedback validasi secara otomatis."
        },
        {
          stepNumber: 5,
          instruction: "Integrasikan Form ke Dashboard Tugas (src/app/(dashboard)/tasks/page.tsx)",
          code: `// Sisipkan CreateTaskForm ke dalam src/app/(dashboard)/tasks/page.tsx
import { CreateTaskForm } from "@/components/tasks/create-task-form";

// Letakkan di atas grid daftar tugas:
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
  <div className="lg:col-span-1">
    <CreateTaskForm />
  </div>
  <div className="lg:col-span-2">
    {/* Grid Daftar Tugas */}
  </div>
</div>`,
          language: "tsx",
          explanation: "Menyandingkan CreateTaskForm di kolom kiri dan daftar tugas di kolom kanan memungkinkan mahasiswa langsung menguji pengiriman form dan mengamati revalidasi data secara real-time."
        }
      ],
      aiPromptTemplate: {
        role: "Senior Full-Stack Architect & React 19 Specialist",
        prompt: `Bertindaklah sebagai Senior Full-Stack Architect & React 19 Specialist.

Saya sedang membangun modul formulir mutasi data tugas berskala produksi untuk aplikasi "The Serverless Odyssey" menggunakan Next.js 16 App Router, React 19, Zod, dan Shadcn UI. Desain antarmuka harus memiliki estetika premium (modern typography, subtle gradients, border semantik, dan feedback interaktif yang elegan).

Instruksi Pengerjaan:
1. Periksa ketersediaan dependensi 'zod' dan komponen Shadcn UI (button, card, badge, input, label, separator, alert, textarea). Jika belum terpasang, eksekusi CLI terminal berikut secara otomatis:
   npm install zod
   npx -y shadcn@latest add button card badge input label separator alert textarea

2. Rakitlah arsitektur 5 berkas modular terintegrasi yang saling terhubung:
   - Berkas 1: 'src/lib/schemas.ts'
     Definisikan skema Zod 'TaskSchema' (title min 3 max 100 karakter, description opsional, priority enum: low/medium/high), inferensi tipe 'TaskInput', dan tipe kontrak generik 'ActionState<T>'.
   - Berkas 2: 'src/actions/tasks.ts' (Server Action 'use server')
     Fungsi 'createTaskAction(prevState, formData): Promise<ActionState>' yang membaca input FormData, memvalidasi defensif via 'TaskSchema.safeParse()', mengembalikan fieldErrors jika invalid, merevalidasi cache via 'revalidatePath("/tasks")', dan mengembalikan status sukses.
   - Berkas 3: 'src/components/tasks/create-task-form.tsx' (Client Component 'use client')
     Formulir interaktif modern menggunakan hook 'useActionState(createTaskAction, null)', indikator loading 'isPending', feedback border merah saat invalid ('border-destructive'), pesan error inline per field, tombol submit responsif, dan alert sukses saat data tersimpan.
   - Berkas 4: 'src/app/(dashboard)/tasks/page.tsx' (Server Component RSC)
     Perbarui dashboard tugas dengan layout 2 kolom: kolom kiri memuat 'CreateTaskForm', dan kolom kanan memuat kartu metrik ringkasan serta daftar tugas statis dengan tautan ke detail tugas.
   - Berkas 5: 'src/app/page.tsx' (Root Landing Page)
     Perbarui halaman utama (/) dengan hero CTA yang memuat preview modul mutasi data dan tombol aksi cepat "Buka Form Pembuatan Tugas" yang mengarahkan ke "/tasks".

Batasan Teknis Wajib:
- DILARANG membuat API Route manual di /api/*. Wajib menggunakan Server Action dengan direktif 'use server'.
- Wajib menggunakan hook 'useActionState' yang diimpor langsung dari package 'react' (bukan useFormState deprecated dari 'react-dom').
- Validasi seluruh input di server menggunakan 'schema.safeParse()' tanpa tipe 'any'.
- Desain antarmuka wajib PREMIUM: gunakan semantic Tailwind tokens Shadcn (bg-card, text-muted-foreground, border-border, text-destructive) yang adaptif terhadap Dark Mode dan Light Mode.
- Kode yang dihasilkan harus utuh, fungsional, dan siap jalan tanpa placeholder komentar singkatan.`,
        tip: "Formula prompt All-in-One ini otomatis menginstal pustaka Zod dan komponen Shadcn via CLI jika belum ada, lalu merakit 5 berkas arsitektur form mutasi yang 100% menuntaskan Definition of Done Misi Minggu 3.",
        outcome: {
          hasUiImpact: true,
          summary: "Memasang Zod & komponen form Shadcn, membangun Server Action tervalidasi Zod, formulir React 19 useActionState, serta memasangnya langsung di /tasks dan Hero CTA /.",
          deliverables: [
            {
              item: "src/lib/schemas.ts",
              description: "Skema validasi TaskSchema (title min 3 max 100, description opsional, priority enum) dan tipe generik ActionState<T>."
            },
            {
              item: "src/actions/tasks.ts",
              description: "Server Action createTaskAction ('use server') dengan safeParse(), fieldErrors, dan revalidatePath('/tasks')."
            },
            {
              item: "src/components/tasks/create-task-form.tsx",
              description: "Form interaktif memakai useActionState, indikator isPending, border merah invalid, pesan error inline, dan alert sukses."
            },
            {
              item: "src/app/(dashboard)/tasks/page.tsx & src/app/page.tsx",
              description: "Layout dashboard /tasks 2 kolom (form di kiri, metrik & daftar di kanan) serta CTA cepat di Landing Page '/'."
            }
          ],
          whereToSee: "Buka http://localhost:3000/ (klik tombol CTA 'Buka Form Pembuatan Tugas') menuju http://localhost:3000/tasks.",
          uiDescription: "Di /tasks tampil formulir tambah tugas di kolom kiri dan daftar tugas di kanan. Uji submit judul pendek (<3 huruf) untuk melihat border merah + error inline Zod, lalu isi judul valid untuk melihat loading & alert sukses."
        }
      },
      warningZone: {
        title: "Zona Bahaya: Mengabaikan Validasi Sisi Server!",
        desc: "Hanya mengandalkan validasi atribut HTML5 (seperti required atau minlength) di browser adalah kesalahan fatal. Siapa pun dapat mem-bypass validasi peramban menggunakan cURL atau Postman. Selalu gunakan Zod safeParse() di dalam Server Action untuk melindungi integritas database Anda!"
      }
    },
    mission: {
      taskTitle: "Misi Minggu 3: Form Entri Data Tervalidasi Zod & Server Actions",
      taskDesc: "Lanjutkan repositori Proyek Akhir Anda. Bangun form entri data utama pertama yang diproses menggunakan Server Actions ('use server'), divalidasi dengan Zod, dan dikelola oleh React 19 useActionState.",
      definitionOfDone: [
        "Pustaka Zod terpasang dan skema validasi terdefinisi lengkap di src/lib/schemas.ts",
        "Berkas Server Action di src/actions/tasks.ts berhasil membaca FormData dan memvalidasi via safeParse()",
        "Komponen form menggunakan hook useActionState dari React 19 dengan penanganan isPending dan pesan error inline",
        "Form terintegrasi di halaman dashboard /tasks dan halaman landing root / memiliki tautan CTA navigasi langsung",
        "Tampilan form responsif, memiliki indikator loading tombol submit, serta mendukung Dark/Light mode"
      ],
      gitBranchTask: "git checkout -b feature/server-actions-zod"
    },
    quiz: {
      totalQuestions: 6,
      passingScore: 80,
      questions: [
        {
          id: 1,
          question: "Jelaskan bagaimana paradigma Server Actions ('use server') di Next.js 16 menyederhanakan mutasi data dibanding metode tradisional membuat API Route (/api/*), serta jelaskan mengapa kredensial database lebih aman!",
          rubric: "Mahasiswa harus menjelaskan Server Actions sebagai Remote Procedure Call (RPC) otomatis langsung dari form JSX tanpa file route.ts manual, dan keamanan terjamin karena kode dieksekusi murni di runtime server sehingga secret keys tidak pernah dikirim ke browser.",
          keyConcepts: ["Server Actions", "RPC", "use server", "tanpa API route manual", "proteksi credentials"],
          weight: 15,
          socraticHint: "Bandingkan berapa banyak file dan baris fetch() manual yang harus Anda tulis di metode lama vs langsung menyematkan fungsi ke prop action={formAction}."
        },
        {
          id: 2,
          question: "Mengapa validasi form atribut HTML5 di browser tidak dapat diandalkan untuk keamanan database, dan bagaimana method schema.safeParse() pada Zod mencegah terjadinya unhandled runtime crash di server?",
          rubric: "Mahasiswa harus menjelaskan bahwa validasi browser mudah di-bypass via cURL/Postman, dan safeParse() mengembalikan objek diskriminatif { success, data/error } yang aman tanpa melempar exception fatal.",
          keyConcepts: ["Never Trust Client Input", "bypass HTML5 validation", "safeParse()", "unhandled crash prevention", "Zod"],
          weight: 15,
          socraticHint: "Apa yang terjadi pada server Node.js Anda jika pengguna mengirim payload JSON anomali dan Anda menggunakan schema.parse() tanpa blok try/catch vs menggunakan safeParse()?"
        },
        {
          id: 3,
          question: "Mengapa fungsi z.coerce sangat krusial saat memvalidasi data yang bersumber dari FormData formulir HTML, dan pada skenario apa kita wajib menerapkan method .refine()?",
          rubric: "Mahasiswa harus menjelaskan FormData selalu bernilai string sehingga perlu dikonversi ke number/Date via z.coerce, dan .refine() digunakan untuk aturan bisnis kustom (seperti tanggal deadline harus di masa depan).",
          keyConcepts: ["FormData string", "z.coerce", "type coercion", ".refine()", "validasi logika bisnis"],
          weight: 15,
          socraticHint: "Ketika pengguna mengisi input type='number', tipe data apa yang sebenarnya diterima server dari formData.get('angka')? Bagaimana Zod mengubahnya menjadi number murni?"
        },
        {
          id: 4,
          question: "Uraikan fungsi masing-masing elemen pada tuple kembalian hook React 19 useActionState: [state, formAction, isPending], dan jelaskan mengapa hook ini mengeliminasi kebutuhan useState loading manual!",
          rubric: "Mahasiswa harus menjelaskan state (data return server terakhir), formAction (handler untuk atribut form), dan isPending (boolean status transmisi otomatis), mengeliminasi boilerplate useState(false) dan useTransition ganda.",
          keyConcepts: ["useActionState", "tuple [state, formAction, isPending]", "React 19 native", "eliminasi useState loading"],
          weight: 20,
          socraticHint: "Bagaimana cara komponen form mengetahui bahwa Server Action sedang berjalan di server tanpa Anda membuat state const [isLoading, setIsLoading] = useState(false)?"
        },
        {
          id: 5,
          question: "Bagaimana hook useFormStatus dari 'react-dom' memungkinkan pembuatan komponen tombol submit mandiri tanpa mengalami masalah prop drilling dari formulir induk?",
          rubric: "Mahasiswa harus menjelaskan useFormStatus mendeteksi context status pending dari tag <form> induk terdekat secara otomatis sehingga tombol submit tahu kapan harus mengunci diri (disabled).",
          keyConcepts: ["useFormStatus", "zero prop drilling", "form context", "disabled pending", "anti-double-submit"],
          weight: 15,
          socraticHint: "Di mana hook useFormStatus harus dipanggil? Apakah di dalam tag <form> atau di luarnya? Mengapa kita tidak perlu mengoper prop isLoading ke tombol tersebut?"
        },
        {
          id: 6,
          question: "Bagaimana hook useOptimistic memberikan responsivitas antarmuka 0 milidetik pada aplikasi web, dan bagaimana mekanisme auto-rollback bekerja jika server gagal menyimpan data?",
          rubric: "Mahasiswa harus menjelaskan useOptimistic merender data prediksi secara instan sebelum respons server tiba, dan jika Server Action gagal/error, React otomatis memulihkan UI ke state riil dari server tanpa glitch.",
          keyConcepts: ["useOptimistic", "0ms responsivitas", "state reducer sementara", "auto-rollback", "resilient UI"],
          weight: 20,
          socraticHint: "Bayangkan Anda menekan tombol 'Like' di media sosial. Mengapa ikon hati langsung merah seketika? Apa yang terjadi jika koneksi internet Anda tiba-tiba terputus saat request dikirim?"
        }
      ]
    }
  },
  {
    id: 4,
    worldId: "world-1",
    worldTitle: "Dunia 1: Fondasi & Backend Serverless",
    weekNumber: 4,
    title: "Database Relasional PostgreSQL & Supabase",
    subtitle: "Inisiasi Proyek Akhir resmi, merancang skema relasional 3 tabel di Supabase SQL Editor, dan mengonfigurasi klien Supabase SSR Next.js 16.",
    cpmk: "Mahasiswa mampu merancang skema relasi PostgreSQL (1:N, M:N), mengonfigurasi klien Supabase SSR Next.js 16 dengan async cookies, serta mengotomasi tipe TypeScript via Supabase Typegen.",
    cpmkPoints: [
      {
        code: "CPMK 4.1",
        badge: "Desain Relasional",
        title: "Pemodelan Relasi PostgreSQL & Integritas Skema",
        desc: "Merancang skema database relasional PostgreSQL dengan primary key UUID v4, relasi 1:N CASCADE, relasi M:N junction table, serta batasan CHECK dan indeks B-Tree O(log N).",
        keywords: ["UUID v4 vs Serial", "Relasi 1:N & M:N", "CHECK Constraints", "B-Tree Indexing"]
      },
      {
        code: "CPMK 4.2",
        badge: "Next.js 16 SSR Client",
        title: "Klien Supabase SSR & Asynchronous Cookies",
        desc: "Mengonfigurasi klien Supabase SSR Next.js 16 (@supabase/ssr) dengan penanganan async cookies Next.js 16 yang membedakan instance server dan browser secara aman.",
        keywords: ["@supabase/ssr", "Async Cookies Next.js 16", "Server vs Client", "Secure Cookie Storage"]
      },
      {
        code: "CPMK 4.3",
        badge: "Type Safety",
        title: "Otomasi Tipe TypeScript via Supabase Typegen",
        desc: "Mengotomasi pembuatan definisi tipe TypeScript dari skema PostgreSQL menggunakan CLI Supabase Typegen untuk menjamin keamanan tipe 100% dari database ke frontend.",
        keywords: ["Supabase Typegen", "TypeScript Strict Safety", "Database Types", "0 Any Type"]
      }
    ],
    duration: "150 Menit Lab + 180 Menit Mandiri",
    xp: 300,
    concepts: {
      summary: "Supabase menyediakan database PostgreSQL kelas enterprise terkelola penuh. Minggu ini menandai Kick-off Resmi Proyek Akhir: Mahasiswa merancang skema relasional 3 tabel inti, mengimplementasikan foreign key cascading, serta menghubungkan Next.js 16 dengan Supabase SSR via adapter async cookies.",
      points: [
        { title: "Relasi 1:N & Foreign Key Cascade", desc: "Menghubungkan tabel pengguna dengan tabel proyek menggunakan UUID sebagai primary key dan aturan ON DELETE CASCADE untuk mencegah data yatim (orphaned records)." },
        { title: "Relasi M:N & Junction Table", desc: "Memodelkan relasi banyak-ke-banyak (tugas dan label kategori) via pivot table dengan composite primary key (task_id, tag_id)." },
        { title: "Integritas Data & B-Tree Indexing", desc: "Penegakan aturan validasi level database (NOT NULL, UNIQUE, CHECK) serta indexing B-Tree O(log N) untuk optimasi kecepatan query." },
        { title: "Supabase SSR & Async Cookies (Next.js 16)", desc: "Adapter createServerClient dengan await cookies() memisahkan siklus hidup token autentikasi di lingkungan Server Component dan Server Actions secara aman." }
      ],
      diagramNote: "Next.js 16 (await cookies) ➔ @supabase/ssr ➔ Supabase Cloud (PostgreSQL 15 RLS Engine) ➔ 3-Tier Tables (Profiles ➔ Projects ➔ Tasks)",
      deepDiveSections: [
        {
          title: "1. Arsitektur Relasional PostgreSQL & Supabase SQL Engine",
          badge: "Pilar 1: Fondasi Relasional",
          content: "PostgreSQL adalah sistem database objek-relasional paling canggih di dunia. Supabase membungkus PostgreSQL murni dengan API realtime dan isolasi Row Level Security (RLS). Memahami perancangan kunci dan relasi tabel adalah fondasi mutlak sebelum menulis kode aplikasi.",
          subpoints: [
            {
              label: "UUID Primary Key (gen_random_uuid()) vs Serial ID",
              text: "1. Mitigasi Serangan ID Enumeration: Penggunaan integer auto-increment (`SERIAL 1, 2, 3...`) membocorkan pola urutan data dan memudahkan peretas merayapi endpoint API rahasia (`/users/1042` ➔ `/users/1043`).\n\n" +
                    "2. Bebas Tabrakan di Cloud Terdistribusi (*Zero Collision*): Nilai 128-bit acak kriptografis `gen_random_uuid()` dapat dibuat secara independen di browser client, Edge server, maupun database tanpa risiko tabrakan ID saat replikasi.\n\n" +
                    "3. Proteksi Kerahasiaan Metrik Bisnis: ID acak tidak mencerminkan volume transaksi harian atau jumlah pelanggan baru, menjaga metrik pertumbuhan bisnis tetap terlindungi dari kompetitor.",
              code: `-- 🔒 REKOMENDASI: UUID v4 Kriptografis
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- ⚠️ ANTI-PATTERN: Serial ID (Mudah ditebak di URL /api/projects/101)
-- id SERIAL PRIMARY KEY`,
              language: "sql",
              caption: "Penerapan UUID v4 Kriptografis di PostgreSQL"
            },
            {
              label: "Relasi 1:N (Foreign Key & ON DELETE CASCADE)",
              text: "1. Pemodelan Hierarkis Induk-Anak: Menghubungkan satu entitas pengguna master (`profiles.id`) dengan banyak entitas proyek (`projects.user_id`) melalui deklarasi constraint referensial `REFERENCES`.\n\n" +
                    "2. Eliminasi Data Yatim (*Zero Orphaned Records*): Klausa `ON DELETE CASCADE` memastikan jika satu baris profile dihapus, seluruh entitas anak miliknya otomatis dibersihkan secara atomik oleh PostgreSQL tanpa perlu query delete bertingkat dari aplikasi.\n\n" +
                    "3. Penegakan Integritas di Tingkat Kernel: Database menolak operasi insert atau update jika foreign key `user_id` yang dimasukkan tidak ditemukan di tabel induk, menjamin konsistensi data 100%.",
              code: `CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  
  -- 🔗 Foreign Key ke tabel profiles dengan pembersihan otomatis
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);`,
              language: "sql",
              caption: "Relasi 1:N dengan Klausa ON DELETE CASCADE"
            },
            {
              label: "Relasi M:N (Junction / Pivot Table & Composite Primary Key)",
              text: "1. Dekomposisi Relasi Banyak-ke-Banyak: Menghubungkan dua entitas fleksibel (1 tugas memiliki banyak tag, dan 1 tag menempel di banyak tugas) menggunakan tabel perantara (*Junction Table* `task_tags`).\n\n" +
                    "2. Kunci Primer Komposit (*Composite Primary Key*): Menyatukan pasangan `(task_id, tag_id)` sebagai `PRIMARY KEY` ganda untuk mencegah duplikasi penyematan tag yang sama pada tugas yang bersangkutan.\n\n" +
                    "3. Efisiensi Indeks Bawaan: Primary key komposit secara otomatis membuat indeks unik dua arah, memungkinkan pencarian relasional instan dari sisi tugas maupun dari sisi kategori label.",
              code: `CREATE TABLE task_tags (
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,

  -- 🔒 Composite Primary Key: Mencegah duplikasi pasangan tag pada task yang sama
  PRIMARY KEY (task_id, tag_id)
);`,
              language: "sql",
              caption: "Junction Table M:N dengan Composite Primary Key"
            }
          ],
          comparisonTable: {
            headers: ["Karakteristik Kunci", "Auto-Increment Serial ID (1, 2, 3...) 📦", "UUID v4 gen_random_uuid() ⚡"],
            rows: [
              ["Keamanan URL", "Rentan serangan enumerasi (/users/1 ➔ /users/2)", "Kebal enumerasi (2^122 kombinasi acak kriptografis)"],
              ["Kerahasiaan Bisnis", "Membocorkan jumlah transaksi ke kompetitor", "Identitas acak tidak mencerminkan volume transaksi"],
              ["Generasi Klien", "Harus query ke server (SELECT nextval)", "Bisa dibuat di client / Edge sebelum dikirim ke DB"],
              ["Skalabilitas Cloud", "Rawan tabrakan ID saat merge database", "Zero Collision di seluruh node cloud global"]
            ]
          },
          callout: {
            type: "tip",
            title: "Prinsip Desain: Selalu Gunakan ON DELETE CASCADE untuk Data Anak",
            text: "Ketiadaan klausa ON DELETE CASCADE memaksa developer menulis kode pembersihan manual berulang kali di aplikasi. Menyerahkan tugas referensial ke database menjamin integritas data selalu konsisten dan atomik."
          }
        },
        {
          title: "2. Integritas Skema, Constraints & Indexing",
          badge: "Pilar 2: Optimasi & Pertahanan Database",
          content: "Validasi form di frontend atau server actions hanyalah garis pertahanan awal. Garis pertahanan paling kokoh yang tidak pernah bisa ditembus adalah integritas skema di dalam PostgreSQL itu sendiri melalui constraints dan indexing performa tinggi.",
          subpoints: [
            {
              label: "Integrity Constraints (NOT NULL, UNIQUE, CHECK)",
              text: "1. Garis Pertahanan Absolut di Tingkat Kernel: Aturan constraint SQL dieksekusi langsung oleh engine PostgreSQL dan mustahil di-bypass oleh Postman, curl, maupun bug manipulasi request di frontend.\n\n" +
                    "2. Penegakan Logika Bisnis Hakiki via CHECK: Constraint `CHECK (budget > 0)` dan `CHECK (status IN ('todo', 'in_progress', 'done'))` memastikan hanya nilai yang sah menurut aturan domain yang diizinkan masuk ke disk penyimpanan.\n\n" +
                    "3. Jaminan Keunikan Entitas (*UNIQUE Constraint*): Memastikan integritas data tanpa redundansi (seperti email unik atau slug proyek) yang secara otomatis dikawal oleh indeks unik.",
              code: `CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  
  -- 🛡️ CHECK Constraint: Memastikan budget selalu positif
  budget NUMERIC(12, 2) NOT NULL CHECK (budget > 0),
  
  -- 🛡️ CHECK Constraint: Membatasi pilihan status tugas
  status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'done')),
  
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);`,
              language: "sql",
              caption: "Penegakan Aturan Bisnis via CHECK Constraints"
            },
            {
              label: "B-Tree Indexing untuk Akses Cepat (CREATE INDEX)",
              text: "1. Akselerasi Penelusuran Pohon Biner: Mentransformasikan Sequential Scan $O(N)$ (membaca jutaan baris data dari disk satu per satu) menjadi B-Tree Index Scan $O(\\log N)$ yang hanya membutuhkan 3–4 kali pembacaan blok memori.\n\n" +
                    "2. Indeksasi Wajib Kolom Foreign Key: PostgreSQL TIDAK otomatis membuat indeks pada foreign key; developer wajib mengeksekusi `CREATE INDEX` pada `user_id` dan `project_id` agar operasi `JOIN` tidak membebani performa saat data bertumbuh.\n\n" +
                    "3. Optimasi Filter & Sorting Dashboard: Indeks pada kolom status filter dan `created_at DESC` memangkas waktu respons query dashboard dari 250ms menjadi sub-milidetik (< 1ms).",
              code: `-- ⚡ Buat B-Tree Index pada kolom Foreign Key dan filter pencarian:
CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_created_at ON projects(created_at DESC);`,
              language: "sql",
              caption: "Optimasi Query Database dengan B-Tree Index"
            },
            {
              label: "Otomasi Timestamp dengan PostgreSQL Triggers (updated_at)",
              text: "1. Stempel Waktu Atomik Sisi Database: Menghilangkan risiko ketidaksinkronan jam lokal server aplikasi dengan menyerahkan pencatatan waktu pembaruan langsung ke kernel database via `NOW()`.\n\n" +
                    "2. Fungsi Prosedural PL/pgSQL: Mendefinisikan fungsi trigger `BEFORE UPDATE` yang secara otomatis menyuntikkan nilai `NEW.updated_at = NOW()` tepat sebelum operasi penulisan disk dieksekusi.\n\n" +
                    "3. Zero Maintenance di Sisi Aplikasi: Developer tidak perlu lagi mengingat untuk menuliskan pembaruan timestamp di setiap query mutasi Server Actions; PostgreSQL mengelolanya secara otonom.",
              code: `-- 1. Buat fungsi trigger pembaruan timestamp
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 2. Pasang trigger ke tabel projects
CREATE TRIGGER set_projects_updated_at
BEFORE UPDATE ON projects
FOR EACH ROW
EXECUTE FUNCTION handle_updated_at();`,
              language: "sql",
              caption: "Otomasi updated_at via PostgreSQL Trigger"
            }
          ],
          comparisonTable: {
            headers: ["Metode Pencarian", "Sequential Scan (Tanpa Index) ⏳", "B-Tree Index (CREATE INDEX) ⚡"],
            rows: [
              ["Kompleksitas Waktu", "O(N) — Linear sebanding jumlah baris", "O(log N) — Sangat cepat dan konstan"],
              ["Kecepatan (100k Baris)", "200 ms – 500 ms (CPU intensive)", "0.5 ms – 2 ms (Instant Disk Seek)"],
              ["Konsumsi Compute", "Membaca seluruh blok memori database", "Hanya membaca 3 - 4 blok node pohon"],
              ["Kapan Wajib Dipakai", "Hanya pada tabel kecil (< 50 baris)", "Seluruh kolom foreign key, email, dan status filter"]
            ]
          },
          callout: {
            type: "warning",
            title: "Aturan Industri: Selalu Buat Index pada Kolom Foreign Key!",
            text: "PostgreSQL tidak otomatis membuat index pada kolom foreign key (hanya primary key yang diindeks otomatis). Jika Anda tidak membuat CREATE INDEX pada user_id, operasi JOIN akan lambat saat data membesar."
          }
        },
        {
          title: "3. Integrasi Next.js 16 SSR & Async Cookies",
          badge: "Pilar 3: Konektivitas Full-Stack",
          content: "Next.js 16 App Router memperkenalkan perubahan besar pada cara pembacaan cookies peramban. Paket resmi @supabase/ssr menyediakan pola adapter yang memisahkan otentikasi browser dan server secara elegan.",
          subpoints: [
            {
              label: "Arsitektur @supabase/ssr vs Legacy Auth Helpers",
              text: "1. Evolusi Arsitektur SDK Modern: Paket lama `@supabase/auth-helpers-nextjs` telah ditinggalkan (deprecated) karena keterikatan erat pada Next.js versi lama; paket resmi `@supabase/ssr` dirancang universal untuk App Router.\n\n" +
                    "2. Pola Cookie Adapter Generik: Mengabstraksi pembacaan dan penulisan token sesi melalui fungsi callback sederhana `getAll()` dan `setAll()` yang kompatibel di Server Components, Server Actions, dan Route Handlers.\n\n" +
                    "3. Isolasi Keamanan Sesi Pengguna: Menjaga token otentikasi JWT tetap aman di cookie HTTP-only tanpa risiko kebocoran data antar-permintaan pengguna di server.",
              code: `// Instalasi paket resmi terkini:
npm install @supabase/supabase-js @supabase/ssr`,
              language: "bash",
              caption: "Pemasangan Paket @supabase/ssr Resmi"
            },
            {
              label: "Breaking Change Next.js 16: await cookies() & Handler getAll() / setAll()",
              text: "1. Resolusi Asinkron Wajib: Pada Next.js 16, fungsi `cookies()` dari `'next/headers'` bertipe Promise asinkron dan WAJIB dipanggil dengan sintaks `const cookieStore = await cookies()`.\n\n" +
                    "2. Penanganan Error Streaming Server Component: Method `setAll()` dibungkus blok `try/catch` agar Server Component yang dieksekusi secara streaming tidak melempar runtime exception saat terjadi pembaruan token sesi.\n\n" +
                    "3. Sinkronisasi Sesi Otomatis: Memastikan rotasi token sesi JWT secara mulus disematkan ke header respon HTTP tanpa memerlukan intervensi manual developer.",
              code: `// src/utils/supabase/server.ts
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createClient() {
  // ⚡ Breaking Change Next.js 16: Wajib di-await!
  const cookieStore = await cookies()

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  // 🛡️ Mendukung Publishable Key (Supabase Baru) & Legacy Anon Key
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

  return createServerClient(
    supabaseUrl,
    supabaseKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Dipanggil dari Server Component (aman diabaikan)
          }
        },
      },
    }
  )
}`,
              language: "typescript",
              caption: "Utilitas Supabase Server dengan Async Cookies"
            },
            {
              label: "Pemisahan Client vs Server Supabase Client",
              text: "1. Klien Browser (`client.ts` - Singleton): Menggunakan `createBrowserClient` di Client Component (`'use client'`) yang berjalan sebagai singleton di memori peramban untuk otentikasi OAuth dan langganan WebSocket Realtime.\n\n" +
                    "2. Klien Server (`server.ts` - Per-Request Instance): Menggunakan `createServerClient` di Server Component dan Server Actions; instance dibuat baru per HTTP request dengan bundle 0 kB JS ke browser.\n\n" +
                    "3. Standar Kunci API Modern (Publishable Key vs Anon Key): Supabase resmi merekomendasikan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (`sb_publishable_...`) menggantikan legacy `anon` key (`eyJ...`). Gunakan pola dual-key fallback agar kode mahasiswa kebal terhadap perbedaan nama variabel di `.env.local`.",
              code: `// src/utils/supabase/client.ts ('use client')
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  // 🛡️ Mendukung Publishable Key (Supabase Baru) & Legacy Anon Key
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

  return createBrowserClient(supabaseUrl, supabaseKey)
}`,
              language: "typescript",
              caption: "Utilitas Supabase Browser Client dengan Dual-Key Support"
            }
          ],
          comparisonTable: {
            headers: ["Dimensi", "createBrowserClient (client.ts) 🌐", "createServerClient (server.ts) 🔒"],
            rows: [
              ["Lingkungan Eksekusi", "Browser Pengguna ('use client')", "Node.js / Edge Server (RSC & Server Actions)"],
              ["Lifecycle Objek", "Singleton (Dibuat 1x di memori browser)", "Per-Request Instance (Setiap HTTP request)"],
              ["Akses Cookies", "Membaca document.cookie peramban", "Membaca via await cookies() dari next/headers"],
              ["Fitur Utama", "Realtime WebSockets, OAuth login button", "Data fetching 0 kB JS, Server Actions mutation"]
            ]
          },
          callout: {
            type: "warning",
            title: "Peringatan Arsitektur: Dilarang Mengimpor server.ts di Client Component!",
            text: "Mengimpor createClient dari server.ts ke dalam berkas 'use client' akan memicu build error karena pustaka next/headers hanya tersedia di lingkungan server runtime."
          }
        },
        {
          title: "4. Kick-off Proyek Akhir & Kontrak Data Antar-Modul",
          badge: "Pilar 4: Blueprint Proyek Akhir",
          content: "Mulai Minggu 4, seluruh mahasiswa resmi menginisiasi repositori Proyek Akhir masing-masing. Membangun skema 3 tabel yang solid dan menghasilkan kontrak tipe TypeScript otomatis adalah langkah pertama menuju aplikasi full-stack kelas industri.",
          subpoints: [
            {
              label: "Skema Inti 3 Tabel Berelasi Proyek Akhir",
              text: "1. Arsitektur 3 Tingkat Multi-Tenant: Hierarki data berjenjang `auth.users` ➔ `profiles` ➔ `projects` ➔ `tasks` yang memisahkan kepemilikan data antar pengguna secara tegas dan aman.\n\n" +
                    "2. Kunci Primer Kriptografis Terpadu: Seluruh tabel menggunakan `id UUID PRIMARY KEY DEFAULT gen_random_uuid()` dengan relasi cascading `ON DELETE CASCADE`.\n\n" +
                    "3. Skalabilitas Snowballing Proyek: Skema 3 tabel ini menjadi pondasi kokoh yang akan terus dikembangkan dengan otentikasi OAuth (Minggu 5), filter pencarian (Minggu 6), dan upload media Cloudinary (Minggu 7).",
              code: `-- Skema Inti Proyek Akhir (The Serverless Odyssey)
-- 1. profiles: Entitas profil pengembang (akan disambungkan ke auth.users pada Minggu 5)
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 2. projects: Entitas utama proyek perkuliahan
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 3. tasks: Item pekerjaan di dalam proyek
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'done')),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);`,
              language: "sql",
              caption: "DDL 3 Tabel Berelasi Proyek Akhir"
            },
            {
              label: "Pemetaan Tipe TypeScript Otomatis (Supabase CLI Typegen)",
              text: "1. Zero Human Error: Mengeliminasi penulisan manual interface TypeScript yang rawan typo dan sering tertinggal saat skema PostgreSQL mengalami perubahan struktur.\n\n" +
                    "2. Eksekusi CLI Satu Perintah: Perintah `npx supabase gen types typescript` secara otomatis mengompilasi seluruh tabel, kolom, enum, dan fungsi PostgreSQL menjadi file tipe statis `src/types/database.types.ts`.\n\n" +
                    "3. End-to-End Type Safety & Autocomplete: Memberikan bantuan IntelliSense 100% akurat di VS Code untuk operasi `select()`, `insert()`, `update()`, dan `delete()`, mencegah error nama kolom sejak masa pengetikan.",
              code: `# Jalankan di terminal untuk membuat kontrak tipe:
npx supabase gen types typescript --project-id <your-project-id> > src/types/database.types.ts

// Di kode TypeScript Next.js 16:
import { Database } from "@/types/database.types";
const supabase = createClient<Database>();
// ✨ Autocomplete kolom tabel aktif 100% dan bebas salah ketik!`,
              language: "bash",
              caption: "Generasi Tipe Data TypeScript Otomatis"
            }
          ],
          comparisonTable: {
            headers: ["Pendekatan Definisi Tipe", "Mengetik Manual (Manual Interfaces) ❌", "Supabase CLI Typegen 🚀"],
            rows: [
              ["Sinkronisasi Schema", "Mudah desinkronisasi saat kolom DB diubah", "Otomatis 100% sinkron dengan skema PostgreSQL"],
              ["Ketahanan Human Error", "Rentan salah ketik (typo) nama kolom", "Divalidasi langsung oleh TypeScript compiler"],
              ["Autocomplete IntelliSense", "Terbatas pada interface buatan sendiri", "Mencakup tipe Insert, Update, Row, dan Enums"],
              ["Efisiensi Pengembang", "Membuang waktu mengetik ulang DDL", "Selesai dalam 1 baris perintah CLI"]
            ]
          },
          callout: {
            type: "tip",
            title: "Aturan Proyek Bola Salju: Jaga Integritas Repositori!",
            text: "Skema 3 tabel yang dibuat pada pertemuan ini akan terus digunakan, diperluas dengan fitur autentikasi di Minggu 5, filter pencarian di Minggu 6, dan upload media di Minggu 7. Kerjakan skema ini dengan presisi!"
          }
        }
      ]
    },
    references: [
      { title: "Supabase PostgreSQL Database Docs", url: "https://supabase.com/docs/guides/database", source: "Supabase" },
      { title: "Supabase SSR Next.js Guide", url: "https://supabase.com/docs/guides/auth/server-side/nextjs", source: "Supabase" },
      { title: "PostgreSQL Constraints Documentation", url: "https://www.postgresql.org/docs/current/ddl-constraints.html", source: "PostgreSQL" },
      { title: "Supabase CLI Type Generation", url: "https://supabase.com/docs/guides/api/rest/generating-types", source: "Supabase CLI" }
    ],
    lab: {
      prerequisites: ["Akun Supabase siap & project baru dibuat", "Node.js v20+ LTS", "Repositori resmi Proyek Akhir aktif"],
      steps: [
        {
          stepNumber: 1,
          instruction: "Instal SDK Supabase Resmi untuk Next.js 16 App Router",
          code: "npm install @supabase/supabase-js @supabase/ssr",
          language: "bash",
          explanation: "Paket @supabase/ssr adalah pustaka generasi terbaru yang menggantikan @supabase/auth-helpers-nextjs dan mendukung penuh async cookies di Next.js 16."
        },
        {
          stepNumber: 2,
          instruction: "Konfigurasi Utilitas Klien Server di src/utils/supabase/server.ts",
          code: `import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createClient() {
  const cookieStore = await cookies()
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  // 🛡️ Mendukung Publishable Key (Quickstart Baru) & Legacy Anon Key
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          )
        } catch {
          // Dipanggil dari Server Component (aman diabaikan)
        }
      },
    },
  })
}`,
          language: "typescript",
          explanation: "Perhatikan baris 'const cookieStore = await cookies()' (Next.js 16) serta baris fallback supabaseKey yang mendukung format Publishable Key baru maupun Anon Key lama dari .env.local."
        },
        {
          stepNumber: 3,
          instruction: "Konfigurasi Utilitas Klien Browser di src/utils/supabase/client.ts",
          code: `import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  // 🛡️ Mendukung Publishable Key (Quickstart Baru) & Legacy Anon Key
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

  return createBrowserClient(supabaseUrl, supabaseKey)
}`,
          language: "typescript",
          explanation: "Fungsi ini digunakan di Client Component ('use client'). Pola fallback menjamin koneksi berhasil baik menggunakan token Publishable Key (sb_publishable_...) maupun Anon Key (JWT eyJ...)."
        },
        {
          stepNumber: 4,
          instruction: "Eksekusi Script SQL Skema 3 Tabel di Supabase SQL Editor",
          code: `-- Buka Dashboard Supabase -> SQL Editor -> Tempel Script Ini:
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  budget NUMERIC(12,2) DEFAULT 0 CHECK (budget >= 0),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'done')),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Buat B-Tree Index untuk performa query cepat:
CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_tasks_project_id ON tasks(project_id);`,
          language: "sql",
          explanation: "Script SQL ini membangun fondasi 3 tabel relasional Proyek Akhir lengkap dengan UUID v4, relasi cascading, check constraints, dan B-Tree index tanpa ketergantungan pada auth.users (autentikasi dibahas di Minggu 5)."
        },
        {
          stepNumber: 5,
          instruction: "Eksekusi Seed Data Contoh & Verifikasi Relasi Multi-Tabel di Supabase SQL Editor",
          code: `-- ====================================================================
-- SEED DATA CONTOH (Jalankan di Supabase SQL Editor setelah DDL dibuat)
-- Murni mengisi 3 tabel aplikasi tanpa perlu login atau tabel auth.users
-- ====================================================================

-- 1. Isi Profil Pengguna Contoh (profiles)
-- (Menggunakan UUID deterministik agar tabel projects di bawah dapat berelasi dengan pasti)
INSERT INTO profiles (id, full_name, avatar_url)
VALUES (
  'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  'Raden Wijaya (Lead Cloud Architect)',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
)
ON CONFLICT (id) DO UPDATE
SET full_name = EXCLUDED.full_name, avatar_url = EXCLUDED.avatar_url;

-- 2. Isi Data Proyek Relasional (projects)
INSERT INTO projects (id, user_id, title, description, budget)
VALUES
  (
    'b1111111-1111-4000-a000-000000000001',
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    'Arsitektur Platform E-Commerce Serverless',
    'Pembangunan microservices backend Next.js 16 dan Supabase PostgreSQL untuk toko online modern.',
    25000000
  ),
  (
    'b2222222-2222-4000-a000-000000000002',
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    'Sistem Manajemen Inventaris & AI Media CDN',
    'Integrasi media asset pipeline dengan Cloudinary AI transformations dan optimasi edge caching.',
    18500000
  ),
  (
    'b3333333-3333-4000-a000-000000000003',
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    'Aplikasi Mobile Realtime Telemetri IoT',
    'Streaming sensor suhu dan kelembaban dengan Supabase Realtime Channels dan Webhooks.',
    12000000
  )
ON CONFLICT (id) DO NOTHING;

-- 3. Isi Data Tugas Terkait (tasks) dengan Status Bervariasi
INSERT INTO tasks (project_id, title, status)
VALUES
  ('b1111111-1111-4000-a000-000000000001', 'Desain Skema ERD Relasional 3 Tabel', 'done'),
  ('b1111111-1111-4000-a000-000000000001', 'Konfigurasi Supabase SSR & Async Cookies Next.js 16', 'in_progress'),
  ('b1111111-1111-4000-a000-000000000001', 'Audit Keamanan Row Level Security (RLS)', 'todo'),
  ('b2222222-2222-4000-a000-000000000002', 'Setup Akun Cloudinary & Upload Preset Serverless', 'done'),
  ('b2222222-2222-4000-a000-000000000002', 'Uji Transformasi Gambar Otomatis (f_auto, q_auto)', 'in_progress'),
  ('b3333333-3333-4000-a000-000000000003', 'Setup WebSocket Realtime Listener di Klien Browser', 'todo');

-- 4. Query Verifikasi: Pastikan Relasi JOIN 1:N Berhasil Ditampilkan
SELECT 
  p.title AS nama_proyek,
  pr.full_name AS pemilik,
  COUNT(t.id) AS jumlah_tugas,
  p.budget AS anggaran
FROM projects p
JOIN profiles pr ON pr.id = p.user_id
LEFT JOIN tasks t ON t.project_id = p.id
GROUP BY p.id, p.title, pr.full_name, p.budget;`,
          language: "sql",
          explanation: "Query seed ini murni mengisi 3 tabel aplikasi (profiles, projects, tasks) tanpa perlu menyentuh tabel internal auth.users (materi autentikasi dipelajari di Minggu 5). Data ini langsung bisa dibaca dan ditampilkan secara publik di Next.js Server Component tanpa perlu login!"
        },
        {
          stepNumber: 6,
          instruction: "Generasi Kontrak Tipe TypeScript & Verifikasi Koneksi RSC (src/types/database.types.ts)",
          code: `# 1. Jalankan Typegen via Supabase CLI di terminal:
npx supabase gen types typescript --project-id <your-project-id> > src/types/database.types.ts

# 2. Verifikasi pemanggilan di Server Component (src/app/page.tsx):
import { createClient } from "@/utils/supabase/server";
import { Database } from "@/types/database.types";

export default async function HomePage() {
  const supabase = await createClient();
  const { data: projects, error } = await supabase
    .from("projects")
    .select("id, title, description, budget, tasks(id, title, status)");

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-xl font-bold">Daftar Proyek Serverless ({projects?.length ?? 0})</h1>
      {projects?.map((proj) => (
        <div key={proj.id} className="p-4 border rounded-xl">
          <h2 className="font-semibold text-lg">{proj.title}</h2>
          <p className="text-sm text-gray-500">{proj.description}</p>
          <p className="text-xs font-mono text-emerald-600">Anggaran: Rp {Number(proj.budget).toLocaleString("id-ID")}</p>
          <p className="text-xs text-gray-400 mt-2">Jumlah Tugas: {proj.tasks?.length ?? 0} Item</p>
        </div>
      ))}
    </div>
  );
}`,
          language: "tsx",
          explanation: "Karena data seed telah dimasukkan pada Langkah 5, Server Component sekarang langsung menampilkan 3 proyek beserta relasi tugasnya secara nyata (bukan 0 proyek kosong)!"
        }
      ],
      aiPromptTemplate: {
        role: "Senior Database Architect & Supabase Specialist",
        prompt: `Bertindaklah sebagai Senior Database Architect & Supabase Specialist.

Saya sedang menginisiasi repositori Proyek Akhir perkuliahan "The Serverless Odyssey" menggunakan Next.js 16 App Router, Tailwind CSS v4, dan Supabase PostgreSQL. Desain antarmuka landing page harus memiliki estetika premium (modern typography, subtle gradients, border semantik, dan status badge interaktif).

Instruksi Pengerjaan:
1. Periksa ketersediaan dependensi '@supabase/supabase-js' dan '@supabase/ssr'. Jika belum terpasang, eksekusi CLI terminal berikut secara otomatis:
   npm install @supabase/supabase-js @supabase/ssr

2. Rakitlah arsitektur 5 berkas modular terintegrasi yang saling terhubung:
   - Berkas 1: 'src/utils/supabase/server.ts' (Server Client)
     Gunakan 'createServerClient' dari '@supabase/ssr' dengan implementasi async cookies Next.js 16 ('const cookieStore = await cookies()') yang membaca 'getAll()' dan menyetel 'setAll()' dalam blok try/catch. Wajib mendukung dual-key fallback ('process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!').
   - Berkas 2: 'src/utils/supabase/client.ts' (Browser Client 'use client')
     Gunakan 'createBrowserClient' dari '@supabase/ssr' membaca NEXT_PUBLIC_SUPABASE_URL dan dual-key fallback ('process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!').
   - Berkas 3: 'supabase/migrations/01_initial_schema.sql' (DDL PostgreSQL & Seed Data Contoh)
     Rancang skema relasional 3 tabel: 'profiles' (UUID v4 mandiri 'gen_random_uuid()', akan disambungkan ke auth.users pada Minggu 5), 'projects' (FK profiles), dan 'tasks' (FK projects). Seluruh tabel wajib menggunakan UUID v4 ('gen_random_uuid()'), foreign key 'ON DELETE CASCADE', CHECK constraints untuk validasi logika (misal budget >= 0 dan enum status: todo/in_progress/done), B-Tree indexes pada foreign key, serta trigger fungsi PL/pgSQL otomatis untuk kolom 'updated_at'.
     Wajib sertakan pula query INSERT seed data contoh yang realistis (1 profil pengembang, 3 proyek serverless lengkap dengan deskripsi & budget, serta 6 tasks berelasi dengan klausa ON CONFLICT DO NOTHING) tanpa menyentuh tabel internal auth.users agar database langsung terisi data hidup untuk verifikasi cepat tanpa login!
   - Berkas 4: 'src/types/database.types.ts' (TypeScript Definitions)
     Definisikan interface tipe data 'Database' lengkap (Tables, Row, Insert, Update, Enums) yang merefleksikan 100% skema 3 tabel di atas tanpa tipe 'any'.
   - Berkas 5: 'src/app/page.tsx' (Root Landing Page - Root Navigation Rule)
     Perbarui halaman utama (/) dengan tampilan Hero modern: badge status koneksi Supabase terverifikasi, arsitektur skema 3 tabel, kartu metrik proyek, daftar proyek real-time dari database hasil seed data, dan tombol Call-to-Action (CTA) "Buka Dashboard Tugas" yang menghubungkan navigasi langsung ke rute "/tasks".

Batasan Teknis Wajib:
- DILARANG menggunakan paket deprecated '@supabase/auth-helpers-nextjs'.
- Wajib menggunakan async cookies 'await cookies()' sesuai standar Next.js 16.
- Dilarang mengimpor 'server.ts' di Client Component.
- Seluruh input dan query wajib type-safe 100% menggunakan tipe dari 'database.types.ts' (0 tipe 'any').
- Desain antarmuka landing page wajib PREMIUM: gunakan token semantik Tailwind (bg-card, text-card-foreground, border-border) yang adaptif terhadap Dark Mode dan Light Mode.
- Kode yang dihasilkan harus utuh, fungsional, dan siap jalan tanpa placeholder komentar singkatan.`,
        tip: "Formula prompt All-in-One ini otomatis menginstal SDK Supabase via CLI jika belum ada, lalu merakit 5 berkas arsitektur database Supabase SSR lengkap dengan DDL dan seed data contoh realistis yang 100% menuntaskan Definition of Done Misi Minggu 4.",
        outcome: {
          hasUiImpact: true,
          summary: "Memasang SDK Supabase SSR, membangun utilitas server/browser async cookies, skema DDL 3 tabel + seed data, tipe TypeScript Database, dan Landing Page '/' yang memuat data live.",
          deliverables: [
            {
              item: "src/utils/supabase/server.ts & client.ts",
              description: "Koneksi Supabase SSR Next.js 16 dengan await cookies() di server serta createBrowserClient dengan fallback publishable/anon key."
            },
            {
              item: "supabase/migrations/01_initial_schema.sql",
              description: "DDL 3 tabel relasional (profiles, projects, tasks) + B-Tree index + trigger updated_at + seed data (1 profil, 3 proyek, 6 tugas)."
            },
            {
              item: "src/types/database.types.ts",
              description: "Definisi tipe TypeScript Database (Tables, Row, Insert, Update, Enums) bebas any."
            },
            {
              item: "src/app/page.tsx",
              description: "Landing Page root '/' dengan badge status koneksi Supabase, daftar 3 proyek dari seed data, dan CTA menuju '/tasks'."
            }
          ],
          whereToSee: "Setelah mengeksekusi 01_initial_schema.sql di Supabase Dashboard ➔ SQL Editor, buka Landing Page utama http://localhost:3000/.",
          uiDescription: "Halaman utama '/' menampilkan badge status koneksi database terverifikasi, metrik proyek, serta daftar proyek hidup yang langsung di-fetch Server Component dari PostgreSQL Supabase."
        }
      },
      warningZone: {
        title: "Zona Bahaya: Menghapus Tabel Tanpa Backup di Supabase!",
        desc: "Perintah DROP TABLE CASCADE akan menghapus seluruh data dan tabel yang berelasi secara permanen. Selalu lakukan perancangan skema secara hati-hati di SQL Editor sebelum memasukkan data nyata."
      }
    },
    mission: {
      taskTitle: "Misi Minggu 4: Inisiasi Repositori Final & Migrasi Database Relasional",
      taskDesc: "Inisiasi repositori resmi Proyek Akhir Anda, amankan kredensial Supabase di .env.local, dan jalankan migrasi 3 tabel relasional beserta seed data contoh di Supabase SQL Editor.",
      definitionOfDone: [
        "Kredensial Supabase (NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY / ANON_KEY) terkonfigurasi di .env.local",
        "Paket resmi @supabase/supabase-js dan @supabase/ssr terpasang tanpa dependensi usang auth-helpers",
        "Utilitas Supabase SSR (server.ts dengan await cookies() Next.js 16 dan client.ts) aktif di src/utils/supabase/",
        "Skema DDL 3 tabel (profiles, projects, tasks) berhasil dimigrasikan ke Supabase dengan UUID, FK Cascading, dan B-Tree index",
        "Seed data contoh (1 profil, 3 projects, 6 tasks) sukses dieksekusi di database dan berhasil ditampilkan di Next.js Server Components tanpa login",
        "Berkas kontrak tipe src/types/database.types.ts siap pakai dan halaman landing root / memiliki kartu navigasi arsitektur database"
      ],
      gitBranchTask: "git checkout -b feature/supabase-database-schema"
    },
    quiz: {
      totalQuestions: 7,
      passingScore: 80,
      questions: [
        {
          id: 1,
          question: "Jelaskan mengapa sistem cloud terdistribusi dan aplikasi modern seperti 'The Serverless Odyssey' lebih memilih UUID v4 (gen_random_uuid()) sebagai Primary Key daripada serial integer (SERIAL 1, 2, 3...)! Sebutkan minimal 2 implikasi keamanannya!",
          rubric: "Mahasiswa harus menjelaskan mitigasi serangan ID enumeration (mencegah perayapan ID berurutan), pencegahan tabrakan ID (zero collision) di arsitektur multi-node/edge, dan perlindungan kerahasiaan metrik volume bisnis.",
          keyConcepts: ["UUID v4", "anti-enumeration attack", "zero collision terdistribusi", "gen_random_uuid()", "business metrics privacy"],
          weight: 15,
          socraticHint: "Apa yang terjadi jika peretas melihat URL /api/orders/100? Apakah peretas bisa menebak bahwa order nomor 99 dan 101 ada? Bagaimana UUID mencegah tebakan tersebut?"
        },
        {
          id: 2,
          question: "Dalam perancangan relasi 1:N (One-to-Many) antara tabel projects dan tasks, jelaskan perbedaan mendasar perilaku sistem jika Anda menggunakan ON DELETE CASCADE dibandingkan ON DELETE RESTRICT saat entitas induk (project) dihapus!",
          rubric: "Mahasiswa harus menjelaskan bahwa ON DELETE CASCADE otomatis menghapus data anak (child tasks) untuk mencegah data yatim (orphan records), sedangkan RESTRICT memblokir penghapusan entitas induk jika masih ada relasi aktif demi mencegah kehilangan data tidak sengaja.",
          keyConcepts: ["ON DELETE CASCADE", "ON DELETE RESTRICT", "referential integrity", "orphan data prevention", "foreign key constraint"],
          weight: 15,
          socraticHint: "Jika seorang manajer menghapus sebuah proyek, apa yang terjadi pada 50 tugas di dalamnya jika tidak ada aturan CASCADE? Kapan kita justru ingin database menolak penghapusan proyek?"
        },
        {
          id: 3,
          question: "Mengapa relasi Many-to-Many (M:N) antara tasks dan tags tidak boleh disimpan sebagai kolom array/string di tabel tasks? Jelaskan peran junction table dan alasan penggunaan Composite Primary Key PRIMARY KEY (task_id, tag_id)!",
          rubric: "Mahasiswa harus menjelaskan pelanggaran 1NF pada kolom array, peran junction table memecah relasi M:N menjadi dua relasi 1:N yang ternormalisasi, dan peran Composite PK menjamin tidak ada duplikasi tag ganda pada satu task di level storage engine.",
          keyConcepts: ["relasi M:N", "junction table", "composite primary key", "1NF normalisasi", "anti-duplikasi tag"],
          weight: 15,
          socraticHint: "Bagaimana Anda mencegah seorang pengguna menambahkan label 'Bug' dua kali pada tugas yang sama langsung dari level integritas database tanpa mengandalkan validasi if-else di backend?"
        },
        {
          id: 4,
          question: "Jika aplikasi Anda sudah memvalidasi input formulir menggunakan Zod di Server Action, mengapa Anda tetap wajib mendefinisikan constraint CHECK (seperti CHECK (priority IN ('low', 'medium', 'high'))) di level skema PostgreSQL?",
          rubric: "Mahasiswa harus menjelaskan prinsip 'Defense in Depth': Zod memvalidasi input aplikasi web, sedangkan constraint CHECK di database menjamin integritas data absolut dari sumber manapun (Direct SQL, script migrasi, background worker, API service lain).",
          keyConcepts: ["defense in depth", "CHECK constraint", "integritas data absolut", "multi-client consistency", "storage engine enforcement"],
          weight: 15,
          socraticHint: "Bayangkan rekan tim Anda memasukkan data langsung lewat Supabase SQL Editor atau DBeaver tanpa melalui form Next.js. Apa yang menjamin kolom priority tidak terisi nilai sembarangan seperti 'urgent_banget'?"
        },
        {
          id: 5,
          question: "Secara default, PostgreSQL tidak otomatis membuat index pada kolom Foreign Key (misal: tasks.project_id). Jelaskan dampak ketiadaan index ini terhadap performa query saat tabel memiliki ratusan ribu baris, dan bagaimana B-Tree Index mengubah kompleksitas pencariannya!",
          rubric: "Mahasiswa harus menjelaskan bahwa ketiadaan index memaksa Sequential Scan O(N) yang membaca seluruh disk block. B-Tree Index memangkas kompleksitas menjadi O(log N), mempercepat operasi JOIN dan klausul WHERE secara drastis.",
          keyConcepts: ["B-Tree index", "sequential scan O(N)", "O(log N)", "foreign key index", "optimasi JOIN"],
          weight: 15,
          socraticHint: "Berapa banyak operasi baca yang dibutuhkan database untuk mencari task milik proyek tertentu dalam tabel 1 juta baris jika harus membaca satu per satu (Sequential) dibanding struktur pohon seimbang (B-Tree)?"
        },
        {
          id: 6,
          question: "Mengapa otomatisasi kolom updated_at lebih baik ditangani menggunakan PostgreSQL Trigger dan Stored Procedure daripada mengandalkan kode backend JavaScript (new Date().toISOString()) pada setiap operasi UPDATE?",
          rubric: "Mahasiswa harus menjelaskan konsistensi waktu tunggal (single source of truth dari database clock), eliminasi human error lupa memperbarui timestamp di backend, dan penegakan audit trail universal untuk semua jalur mutasi data.",
          keyConcepts: ["PostgreSQL triggers", "stored procedure", "clock skew consistency", "single source of truth", "audit trail otomatis"],
          weight: 10,
          socraticHint: "Apa yang terjadi jika ada 5 developer berbeda membuat fungsi update data, dan salah satu developer lupa menuliskan baris pembaruan waktu di kodenya?"
        },
        {
          id: 7,
          question: "Mengapa Next.js 16 mewajibkan await cookies() saat menginisialisasi Supabase Server Client di src/utils/supabase/server.ts, dan bagaimana arsitektur @supabase/ssr mengelola token sesi JWT secara aman di lingkungan Server Component vs Server Action?",
          rubric: "Mahasiswa harus menjelaskan perubahan async cookies pada Next.js 16 untuk streaming/concurrent rendering, serta pemisahan hak akses: Server Component bersifat read-only untuk membaca token httpOnly, sedangkan Server Action/Middleware memiliki hak modifikasi cookie untuk refresh token, melindungi JWT dari pencurian via XSS.",
          keyConcepts: ["Next.js 16 await cookies()", "@supabase/ssr", "httpOnly cookies", "Server Component vs Server Action", "anti-XSS JWT"],
          weight: 15,
          socraticHint: "Mengapa menyimpan token JWT login di localStorage browser dianggap berbahaya terhadap serangan XSS? Mengapa Server Component di App Router hanya boleh membaca (get) cookie dan tidak boleh mengubah (set) cookie?"
        }
      ]
    }
  },
  {
    id: 5,
    worldId: "world-1",
    worldTitle: "Dunia 1: Fondasi & Backend Serverless",
    weekNumber: 5,
    title: "Autentikasi & Otorisasi Pengguna: Multi-Provider Unified Portal & Next.js 16 Proxy",
    subtitle: "Spektrum 5 model autentikasi, implementasi Unified Auth Portal (GitHub OAuth 1-Click, Email/Password, Magic Link), Next.js 16 Proxy (Evolusi Middleware), dan PostgreSQL Trigger sync.",
    cpmk: "Mahasiswa mampu menganalisis 5 model autentikasi industri (ID Institusi, Email/Password, Social OAuth, Passwordless, Enterprise SSO), merancang Unified Auth Portal multi-provider, memproteksi rute privat via Next.js 16 Proxy (src/proxy.ts), serta mengotomasi sinkronisasi profil pengguna menggunakan PostgreSQL Triggers.",
    cpmkPoints: [
      {
        code: "CPMK 5.1",
        badge: "Analisis & Taksonomi",
        title: "Analisis Spektrum 5 Model Autentikasi Industri",
        desc: "Menganalisis karakteristik arsitektur, matriks use-case, dan trade-off keamanan dari 5 model: `ID Institusi (NIM/NIDN)`, `Email & Password`, `Social OAuth 2.0 (GitHub)`, `Passwordless (Magic Link)`, dan `Enterprise SSO`.",
        keywords: ["5 Model Autentikasi", "Decision Matrix", "Social OAuth 2.0", "Passwordless", "Trade-off Keamanan"]
      },
      {
        code: "CPMK 5.2",
        badge: "Arsitektur UI/UX",
        title: "Perancangan Unified Auth Portal Multi-Provider",
        desc: "Merancang dan mengimplementasikan antarmuka login terpadu satu pintu (Unified Portal) yang memadukan tombol `1-Click GitHub OAuth` di tingkat atas dengan tab kredensial `Email/Password` dan `Magic Link OTP` di tingkat bawah.",
        keywords: ["Unified Auth Portal", "1-Click GitHub OAuth", "Multi-Provider UI", "Magic Link OTP"]
      },
      {
        code: "CPMK 5.3",
        badge: "Batas Jaringan & Proxy",
        title: "Proteksi Rute Privat & Refresh Sesi via Next.js 16 Proxy",
        desc: "Mengamankan rute privat `/dashboard` menggunakan konvensi resmi `Next.js 16 Proxy` (`src/proxy.ts` yang menggantikan `middleware.ts`), menegakkan verifikasi resmi `getUser()` untuk menangkal stale session, serta menyinkronkan `Dual-Cookie`.",
        keywords: ["Next.js 16 Proxy", "src/proxy.ts", "getUser()", "Dual-Cookie Sync", "Route Protection"]
      },
      {
        code: "CPMK 5.4",
        badge: "Integritas Database",
        title: "Otomasi Sinkronisasi Profil Pengguna via PostgreSQL Triggers",
        desc: "Menegakkan pemisahan skema terisolasi antara `auth.users` (kredensial privat) dan `public.profiles` (data domain aplikasi) secara atomik menggunakan `PostgreSQL Triggers` dan fungsi `PL/pgSQL`.",
        keywords: ["PostgreSQL Triggers", "PL/pgSQL", "auth.users vs public.profiles", "Atomic Sync"]
      }
    ],
    duration: "150 Menit Lab + 180 Menit Mandiri",
    xp: 350,
    concepts: {
      summary: "Sistem autentikasi modern serverless mengombinasikan multi-provider Supabase Auth (GitHub OAuth 2.0, Email & Password, serta Passwordless Magic Link) dengan token sesi Stateless JWT RFC 7519. Proteksi rute ditegakkan di batas jaringan aplikasi melalui Next.js 16 Proxy (src/proxy.ts) yang me-refresh token secara transparan via updateSession() serta mengisolasi profil pengguna di tabel PostgreSQL dengan trigger otomatis on_auth_user_created.",
      points: [
        { title: "Spektrum Model Autentikasi & Decision Framework", desc: "Menganalisis 5 model autentikasi industri (ID Institusi NIM/NIP, Email & Password, Social OAuth, Passwordless, Enterprise SSO) beserta matriks use-case dan profil risikonya." },
        { title: "Stateless JWT & GitHub OAuth 2.0 Code Flow", desc: "Verifikasi identitas pengguna menggunakan token kriptografis HMAC-SHA256 tanpa lookup database berulang, serta alur pertukaran kode otorisasi 6 langkah GitHub." },
        { title: "Next.js 16 Proxy & Dual-Cookie Session Sync", desc: "Intersepsi rute pada layer Proxy (src/proxy.ts) menggunakan getUser() resmi untuk menangkal token basi, menyinkronkan request.cookies dan response.cookies secara simultan." },
        { title: "Pemisahan Skema auth.users vs public.profiles", desc: "Isolasi kredensial internal Supabase dengan data domain aplikasi, disinkronkan secara atomik via PostgreSQL BEFORE/AFTER INSERT Triggers." }
      ],
      diagramNote: "Browser (Unified Auth Portal) ➔ Route Handler (/auth/callback) ➔ Supabase Auth (Exchange Code to JWT) ➔ Next.js 16 Proxy (getUser() Refresher) ➔ PostgreSQL Trigger (public.profiles Sync)",
      deepDiveSections: [
        {
          title: "1. Spektrum Model Autentikasi Modern & Arsitektur Supabase Auth Engine",
          badge: "Pilar 1: Fondasi Autentikasi & Spektrum Model",
          content: "Autentikasi adalah pembuktian 'Siapa Anda', sedangkan Otorisasi adalah 'Apa yang boleh Anda akses'. Pada arsitektur Serverless yang scale-to-zero, pemilihan model autentikasi harus mempertimbangkan kenyamanan pengguna, liabilitas hukum keamanan data, dan karakteristik infrastruktur cloud.",
          subpoints: [
            {
              label: "Dekonstruksi 5 Model Autentikasi Industri & Use Case Nyata",
              text: "1. Model ID Internal Institusi (NIM, NIDN, NIP, NIK): Beroperasi pada jaringan tertutup (*Gated/Closed System* — sistem terproteksi di mana pendaftaran akun ditutup untuk umum dan hanya diterbitkan secara terpusat oleh administrator kampus/organisasi). Keunggulannya adalah *Zero Third-Party Dependency* (bebas 100% dari ketergantungan API atau uptime vendor eksternal) dan verifikasi identitas fisik terjamin. Menggunakan pengacakan *Bcrypt 10 salt rounds* ($2^{10} = 1024$ iterasi hashing komputasi lambat) untuk menangkal serangan pencocokan kata sandi.\n\n" +
                    "2. Model Email & Password Konvensional: Standar universal aplikasi B2C publik dan e-commerce. Membawa *Password Liability* (beban tanggung jawab hukum, finansial, dan reputasi yang dipikul pengembang aplikasi jika database pengguna bocor). Sangat rentan terhadap *Credential Stuffing* (serangan otomatis peretas yang menguji jutaan kombinasi email & password hasil kebocoran situs lain) dan *Rainbow Table Attack* (pencocokan hash terhadap tabel kamus pra-kalkulasi) akibat kebiasaan pengguna mendaur ulang satu sandi untuk banyak akun.\n\n" +
                    "3. Model Social Login / Federated Identity (OAuth 2.0 - GitHub, Google, Apple): Pendelegasian pembuktian identitas ke penyedia pihak ketiga terpercaya tanpa aplikasi pernah mengetahui kata sandi pengguna. Menghadirkan *Zero Friction* (pengalaman pendaftaran 1-klik tanpa mengisi formulir bertele-tele, menaikkan tingkat konversi pengguna baru hingga 40-50%) dan *Zero Password Liability* (bebas 100% dari risiko kebocoran kata sandi karena server aplikasi sama sekali tidak menyimpan string kata sandi).\n\n" +
                    "4. Model Passwordless (Magic Link Email & OTP WhatsApp/SMS): Metode masuk tanpa kata sandi menggunakan *Time-Based Single-Use Token* (token kriptografis unik satu kali pakai berbatas waktu 10-15 menit). Mengeliminasi fenomena *Password Fatigue* (kelelahan kognitif dan frustrasi mental pengguna akibat keharusan menghafal puluhan kata sandi rumit di internet), namun memiliki trade-off latensi antrean pengiriman email SMTP dan biaya SMS/WhatsApp API per pesan.\n\n" +
                    "5. Model Enterprise Single Sign-On (SSO / SAML 2.0 / OIDC): Standar korporasi B2B (Okta, Microsoft Entra ID) di mana satu kredensial akun kantor digunakan untuk mengakses puluhan aplikasi kerja sekaligus. Memungkinkan *Instant Access Revocation / Centralized De-provisioning* (kemampuan administrator IT untuk mencabut hak akses seluruh aplikasi karyawan yang keluar dalam 1 klik di direktori pusat tanpa harus membuka aplikasi satu per satu).",
              code: `// Spektrum Perbandingan Implementasi di Supabase Auth SDK:
// 1. Social OAuth (GitHub 1-Click)
await supabase.auth.signInWithOAuth({ provider: 'github' });

// 2. Email & Password Tradisional
await supabase.auth.signInWithPassword({ email, password });

// 3. Passwordless Magic Link (OTP Token)
await supabase.auth.signInWithOtp({ email });`,
              language: "typescript",
              caption: "Panggilan SDK Supabase untuk 3 Model Autentikasi Utama"
            },
            {
              label: "Stateful Session vs Stateless JWT (JSON Web Tokens RFC 7519)",
              text: "1. Keterbatasan Stateful Session di Arsitektur Serverless: *Stateful Session* adalah model autentikasi tradisional di mana server menyimpan status sesi aktif di memori RAM atau basis data pusat (misal Redis), dan peramban hanya menyimpan Session ID di cookie. Pada arsitektur Serverless yang memiliki sifat *Scale-to-Zero* (kontainer mati saat tidak ada request dan menyala instan saat request baru tiba) dan *No Shared In-Memory State* (tidak ada memori RAM bersama antar-kontainer yang hidup-mati), stateful session memicu *Connection Exhaustion* (kehabisan batas koneksi database akibat ribuan fungsi serverless membuka koneksi mandiri secara bersamaan) serta latensi tinggi saat *Cold Starts*.\n\n" +
                    "2. Dekonstruksi Kriptografis Stateless JWT (RFC 7519): *Stateless JWT* adalah format token string kompak mandiri (*self-contained*) dengan struktur tiga bagian: `Header.Payload.Signature`. Serverless Function memverifikasi keaslian identitas secara instan tanpa perlu kueri database berulang, cukup dengan memvalidasi tanda tangan kriptografis (*Tamper-Proof HMAC-SHA256 Signature*) menggunakan kunci rahasia `JWT_SECRET`. Jika seorang penyerang memanipulasi klaim Payload (misalnya mengubah `role: student` menjadi `role: admin`), kalkulasi signature otomatis tidak cocok dan token ditolak seketika.\n\n" +
                    "3. Masa Aktif Pendek & Refresh Token Rotation: Untuk meminimalkan risiko jika token dicuri, *Access Token* memiliki masa aktif singkat (misal 3600 detik / 1 jam). Pembaruan sesi dilakukan melalui *Refresh Token Rotation* (mekanisme keamanan di mana Refresh Token lama langsung hangus seketika begitu ditukarkan untuk memperoleh pasangan token baru), menjamin token curian tidak dapat digunakan berulang kali (*replay attack prevention*).",
              code: `// Anatomi JSON Web Token (Base64URL Decoded):
// 1. HEADER (Algoritma & Tipe)
{ "alg": "HS256", "typ": "JWT" }

// 2. PAYLOAD (Klaim Identitas Pengguna - auth.uid())
{
  "sub": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "email": "mahasiswa@kampus.ac.id",
  "role": "authenticated",
  "exp": 1716986000
}

// 3. SIGNATURE (Integritas Kriptografis Anti-Manipulasi)
// HMACSHA256(base64(header) + "." + base64(payload), JWT_SECRET)`,
              language: "typescript",
              caption: "Anatomi Tiga Bagian Kriptografis JSON Web Token (JWT)"
            },
            {
              label: "Matriks Keputusan Arsitektur Autentikasi (Architecture Decision Framework)",
              text: "1. Architecture Decision Framework (Kerangka Keputusan Arsitektur): Pendekatan sistematis untuk memilih metode autentikasi berdasarkan evaluasi tiga dimensi: *Trust Domain* (apakah pengguna dari lingkungan internal terpercaya atau publik umum), *Threat Model* (vektor ancaman dan nilai aset data yang dilindungi), serta *User Friction* (kemudahan pendaftaran pengguna). Memilih metode yang salah memicu *User Drop-Off Rate* tinggi (calon pengguna membatalkan pendaftaran karena proses pengisian formulir yang lambat dan rumit).\n\n" +
                    "2. Pendekatan Hibrida (Unified Auth Hub): Standar industri terbaik yang memadukan beberapa model autentikasi dalam satu antarmuka terpadu—menempatkan tombol Social OAuth di posisi teratas untuk efisiensi *Zero Friction*, didampingi pilihan tab Email/Password konvensional dan Magic Link untuk pengguna yang memerlukan privasi atau fleksibilitas tanpa akun pihak ketiga.\n\n" +
                    "3. Normalisasi Identitas Terpusat: Seluruh variasi metode login pada antarmuka dinormalisasi oleh Supabase GoTrue Auth Engine menjadi satu representasi entitas pengguna tunggal (`UUID v4` di `auth.users`), menjamin konsistensi integrasi ke seluruh tabel domain aplikasi.",
              code: `// Matriks Evaluasi Arsitektur Autentikasi:
// • Developer SaaS (Vercel/Railway) ➔ GitHub OAuth (Wajib) + Email
// • Mass Consumer Web (Canva/Spotify) ➔ Google OAuth + Email/Password
// • Mobile FinTech (GoPay/OVO)        ➔ Phone OTP + Biometrik
// • Academic / LMS Internal           ➔ NIM / NIDN (Closed System)
// • Corporate Enterprise (B2B SaaS)   ➔ SAML SSO / Okta`,
              language: "typescript",
              caption: "Panduan Keputusan Arsitektur Autentikasi Berdasarkan Domain"
            }
          ],
          comparisonTable: {
            headers: ["Model Autentikasi", "Target Domain Utama", "Tingkat Friksi User", "Liabilitas Password", "Rekomendasi Terbaik"],
            rows: [
              ["ID Institusi (NIM/NIDN)", "SIAKAD Kampus & Internal RS", "Rendah (Sudah terdaftar)", "Dikelola admin internal", "Sistem tertutup / evaluasi nilai"],
              ["Email & Password", "E-Commerce publik & forum B2C", "Sedang (Isi form & ingat sandi)", "Tinggi (Rawan kebocoran hash)", "Situs publik umum"],
              ["Social OAuth 2.0 (GitHub)", "Developer tools & SaaS modern", "Sangat Rendah (1-Klik)", "NOL (Dikelola GitHub/Google)", "Aplikasi portofolio & tech stack"],
              ["Passwordless (Magic Link)", "Notion, Substack, Slack", "Rendah (Tanpa password)", "NOL (Token acak sekali pakai)", "Aplikasi pembacaan & konten"],
              ["Enterprise SSO (SAML/OIDC)", "Korporasi multinasional & B2B", "Sangat Rendah (SSO Kantor)", "NOL (Dikelola Okta/Azure AD)", "Aplikasi enterprise skala besar"]
            ]
          },
          callout: {
            type: "tip",
            title: "💡 Prinsip Desain Industri: Terapkan Pola Unified Auth Portal",
            text: "Jangan memaksa pengguna hanya memiliki 1 cara masuk. Sediakan tombol Social OAuth (GitHub) di bagian atas untuk 1-klik instan, disertai pilihan tab Email/Password dan Magic Link di bawahnya untuk fleksibilitas maksimal."
          }
        },
        {
          title: "2. Protokol OAuth 2.0 Authorization Code Flow & Passwordless",
          badge: "Pilar 2: Protokol Delegasi Identitas",
          content: "OAuth 2.0 adalah protokol standar industri untuk otorisasi yang memungkinkan aplikasi mengakses identitas pengguna di penyedia pihak ketiga tanpa pernah meminta atau menyimpan kata sandi pengguna.",
          subpoints: [
            {
              label: "Alur Kerja 6 Langkah GitHub OAuth 2.0 Authorization Code Flow",
              text: "1. Langkah 1 — Inisiasi Login & Permintaan Scopes di Browser: Pengguna mengklik tombol 'Masuk dengan GitHub'. Next.js Client Component memanggil `supabase.auth.signInWithOAuth({ provider: 'github' })`. Browser dialihkan ke endpoint otorisasi GitHub membawa parameter `client_id`, `redirect_uri` (`/auth/callback`), dan batasan izin minimal (*OAuth Scopes*, misal `read:user` dan `user:email` sesuai prinsip *least privilege* tanpa meminta akses repositori privat).\n\n" +
                    "2. Langkah 2 — Pengesahan Identitas & Persetujuan Pengguna di GitHub: GitHub menampilkan layar persetujuan (*Consent Screen*). Pengguna mengautentikasi akun GitHub mereka dan menekan tombol 'Authorize Application'. Dalam model ini, aplikasi kita sama sekali tidak pernah menyentuh password GitHub pengguna (*Zero Password Liability*).\n\n" +
                    "3. Langkah 3 — Penerbitan Kode Otorisasi Sementara (Authorization Code Grant): GitHub mengalihkan kembali (*HTTP 302 Redirect*) peramban ke URL aplikasi: `/auth/callback?code=gh_auth_code_xyz`. Berbeda dengan model usang *Implicit Flow* yang rawan kebocoran token di riwayat URL (*URL Hash Leakage*), GitHub di sini HANYA mengirimkan kode acak sementara yang berumur sangat pendek (10 menit) dan otomatis hangus setelah dipakai 1 kali (*single-use nonce*).\n\n" +
                    "4. Langkah 4 — Pencegatan Kode di Next.js Route Handler Backend: Serverless Route Handler di `src/app/auth/callback/route.ts` mengekstrak parameter `code` dari URL query string di lingkungan backend server secara terisolasi tanpa terekspos ke sisi klien.\n\n" +
                    "5. Langkah 5 — Pertukaran Rahasia Saluran Privat Server-ke-Server (*Backchannel Communication*): Route Handler backend memanggil `supabase.auth.exchangeCodeForSession(code)`. Supabase Auth Gateway lalu menghubungi server GitHub API secara langsung melalui saluran terenkripsi HTTPS privat (*backchannel*) menggunakan `Client Secret` (kunci rahasia milik aplikasi yang haram berada di browser bundle) untuk menukarkan kode sementara tersebut dengan akses token dan profil pengguna terverifikasi.\n\n" +
                    "6. Langkah 6 — Penerbitan Stateless JWT Sesi & Pengalihan ke Dashboard: Supabase GoTrue Engine memverifikasi respons GitHub, membuat/mencocokkan entitas akun di `auth.users`, menerbitkan pasangan token sesi Stateless JWT (`sb-access-token` dan `sb-refresh-token`), lalu membungkusnya ke dalam cookie HTTP-Only yang aman dari serangan XSS. Route Handler kemudian mengembalikan respons `NextResponse.redirect('/dashboard')` sehingga pengguna resmi masuk ke aplikasi.",
              code: `// Inisiasi Login OAuth GitHub dari Client Component
"use client";

import { createClient } from "@/utils/supabase/client";

export function LoginGithubButton() {
  const handleGithubLogin = async () => {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "github",
      options: {
        // Callback URL yang menangani penukaran kode sementara
        redirectTo: \`\${window.location.origin}/auth/callback\`
      }
    });
  };

  return <button onClick={handleGithubLogin}>Masuk dengan GitHub</button>;
}`,
              language: "typescript",
              caption: "Inisiasi GitHub OAuth Flow via Supabase Browser Client"
            },
            {
              label: "Email Magic Link & Passwordless Authentication",
              text: "1. Passwordless Authentication (Autentikasi Tanpa Sandi): Metode pembuktian identitas tanpa menggunakan kata sandi sama sekali, mengeliminasi 100% risiko serangan *Credential Stuffing* dan bahaya kebocoran hash kata sandi pada basis data aplikasi.\n\n" +
                    "2. Mekanisme Time-Based Single-Use Token (Nonce): Supabase Auth membangkitkan token acak kriptografis sekali pakai (*Number Used Once / Nonce*) dengan masa berlaku 10–15 menit, lalu menyematkannya ke dalam URL tautan unik (*magic link*). Begitu tautan diklik satu kali, token langsung hangus secara permanen di server, mencegah serangan pemutaran ulang (*replay attack*).\n\n" +
                    "3. Verifikasi Jalur Luar (*Out-of-Band Verification*): Mengonfirmasi kepemilikan akun melalui kanal komunikasi sekunder (kotak masuk email pribadi pengguna). Proses ini secara otomatis memvalidasi bahwa email tersebut benar-benar aktif dan dapat diakses oleh pemiliknya tanpa memerlukan alur verifikasi email terpisah yang memakan waktu.",
              code: `// Mengirimkan Tautan Ajaib (Magic Link) via Server Action
import { createClient } from "@/utils/supabase/server";

export async function sendMagicLinkAction(email: string) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: \`\${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback\`
    }
  });

  if (error) return { success: false, message: error.message };
  return { success: true, message: "Tautan login telah dikirim ke email Anda!" };
}`,
              language: "typescript",
              caption: "Pengiriman Passwordless Magic Link via Server Action"
            },
            {
              label: "Unified Auth Portal: Arsitektur Multi-Provider Terintegrasi",
              text: "1. Desain Antarmuka Multi-Provider Terpadu (*Unified Multi-Provider Interface*): Antarmuka masuk tunggal yang memadukan tombol 1-klik GitHub OAuth di posisi teratas (memaksimalkan konversi *Zero Friction*) dan tab switcher di bawahnya yang memungkinkan pengguna berpindah mulus antara formulir Email/Password konvensional dan Magic Link.\n\n" +
                    "2. Normalisasi Mesin GoTrue (@supabase/ssr): Mesin autentikasi Supabase menyatukan seluruh metode masuk yang berbeda ke dalam satu model sesi terpadu berbasis Stateless JWT (`sb-access-token` dan `sb-refresh-token`), sehingga lapisan otorisasi backend dan Proxy memperlakukan sesi pengguna secara identik tanpa perkecualian.\n\n" +
                    "3. Reaktivitas Status & Validasi Zod: Validasi skema input formulir di sisi klien dan server menggunakan pustaka Zod, didukung oleh komponen reaktif Shadcn UI yang menampilkan status loading, animasi spinner, dan umpan balik kesalahan secara real-time.",
              code: `// Struktur Logika Unified Auth Portal (src/components/auth/unified-auth-card.tsx)
<Card className="max-w-md mx-auto p-6 backdrop-blur-md">
  {/* Opsi 1: 1-Click Social Login */}
  <Button onClick={loginWithGithub} className="w-full gap-2">
    <GithubIcon className="w-4 h-4" /> Masuk dengan GitHub
  </Button>
  
  <Separator text="Atau pilih metode kredensial" />
  
  {/* Opsi 2 & 3: Tab Switcher Kredensial */}
  <Tabs defaultValue="password">
    <TabsList className="grid grid-cols-2">
      <TabsTrigger value="password">Email & Password</TabsTrigger>
      <TabsTrigger value="magic-link">Magic Link</TabsTrigger>
    </TabsList>
    <TabsContent value="password"><EmailPasswordForm /></TabsContent>
    <TabsContent value="magic-link"><MagicLinkForm /></TabsContent>
  </Tabs>
</Card>`,
              language: "tsx",
              caption: "Konsep Struktur Komponen Unified Auth Portal"
            }
          ]
        },
        {
          title: "3. Proteksi Rute di Next.js 16: Arsitektur Proxy (Evolusi Resmi Middleware)",
          badge: "Pilar 3: Proteksi Akses & Proxy",
          content: "Pada Next.js 16, konvensi berkas middleware.ts resmi didepresiasi dan berganti nama menjadi proxy.ts. Proxy beroperasi sebagai reverse proxy / network boundary di depan aplikasi sebelum Server Component atau Route Handler dirender, berjalan pada Node.js runtime bawaan untuk memeriksa status sesi dan me-refresh token yang kedaluwarsa.",
          subpoints: [
            {
              label: "Evolusi Next.js 16: Dari middleware.ts ke src/proxy.ts (Network Boundary)",
              text: "1. Depresiasi Resmi middleware.ts ke src/proxy.ts: Di Next.js 16, konvensi berkas `middleware.ts` resmi didepresiasi dan digantikan oleh `src/proxy.ts` dengan ekspor fungsi utama `export async function proxy(request: NextRequest)`. Penamaan ini menegaskan perannya sebagai *Reverse Proxy / Network Boundary* (gerbang batas jaringan terdepan) yang mengevaluasi setiap *incoming request* sebelum mencapai Server Components atau Route Handlers.\n\n" +
                    "2. Peralihan Lingkungan ke Node.js Runtime: Berbeda dengan middleware lama yang dipaksa berjalan pada Edge runtime dengan banyak limitasi API, `proxy.ts` di Next.js 16 berjalan secara bawaan pada lingkungan *Node.js Runtime*, memberikan akses penuh ke seluruh ekosistem modul Node.js standar tanpa kompromi kompatibilitas.\n\n" +
                    "3. Filter Regex Matcher (Negative Lookahead): Konfigurasi filter rute pada objek `config.matcher` menggunakan ekspresi reguler negatif untuk mengecualikan berkas statis (`_next/static`, `_next/image`, favicon, gambar) agar langsung dilewati tanpa memicu eksekusi kode proxy yang boros komputasi CPU.\n\n" +
                    "4. Zero Flash of Unauthenticated Content (FOUC): Jaminan keamanan antarmuka di mana konten halaman privat yang dilindungi tidak akan pernah sempat terkirim atau terlihat sekilas di browser pengguna yang belum login, karena proxy langsung mencegat dan mengalihkan *request* sebelum proses rendering server dimulai.",
              code: `// src/proxy.ts (Konvensi Resmi Next.js 16, Menggantikan middleware.ts)
import { type NextRequest } from "next/server";
import { updateSession } from "@/utils/supabase/middleware";

export async function proxy(request: NextRequest) {
  // Jalankan refresher sesi dan evaluasi proteksi rute via Proxy
  return await updateSession(request);
}

export const config = {
  // Filter ketat: Hanya rute aplikasi yang dicegat, lewati aset statis
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"
  ]
};`,
              language: "typescript",
              caption: "Konfigurasi src/proxy.ts dan Regex Matcher Resmi di Next.js 16"
            },
            {
              label: "Sinkronisasi & Rotasi Token Sesi di Proxy (updateSession)",
              text: "1. Bahaya Kritis getSession() vs Keamanan auth.getUser(): Metode `supabase.auth.getSession()` adalah *anti-pattern* fatal di layer Proxy karena hanya membaca payload cookie lokal tanpa menghubungi server Supabase—sehingga akun yang telah diblokir administrator atau kata sandinya telah diganti tetap dianggap aktif! Sebaliknya, `supabase.auth.getUser()` melakukan verifikasi kriptografis real-time langsung ke server Supabase Auth dan otomatis me-refresh token jika masa aktif mendekati habis.\n\n" +
                    "2. Mekanisme Dual-Cookie Synchronization (Sinkronisasi Ganda Cookie): Helper `updateSession` wajib menulis pasangan token baru hasil rotasi ke DUA tempat sekaligus: ke `request.cookies` (agar React Server Component di hilir membaca identitas terbaru pada siklus render saat ini) dan ke `response.cookies` (agar peramban menyimpan cookie terbaru melalui header HTTP `Set-Cookie`).\n\n" +
                    "3. Pencegahan Session Desynchronization (Session Desync): Kondisi anomali fatal di mana token pada cookie peramban sudah kedaluwarsa sementara Server Component menganggap sesi masih aktif (atau sebaliknya), yang memicu kegagalan sistemik seperti *infinite redirect loop* atau sesi pengguna terputus mendadak di tengah aktivitas.",
              code: `// src/utils/supabase/middleware.ts (Helper Session Refresher)
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    supabaseUrl,
    supabaseKey,
    {
      cookies: {
        getAll() { return request.cookies.getAll(); },
        setAll(cookiesToSet) {
          // 1. Tulis ke request agar RSC membaca token baru
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          // 2. Tulis ke response agar browser menyimpan Set-Cookie
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        }
      }
    }
  );

  // ⚠️ WAJIB: getUser() menghubungi server Supabase, BUKAN getSession()
  const { data: { user } } = await supabase.auth.getUser();

  // Proteksi rute privat /dashboard
  if (!user && request.nextUrl.pathname.startsWith("/dashboard")) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  // Jika user sudah login mencoba buka /login, lempar ke /dashboard
  if (user && request.nextUrl.pathname.startsWith("/login")) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}`,
              language: "typescript",
              caption: "Implementasi Fungsi Helper updateSession() dengan Dual Cookie Sync"
            },
            {
              label: "Proteksi Rute Dinamis: Public vs Private vs Auth Routes",
              text: "1. Triad Klasifikasi Rute Aplikasi: Pemisahan arsitektur rute web menjadi tiga kategori terisolasi: Rute Publik (`/` bebas diakses siapa pun), Rute Khusus Auth (`/login`, `/register` hanya boleh diakses tamu yang belum masuk), dan Rute Privat (`/dashboard`, `/tasks` terkunci khusus pengguna terautentikasi).\n\n" +
                    "2. Mekanisme State Preservation (?next=): Teknik penyimpanan URL tujuan asli ke dalam query parameter saat tamu dialihkan paksa ke halaman login (misalnya tamu membuka `/dashboard/tasks?filter=urgent`, maka dialihkan ke `/login?next=%2Fdashboard%2Ftasks%3Ffilter%3Durgent`). Setelah proses autentikasi berhasil, aplikasi membaca parameter ini dan langsung mengembalikan pengguna ke halaman yang dituju tanpa tersesat.\n\n" +
                    "3. Protokol HTTP 307 Temporary Redirect: Kode status pengalihan HTTP yang secara ketat mempertahankan metode pemanggilan (GET tetap GET, POST tetap POST) dan muatan data (*body payload*) asli tanpa mengubahnya menjadi metode GET, menjaga integritas alur pengiriman formulir.",
              code: `// Logika Seleksi Matriks Rute di updateSession:
const isAuthRoute = request.nextUrl.pathname.startsWith("/login");
const isProtectedRoute = request.nextUrl.pathname.startsWith("/dashboard");

if (!user && isProtectedRoute) {
  // Tamu mengakses rute privat ➔ Lempar ke login + query next
  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("next", request.nextUrl.pathname);
  return NextResponse.redirect(loginUrl);
}

if (user && isAuthRoute) {
  // Pengguna login mengakses rute login ➔ Lempar langsung ke dashboard
  return NextResponse.redirect(new URL("/dashboard", request.url));
}`,
              language: "typescript",
              caption: "Matriks Evaluasi Hak Akses dan Pengalihan Rute Dinamis"
            }
          ],
          comparisonTable: {
            headers: ["Aspek", "getSession() ❌ Anti-Pattern", "getUser() ✅ Best Practice"],
            rows: [
              ["Validasi Sumber", "Lokal (decode cookie saja)", "Server Supabase (network call)"],
              ["Deteksi Akun Diblokir", "Tidak bisa", "Bisa real-time"],
              ["Deteksi Password Diubah", "Tidak bisa", "Bisa real-time"],
              ["Keamanan Sesi di Proxy (src/proxy.ts)", "BERBAHAYA", "AMAN"],
              ["Latensi Tambahan", "0ms (lokal)", "~50ms (Network call)"],
              ["Standar Resmi Supabase", "Tidak direkomendasikan", "Wajib digunakan"]
            ]
          },
          callout: {
            type: "warning",
            title: "⚠️ Anti-Pattern Kritis: DILARANG KERAS getSession() di Next.js 16 Proxy (src/proxy.ts)!",
            text: "supabase.auth.getSession() hanya mendekode JWT dari cookie lokal tanpa menghubungi auth server Supabase. Akun yang sudah diblokir admin atau password yang diubah TETAP dianggap valid sampai token kedaluwarsa. Selalu gunakan getUser() yang melakukan verifikasi kriptografis real-time ke server Supabase."
          }
        },
        {
          title: "4. Sinkronisasi Profil Pengguna (User Profiles & DB Triggers)",
          badge: "Pilar 4: Data Profil Pengguna & RLS",
          content: "Sistem aplikasi web memerlukan tabel profil pengguna tersendiri untuk menyimpan nama lengkap, foto avatar, dan peran (role). Di Supabase, data ini dipisahkan dari skema internal sistem dan disinkronkan secara atomik via Trigger PostgreSQL.",
          subpoints: [
            {
              label: "Pemisahan auth.users (Sistem) dan public.profiles (Aplikasi)",
              text: "1. Prinsip Isolasi Skema Sistem vs Domain: Skema `auth.users` dikelola secara eksklusif oleh *GoTrue Engine* Supabase dan dilindungi dari modifikasi langsung. Menambahkan kolom kustom ke `auth.users` adalah pelanggaran arsitektur berat yang dapat merusak skema migrasi bawaan Supabase. Seluruh data domain bisnis aplikasi (nama lengkap, foto avatar, bio, role) wajib diisolasi di skema aplikasi `public.profiles`.\n\n" +
                    "2. Integritas Relasional Foreign Key ON DELETE CASCADE: Tabel `public.profiles` dihubungkan ke `auth.users(id)` dengan relasi berantai (*cascade cleanup*), menjamin bahwa ketika sebuah akun dihapus dari sistem autentikasi, seluruh data profil terkait otomatis terhapus bersih dari basis data tanpa menyisakan baris data sampah (*orphaned data*).\n\n" +
                    "3. Keamanan Tingkat Baris Row Level Security (RLS): Fitur keamanan bawaan mesin PostgreSQL di mana setiap baris tabel memiliki aturan evaluasi mandiri (*security policy*). Data profil dapat dibaca oleh publik (`SELECT true`), tetapi mutasi data (`UPDATE`) hanya diizinkan jika `auth.uid() = id`, menjamin pengguna tidak bisa memanipulasi profil milik pengguna lain.",
              code: `-- Skema Tabel Profil Pengguna (public.profiles)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT 'Explorer',
  avatar_url TEXT DEFAULT '',
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'lecturer', 'admin')),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Aktifkan Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Siapa pun boleh membaca profil publik
CREATE POLICY "Public profiles are viewable by everyone."
  ON public.profiles FOR SELECT USING (true);

-- Pengguna hanya boleh memperbarui profilnya sendiri
CREATE POLICY "Users can update their own profile."
  ON public.profiles FOR UPDATE USING (auth.uid() = id);`,
              language: "sql",
              caption: "DDL Skema public.profiles dengan Foreign Key Cascade & RLS"
            },
            {
              label: "PostgreSQL Trigger Otomatis: on_auth_user_created",
              text: "1. Kelemahan Pembuatan Profil di Layer Aplikasi: Jika pembuatan baris profil dijalankan secara manual di kode frontend atau backend aplikasi, risiko *Network Partition* (gangguan jaringan saat redirect) atau kegagalan eksekusi aplikasi dapat menyebabkan akun tercipta di `auth.users` namun profilnya gagal terbuat di `public.profiles`, menghasilkan fenomena *Orphaned User Anomaly*.\n\n" +
                    "2. Jaminan ACID Atomicity di Tingkat Kernel Database: Pemicu (*Database Trigger*) `AFTER INSERT ON auth.users` mengeksekusi fungsi stored procedure `handle_new_user()` langsung di dalam mesin PostgreSQL. Eksekusi ini berada dalam satu transaksi ACID atomik—jika pembuatan profil gagal, transaksi pembuatan akun ikut dibatalkan (*rollback*), menjamin 100% konsistensi relasi data.\n\n" +
                    "3. Hak Akses Khusus SECURITY DEFINER: Klausa keamanan pada fungsi PL/pgSQL yang menginstruksikan PostgreSQL untuk mengeksekusi kode fungsi menggunakan privilese pemilik fungsi (superuser/postgres) bukan pengguna biasa yang sedang login. Hal ini mutlak diperlukan karena skema `auth` berada di area terisolasi yang tidak dapat diakses langsung oleh *anonymous role* atau pengguna biasa saat membaca metadata `raw_user_meta_data`.",
              code: `-- Fungsi Trigger Otomasi Profil Pengguna
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', 'Explorer'),
    COALESCE(new.raw_user_meta_data->>'avatar_url', '')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Pemasangan Trigger AFTER INSERT pada auth.users
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();`,
              language: "sql",
              caption: "Fungsi Trigger PL/pgSQL untuk Otomasi Pembuatan Profil Pengguna"
            }
          ],
          callout: {
            type: "tip",
            title: "💡 Mengapa SECURITY DEFINER Diperlukan pada Fungsi Trigger?",
            text: "Klausa SECURITY DEFINER memerintahkan PostgreSQL untuk menjalankan fungsi trigger menggunakan hak akses pemilik fungsi (biasanya superuser) bukan hak akses pemanggil. Ini diperlukan karena tabel auth.users berada di skema auth yang terisolasi, dan pengguna biasa tidak memiliki izin untuk membaca raw_user_meta_data dari sistem auth internal Supabase."
          }
        }
      ]
    },
    references: [
      { title: "Supabase Next.js Auth Server-Side Guide", url: "https://supabase.com/docs/guides/auth/server-side/nextjs", source: "Supabase Docs" },
      { title: "GitHub OAuth Apps Configuration Manual", url: "https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app", source: "GitHub Docs" },
      { title: "Next.js 16 Proxy File Convention (Replacement for middleware.ts)", url: "https://nextjs.org/docs/app/api-reference/file-conventions/proxy", source: "Next.js Docs" },
      { title: "Supabase Managing User Data & Triggers", url: "https://supabase.com/docs/guides/auth/managing-user-data", source: "Supabase Docs" }
    ],
    lab: {
      prerequisites: [
        "Proyek Next.js 16 dari Pertemuan 4 telah aktif dan terhubung ke Supabase Cloud",
        "Akun GitHub aktif untuk membuat GitHub OAuth App di Developer Settings",
        "Paket dependensi @supabase/ssr dan @supabase/supabase-js telah terinstal"
      ],
      steps: [
        {
          stepNumber: 1,
          badge: "Fondasi Proxy & DB (Tahap 1)",
          actionType: "hybrid",
          targetPromptStep: 1,
          instruction: "Tahap 1: Eksekusi DDL Trigger di Supabase & Pasang Proxy Session Refresher",
          code: `-- 1. EKSEKUSI DI SUPABASE DASHBOARD > SQL EDITOR:
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT 'Explorer',
  avatar_url TEXT DEFAULT '',
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'lecturer', 'admin')),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update their own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Fungsi trigger handle_new_user() SECURITY DEFINER
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', 'Explorer'),
    COALESCE(new.raw_user_meta_data->>'avatar_url', '')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();`,
          language: "sql",
          explanation: "1) Langkah Manual: Eksekusi skrip SQL di atas pada Supabase SQL Editor untuk membuat tabel profil dan trigger atomik. 2) Eksekusi AI Agent: Salin Prompt Tahap 1 di bawah ke panel AI Agent untuk merakit src/utils/supabase/middleware.ts, src/proxy.ts, dan halaman login gateway sementara. 3) Checkpoint: Buka http://localhost:3000/dashboard, peramban harus otomatis mengalihkan Anda ke /login?next=%2Fdashboard."
        },
        {
          stepNumber: 2,
          badge: "Model 1: Email & Password (Tahap 2)",
          actionType: "prompt",
          targetPromptStep: 2,
          instruction: "Tahap 2: Rakit Server Actions & Formulir Autentikasi Email & Password",
          code: `// src/actions/auth.ts (Server Actions 'use server')
export async function loginWithEmailAction(prevState: unknown, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { success: false, error: error.message };
  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signupWithEmailAction(prevState: unknown, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const fullName = formData.get("fullName") as string;
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } }
  });
  if (error) return { success: false, error: error.message };
  return { success: true, message: "Pendaftaran berhasil! Silakan masuk." };
}`,
          language: "typescript",
          explanation: "1) Eksekusi AI Agent: Salin Prompt Tahap 2 di bawah untuk merakit Server Actions dan form src/components/auth/email-password-form.tsx. 2) Uji Coba: Buka http://localhost:3000/login, daftarkan akun baru dengan email dan password. 3) Verifikasi DB: Buka Supabase Studio ➔ Table Editor ➔ public.profiles, pastikan data profil otomatis terbuat via trigger!"
        },
        {
          stepNumber: 3,
          badge: "Model 2: GitHub OAuth 2.0 (Tahap 3)",
          actionType: "hybrid",
          targetPromptStep: 3,
          instruction: "Tahap 3: Konfigurasi OAuth GitHub & Rakit Route Handler Penukar Kode Sesi",
          code: `# 1. LANGKAH MANUAL SETUP DASHBOARD (Gunakan Simulator di Bawah):
# - Buka GitHub ➔ Settings ➔ Developer Settings ➔ OAuth Apps ➔ New OAuth App
# - Application Name: The Serverless Odyssey Dev
# - Homepage URL: http://localhost:3000
# - Authorization callback URL: https://<PROJECT-REF>.supabase.co/auth/v1/callback
# - Generate Client Secret & Salin ke Supabase ➔ Auth ➔ Providers ➔ GitHub (Enabled)
# - Tambahkan http://localhost:3000/auth/callback ke Supabase Redirect URLs`,
          language: "bash",
          explanation: "1) Langkah Manual: Ikuti panduan visual pada simulator interaktif di bawah untuk menghubungkan GitHub dan Supabase. 2) Eksekusi AI Agent: Salin Prompt Tahap 3 di bawah untuk merakit Route Handler src/app/auth/callback/route.ts, signInWithGithubAction, dan tombol GithubLoginButton. 3) Checkpoint: Klik 'Masuk dengan GitHub' di /login, lalu verifikasi berhasil dialihkan ke /dashboard."
        },
        {
          stepNumber: 4,
          badge: "Model 3: Magic Link OTP (Tahap 4)",
          actionType: "prompt",
          targetPromptStep: 4,
          instruction: "Tahap 4: Tambahkan Otentikasi Passwordless Berbasis Magic Link OTP",
          code: `// src/actions/auth.ts (Penambahan sendMagicLinkAction)
export async function sendMagicLinkAction(prevState: unknown, formData: FormData) {
  const email = formData.get("email") as string;
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: \`\${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback\`
    }
  });
  if (error) return { success: false, error: error.message };
  return { success: true, message: "Tautan masuk ajaib telah dikirimkan ke email Anda!" };
}`,
          language: "typescript",
          explanation: "1) Eksekusi AI Agent: Salin Prompt Tahap 4 di bawah untuk menambahkan Server Action dan komponen form src/components/auth/magic-link-form.tsx. 2) Uji Coba: Masukkan email Anda di form Magic Link di http://localhost:3000/login, cek inbox email (atau Inbucket di CLI), klik tautan, dan peramban otomatis masuk ke /dashboard tanpa mengetik password!"
        },
        {
          stepNumber: 5,
          badge: "Unified Portal & Polishing (Tahap 5)",
          actionType: "prompt",
          targetPromptStep: 5,
          instruction: "Tahap 5: Satukan ke Unified Auth Portal (Tabs Shadcn) & Terapkan Root Navigation Rule",
          code: `// src/components/auth/unified-auth-card.tsx & src/app/page.tsx
// Struktur Komposisi Antarmuka Terpadu Satu Pintu:
<Card className="max-w-md w-full backdrop-blur-md bg-card/80 border-border/80 shadow-2xl">
  <CardHeader>
    <GithubLoginButton /> {/* 1-Click Social OAuth di Tingkat Teratas */}
    <Separator label="Atau pilih metode login" />
    <Tabs defaultValue="password">
      <TabsList className="grid grid-cols-2">
        <TabsTrigger value="password">Email & Password</TabsTrigger>
        <TabsTrigger value="magic-link">Magic Link</TabsTrigger>
      </TabsList>
      <TabsContent value="password"><EmailPasswordForm /></TabsContent>
      <TabsContent value="magic-link"><MagicLinkForm /></TabsContent>
    </Tabs>
  </CardHeader>
</Card>`,
          language: "tsx",
          explanation: "1) Eksekusi AI Agent: Salin Prompt Tahap 5 di bawah untuk mengonsolidasikan ketiga model ke dalam kartu UnifiedAuthCard dengan Tabs Shadcn UI dan memperbarui halaman root src/app/page.tsx sesuai ROOT NAVIGATION RULE. 2) Checkpoint Akhir: Buka http://localhost:3000/ untuk melihat tombol CTA cerdas, lalu buka /login untuk memastikan ketiga model autentikasi berfungsi harmonis tanpa bug!"
        }
      ],
      aiPromptTemplate: {
        role: "Senior Full-Stack Security Engineer & Next.js 16 Specialist",
        prompt: `Bertindaklah sebagai Senior Full-Stack Security Engineer & Next.js 16 Specialist.
Tugas Anda adalah mengimplementasikan sistem Unified Multi-Provider Authentication Portal lengkap (GitHub OAuth 1-Click, Email & Password, dan Passwordless Magic Link) menggunakan @supabase/ssr pada proyek "The Serverless Odyssey", memproteksi rute privat dengan Next.js 16 Proxy Session Refresher (src/proxy.ts, konvensi resmi pengganti middleware.ts), dan menyinkronkan profil pengguna via PostgreSQL Trigger.

LANGKAH PRE-KONDISI & DEPENDENSI (JALANKAN OTOMATIS JIKA BELUM ADA):
1. Periksa apakah @supabase/ssr dan @supabase/supabase-js sudah ada di package.json. Jika belum, eksekusi:
   npm install @supabase/ssr @supabase/supabase-js
2. Periksa apakah komponen Shadcn UI yang dibutuhkan sudah ada (Button, Card, Input, Label, Badge, Avatar, Tabs, Separator). Jika belum, eksekusi:
   npx shadcn@latest add button card input label badge avatar tabs separator

BATASAN ARSITEKTUR KETAT (DILARANG DILANGGAR):
1. Next.js 16 Async APIs: Wajib menggunakan \`const cookieStore = await cookies()\` di semua Server Components dan Route Handlers.
2. Direktif 'use client' HANYA boleh berada di komponen daun interaktif (UnifiedAuthCard, LogoutButton). DILARANG di page.tsx dan layout.tsx.
3. Keamanan Sesi: WAJIB \`supabase.auth.getUser()\` di Proxy (src/proxy.ts) dan RSC. DILARANG KERAS \`getSession()\`.
4. Dual-Cookie Synchronization: Helper updateSession harus menulis token baru ke request.cookies (untuk RSC) DAN response.cookies (untuk browser Set-Cookie).
5. UI Estetika Premium: Glassmorphism (backdrop-blur-md), micro-interactions (hover:-translate-y-0.5), Dark/Light mode penuh via semantic tokens Tailwind/Shadcn.
6. Zero TypeScript 'any' types. Semua tipe data eksplisit.

STRUKTUR 6 BERKAS YANG WAJIB DIBUAT/DIPERBARUI (SIAP JALAN 100%, TANPA POTONGAN KODE):

BERKAS 1: src/utils/supabase/middleware.ts
- Helper fungsi updateSession(request: NextRequest) dengan dual-cookie sync lengkap (getAll, setAll ke request dan response).
- Logika proteksi rute: redirect tamu dari /dashboard ke /login?next=<path>, redirect user login dari /login ke /dashboard.
- Parameter ?next= dipertahankan untuk state preservation setelah login.

BERKAS 2: src/proxy.ts (KONVENSI RESMI NEXT.JS 16 - MENGGANTIKAN middleware.ts)
- Buat berkas src/proxy.ts dengan ekspor fungsi 'export async function proxy(request: NextRequest)'.
- PERHATIAN: DILARANG menamai berkas src/middleware.ts karena telah resmi didepresiasi di Next.js 16 dan menimbulkan warning terminal.
- Import dan delegasikan eksekusi ke updateSession() dari berkas utils/supabase/middleware.
- Config matcher dengan regex negative lookahead yang mengecualikan _next/static, _next/image, favicon.ico, dan semua aset statis.

BERKAS 3: src/app/auth/callback/route.ts
- Route Handler GET untuk menerima ?code= dari GitHub OAuth redirect maupun Magic Link confirmation.
- Panggil exchangeCodeForSession(code) dan redirect ke parameter ?next atau /dashboard jika sukses.
- Fallback redirect ke /auth/auth-code-error jika kode kosong atau penukaran gagal.

BERKAS 4: src/actions/auth.ts ('use server')
- loginWithEmailAction(formData: FormData): Baca identifier (Email atau NIM) dan password. Deteksi tipe: jika NIM (tanpa @), petakan ke {nim}@student.ac.id. Validasi via Zod, panggil signInWithPassword, revalidatePath dan redirect('/dashboard').
- signupWithEmailAction(formData: FormData): Validasi email/NIM via Zod, panggil signUp, redirect('/check-email').
- sendMagicLinkAction(formData: FormData): Validasi email, panggil signInWithOtp, return { success: true, message: '...' }.
- signOutAction(): Panggil signOut(), revalidatePath('/', 'layout'), redirect('/login').

BERKAS 5: src/app/(auth)/login/page.tsx + src/components/auth/unified-auth-card.tsx
- page.tsx: Server Component, cek sesi (jika sudah login redirect ke /dashboard), render UnifiedAuthCard sebagai children.
- unified-auth-card.tsx ('use client'): Kartu login terpadu tiga opsi:
  1. Tombol GitHub OAuth ("Masuk dengan GitHub") dengan ikon brand GitHub.
  2. Garis pemisah semantik "Atau pilih metode kredensial".
  3. Tabs Shadcn: Tab "Kredensial (Email / NIM)" dan Tab "Magic Link" (Passwordless).
- Feedback status interaktif: loading spinner isPending, pesan error Zod/Supabase, dan notifikasi sukses kirim Magic Link.

BERKAS 6: supabase/migrations/02_auth_profiles_trigger.sql
- DDL PostgreSQL untuk membuat tabel public.profiles (id UUID PK REFERENCES auth.users ON DELETE CASCADE, full_name, avatar_url, role).
- Aktifkan RLS dengan kebijakan SELECT publik dan UPDATE pemilik akun (auth.uid() = id).
- Fungsi trigger handle_new_user() SECURITY DEFINER dan trigger AFTER INSERT ON auth.users.

BERKAS 7: src/app/page.tsx (ROOT NAVIGATION RULE)
- Perbarui Root Landing Page agar cerdas mendeteksi sesi: tampilkan tombol "Buka Dashboard Tugas →" jika sudah login, atau Hero CTA "Mulai Perjalanan Serverless →" + "Masuk / Daftar →" jika tamu.`,
        tip: "Pastikan URL http://localhost:3000/auth/callback sudah didaftarkan di Supabase Dashboard ➔ Authentication ➔ URL Configuration ➔ Redirect URLs, dan konfigurasi GitHub OAuth App di GitHub Developer Settings sudah mengarah ke https://<PROJECT-REF>.supabase.co/auth/v1/callback sebagai Authorization callback URL!",
        outcome: {
          hasUiImpact: true,
          summary: "Merakit sekaligus sistem autentikasi multi-provider lengkap (GitHub OAuth 1-Click, Email/NIM & Password, Magic Link OTP), Next.js 16 Proxy (src/proxy.ts), database trigger profil, dan Landing Page sadar-sesi.",
          deliverables: [
            {
              item: "src/utils/supabase/middleware.ts & src/proxy.ts",
              description: "Proxy Next.js 16 dengan sinkronisasi dual-cookie updateSession dan pengalihan rute privat (/dashboard ➔ /login?next=...)."
            },
            {
              item: "src/app/auth/callback/route.ts & src/actions/auth.ts",
              description: "Route Handler penukar kode PKCE OAuth/Magic Link dan 4 Server Actions autentikasi (Email/NIM, SignUp, Magic Link, SignOut)."
            },
            {
              item: "src/components/auth/unified-auth-card.tsx & src/app/(auth)/login/page.tsx",
              description: "Kartu portal login terpadu 3 metode autentikasi menggunakan Shadcn Tabs & glassmorphism."
            },
            {
              item: "supabase/migrations/02_auth_profiles_trigger.sql",
              description: "Skema tabel public.profiles dengan RLS dan trigger atomik handle_new_user()."
            },
            {
              item: "src/app/page.tsx",
              description: "Landing Page root '/' dengan Hero CTA yang menyesuaikan tujuan tombol berdasarkan status login user."
            }
          ],
          whereToSee: "Buka http://localhost:3000/ (Hero CTA adaptif), http://localhost:3000/login (Unified Auth Portal), dan uji proteksi rute di http://localhost:3000/dashboard.",
          uiDescription: "Halaman /login menampilkan kartu glassmorphism dengan tombol 'Masuk dengan GitHub' serta tab Kredensial (Email/NIM) dan Magic Link. Mengakses /dashboard tanpa login otomatis me-redirect ke /login?next=%2Fdashboard."
        },
        steppedPrompts: [
          {
            stepNumber: 1,
            title: "Tahap 1: Fondasi Keamanan Proxy & Database Trigger Profil",
            badge: "Fondasi Proxy & DB",
            description: "Mempersiapkan pengamanan rute pada tingkat Network Boundary (Next.js 16 Proxy - src/proxy.ts) dengan sinkronisasi dual-cookie, serta otomatisasi replikasi profil pengguna ke PostgreSQL melalui Database Trigger.",
            manualAction: {
              required: true,
              title: "Eksekusi Skrip DDL Profil & Trigger di Supabase SQL Editor",
              location: "Supabase Dashboard ➔ SQL Editor",
              description: "Sebelum menjalankan kode aplikasi Next.js, Anda wajib mengeksekusi skrip SQL berikut di Supabase Dashboard untuk membuat tabel public.profiles dan trigger otomatis handle_new_user() yang menyalin data pengguna baru dari auth.users.",
              codeSnippet: {
                language: "sql",
                code: `-- 1. EKSEKUSI DI SUPABASE DASHBOARD > SQL EDITOR:
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT 'Explorer',
  avatar_url TEXT DEFAULT '',
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'lecturer', 'admin')),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update their own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Fungsi trigger handle_new_user() SECURITY DEFINER
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', 'Explorer'),
    COALESCE(new.raw_user_meta_data->>'avatar_url', '')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();`
              },
              simulatorKey: "supabase-sql-editor",
              note: "⚠️ Salin dan jalankan skrip SQL di atas langsung di Supabase SQL Editor (bukan di editor VS Code). Setelah sukses dijalankan, lanjutkan ke Eksekusi Prompt AI di bawah."
            },
            targetFiles: [
              "src/utils/supabase/middleware.ts",
              "src/proxy.ts",
              "supabase/migrations/02_auth_profiles_trigger.sql",
              "src/app/(auth)/login/page.tsx"
            ],
            prompt: `Bertindaklah sebagai Senior Full-Stack Security Engineer & Next.js 16 Specialist.
Tugas Anda adalah mengimplementasikan Tahap 1 dari arsitektur autentikasi pada proyek "The Serverless Odyssey": Fondasi Keamanan Network Boundary (Next.js 16 Proxy Session Refresher - src/proxy.ts) dan PostgreSQL User Profile Sync Trigger.

LANGKAH PRE-KONDISI & DEPENDENSI (JALANKAN OTOMATIS JIKA BELUM ADA):
1. Periksa apakah @supabase/ssr dan @supabase/supabase-js sudah ada di package.json. Jika belum, eksekusi:
   npm install @supabase/ssr @supabase/supabase-js
2. Periksa apakah komponen Shadcn UI yang dibutuhkan sudah ada (Card, Button, Badge). Jika belum, eksekusi:
   npx shadcn@latest add card button badge

BATASAN ARSITEKTUR KETAT:
1. Next.js 16 Proxy File Convention: Wajib menggunakan berkas src/proxy.ts dengan 'export async function proxy(request: NextRequest)'. DILARANG KERAS menggunakan nama middleware.ts karena telah resmi didepresiasi di Next.js 16.
2. Keamanan Sesi: Wajib panggil supabase.auth.getUser() di updateSession helper. DILARANG KERAS getSession().
3. Dual-Cookie Synchronization: Tulis token baru ke request.cookies DAN response.cookies secara simultan.
4. Proteksi Rute: Jika user belum login mengakses rute privat /dashboard, alihkan ke /login?next=<path>. Jika sudah login mengakses /login, alihkan ke /dashboard.
5. Halaman Login Sementara (Tahap 1): Buat src/app/(auth)/login/page.tsx sebagai Server Component yang menampilkan kartu status "Authentication Gateway: Fondasi Keamanan Proxy Aktif" dengan badge status, agar proyek dapat langsung dikompilasi dan diuji alur redirect-nya tanpa error.
6. Zero TypeScript 'any' types.

STRUKTUR 4 BERKAS YANG WAJIB DIBUAT/DIPERBARUI:

BERKAS 1: src/utils/supabase/middleware.ts
- Fungsi updateSession(request: NextRequest) yang menangani pembacaan dan penulisan cookies secara aman.
- Cek user via getUser(), lalu lakukan redirect cerdas dengan parameter ?next= untuk preserving target URL.

BERKAS 2: src/proxy.ts (KONVENSI RESMI NEXT.JS 16 - PENGGANTI middleware.ts)
- Ekspor 'export async function proxy(request: NextRequest)' yang mendelegasikan eksekusi ke updateSession(request) dari src/utils/supabase/middleware.ts.
- Konfigurasi config matcher dengan pola regex negative lookahead untuk mengecualikan _next/static, _next/image, favicon.ico, dan ekstensi file statis.

BERKAS 3: supabase/migrations/02_auth_profiles_trigger.sql
- DDL PostgreSQL: Buat tabel public.profiles (id UUID PK REFERENCES auth.users ON DELETE CASCADE, full_name TEXT, avatar_url TEXT, updated_at TIMESTAMPTZ DEFAULT now()).
- Aktifkan RLS: Kebijakan SELECT dapat dibaca semua user (authenticated & anon), kebijakan UPDATE hanya oleh pemilik (auth.uid() = id).
- Buat fungsi trigger handle_new_user() SECURITY DEFINER yang otomatis mengekstrak raw_user_meta_data->>'full_name' dan raw_user_meta_data->>'avatar_url' ke public.profiles saat ada user baru di auth.users.
- Buat trigger on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION handle_new_user().

BERKAS 4: src/app/(auth)/login/page.tsx
- Server Component: Cek status getUser(). Jika sudah ada user, redirect ke /dashboard.
- Jika belum login, render kartu sambutan status fondasi autentikasi aktif dengan indikator badge "Tahap 1: Proxy Refresher Siap" dan petunjuk melanjutkan ke Tahap 2.`,
            checkpoint: "Jalankan dev server, lalu buka http://localhost:3000/dashboard di browser. Proxy Next.js 16 harus otomatis mengalihkan Anda ke http://localhost:3000/login?next=%2Fdashboard dan menampilkan kartu gateway status Tahap 1 tanpa error serta bebas dari peringatan deprecation middleware.",
            tip: "Jalankan migrasi SQL supabase/migrations/02_auth_profiles_trigger.sql di Supabase Dashboard (SQL Editor) sebelum melanjutkan ke pembuatan user!",
            outcome: {
              hasUiImpact: true,
              summary: "Membangun gerbang Next.js 16 Proxy (src/proxy.ts), helper dual-cookie updateSession, skrip DDL profil & trigger SQL, serta halaman awal /login status gateway.",
              deliverables: [
                {
                  item: "src/utils/supabase/middleware.ts & src/proxy.ts",
                  description: "Logika session refresher getUser() dan pengalihan rute privat /dashboard ke /login?next=%2Fdashboard."
                },
                {
                  item: "supabase/migrations/02_auth_profiles_trigger.sql",
                  description: "Definisi tabel public.profiles, policy RLS, dan fungsi trigger handle_new_user()."
                },
                {
                  item: "src/app/(auth)/login/page.tsx",
                  description: "Server Component sementara menampilkan kartu status 'Authentication Gateway: Fondasi Keamanan Proxy Aktif'."
                }
              ],
              whereToSee: "Akses http://localhost:3000/dashboard (teralihkan ke http://localhost:3000/login?next=%2Fdashboard) atau langsung kunjungi http://localhost:3000/login.",
              uiDescription: "Tamu yang mencoba membuka /dashboard otomatis dialihkan ke /login dengan query ?next=%2Fdashboard, lalu melihat kartu gateway status lengkap dengan badge 'Tahap 1: Proxy Refresher Siap'."
            }
          },
          {
            stepNumber: 2,
            title: "Tahap 2: Model 1 — Kredensial Mandiri & ID Institusi (Email atau NIM & Password)",
            badge: "Model 1: Dual-Auth (Email / NIM)",
            description: "Membangun otentikasi kredensial fleksibel yang mendukung Email Publik maupun Nomor Induk Mahasiswa (NIM) dengan Server Actions Next.js 16, validasi Zod ketat, penanganan error, serta pemetaan transparan domain kampus.",
            manualAction: {
              required: true,
              title: "Arsitektur Login NIM Institusi & Toggle 'Confirm email' (Dev Mode)",
              location: "Supabase Studio ➔ Auth Settings & Visual Architecture Guide",
              description: "Buka simulator interaktif di bawah untuk mempelajari bagaimana sistem kampus memetakan NIM secara otomatis ke domain institusi ({nim}@student.ac.id), serta pastikan toggle 'Confirm email' dimatikan di Supabase Studio selama masa development lokal.",
              simulatorKey: "nim-auth-architecture",
              note: "💡 Tips: Di lingkungan production (saat deploy ke Vercel), toggle 'Confirm email' wajib dinyalakan kembali demi keamanan akun."
            },
            targetFiles: [
              "src/actions/auth.ts",
              "src/components/auth/email-password-form.tsx",
              "src/app/(auth)/login/page.tsx"
            ],
            prompt: `Bertindaklah sebagai Senior Full-Stack Security Engineer & Next.js 16 Specialist.
Tugas Anda adalah mengimplementasikan Tahap 2: Model Autentikasi 1 (Kredensial Mandiri & ID Institusi: Email atau NIM & Password) dengan Server Actions Next.js 16 dan validasi Zod pada proyek "The Serverless Odyssey".

LANGKAH PRE-KONDISI & DEPENDENSI (JALANKAN OTOMATIS JIKA BELUM ADA):
1. Periksa apakah zod sudah ada di package.json. Jika belum, eksekusi:
   npm install zod
2. Periksa apakah komponen Shadcn UI yang dibutuhkan sudah ada (Input, Label, Button, Alert). Jika belum, eksekusi:
   npx shadcn@latest add input label button alert

BATASAN ARSITEKTUR KETAT:
1. Server Actions ('use server'): Buat di src/actions/auth.ts.
2. Next.js 16 Async Cookies: Gunakan createServerClient dengan const cookieStore = await cookies() di dalam Server Action.
3. Fitur Cerdas Dual-Identifier (Email / NIM):
   - Jika identifier mengandung '@', proses sebagai email publik normal.
   - Jika identifier TIDAK mengandung '@' (karakter angka/huruf tanpa '@', misal NIM '202401001'), petakan secara otomatis di server ke domain kampus: \`\${identifier.trim()}@student.ac.id\`.
4. Validasi Zod: Identifier minimal 3 karakter, password minimal 8 karakter.
5. Client Component: Komponen form src/components/auth/email-password-form.tsx menggunakan 'use client' dengan useActionState atau form status pending untuk indikator loading.
6. Pertahankan src/proxy.ts dan skema database dari Tahap 1 tanpa gangguan.

STRUKTUR 3 BERKAS YANG WAJIB DIBUAT/DIPERBARUI:

BERKAS 1: src/actions/auth.ts
- loginWithEmailAction(prevState: unknown, formData: FormData): Baca identifier (Email atau NIM) dan password. Deteksi tipe: jika NIM, ubah menjadi {nim}@student.ac.id. Panggil supabase.auth.signInWithPassword, revalidatePath('/', 'layout'), lalu redirect ke target next atau /dashboard.
- signupWithEmailAction(prevState: unknown, formData: FormData): Validasi email/NIM, password, dan nama lengkap via Zod. Panggil supabase.auth.signUp dengan options data { full_name }. Kembalikan pesan sukses verifikasi email atau alihkan ke /dashboard jika auto-confirm aktif.
- signOutAction(): Panggil supabase.auth.signOut(), revalidatePath('/', 'layout'), redirect('/login').

BERKAS 2: src/components/auth/email-password-form.tsx ('use client')
- Formulir toggle antara mode "Masuk" dan "Daftar Akun Baru".
- Label input cerdas: "Email atau NIM (Nomor Induk Mahasiswa)". Placeholder: "budi@gmail.com atau 202401001".
- Input password, dan nama lengkap (pada mode pendaftaran).
- Feedback visual: status loading spinner saat submit, banner pesan error jika kredensial salah, dan pesan sukses jika pendaftaran berhasil.

BERKAS 3: src/app/(auth)/login/page.tsx
- Perbarui halaman login untuk merender EmailPasswordForm di dalam kartu login yang rapi dan elegan (glassmorphism Tailwind).`,
            checkpoint: "Buka http://localhost:3000/login. Coba masuk menggunakan NIM institusi (misal 202401001) atau email biasa beserta password. Server Action akan mendeteksi tipe identifier, memetakan NIM ke email kampus secara transparan, dan mengarahkan Anda ke /dashboard setelah sukses!",
            tip: "Di Supabase Studio, Anda juga dapat membuka simulator interaktif di atas untuk memahami perbandingan Pola Virtual Domain Alias vs Custom Roster Table.",
            outcome: {
              hasUiImpact: true,
              summary: "Memasang Server Actions login/signup berbasis Email atau NIM (pemetaan otomatis ke {nim}@student.ac.id) beserta formulir kliennya di halaman /login.",
              deliverables: [
                {
                  item: "src/actions/auth.ts",
                  description: "loginWithEmailAction, signupWithEmailAction (pemetaan Email/NIM + validasi Zod), dan signOutAction."
                },
                {
                  item: "src/components/auth/email-password-form.tsx",
                  description: "Form toggle Masuk/Daftar dengan input Email atau NIM, password, loading spinner, dan error inline."
                },
                {
                  item: "src/app/(auth)/login/page.tsx",
                  description: "Memasang <EmailPasswordForm /> di dalam kartu login glassmorphism."
                }
              ],
              whereToSee: "Buka halaman http://localhost:3000/login di peramban.",
              uiDescription: "Tampil formulir Masuk/Daftar elegan dengan kolom 'Email atau NIM', password, indikator loading saat submit, dan pesan kesalahan jika kredensial invalid."
            }
          },
          {
            stepNumber: 3,
            title: "Tahap 3: Model 2 — 1-Click Social OAuth 2.0 GitHub",
            badge: "Model 2: GitHub OAuth 2.0",
            description: "Mengintegrasikan login sosial 1-Click menggunakan GitHub OAuth 2.0 dengan penukaran kode otorisasi PKCE (exchangeCodeForSession) pada Route Handler Next.js 16.",
            manualAction: {
              required: true,
              title: "Konfigurasi GitHub OAuth App & Supabase Auth Provider",
              location: "GitHub Developer Settings & Supabase Dashboard",
              description: "Hubungkan GitHub dengan Supabase dengan mendaftarkan New OAuth App di GitHub Developer Settings, lalu salin Client ID & Client Secret ke Supabase Studio (Authentication ➔ Providers ➔ GitHub). Buka simulator interaktif di bawah untuk panduan visual langkah demi langkah.",
              simulatorKey: "github-oauth-setup",
              note: "⚠️ PENTING: Authorization callback URL di GitHub wajib mengarah ke https://<PROJECT-REF>.supabase.co/auth/v1/callback (bukan localhost). Dan pastikan http://localhost:3000/auth/callback terdaftar di Supabase Redirect URLs!"
            },
            targetFiles: [
              "src/app/auth/callback/route.ts",
              "src/actions/auth.ts",
              "src/components/auth/github-login-button.tsx",
              "src/app/(auth)/login/page.tsx"
            ],
            prompt: `Bertindaklah sebagai Senior Full-Stack Security Engineer & Next.js 16 Specialist.
Tugas Anda adalah mengimplementasikan Tahap 3: Model Autentikasi 2 (1-Click Social OAuth 2.0 GitHub) dengan PKCE Code Exchange Route Handler pada proyek "The Serverless Odyssey".

LANGKAH PRE-KONDISI:
1. Pastikan GitHub OAuth App sudah dikonfigurasi di GitHub Developer Settings dengan Authorization callback URL: https://<PROJECT-REF>.supabase.co/auth/v1/callback.
2. Pastikan Client ID dan Client Secret GitHub sudah diinput ke Supabase Dashboard ➔ Authentication ➔ Providers ➔ GitHub (Enabled).
3. Pastikan http://localhost:3000/auth/callback sudah didaftarkan di Supabase Dashboard ➔ Authentication ➔ URL Configuration ➔ Redirect URLs.

BATASAN ARSITEKTUR KETAT:
1. Route Handler: src/app/auth/callback/route.ts wajib menggunakan const cookieStore = await cookies() (Next.js 16 async cookies).
2. Penukaran Kode PKCE: Gunakan supabase.auth.exchangeCodeForSession(code).
3. Parameter Preservasi: Dukung redirect ke query parameter ?next= jika ada, default ke /dashboard.
4. Pertahankan aksi-aksi dari Tahap 2 di src/actions/auth.ts tanpa menghapusnya.

STRUKTUR 4 BERKAS YANG WAJIB DIBUAT/DIPERBARUI:

BERKAS 1: src/app/auth/callback/route.ts
- Export fungsi GET(request: Request).
- Baca searchParams ?code= dan ?next=.
- Inisialisasi createServerClient(@supabase/ssr), tukar code dengan exchangeCodeForSession(code).
- Jika berhasil, redirect ke requestUrl.origin + next. Jika gagal, redirect ke /login?error=oauth_callback_failed.

BERKAS 2: src/actions/auth.ts (Penambahan Action)
- Tambahkan signInWithGithubAction(): Panggil supabase.auth.signInWithOAuth({ provider: 'github', options: { redirectTo: \`\${origin}/auth/callback?next=\${next}\` } }). Kembalikan URL redirect OAuth.

BERKAS 3: src/components/auth/github-login-button.tsx ('use client')
- Tombol dengan ikon SVG resmi GitHub, label "Masuk dengan GitHub", efek hover halus (hover:-translate-y-0.5), dan state loading saat proses inisiasi OAuth.

BERKAS 4: src/app/(auth)/login/page.tsx
- Sisipkan GithubLoginButton di atas formulir kredensial Email & Password, dipisahkan oleh garis pembatas horizontal "Atau lanjutkan dengan kredensial".`,
            checkpoint: "Klik tombol 'Masuk dengan GitHub' di http://localhost:3000/login. Anda akan diarahkan ke halaman izin GitHub, dan setelah otorisasi, kembali via /auth/callback langsung ke /dashboard. Cek public.profiles di Supabase: nama dan avatar GitHub tersinkronisasi otomatis!",
            tip: "Jika muncul error redirect_uri_mismatch, pastikan URL callback di GitHub OAuth App mengarah ke domain Supabase Anda, bukan langsung ke localhost:3000!",
            outcome: {
              hasUiImpact: true,
              summary: "Menambahkan autentikasi sosial 1-Click GitHub OAuth 2.0 lengkap dengan PKCE Route Handler /auth/callback dan tombol login di /login.",
              deliverables: [
                {
                  item: "src/app/auth/callback/route.ts",
                  description: "Route Handler GET penukar authorization code menjadi sesi cookies via exchangeCodeForSession(code)."
                },
                {
                  item: "src/actions/auth.ts",
                  description: "Menambahkan Server Action signInWithGithubAction()."
                },
                {
                  item: "src/components/auth/github-login-button.tsx & .../login/page.tsx",
                  description: "Tombol 'Masuk dengan GitHub' dengan ikon GitHub resmi dan pemisah garis horizontal di /login."
                }
              ],
              whereToSee: "Buka http://localhost:3000/login dan uji klik tombol 'Masuk dengan GitHub' (setelah konfigurasi GitHub OAuth App & Supabase Redirect URLs).",
              uiDescription: "Di atas form Email/NIM pada /login kini muncul tombol 'Masuk dengan GitHub' lengkap dengan status loading; saat diklik akan mengarahkan ke halaman otorisasi GitHub lalu kembali via /auth/callback ke /dashboard."
            }
          },
          {
            stepNumber: 4,
            title: "Tahap 4: Model 3 — Passwordless Magic Link OTP",
            badge: "Model 3: Magic Link OTP",
            description: "Mengimplementasikan autentikasi tanpa kata sandi (Passwordless Magic Link) berbasis OTP dan penukaran tautan email berbatas waktu yang ramah pengguna.",
            manualAction: {
              required: true,
              title: "Pengujian Magic Link via Simulasi Webmail Inbox & Whitelist URL",
              location: "Supabase Studio ➔ URL Configuration & Webmail Inbox",
              description: "Pastikan Site URL dan Redirect URLs (http://localhost:3000/**) sudah terdaftar di Supabase Studio. Buka simulator Webmail interaktif di bawah untuk menguji alur pengiriman Magic Link, menyalin OTP 6-digit, dan memverifikasi parameter token PKCE.",
              simulatorKey: "magic-link-inbox",
              note: "⚠️ Karena batasan rate limit Supabase Cloud (~3-4 email per jam pada tier gratis), simulator Webmail di bawah memungkinkan Anda menguji mekanisme token tanpa khawatir kuota SMTP habis."
            },
            targetFiles: [
              "src/actions/auth.ts",
              "src/components/auth/magic-link-form.tsx",
              "src/app/(auth)/login/page.tsx"
            ],
            prompt: `Bertindaklah sebagai Senior Full-Stack Security Engineer & Next.js 16 Specialist.
Tugas Anda adalah mengimplementasikan Tahap 4: Model Autentikasi 3 (Passwordless Magic Link OTP) pada proyek "The Serverless Odyssey".

BATASAN ARSITEKTUR KETAT:
1. Server Action: Tambahkan sendMagicLinkAction(prevState: unknown, formData: FormData) di src/actions/auth.ts menggunakan supabase.auth.signInWithOtp().
2. Email Redirect: Arahkan emailRedirectTo ke \`\${origin}/auth/callback?next=\${next}\`.
3. Client Component: Komponen src/components/auth/magic-link-form.tsx menangani input email, tombol kirim dengan loading state, dan banner konfirmasi interaktif saat link terkirim.
4. Integrasi: Pertahankan seluruh fungsi sebelumnya (Email/Password & GitHub OAuth) tanpa konflik.

STRUKTUR 3 BERKAS YANG WAJIB DIBUAT/DIPERBARUI:

BERKAS 1: src/actions/auth.ts (Penambahan Action)
- Tambahkan sendMagicLinkAction(prevState: unknown, formData: FormData):
  Validasi email via Zod. Panggil supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: \`\${origin}/auth/callback\` } }).
  Kembalikan status { success: true, message: 'Tautan login telah dikirimkan ke email Anda!' } atau pesan error.

BERKAS 2: src/components/auth/magic-link-form.tsx ('use client')
- Input alamat email dengan ikon Mail.
- Tombol kirim "Kirim Tautan Magic Link" dengan spinner loading.
- Tampilan notifikasi sukses yang informatif: "Silakan periksa kotak masuk email Anda dan klik tautan untuk masuk instan tanpa password."

BERKAS 3: src/app/(auth)/login/page.tsx
- Tambahkan bagian formulir Magic Link pada kartu autentikasi, berdampingan dengan Email/Password dan GitHub OAuth.`,
            checkpoint: "Ketikkan email Anda pada form Magic Link di http://localhost:3000/login, lalu klik 'Kirim Tautan'. Cek inbox email Anda (atau Supabase Inbucket jika di local Supabase CLI). Klik tautan verifikasi, dan peramban akan langsung login otomatis ke /dashboard tanpa mengetik password!",
            tip: "Magic Link menggunakan rute callback yang sama (/auth/callback) yang telah kita buat pada Tahap 3, membuktikan efisiensi arsitektur modular!",
            outcome: {
              hasUiImpact: true,
              summary: "Menambahkan autentikasi tanpa kata sandi (Magic Link OTP) dan memasang formulirnya ke halaman /login.",
              deliverables: [
                {
                  item: "src/actions/auth.ts",
                  description: "Menambahkan sendMagicLinkAction() yang memanggil supabase.auth.signInWithOtp() dengan emailRedirectTo ke /auth/callback."
                },
                {
                  item: "src/components/auth/magic-link-form.tsx",
                  description: "Form input email + tombol 'Kirim Tautan Magic Link' beserta banner notifikasi sukses pengiriman email."
                },
                {
                  item: "src/app/(auth)/login/page.tsx",
                  description: "Merender form Magic Link berdampingan dengan Email/Password dan GitHub OAuth."
                }
              ],
              whereToSee: "Buka halaman http://localhost:3000/login di peramban.",
              uiDescription: "Di halaman /login kini tersedia input email Magic Link dengan ikon Mail. Setelah dikirim, muncul banner konfirmasi sukses untuk membuka tautan di kotak masuk email."
            }
          },
          {
            stepNumber: 5,
            title: "Tahap 5: Penyatuan Antarmuka (Unified Auth Portal) & Navigasi Root",
            badge: "Unified Portal & Polishing",
            description: "Mengonsolidasikan ketiga model autentikasi ke dalam satu kartu elegan terpadu (UnifiedAuthCard) dengan Tabs Shadcn UI, serta memperbarui Root Landing Page (src/app/page.tsx) dengan navigasi adaptif.",
            manualAction: {
              required: false,
              title: "Tidak Perlu Koding Manual — 100% Diotomasi oleh AI Agent",
              description: "AI Agent akan mengonsolidasikan seluruh metode login ke dalam satu kartu terpadu (src/components/auth/unified-auth-card.tsx) berbasis Shadcn Tabs, serta memperbarui landing page src/app/page.tsx sesuai Root Navigation Rule."
            },
            targetFiles: [
              "src/components/auth/unified-auth-card.tsx",
              "src/app/(auth)/login/page.tsx",
              "src/app/page.tsx"
            ],
            prompt: `Bertindaklah sebagai Senior Full-Stack Security Engineer & Next.js 16 Specialist.
Tugas Anda adalah menyelesaikan Tahap 5: Menyatukan seluruh model autentikasi ke dalam Unified Auth Portal berestetika premium menggunakan Shadcn UI Tabs, serta mematuhi ROOT NAVIGATION RULE pada src/app/page.tsx.

LANGKAH PRE-KONDISI & DEPENDENSI:
1. Pastikan komponen Tabs dan Separator Shadcn UI sudah terpasang:
   npx shadcn@latest add tabs separator

BATASAN ARSITEKTUR KETAT:
1. UI Estetika Premium: UnifiedAuthCard harus memukau (glassmorphism bg-card/80 backdrop-blur-md, border tipis border-border/80, shadow-xl, transisi halus).
2. Tab Switcher: Tab 1 "Kredensial (Email / NIM)" dan Tab 2 "Magic Link" di bawah tombol GitHub OAuth 1-Click.
3. Root Navigation Rule (WAJIB): src/app/page.tsx (halaman root /) TIDAK BOLEH membiarkan user bingung. Cek sesi di Server Component: jika sudah login tampilkan CTA "Buka Dashboard Tugas →" (/dashboard), jika belum tampilkan Hero CTA "Mulai Perjalanan Serverless →" (/login).
4. Sempurnakan seluruh tipe TypeScript tanpa ada tipe 'any'.

STRUKTUR 3 BERKAS YANG WAJIB DIBUAT/DIPERBARUI:

BERKAS 1: src/components/auth/unified-auth-card.tsx ('use client')
- Satukan GithubLoginButton di bagian atas dengan badge "1-Click Social OAuth".
- Garis pemisah estetik Separator dengan label "Atau pilih metode login".
- Tabs Shadcn UI dengan tab trigger: "Kredensial (Email / NIM)" (ikon Kunci) dan "Magic Link" (ikon Sparkles/Mail).
- Pasang EmailPasswordForm di Tab 1 (mendukung input Email publik maupun NIM) dan MagicLinkForm di Tab 2.

BERKAS 2: src/app/(auth)/login/page.tsx
- Server Component: Validasi getUser(). Jika user aktif, redirect('/dashboard').
- Render UnifiedAuthCard di tengah layar dengan background gradien ambient yang menawan, logo aplikasi, dan tautan kembali ke beranda.

BERKAS 3: src/app/page.tsx (ROOT NAVIGATION RULE)
- Server Component: Panggil getUser() dari Supabase SSR.
- Perbarui Hero Section: Tombol CTA cerdas yang langsung mengarahkan user login ke /dashboard, atau user tamu ke /login. Navbar menampilkan status user (avatar/nama) jika sudah login, atau tombol "Masuk" jika tamu.`,
            checkpoint: "Buka http://localhost:3000/. Verifikasi bahwa halaman utama mendeteksi status sesi Anda dan menyediakan tombol CTA yang sesuai. Kunjungi http://localhost:3000/login untuk melihat Unified Auth Portal lengkap dengan 3 metode login (GitHub, Kredensial Email/NIM, dan Magic Link) yang berfungsi harmonis tanpa bug!",
            tip: "Seluruh tahapan kini tuntas 100%! Proyek Anda memiliki sistem autentikasi kelas industri yang aman, responsif, dan siap untuk deployment Vercel.",
            outcome: {
              hasUiImpact: true,
              summary: "Menyatukan seluruh metode autentikasi ke dalam UnifiedAuthCard berbasis Shadcn Tabs di /login dan memperbarui Landing Page root / sesuai status sesi user.",
              deliverables: [
                {
                  item: "src/components/auth/unified-auth-card.tsx",
                  description: "Komponen portal terpadu dengan tombol GitHub OAuth 1-Click, pembatas, dan Tabs Shadcn ('Kredensial' vs 'Magic Link')."
                },
                {
                  item: "src/app/(auth)/login/page.tsx",
                  description: "Merender <UnifiedAuthCard /> di tengah layar bergradien dengan logo dan link kembali ke beranda."
                },
                {
                  item: "src/app/page.tsx",
                  description: "Root Landing Page dengan tombol CTA cerdas menuju /dashboard (jika login) atau /login (jika tamu)."
                }
              ],
              whereToSee: "Lihat http://localhost:3000/ (Hero CTA adaptif & status user) dan http://localhost:3000/login (Unified Auth Portal lengkap).",
              uiDescription: "Portal /login tampak rapi dengan tab switcher halus untuk memilih metode Kredensial (Email/NIM) atau Magic Link di bawah tombol GitHub OAuth; root '/' otomatis menyesuaikan tombol CTA berdasarkan status sesi."
            }
          }
        ]
      },
      warningZone: {
        title: "Perhatian Kritis: Bahaya Redirect URL Mismatch di Supabase",
        desc: "Jika Anda tidak mendaftarkan http://localhost:3000/auth/callback ke tab Authentication ➔ URL Configuration ➔ Redirect URLs pada Supabase Dashboard, GitHub OAuth dan Magic Link akan menolak login dan melempar error 'redirect_uri_mismatch'!"
      }
    },
    mission: {
      taskTitle: "Misi Minggu 5: Implementasi Multi-Provider Authentication & Proxy Session Refresher",
      taskDesc: "Lanjutkan pengerjaan Proyek Akhir resmi Anda dari branch feature/supabase-database-schema. Bangun Unified Auth Portal (GitHub OAuth, Dual-Identifier Email/NIM, dan Magic Link), buat Next.js 16 Proxy session refresher (src/proxy.ts), amankan rute dashboard, dan sinkronkan profil pengguna ke public.profiles.",
      definitionOfDone: [
        "Unified Auth Portal Aktif: Halaman /login menampilkan tombol GitHub OAuth 1-Click, tab Kredensial (Email / NIM), dan tab Magic Link passwordless.",
        "Pendaftaran & Login Kredensial Berfungsi: Pengguna dapat masuk dengan email maupun NIM institusi (auto-alias) dan dialihkan ke /dashboard.",
        "GitHub OAuth Handshake Sukses: Integrasi GitHub OAuth App berhasil menukar kode otorisasi sementara menjadi sesi kuki resmi di /auth/callback.",
        "Magic Link OTP Terkirim: Pengguna dapat meminta tautan masuk ajaib dan diverifikasi tanpa perlu mengingat kata sandi.",
        "Next.js 16 Proxy Route Guard (src/proxy.ts): Tamu yang belum login otomatis dialihkan (307) saat mengakses /dashboard, dan pengguna login dialihkan dari /login ke /dashboard tanpa peringatan deprecation.",
        "Otomasi Sinkronisasi Profil: Trigger PostgreSQL on_auth_user_created otomatis menyalin data akun baru ke tabel public.profiles dengan aman."
      ],
      gitBranchTask: "git checkout -b feature/unified-multi-provider-auth"
    },
    quiz: {
      totalQuestions: 7,
      passingScore: 80,
      questions: [
        {
          id: 1,
          question: "Bandingkan 3 model autentikasi: ID Institusi (NIM/NIDN), Email & Password, dan Social OAuth (GitHub)! Dalam skenario bisnis apa masing-masing model paling tepat digunakan, dan mengapa aplikasi SaaS developer memilih GitHub OAuth alih-alih membuat form registrasi sendiri?",
          rubric: "Mahasiswa harus menjelaskan bahwa ID Institusi cocok untuk jaringan tertutup akademik dengan kontrol 100%, Email/Password untuk B2C universal dengan liabilitas hash tinggi, dan Social OAuth untuk SaaS developer karena menawarkan zero password liability, profil terverifikasi instan, serta eliminasi drop-off pendaftaran (1-click login).",
          keyConcepts: ["ID Institusi", "Email & Password", "Social OAuth", "Zero Password Liability", "1-Click Frictionless Conversion"],
          weight: 15,
          socraticHint: "Mengapa aplikasi seperti Vercel dan Railway lebih menyukai Anda login dengan GitHub daripada menyuruh Anda mengisi formulir pendaftaran 10 baris dengan password baru?"
        },
        {
          id: 2,
          question: "Mengapa arsitektur komputasi Serverless yang bersifat stateless (scale-to-zero) mewajibkan penggunaan Stateless JWT dan bukannya sistem sesi stateful tradisional di memori RAM server?",
          rubric: "Mahasiswa harus menjelaskan bahwa serverless function menyala dan mati secara independen tanpa memori RAM bersama (shared memory), sehingga JWT yang memuat identitas dan ditandatangani secara kriptografis (HMAC-SHA256) memungkinkan verifikasi instan tanpa lookup database terpusat.",
          keyConcepts: ["Stateless", "scale-to-zero", "ketiadaan shared memory RAM", "verifikasi kriptografis signature", "RFC 7519 JWT"],
          weight: 15,
          socraticHint: "Apa yang terjadi pada data sesi yang tersimpan di memori server Express/Node.js ketika instance serverless dimatikan ke 0 instance saat tidak ada pengunjung?"
        },
        {
          id: 3,
          question: "Uraikan 6 langkah alur kerja Authorization Code Grant pada GitHub OAuth 2.0, dan jelaskan mengapa GitHub mengirimkan 'authorization code' sementara ke Route Handler alih-alih langsung memberikan access token ke browser pengguna!",
          rubric: "Mahasiswa harus merinci 6 tahap pertukaran (Browser ➔ GitHub consent ➔ Redirect membawa code ➔ Route Handler menukar code ➔ Supabase kontak GitHub API ➔ Set-Cookie sesi), serta menjelaskan risiko kebocoran token di peramban jika token dikirim langsung (URL leakage/XSS).",
          keyConcepts: ["Authorization Code Flow", "6 langkah pertukaran", "pencegahan token leakage", "Route Handler /auth/callback", "exchangeCodeForSession"],
          weight: 15,
          socraticHint: "Jika GitHub langsung menaruh access token rahasia di URL hash browser pengguna (#access_token=...), apa bahaya yang mengintai jika halaman tersebut memiliki script pelacak atau ekstensi peramban pihak ketiga?"
        },
        {
          id: 4,
          question: "Mengapa dokumentasi resmi Supabase melarang keras penggunaan 'supabase.auth.getSession()' di Next.js 16 Proxy (src/proxy.ts) dan mewajibkan 'supabase.auth.getUser()'? Jelaskan celah keamanan apa yang dapat terjadi!",
          rubric: "Mahasiswa harus menjelaskan getSession() hanya membaca dan mendecode JWT dari cookie lokal tanpa menghubungi auth server Supabase sehingga buta terhadap akun yang diblokir/password yang diubah, sedangkan getUser() memvalidasi integritas sesi langsung ke server Supabase secara real-time.",
          keyConcepts: ["getSession anti-pattern", "getUser server-validated", "session revocation", "akun terblokir", "integritas sesi real-time"],
          weight: 15,
          socraticHint: "Jika seorang karyawan dipecat dan akunnya dinonaktifkan di database Supabase oleh admin, apa yang terjadi jika aplikasi hanya memeriksa cookie lokal menggunakan getSession()?"
        },
        {
          id: 5,
          question: "Mengapa fungsi pembantu 'updateSession' di Next.js 16 Proxy (src/proxy.ts, konvensi resmi pengganti middleware.ts) wajib menuliskan token yang diperbarui ke 'request.cookies' sekaligus 'response.cookies' secara simultan?",
          rubric: "Mahasiswa harus menjelaskan bahwa request.cookies perlu diperbarui agar Server Component (RSC) yang akan dirender langsung membaca token baru, sedangkan response.cookies perlu diperbarui agar browser pengguna menyimpan header Set-Cookie untuk request selanjutnya.",
          keyConcepts: ["updateSession", "src/proxy.ts", "Next.js 16 proxy convention", "dual-cookie sync", "request.cookies untuk RSC", "response.cookies untuk browser", "Set-Cookie header"],
          weight: 10,
          socraticHint: "Jika proxy memperbarui token sesi tetapi hanya menuliskannya ke objek NextResponse, apa yang dibaca oleh Server Component (RSC) yang dieksekusi tepat setelah proxy selesai?"
        },
        {
          id: 6,
          question: "Jelaskan alasan arsitektural di balik pemisahan skema 'auth.users' dan 'public.profiles', serta mengapa pembuatan baris profil pengguna wajib didelegasikan ke Database Trigger PostgreSQL daripada ditulis di kode aplikasi web!",
          rubric: "Mahasiswa harus menjelaskan isolasi keamanan skema auth internal dari modifikasi sembarangan, relasi FK ON DELETE CASCADE, serta jaminan atomik Database Trigger yang pasti berjalan pada semua metode pendaftaran (OAuth, Magic Link) tanpa risiko kegagalan koneksi di aplikasi.",
          keyConcepts: ["Pemisahan skema auth vs public", "ON DELETE CASCADE", "Database Trigger AFTER INSERT", "SECURITY DEFINER", "inkonsistensi pendaftaran OAuth"],
          weight: 15,
          socraticHint: "Jika pengguna mendaftar via GitHub OAuth dan koneksi internet pengguna terputus saat peramban diarahkan kembali ke aplikasi Anda, apa yang terjadi pada profilnya jika kodenya ditulis di Server Action vs jika ditangani oleh PostgreSQL Trigger?"
        },
        {
          id: 7,
          question: "Mengapa token otentikasi sesi di Next.js 16 disimpan di dalam HTTP-only Cookies, bukan di 'localStorage' peramban? Vektor serangan siber apa yang berhasil ditangkal oleh atribut HttpOnly dan SameSite=Lax?",
          rubric: "Mahasiswa harus menjelaskan bahwa localStorage rentan terhadap pencurian script jahat melalui Cross-Site Scripting (XSS) karena dapat dibaca via JavaScript, sedangkan HttpOnly memblokir akses JavaScript secara absolut. Atribut SameSite=Lax mencegah serangan Cross-Site Request Forgery (CSRF).",
          keyConcepts: ["HTTP-only Cookies", "localStorage vs Cookies", "mitigasi XSS attack", "mitigasi CSRF", "SameSite=Lax", "kriptografi sesi aman"],
          weight: 15,
          socraticHint: "Jika website Anda secara tidak sengaja memuat pustaka JavaScript pihak ketiga yang disusupi malware, apa yang terjadi pada token pengguna jika token disimpan di localStorage vs jika disimpan di cookie HttpOnly?"
        }
      ]
    }
  },
  {
    id: 6,
    worldId: "world-1",
    worldTitle: "Dunia 1: Fondasi & Backend Serverless",
    weekNumber: 6,
    title: "Integrasi CRUD End-to-End: Server Actions vs REST API Route Handlers & Keamanan API",
    subtitle: "Membangun arsitektur ganda (Web BFF via Server Actions & Universal REST API via Route Handlers), validasi Zod terbagi, proteksi Bearer Token JWT, CORS, otorisasi multi-role (Admin vs Member), dan URL as State.",
    cpmk: "Mahasiswa mampu merancang arsitektur data ganda (Server Actions untuk Web dan REST API Route Handlers untuk Mobile/Universal Clients), mengamankan endpoint publik dengan Bearer Token JWT Supabase, CORS headers, mitigasi abuse, validasi skema Zod, menegakkan otorisasi multi-role (Admin vs Member) pada Server Actions dan PostgreSQL RLS, serta mengelola URL search params untuk filter dan pagination.",
    cpmkPoints: [
      {
        code: "CPMK 6.1",
        badge: "BFF vs Universal REST",
        title: "Perancangan Arsitektur Ganda (Web BFF & Mobile REST API)",
        desc: "Merancang arsitektur data hibrida yang memisahkan `Server Actions` (Web BFF tanpa bundle) dari `Next.js 16 Route Handlers` (`/api/v1/*`) untuk melayani klien mobile multi-platform (*Flutter, React Native, cURL*).",
        keywords: ["Dual Architecture", "Server Actions (BFF)", "Route Handlers", "Universal REST API", "Mobile-Ready Backend"]
      },
      {
        code: "CPMK 6.2",
        badge: "DRY Schema & RFC 7807",
        title: "Standarisasi Validasi Terbagi (Shared Zod) & Kontrak Respons",
        desc: "Menerapkan prinsip *Don't Repeat Yourself (DRY)* dengan skema `Zod safeParse()` terpusat serta menstandarisasi format respons JSON semantik berbasis spesifikasi `RFC 7807` dan status codes (`200`, `201`, `400`, `401`, `422`).",
        keywords: ["Shared Zod Schemas", "Zod safeParse", "RFC 7807 Contract", "HTTP Status Codes", "DRY Principle"]
      },
      {
        code: "CPMK 6.3",
        badge: "Bearer JWT, CORS & RBAC",
        title: "Pengamanan Endpoint & Otorisasi Berbasis Peran (Bearer JWT, CORS & Pragmatic RBAC)",
        desc: "Mengamankan endpoint publik menggunakan autentikasi stateless `Authorization: Bearer <jwt>`, penanganan `OPTIONS Preflight CORS`, isolasi `Row Level Security (RLS)`, pencegahan kebocoran `SERVICE_ROLE_KEY`, serta menegakkan otorisasi multi-role (`admin` dengan super-access dan `member` dengan batas kepemilikan baris).",
        keywords: ["Bearer Token JWT", "CORS Preflight (OPTIONS)", "PostgreSQL RLS", "Pragmatic RBAC", "Admin vs Member", "Anti-ServiceRole Leak"]
      },
      {
        code: "CPMK 6.4",
        badge: "URL as State & Pagination",
        title: "Sinkronisasi State Pencarian (URL as State) & Supabase Pagination",
        desc: "Mengelola state pencarian dan penyaringan di server via `URLSearchParams` dengan teknik *debounced input (300ms)* serta mengoptimasi eksekusi pagination range query Supabase `range(from, to)` berskala jutaan baris.",
        keywords: ["URL as State", "URLSearchParams", "Debounced Search (300ms)", "Supabase Range Query", "Server-Side Filtering"]
      }
    ],
    duration: "150 Menit Lab + 180 Menit Mandiri",
    xp: 400,
    concepts: {
      summary: "Membangun aplikasi modern menuntut fleksibilitas arsitektur ganda: Web Dashboard yang cepat dan reaktif menggunakan React Server Components & Server Actions (BFF Pattern), serta RESTful API Route Handlers berbasis standar HTTP untuk melayani Klien Mobile (Flutter/React Native) dan integrasi publik. Seluruh endpoint publik diamankan dengan verifikasi Bearer Token JWT, kebijakan CORS lintas-domain, otorisasi multi-role (Admin vs Member) pada Server Actions dan database Row Level Security (RLS) PostgreSQL, serta sinkronisasi state pencarian dan pagination melalui URL search parameters.",
      points: [
        { title: "Dual Architecture: BFF vs Universal REST API", desc: "Server Actions untuk internal web dengan 0-bundle dan progressive enhancement; Route Handlers (route.ts) untuk melayani aplikasi mobile Flutter/React Native dengan format JSON standar." },
        { title: "DRY Validation: Shared Zod Schemas", desc: "Satu skema Zod (taskSchema) memvalidasi form web via Server Action dan memvalidasi payload request.json() di REST Route Handler secara konsisten." },
        { title: "Optimal REST API Security & Multi-Role RBAC", desc: "Autentikasi stateless via header Authorization: Bearer <jwt>, penanganan CORS Preflight OPTIONS, isolasi RLS, dan penegakan peran Admin vs Member." },
        { title: "URL as State & Server-Side Filtering", desc: "Sinkronisasi kata kunci pencarian dan pagination di URL search params (?search=...&page=...) dengan input debounced 300ms dan Supabase range queries." }
      ],
      diagramNote: "Mobile Client (Bearer JWT) ➔ OPTIONS Preflight (CORS) ➔ Route Handler (Zod safeParse) ➔ Supabase Auth (getUser) ➔ Pragmatic RBAC (Admin vs Member) ➔ PostgreSQL RLS (auth.uid) ➔ JSON RFC 7807 Response",
      deepDiveSections: [
        {
          title: "1. Arsitektur Komputasi Ganda: Paradigma Monolith Modern Next.js vs Decoupled REST API",
          badge: "Pilar 1: Fondasi Komputasi Ganda",
          content: "Next.js 16 mengusung paradigma **'Unified Full-Stack Monolith'**: satu arsitektur aplikasi tunggal terpadu yang menyatukan rendering antarmuka di sisi server (`React Server Components`), eksekusi mutasi data aman (`Server Actions`), akses database langsung via `@supabase/ssr`, dan manajemen status URL (`URL as State`). Pendekatan ini meniadakan latensi bolak-balik jaringan (*round-trip latency*) dan menghasilkan `0 kB JavaScript bundle` untuk logika pemuatan data di peramban.\n\n" +
                   "Namun, saat sistem dituntut melayani klien native multi-platform (`Flutter`, `React Native`, `iOS/Android`, maupun automasi `cURL`/webhook eksternal), arsitektur monolith web murni menghadapi **keterbatasan protokol komputasi**: klien non-web tidak memiliki *reconciler* Virtual DOM React untuk mencerna stream instruksi `Flight RPC` dan tidak berbagi sesi kuki peramban (*browser cookie jar*).\n\n" +
                   "Oleh karena itu, kita merancang **Arsitektur Ganda (Hybrid Dual-Architecture)**: memadukan efisiensi **Full-Stack Monolith Web** untuk pengguna internal peramban dengan **Universal REST API Route Handlers** (`/api/v1/*`) terstandarisasi untuk ekosistem mobile dan integrasi pihak ketiga.",
          subpoints: [
            {
              label: "Paradigma Full-Stack Monolith Modern: Anatomi, Keunggulan & Protokol Flight RPC",
              text: "1. Definisi Unified Monolith di Next.js 16:\n" +
                    "Monolith modern **BUKAN** arsitektur usang (*legacy*) era MVC klasik yang serba lambat. Di Next.js App Router, seluruh siklus komputasi web—mulai dari kueri database `PostgreSQL`, autentikasi kuki server, rendering HTML komponen, hingga mutasi data—terkolokasi dalam satu proyek terpadu tanpa lapisan *glue code* atau DTO manual yang membingungkan.\n\n" +
                    "2. 4 Keunggulan Utama Monolith Modern:\n" +
                    "- **Zero-Bundle Data Fetching**: `React Server Components (RSC)` mengeksekusi kueri Supabase langsung di server, menghasilkan `0 kB JavaScript bundle` ke peramban untuk pemuatan data.\n" +
                    "- **End-to-End Type Safety**: Perubahan tipe data pada skema database langsung terdeteksi oleh TypeScript hingga ke formulir UI tanpa generator OpenAPI.\n" +
                    "- **Colocation & Zero API Waterfall**: Mutasi form dan pemuatan data berada berdampingan di server, meniadakan latensi bolak-balik jaringan yang berulang.\n" +
                    "- **Sesi Kuki Otomatis (HttpOnly)**: Autentikasi sesi dikelola otomatis oleh *browser cookie jar*, kebal dari pencurian token via skrip XSS peramban.\n\n" +
                    "3. Mekanisme Komunikasi Internal (React Flight RPC):\n" +
                    "Saat form web memicu Server Action (`'use server'`), browser mengirimkan request HTTP POST dengan header `Next-Action: <hash>`. Server mengeksekusi mutasi, memanggil `revalidatePath('/tasks')`, dan merespons dengan stream protokol **React Flight** (instruksi diff Virtual DOM) yang langsung memperbarui tampilan tanpa *full page reload*.\n\n" +
                    "4. Blueprint Teknis: 5 Komponen & Berkas Pembangun CRUD Monolith Web:\n" +
                    "- **Prasyarat Proyek**: Pemasangan pustaka `use-debounce` (`npm install use-debounce`) dan komponen atomik Shadcn UI (`npx shadcn@latest add button card input label badge table`).\n" +
                    "- **Berkas 1 (Kontrak Validasi)**: `src/lib/schemas.ts` — Skema Zod terpusat (`taskSchema`) sebagai *Single Source of Truth* validasi input di server, mendukung field opsional `project_id`.\n" +
                    "- **Berkas 2 (Server Actions Mutasi)**: `src/actions/tasks.ts` — Mutasi data sisi server (`'use server'`) membaca kuki sesi (`@supabase/ssr`), menyelaraskan `project_id` via helper auto-provisioning `resolveTargetProjectId`, mengeksekusi kueri PostgreSQL, dan memicu `revalidatePath('/tasks')`.\n" +
                    "- **Berkas 3 (Form Feedback Interaktif)**: `src/components/tasks/task-form.tsx` — Client Component (`'use client'`) memanfaatkan hook React 19 `useActionState` dan `useFormStatus` untuk indikator pending tanpa *full page reload*.\n" +
                    "- **Berkas 4 (Sinkronisasi Filter URL)**: `src/components/tasks/task-search-input.tsx` — Client Component yang menyinkronkan ketikan ke URL Search Params (`?search=...`) dengan jeda *debounce* `300ms`.\n" +
                    "- **Berkas 5 (Halaman Dashboard RSC)**: `src/app/(dashboard)/tasks/page.tsx` — Server Component membaca props asinkron `const { search, page } = await searchParams;`, kueri Supabase `.range(from, to)`, serta kontrol pagination.\n" +
                    "- **Konsistensi Relasi 3-Tier (Modul 4)**: Karena skema DDL menetapkan `tasks.project_id NOT NULL REFERENCES projects(id)`, Server Action dan REST API menyertakan helper cerdas `resolveTargetProjectId` untuk mengaitkan tugas ke proyek aktif user atau membuatkan proyek default (`Proyek Utama (General)`) secara otomatis jika `project_id` belum ditentukan klien.",
              code: `// src/actions/tasks.ts ('use server' - Mutasi Monolith Web)
import { revalidatePath } from 'next/cache';
import { createClient } from '@/utils/supabase/server';
import { taskSchema } from '@/lib/schemas';

// Helper Resolusi Relasi 3-Tier: Menjamin tasks.project_id selalu terisi UUID sah (Modul 4)
async function resolveTargetProjectId(supabase: any, userId: string, customProjectId?: string): Promise<string> {
  if (customProjectId) return customProjectId;
  const { data: existingProject } = await supabase
    .from('projects')
    .select('id')
    .eq('user_id', userId)
    .limit(1)
    .maybeSingle();

  if (existingProject?.id) return existingProject.id;

  // Auto-provisioning proyek default jika user baru pertama kali menambahkan tugas
  const { data: newProject, error } = await supabase
    .from('projects')
    .insert({
      user_id: userId,
      title: 'Proyek Utama (General)',
      description: 'Proyek inisialisasi otomatis untuk tugas baru'
    })
    .select('id')
    .single();

  if (error || !newProject) throw new Error('Gagal menginisialisasi proyek induk');
  return newProject.id;
}

export async function createTaskAction(prevState: unknown, formData: FormData) {
  // 1. Baca sesi login langsung dari HTTP-only cookies di server
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: 'Sesi login telah habis' };

  // 2. Validasi data form di sisi server
  const parsed = taskSchema.safeParse({
    title: formData.get('title'),
    priority: formData.get('priority') || 'medium',
    project_id: formData.get('project_id') || undefined,
  });
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors };
  }

  // 3. Resolusi project_id induk agar mematuhi konstrain NOT NULL relasi 3-tier
  const resolvedProjectId = await resolveTargetProjectId(supabase, user.id, parsed.data.project_id);

  // 4. Mutasi langsung ke PostgreSQL Supabase
  await supabase.from('tasks').insert({
    ...parsed.data,
    project_id: resolvedProjectId,
    user_id: user.id
  });

  // 5. Invalidation Cache: Kirim React Flight RPC diff ke peramban
  revalidatePath('/tasks');
  return { success: true, message: 'Tugas berhasil ditambahkan!' };
}`,
              language: "typescript",
              caption: "Anatomi Mutasi Monolith Web Menggunakan Server Actions dan Flight RPC"
            },
            {
              label: "Keterbatasan Monolith pada Mobile & Blueprint Teknis Decoupled Universal REST API",
              text: "1. Titik Batas Monolith: Mengapa Klien Mobile Tidak Bisa Memakai Server Actions?:\n" +
                    "- **Ketiadaan React Reconciler**: Aplikasi mobile native (`Flutter`, `Kotlin Android`, `Swift iOS`) tidak memiliki engine Virtual DOM React untuk mencerna stream instruksi Flight RPC yang dihasilkan Server Actions.\n" +
                    "- **Keterikatan pada Kuki Peramban**: Server Actions mengandalkan otomatisasi cookie jar browser. Klien mobile beroperasi secara terpisah dan membutuhkan token JWT stateless pada header `Authorization: Bearer <token>`.\n" +
                    "- **Kebutuhan Kontrak Universal**: Klien mobile dan pihak ketiga (webhook/cURL) menuntut payload data universal: `application/json` murni dengan status code HTTP standar via Route Handlers (`src/app/api/.../route.ts`).\n\n" +
                    "2. Blueprint Teknis: 6 Komponen & Berkas Pembangun Decoupled Universal REST API:\n" +
                    "- **Prasyarat Konfigurasi**: Sediakan environment variables (`NEXT_PUBLIC_SUPABASE_URL` & `ANON_KEY`) dan pastikan `Row Level Security (RLS)` PostgreSQL aktif.\n" +
                    "- **Berkas 1 (Helper Respons & CORS)**: `src/lib/api-response.ts` — Mendeklarasikan objek `corsHeaders` (`Access-Control-Allow-*`), helper `apiSuccess()`, dan standarisasi IETF RFC 7807 `apiError()`.\n" +
                    "- **Berkas 2 (Gatekeeper Keamanan)**: `src/lib/api-auth.ts` — Fungsi `verifyApiAuth(request)` yang mengekstrak Bearer Token dari header, memvalidasi tanda tangan JWT ke `supabase.auth.getUser(token)`, dan menginisialisasi client Supabase dengan menyematkan token user agar Row Level Security (RLS) PostgreSQL aktif (menolak keras kebocoran `SERVICE_ROLE_KEY`).\n" +
                    "- **Berkas 3 (Route Koleksi)**: `src/app/api/v1/tasks/route.ts` — Menangani method `OPTIONS` (preflight CORS 204), `GET` (membaca searchParams, filter status, dan pagination range), serta `POST` (membaca request.json(), validasi Zod safeParse, dan insert user_id).\n" +
                    "- **Berkas 4 (Route Item Dinamis)**: `src/app/api/v1/tasks/[id]/route.ts` — Menangani parameter dinamis asinkron Next.js 16 (`const { id } = await params;`), method `OPTIONS`, `GET` by ID, `PUT` (update parsial via `taskUpdateSchema`), dan `DELETE` (penghapusan aman).\n" +
                    "- **Berkas 5 (Mobile API Playground Sandbox)**: `src/app/(dashboard)/tasks/api-tester/page.tsx` — Client Component di browser untuk menguji endpoint REST API secara visual (pemilih method HTTP, tombol ambil token sesi otomatis, editor request body JSON, dan inspektur respons status code semantik).\n" +
                    "- **Berkas 6 (Navigasi Beranda Cerdas)**: `src/app/page.tsx` — Hero CTA yang menghubungkan pengguna ke Dashboard Web Monolith (`/tasks`) dan Mobile API Tester (`/tasks/api-tester`).\n\n" +
                    "3. Menyatukan Dua Dunia via Prinsip DRY (Don't Repeat Yourself):\n" +
                    "Meskipun jalur komputasi terpisah (Web via Flight RPC vs Mobile via REST JSON), aturan bisnis (*business rules*) **DILARANG KERAS** diduplikasi. Skema Zod dideklarasikan satu kali saja di `src/lib/schemas.ts` dan diimpor bersama oleh Server Action form web serta Route Handler REST API.",
              code: `// src/lib/schemas.ts (Shared Single Source of Truth)
import { z } from 'zod';

export const taskSchema = z.object({
  title: z
    .string()
    .min(3, 'Judul tugas minimal 3 karakter')
    .max(100, 'Judul tugas maksimal 100 karakter'),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  status: z.enum(['pending', 'in_progress', 'completed']).default('pending'),
  // Opsional dari klien; diselesaikan otomatis oleh backend ke UUID proyek aktif user (Relasi 3-Tier)
  project_id: z.string().uuid('Project ID wajib berupa UUID yang sah').optional(),
});

export const taskUpdateSchema = taskSchema.partial();
export type TaskInput = z.infer<typeof taskSchema>;
export type TaskUpdateInput = z.infer<typeof taskUpdateSchema>;`,
              language: "typescript",
              caption: "Skema Zod Tunggal yang Dibagikan (DRY) Antara Form Web dan REST API"
            },
            {
              label: "Standarisasi Format Respons RESTful & HTTP Status Code Semantics (RFC 7807)",
              text: "1. Kebutuhan Kontrak Respons Terstandarisasi:\n" +
                    "Aplikasi mobile (seperti parser model Dart di Flutter) rentan mengalami *fatal crash* jika struktur respons error berubah-ubah secara acak. Oleh karena itu, kita mengadopsi spesifikasi industri baku **IETF RFC 7807 (Problem Details for HTTP APIs)**.\n\n" +
                    "2. 5 Properti Baku Format RFC 7807:\n" +
                    "- **`type`**: URI identifier jenis kesalahan (contoh: `https://httpstatuses.com/422`).\n" +
                    "- **`title`**: Kode ringkas kesalahan dalam format SCREAMING_SNAKE_CASE (contoh: `VALIDATION_ERROR`).\n" +
                    "- **`status`**: HTTP Status Code numerik yang sinkron dengan status header HTTP (contoh: `422`).\n" +
                    "- **`detail`**: Penjelasan kesalahan yang ramah dibaca manusia (contoh: `Input data tidak memenuhi validasi skema`).\n" +
                    "- **`errors`**: Objek rincian kesalahan per-kolom (*field-level errors*) dari Zod (`{ title: ['Judul minimal 3 karakter'] }`).\n\n" +
                    "3. Semantika Status Code HTTP:\n" +
                    "Dilarang keras mengembalikan HTTP 200 OK jika terjadi kesalahan (*anti-pattern*: `{ status: 200, error: 'Password salah' }`). Gunakan kode status resmi:\n" +
                    "- **`200 OK`**: Pembacaan data (`GET`) atau pembaruan sukses (`PUT`).\n" +
                    "- **`201 Created`**: Pembuatan entitas baru berhasil (`POST`).\n" +
                    "- **`400 Bad Request`**: Format JSON rusak atau *malformed syntax*.\n" +
                    "- **`401 Unauthorized`**: Kredensial Bearer Token tidak ada atau kedaluwarsa.\n" +
                    "- **`404 Not Found`**: Data dengan ID spesifik tidak ditemukan di database.\n" +
                    "- **`422 Unprocessable Content`**: Data tidak lolos validasi skema Zod.\n" +
                    "- **`500 Internal Server Error`**: Kesalahan sistem serverless / database terputus.",
              code: `// src/lib/api-response.ts (Helper Respons Baku RFC 7807)
import { NextResponse } from 'next/server';

export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

// 1. Format Standar Respons Sukses (200 OK / 201 Created):
export function apiSuccess<T>(data: T, meta?: unknown, status = 200) {
  return NextResponse.json({ status: 'success', data, meta }, { status, headers: corsHeaders });
}

// 2. Format Standar Respons Error IETF RFC 7807:
export function apiError(detail: string, code = 'BAD_REQUEST', status = 400, errors?: unknown) {
  return NextResponse.json({
    type: \`https://httpstatuses.com/\${status}\`,
    title: code,
    status,
    detail,
    errors
  }, { status, headers: corsHeaders });
}`,
              language: "typescript",
              caption: "Helper Standarisasi Respons Sukses dan Kontrak Error RFC 7807"
            }
          ],
          comparisonTable: {
            headers: ["Karakteristik", "Server Actions ('use server')", "REST Route Handlers (/api/...)", "Supabase PostgREST (Direct)"],
            rows: [
              ["Target Klien Utama", "Web Internal Next.js (Dashboard)", "Universal: Mobile, Web, Webhook, API Publik", "Aplikasi Mobile / Frontend Client Langsung"],
              ["Format Pertukaran Data", "React Flight RPC Payload / multipart", "Standard JSON (application/json)", "JSON via PostgREST Specification"],
              ["Metode Autentikasi", "Browser Cookies (Async cookieStore)", "Bearer Token (JWT di Header Authorization)", "Anon Key / User JWT via SDK"],
              ["Status Respons HTTP", "200 OK (dengan mutasi state internal)", "Semantik (200, 201, 400, 401, 404, 422)", "Status Codes Baku PostgREST"],
              ["Lapisan Business Logic", "Validasi Zod + mutasi data server", "Validasi Zod + Logging + Integrasi pihak ke-3", "Tergantung Database Constraints & Triggers"],
              ["CORS Requirement", "Tidak perlu (Same-Origin Web)", "Wajib dikonfigurasi untuk Mobile & Public", "Dikonfigurasi di Dashboard Supabase"]
            ]
          },
          callout: {
            type: "tip",
            title: "Prinsip Single Source of Truth",
            text: "Jangan pernah membuat file skema validasi terpisah untuk Web dan API. Selalu impor skema yang sama dari 'src/lib/schemas.ts' agar seluruh aturan bisnis aplikasi Anda terpusat di satu titik."
          }
        },
        {
          title: "2. Standar Keamanan Optimal Serverless REST API & Pragmatic RBAC (Bearer JWT, CORS & RLS)",
          badge: "Pilar 2: Benteng Keamanan & Otorisasi",
          content: "Membuka endpoint REST API dan operasi mutasi data ke publik menuntut pemisahan tegas antara **Autentikasi (Siapa Anda)** dan **Otorisasi (Apa yang boleh Anda lakukan)**. Kita menerapkan **empat pilar pertahanan keamanan serverless**:\n\n" +
                   "1. **Autentikasi Stateless Bearer JWT**: Verifikasi kriptografis token pada header `Authorization: Bearer <jwt>` tanpa ketergantungan pada session store peramban.\n\n" +
                   "2. **CORS & Preflight Handling**: Pengendalian hak akses origin domain luar serta penanganan method pra-uji HTTP `OPTIONS` dengan status `204 No Content`.\n\n" +
                   "3. **Penegakan Mutlak RLS PostgreSQL**: Isolasi data baris per baris via `auth.uid() = user_id`, serta **MENOLAK MUTLAK** penggunaan `SERVICE_ROLE_KEY` di rute publik.\n\n" +
                   "4. **Pragmatic RBAC (Admin vs Member)**: Penegakan kontrol akses berbasis peran di mana peran `admin` memiliki hak mengelola seluruh proyek/tugas, sedangkan peran `member` dibatasi hanya pada data miliknya sendiri.",
          subpoints: [
            {
              label: "Autentikasi Stateless Bearer Token JWT & Validasi Supabase Auth",
              text: "1. Mengapa Klien Mobile Membutuhkan Bearer Token:\n" +
                    "Berbeda dengan peramban web yang otomatis mengelola kuki, aplikasi mobile (`Flutter`, `React Native`, `iOS/Android`) menyimpan Access Token di media terenkripsi perangkat (*Keychain / EncryptedSharedPreferences*). Setiap permintaan HTTP wajib menyertakan header resmi: `Authorization: Bearer <jwt_access_token>`.\n\n" +
                    "2. Ekstraksi & Verifikasi Tanda Tangan Kriptografis di Route Handler:\n" +
                    "Route Handler membaca header `Authorization`, memisahkan prefiks `Bearer `, lalu memanggil method resmi `supabase.auth.getUser(token)`. Supabase memvalidasi keabsahan tanda tangan JWT secara stateless tanpa latensi kueri tabel sesi.\n\n" +
                    "3. Penolakan Cepat (Fast-Fail HTTP 401):\n" +
                    "Jika header `Authorization` kosong, token berformat cacat, atau masa berlaku token telah habis, Route Handler **langsung memutus eksekusi** dan mengembalikan respons `401 Unauthorized` sebelum menyentuh database.",
              code: `// src/lib/api-auth.ts
import { createClient } from '@supabase/supabase-js';

export async function verifyApiAuth(request: Request) {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { user: null, error: 'Header Authorization: Bearer <token> wajib disertakan' };
  }

  const token = authHeader.split(' ')[1];
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  const supabase = createClient(
    supabaseUrl,
    supabaseKey,
    { global: { headers: { Authorization: \`Bearer \${token}\` } } }
  );

  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) {
    return { user: null, error: 'Token tidak valid atau telah kedaluwarsa' };
  }

  return { user, supabase, error: null };
}`,
              language: "typescript",
              caption: "Helper Ekstraksi & Verifikasi Bearer Token JWT pada Route Handler"
            },
            {
              label: "CORS (Cross-Origin Resource Sharing) & Penanganan Preflight OPTIONS",
              text: "1. Mekanisme Keamanan Same-Origin Browser:\n" +
                    "Saat aplikasi web frontend terpisah (`client.com`) atau aplikasi mobile web memanggil API di domain berbeda (`api.com`), peramban secara otomatis **memblokir respons** kecuali server memberikan izin eksplisit via header CORS.\n\n" +
                    "2. Pra-uji Otomatis Peramban (HTTP OPTIONS Preflight):\n" +
                    "Sebelum mengirimkan method dengan potensi mutasi data (`POST`, `PUT`, `DELETE`) atau header kustom (`Authorization`), peramban mengirim permintaan pendahuluan otomatis bertipe `OPTIONS`. Route Handler wajib menangkap method `OPTIONS` ini dan segera merespons dengan status `204 No Content` beserta header CORS yang sah.\n\n" +
                    "3. 3 Header CORS Wajib pada Arsitektur Serverless:\n" +
                    "- **`Access-Control-Allow-Origin`**: Mengizinkan origin pemanggil (`'*'` untuk mobile/API publik, atau domain spesifik untuk dashboard internal).\n" +
                    "- **`Access-Control-Allow-Methods`**: `GET, POST, PUT, DELETE, OPTIONS`.\n" +
                    "- **`Access-Control-Allow-Headers`**: `Content-Type, Authorization`.",
              code: `// Helper CORS Headers baku di Next.js 16:
export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

// Penanganan Preflight Request di Route Handler:
export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}`,
              language: "typescript",
              caption: "Konfigurasi Header CORS dan Penanganan Preflight OPTIONS"
            },
            {
              label: "Isolasi Keamanan: RLS Enforcement vs Bahaya Service Role Key di Endpoint Publik",
              text: "1. Aturan Emas Keamanan Serverless (Golden Rule):\n" +
                    "**DILARANG KERAS** mengimpor `SUPABASE_SERVICE_ROLE_KEY` di dalam Route Handler yang dapat diakses publik! Service Role Key memiliki hak akses *superuser admin* yang **mem-bypass seluruh kebijakan Row Level Security (RLS)** PostgreSQL.\n\n" +
                    "2. Bahaya Fatal Privilege Escalation (Injeksi Lintas Akun):\n" +
                    "Jika Route Handler memakai Service Role Key, penyerang dapat mengirim request `GET /api/v1/tasks/<uuid-orang-lain>` dan membaca seluruh data rahasia orang lain karena RLS tidak dievaluasi oleh PostgreSQL.\n\n" +
                    "3. Pola Penegakan RLS yang Aman (Best Practice):\n" +
                    "Selalu inisialisasi client Supabase menggunakan token pengguna dari header request: `createClient(url, anonKey, { global: { headers: { Authorization: \`Bearer \${token}\` } } })`. PostgreSQL secara otomatis menyuntikkan klaim `auth.uid() = user_id` ke setiap kueri `SELECT`, `INSERT`, `UPDATE`, dan `DELETE`.",
              code: `// ❌ ANTI-PATTERN FATAL (Bypass RLS - Bahaya Kebocoran Data!):
// const supabaseAdmin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!);
// await supabaseAdmin.from('tasks').select('*'); // Mengembalikan seluruh data semua user!

// ✅ BEST PRACTICE TERUJI (RLS Enforced - Terisolasi Sempurna):
const supabaseUser = createClient(url, anonKey, {
  global: { headers: { Authorization: \`Bearer \${token}\` } }
});
// Postgres otomatis menyaring hanya data milik user yang sedang login!
const { data, error } = await supabaseUser.from('tasks').select('*');`,
              language: "typescript",
              caption: "Perbandingan Fatal: Bahaya Service Role Key vs Penegakan User Client RLS"
            },
            {
              label: "Pragmatic RBAC: Otorisasi Multi-Role (Admin vs Member) pada CRUD & PostgreSQL RLS",
              text: "1. Mengapa Aplikasi Manajemen Tugas Membutuhkan Role:\n" +
                    "Setelah pengguna berhasil login (Autentikasi), sistem harus menentukan batas wewenang mereka (Otorisasi). Dalam domain aplikasi proyek dan tugas, peran **`admin`** bertindak sebagai koordinator proyek yang berhak mengawasi dan mengelola seluruh tugas tim, sedangkan peran **`member`** hanya berhak memanipulasi tugas yang ia miliki.\n\n" +
                    "2. Migrasi Database Sederhana (Pragmatic Column Pattern):\n" +
                    "Alih-alih membuat tabel izin yang rumit, kita menambahkan kolom enum `role` pada tabel `public.profiles` dengan aturan integritas `CHECK (role IN ('admin', 'member'))` dan default `'member'`.\n\n" +
                    "3. Penerapan Otorisasi Berlapis (Defense-in-Depth):\n" +
                    "- **Lapisan 1 (Server Actions)**: Sebelum menjalankan mutasi hapus (`deleteTaskAction`), server memeriksa apakah pengguna adalah `admin`. Jika ya, filter kepemilikan di-bypass; jika bukan, klausa `.eq('user_id', user.id)` wajib disematkan.\n" +
                    "- **Lapisan 2 (PostgreSQL RLS Policy)**: Di level database, policy `tasks` dievaluasi menggunakan subkueri `EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')` sehingga jika klien memanggil REST API langsung, database tetap menolak akses ilegal.",
              code: `-- 1. Migrasi Penambahan Kolom Role di public.profiles:
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'member' 
CHECK (role IN ('admin', 'member'));

-- 2. Kebijakan PostgreSQL RLS Multi-Role (Admin vs Member):
CREATE POLICY "Admin atau Pemilik Tugas" ON public.tasks
FOR ALL TO authenticated
USING (
  auth.uid() = user_id 
  OR EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
  )
)
WITH CHECK (
  auth.uid() = user_id 
  OR EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
  )
);`,
              language: "sql",
              caption: "Penerapan Pragmatic RBAC (Admin vs Member) pada PostgreSQL DDL & RLS Policy"
            }
          ],
          callout: {
            type: "warning",
            title: "Zona Bahaya Privilege Escalation & Kebocoran Role",
            text: "Jangan pernah mengizinkan pengguna memperbarui kolom 'role' mereka sendiri via form profil biasa! Kolom 'role' hanya boleh diubah melalui Supabase SQL Editor atau dashboard admin terproteksi agar pengguna biasa tidak dapat menaikkan hak aksesnya sendiri menjadi admin."
          }
        },
        {
          title: "3. Endpoint REST API CRUD Lengkap & Penanganan Async Params Next.js 16",
          badge: "Pilar 3: Implementasi Route Handlers",
          content: "Implementasi REST API di Next.js 16 App Router terbagi menjadi dua kategori struktur rute terpisah:\n\n" +
                   "1. **Endpoint Koleksi** (`src/app/api/v1/tasks/route.ts`): Menangani operasi data jamak seperti pemfilteran kata kunci (`?search=...`), paginasi berindeks (`.range(from, to)`), dan pembuatan entitas baru (`POST` + validasi `taskSchema`).\n\n" +
                   "2. **Endpoint Item Spesifik** (`src/app/api/v1/tasks/[id]/route.ts`): Menangani operasi entitas tunggal (`GET`, `PUT`, `DELETE`). Rute ini menerapkan **Breaking Change Next.js 16** di mana `params` bersifat asinkron (`Promise`) sehingga wajib diekstrak via `const { id } = await params;`.",
          subpoints: [
            {
              label: "Endpoint Koleksi: GET (Filtering & Pagination) & POST (Creation)",
              text: "1. Struktur Berkas src/app/api/v1/tasks/route.ts:\n" +
                    "Menangani operasi data pada path koleksi. Method `GET` membaca query parameters URL untuk memfilter status, kata kunci judul, dan nomor halaman secara server-side.\n\n" +
                    "2. Ekstraksi Query String URL di Route Handler:\n" +
                    "Gunakan `const { searchParams } = new URL(request.url)` untuk mengekstrak parameter seperti `?search=laporan&page=1&limit=10`.\n\n" +
                    "3. Method POST dengan Validasi Skema Zod Terpusat:\n" +
                    "Membaca request body via `await request.json()`, memvalidasi data menggunakan `taskSchema.safeParse(body)`, lalu menyisipkan `user_id: user.id` dari token JWT terverifikasi sebelum mengirim kueri `INSERT` ke database PostgreSQL Supabase.",
              code: `// src/app/api/v1/tasks/route.ts
import { NextResponse } from 'next/server';
import { verifyApiAuth } from '@/lib/api-auth';
import { taskSchema } from '@/lib/schemas';
import { corsHeaders } from '@/lib/api-response';

export async function GET(request: Request) {
  const { user, supabase, error } = await verifyApiAuth(request);
  if (error || !user || !supabase) {
    return NextResponse.json({ status: 'error', message: error }, { status: 401, headers: corsHeaders });
  }

  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search');
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let query = supabase.from('tasks').select('*', { count: 'exact' }).range(from, to);
  if (search) query = query.ilike('title', \`%\${search}%\`);

  const { data, count, error: dbError } = await query;
  if (dbError) {
    return NextResponse.json({ status: 'error', message: dbError.message }, { status: 500, headers: corsHeaders });
  }

  return NextResponse.json({
    status: 'success',
    data,
    meta: { page, limit, total: count }
  }, { headers: corsHeaders });
}`,
              language: "typescript",
              caption: "Implementasi Route Handler Koleksi GET dengan Filter & Pagination"
            },
            {
              label: "Endpoint Item Spesifik: GET by ID, PUT & DELETE (Async Params Next.js 16)",
              text: "1. Breaking Change Next.js 16 pada Route Handler Params: Parameter dinamis kedua dari Route Handler sekarang bertipe Promise: `{ params }: { params: Promise<{ id: string }> }`. Anda WAJIB mengeksekusi `const { id } = await params;` sebelum membaca nilai ID.\n\n" +
                    "2. Operasi PUT (Update Parsial/Penuh): Memvalidasi perubahan data dan memperbarui record dengan klausa `.eq('id', id)`. Berkat RLS, operasi update otomatis gagal jika data tersebut bukan milik user yang sedang login.\n\n" +
                    "3. Operasi DELETE (Penghapusan Bersih): Menghapus entitas berdasarkan ID dan mengembalikan konfirmasi respons JSON dengan status 200 OK.",
              code: `// src/app/api/v1/tasks/[id]/route.ts
import { NextResponse } from 'next/server';
import { verifyApiAuth } from '@/lib/api-auth';
import { taskSchema } from '@/lib/schemas';
import { apiSuccess, apiError, corsHeaders } from '@/lib/api-response';

// 1. Preflight CORS OPTIONS
export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders });
}

// 2. GET by ID (Detail Item) - Next.js 16 wajib await params!
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { user, supabase, error } = await verifyApiAuth(request);
  if (error || !user || !supabase) return apiError(error || 'Unauthorized', 'UNAUTHORIZED', 401);

  const { data, error: dbError } = await supabase.from('tasks').select('*').eq('id', id).single();
  if (dbError || !data) return apiError('Data tugas tidak ditemukan', 'NOT_FOUND', 404);

  return apiSuccess(data);
}

// 3. PUT (Update Parsial / Penuh)
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { user, supabase, error } = await verifyApiAuth(request);
  if (error || !user || !supabase) return apiError(error || 'Unauthorized', 'UNAUTHORIZED', 401);

  try {
    const body = await request.json();
    const parsed = taskSchema.partial().safeParse(body);
    if (!parsed.success) {
      return apiError('Validasi update gagal', 'VALIDATION_ERROR', 422, parsed.error.flatten().fieldErrors);
    }

    const { data, error: dbError } = await supabase
      .from('tasks')
      .update(parsed.data)
      .eq('id', id)
      .select()
      .single();

    if (dbError) return apiError(dbError.message, 'DB_ERROR', 500);
    return apiSuccess(data);
  } catch {
    return apiError('Format JSON malformed atau tidak valid', 'BAD_REQUEST', 400);
  }
}

// 4. DELETE (Penghapusan Bersih Terproteksi RLS)
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { user, supabase, error } = await verifyApiAuth(request);
  if (error || !user || !supabase) return apiError(error || 'Unauthorized', 'UNAUTHORIZED', 401);

  const { error: dbError } = await supabase.from('tasks').delete().eq('id', id);
  if (dbError) return apiError(dbError.message, 'DB_ERROR', 500);

  return apiSuccess({ message: \`Data tugas dengan ID '\${id}' berhasil dihapus\` });
}`,
              language: "typescript",
              caption: "Implementasi Route Handler Item Spesifik [id] Lengkap (GET, PUT, DELETE) dengan Async Params Next.js 16"
            }
          ],
          callout: {
            type: "info",
            title: "Breaking Change Next.js 16: Async Params",
            text: "Pada Next.js 16, context.params pada Route Handlers dan Server Components bersifat asinkron. Jangan pernah langsung menulis params.id tanpa 'await params', karena hal tersebut akan memicu runtime error atau mengembalikan nilai undefined."
          }
        },
        {
          title: "4. URL as State & Server-Side Filtering & Pagination",
          badge: "Pilar 4: State Management & UX",
          content: "Pada arsitektur modern Next.js 16, **URL peramban adalah Single Source of Truth** untuk seluruh status antarmuka data. Menyimpan kata kunci pencarian, filter status, dan nomor halaman di parameter URL (`?search=...&page=...`) menjamin tiga pilar pengalaman pengguna:\n\n" +
                   "1. **Shareable & Bookmarkable**: Tautan URL dapat disalin dan dibagikan ke rekan tim dengan jaminan menampilkan hasil filter yang identik.\n\n" +
                   "2. **State Persistence on Reload**: Data filter tidak hilang saat peramban di-*refresh*, dan riwayat navigasi peramban (*Back / Forward*) bekerja secara alami tanpa state library eksternal.\n\n" +
                   "3. **Eliminasi Request Storm via Debounce 300ms**: Menggunakan hook `useDebouncedCallback` dari pustaka `use-debounce` untuk menunda sinkronisasi URL hingga pengetikan jeda selama `300ms`, mencegah kebanjiran kueri database yang tidak perlu.",
          subpoints: [
            {
              label: "URL Search Parameters sebagai Single Source of Truth",
              text: "1. Keterbatasan Fatal Menyimpan Filter di useState Lokal:\n" +
                    "Jika status pencarian hanya disimpan di memori klien (`useState`), saat pengguna menyalin tautan dan mengirimkannya ke orang lain, penerima akan melihat halaman awal kosong tanpa filter. Demikian pula saat pengguna menekan tombol *reload*, filter akan ter-reset hilang seketika.\n\n" +
                    "2. Paradigma URL as State di App Router:\n" +
                    "Setiap ketikan input memperbarui query string URL peramban melalui navigasi Next.js (`useRouter`, `usePathname`, dan `useSearchParams`). Server Component di App Router secara otomatis menangkap nilai terbaru via `await searchParams` dan merender ulang data berindeks langsung dari PostgreSQL Supabase.\n\n" +
                    "3. Dukungan Native Browser History & Navigasi Back/Forward:\n" +
                    "Dengan URL as State, tombol *Back* dan *Forward* peramban berfungsi secara alami untuk memulihkan status filter sebelumnya tanpa pustaka *state management* eksternal (seperti Redux atau Zustand).",
              code: `// src/components/tasks/task-search-input.tsx ('use client')
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';

export function TaskSearchInput() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Debounce 300ms untuk mencegah spam pergantian URL saat user mengetik cepat
  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('search', term);
    } else {
      params.delete('search');
    }
    params.set('page', '1'); // Reset ke halaman 1 saat pencarian baru
    router.replace(\`\${pathname}?\${params.toString()}\`);
  }, 300);

  return (
    <input
      type="text"
      placeholder="Cari tugas..."
      defaultValue={searchParams.get('search')?.toString()}
      onChange={(e) => handleSearch(e.target.value)}
      className="px-3 py-2 border rounded-lg"
    />
  );
}`,
              language: "typescript",
              caption: "Komponen Input Pencarian dengan Sinkronisasi URL Search Params & Debounce"
            },
            {
              label: "Server-Side Range Query Supabase & Debounced Input",
              text: "1. Breaking Change Async searchParams di Next.js 16:\n" +
                    "Pada Server Component `page.tsx`, props `searchParams` bersifat asinkron (`Promise`). Anda **WAJIB** mengeksekusi `const { search, page } = await searchParams;` sebelum mengakses propertinya.\n\n" +
                    "2. Rumus Matematika Paginasi PostgreSQL Supabase:\n" +
                    "Supabase menggunakan klausa berbasis range indeks: `.range(from, to)`. Rumus perhitungan offset dan limit:\n" +
                    "- **`from`**: `(page - 1) * pageSize`\n" +
                    "- **`to`**: `from + pageSize - 1`\n" +
                    "Contoh untuk `pageSize = 10`: Halaman 1 membaca `range(0, 9)`, Halaman 2 membaca `range(10, 19)`, Halaman 3 membaca `range(20, 29)`.\n\n" +
                    "3. Optimasi ILIKE Search & B-Tree Indexing:\n" +
                    "Gunakan kueri `.ilike('title', \`%\${search}%\`)` untuk pencarian *case-insensitive* yang cepat dengan memanfaatkan indeks B-Tree PostgreSQL yang telah kita konfigurasikan.",
              code: `// src/app/(dashboard)/tasks/page.tsx (Server Component)
import { createClient } from '@/utils/supabase/server';

export default async function TasksPage({
  searchParams
}: {
  searchParams: Promise<{ search?: string; page?: string }>
}) {
  const { search, page = '1' } = await searchParams; // ⚠️ Next.js 16 await
  const currentPage = Math.max(1, parseInt(page));
  const pageSize = 10;
  const from = (currentPage - 1) * pageSize;
  const to = from + pageSize - 1;

  const supabase = await createClient();
  let query = supabase.from('tasks').select('*', { count: 'exact' }).range(from, to);

  if (search) {
    query = query.ilike('title', \`%\${search}%\`);
  }

  const { data: tasks, count } = await query;
  return <div>{/* Render daftar tugas & pagination control */}</div>;
}`,
              language: "typescript",
              caption: "Pembacaan searchParams Asinkron & Supabase Range Query di Server Component"
            }
          ]
        }
      ]
    },
    references: [
      { title: "Next.js Route Handlers Guide", url: "https://nextjs.org/docs/app/building-your-application/routing/route-handlers", source: "Next.js" },
      { title: "Supabase Auth REST API & Bearer Tokens", url: "https://supabase.com/docs/guides/auth/auth-rest-api", source: "Supabase" },
      { title: "MDN Web Docs: Cross-Origin Resource Sharing (CORS)", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS", source: "Mozilla" },
      { title: "RFC 7807: Problem Details for HTTP APIs", url: "https://datatracker.ietf.org/doc/html/rfc7807", source: "IETF" }
    ],
    lab: {
      prerequisites: [
        "Proyek Next.js 16 dari Pertemuan 5 telah aktif dan terhubung ke Supabase Cloud",
        "Pustaka use-debounce terpasang: 'npm install use-debounce'",
        "Tabel public.profiles memiliki kolom 'role' (default 'member') dan policy RLS multi-role di Supabase SQL Editor",
        "Tabel public.tasks dengan RLS aktif telah siap di database PostgreSQL Supabase"
      ],
      steps: [
        {
          stepNumber: 1,
          badge: "Fondasi Skema Terbagi (DRY)",
          actionType: "hybrid",
          targetPromptStep: 1,
          instruction: "Tahap 1: Deklarasikan Skema Validasi Terpusat di src/lib/schemas.ts",
          code: `// src/lib/schemas.ts (Shared Single Source of Truth)
import { z } from 'zod';

export const taskSchema = z.object({
  title: z
    .string()
    .min(3, 'Judul tugas minimal 3 karakter')
    .max(100, 'Judul tugas maksimal 100 karakter'),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  status: z.enum(['pending', 'in_progress', 'completed']).default('pending'),
  // Opsional dari input form/klien; di-resolve otomatis ke ID proyek aktif user jika kosong
  project_id: z.string().uuid('Project ID wajib berupa UUID yang sah').optional(),
});

export const taskUpdateSchema = taskSchema.partial();

export type TaskInput = z.infer<typeof taskSchema>;
export type TaskUpdateInput = z.infer<typeof taskUpdateSchema>;`,
          language: "typescript",
          explanation: "1) Langkah Manual: Buat berkas src/lib/schemas.ts untuk mendeklarasikan kontrak validasi Zod tunggal termasuk field project_id opsional. 2) Manfaat Arsitektur: Skema ini diimpor oleh Server Actions form web DAN Route Handlers REST API mobile, menjamin aturan bisnis 100% konsisten tanpa duplikasi (Prinsip DRY)."
        },
        {
          stepNumber: 2,
          badge: "Paradigma 1: Monolith Web (Tahap 1)",
          actionType: "prompt",
          targetPromptStep: 1,
          instruction: "Tahap 2: Rakit Server Actions & Form Tugas Web di src/actions/tasks.ts",
          code: `// src/actions/tasks.ts ('use server')
import { revalidatePath } from 'next/cache';
import { createClient } from '@/utils/supabase/server';
import { taskSchema } from '@/lib/schemas';

// Helper Resolusi Relasi 3-Tier: Menjamin tasks.project_id selalu terisi UUID sah (Modul 4)
async function resolveTargetProjectId(supabase: any, userId: string, customProjectId?: string): Promise<string> {
  if (customProjectId) return customProjectId;
  const { data: existingProject } = await supabase
    .from('projects')
    .select('id')
    .eq('user_id', userId)
    .limit(1)
    .maybeSingle();

  if (existingProject?.id) return existingProject.id;

  // Auto-provisioning proyek default jika user baru pertama kali menambahkan tugas
  const { data: newProject, error } = await supabase
    .from('projects')
    .insert({
      user_id: userId,
      title: 'Proyek Utama (General)',
      description: 'Proyek inisialisasi otomatis untuk tugas baru'
    })
    .select('id')
    .single();

  if (error || !newProject) throw new Error('Gagal menginisialisasi proyek induk');
  return newProject.id;
}

export async function createTaskAction(prevState: unknown, formData: FormData) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return { success: false, error: 'Sesi login telah habis' };

  const parsed = taskSchema.safeParse({
    title: formData.get('title'),
    priority: formData.get('priority') || 'medium',
    project_id: formData.get('project_id') || undefined,
  });

  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors };
  }

  // Auto-resolve project_id agar mematuhi konstrain NOT NULL relasi 3-tier
  let resolvedProjectId: string;
  try {
    resolvedProjectId = await resolveTargetProjectId(supabase, user.id, parsed.data.project_id);
  } catch (err: any) {
    return { success: false, error: err.message };
  }

  const { error } = await supabase.from('tasks').insert({
    ...parsed.data,
    project_id: resolvedProjectId,
    user_id: user.id
  });

  if (error) return { success: false, error: error.message };

  revalidatePath('/tasks');
  return { success: true, message: 'Tugas berhasil ditambahkan!' };
}

export async function deleteTaskAction(id: string) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) throw new Error('Sesi login telah habis');

  // Otorisasi Pragmatic RBAC: Cek peran aktif pengguna
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  const isAdmin = profile?.role === 'admin';
  let query = supabase.from('tasks').delete().eq('id', id);

  // Jika bukan admin, hanya diizinkan menghapus tugas miliknya sendiri
  if (!isAdmin) {
    query = query.eq('user_id', user.id);
  }

  const { error } = await query;
  if (error) throw new Error(error.message);
  revalidatePath('/tasks');
}`,
          language: "typescript",
          explanation: "1) Eksekusi AI Agent: Salin Prompt Tahap 1 di bawah untuk merakit Server Actions dan form tugas web src/components/tasks/task-form.tsx dengan auto-resolusi project_id serta otorisasi role Admin vs Member. 2) Karakteristik Monolith: Mutasi form diproses langsung di server via React Flight RPC dengan membaca sesi kuki peramban (@supabase/ssr) dan memicu pembaruan UI instan via revalidatePath()."
        },
        {
          stepNumber: 3,
          badge: "Paradigma 1: URL as State (Tahap 1)",
          actionType: "prompt",
          targetPromptStep: 1,
          instruction: "Tahap 3: Sinkronisasi Pencarian URL via Debounced Input di tasks/page.tsx",
          code: `// src/components/tasks/task-search-input.tsx ('use client')
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';

export function TaskSearchInput() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) params.set('search', term);
    else params.delete('search');
    params.set('page', '1');
    router.replace(\`\${pathname}?\${params.toString()}\`);
  }, 300);

  return (
    <input
      type="text"
      placeholder="Cari tugas..."
      defaultValue={searchParams.get('search')?.toString()}
      onChange={(e) => handleSearch(e.target.value)}
      className="w-full px-3 py-2 text-xs rounded-lg border bg-background"
    />
  );
}`,
          language: "tsx",
          explanation: "1) Eksekusi AI Agent: Komponen pencarian memperbarui searchParams di URL dengan jeda debounce 300ms. 2) Keunggulan UX: Halaman menjadi shareable dan bookmarkable. Server Component page.tsx membaca parameter secara asinkron (await searchParams) dan mengeksekusi kueri range Supabase."
        },
        {
          stepNumber: 4,
          badge: "Paradigma 2: Keamanan REST (Tahap 2)",
          actionType: "prompt",
          targetPromptStep: 2,
          instruction: "Tahap 4: Buat Helper Respons RFC 7807 & Verifikasi Bearer Token JWT",
          code: `// src/lib/api-response.ts
import { NextResponse } from 'next/server';

export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export function apiSuccess<T>(data: T, meta?: unknown, status = 200) {
  return NextResponse.json({ status: 'success', data, meta }, { status, headers: corsHeaders });
}

// Kontrak Error IETF RFC 7807 Problem Details
export function apiError(detail: string, code = 'BAD_REQUEST', status = 400, errors?: unknown) {
  return NextResponse.json({
    type: \`https://httpstatuses.com/\${status}\`,
    title: code,
    status,
    detail,
    errors
  }, { status, headers: corsHeaders });
}

// src/lib/api-auth.ts
import { createClient } from '@supabase/supabase-js';

export async function verifyApiAuth(request: Request) {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { user: null, supabase: null, error: 'Header Authorization: Bearer <jwt> wajib disertakan' };
  }

  const token = authHeader.split(' ')[1];
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  const supabase = createClient(supabaseUrl, supabaseKey, {
    global: { headers: { Authorization: \`Bearer \${token}\` } }
  });

  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) {
    return { user: null, supabase: null, error: 'Token autentikasi tidak valid atau telah kedaluwarsa' };
  }

  return { user, supabase, error: null };
}`,
          language: "typescript",
          explanation: "1) Standarisasi RFC 7807: Menyediakan struktur error baku yang mudah diparsing oleh parser mobile (Dart/Kotlin). 2) Stateless Auth: Verifikasi token Bearer JWT secara stateless tanpa bergantung pada cookie peramban dan membangun instance Supabase client yang patuh pada RLS (auth.uid)."
        },
        {
          stepNumber: 5,
          badge: "Paradigma 2: Route Handlers (Tahap 2)",
          actionType: "prompt",
          targetPromptStep: 2,
          instruction: "Tahap 5: Bangun Route Handlers Koleksi (/tasks) & Item Spesifik (/tasks/[id])",
          code: `// src/app/api/v1/tasks/route.ts & src/app/api/v1/tasks/[id]/route.ts
// Ringkasan HTTP Handlers yang Dibangun:
// 1. OPTIONS: Merespons Preflight CORS dengan 204 No Content
// 2. GET /api/v1/tasks: Koleksi data dengan ?search, ?page, ?limit via Supabase .range(from, to)
// 3. POST /api/v1/tasks: Validasi body JSON via taskSchema, auto-resolve project_id ke proyek aktif user, insert record (project_id + user_id), return 201
// 4. GET /api/v1/tasks/[id]: Detail data dengan await params Next.js 16
// 5. PUT /api/v1/tasks/[id]: Update data via taskUpdateSchema.safeParse()
// 6. DELETE /api/v1/tasks/[id]: Hapus entitas terproteksi RLS`,
          language: "typescript",
          explanation: "1) Eksekusi AI Agent: Salin Prompt Tahap 2 di bawah untuk merakit endpoint REST API serverless utuh dengan auto-resolusi project_id pada method POST. 2) Next.js 16 Breaking Changes: Parameter dinamis kedua [id] bertipe Promise wajib dieksekusi dengan const { id } = await params;."
        },
        {
          stepNumber: 6,
          badge: "Simulator Mobile & Verifikasi Dua Jalur",
          actionType: "hybrid",
          targetPromptStep: 2,
          instruction: "Tahap 6: Bangun Halaman Mobile Playground di /tasks/api-tester & Uji Dua Jalur",
          code: `# 1. Uji Jalur Monolith Web di Peramban:
# Buka http://localhost:3000/tasks
# Coba submit tugas baru via form web dan amati filter URL (?search=proyek)

# 2. Uji Jalur REST API via Mobile Playground Sandbox di Peramban:
# Buka http://localhost:3000/tasks/api-tester
# Pilih method GET, masukkan Bearer Token, klik 'Kirim Request', dan amati respon JSON RFC 7807!

# 3. Uji Validasi Terminal cURL (Tanpa Token - Wajib Ditolak 401):
curl -X GET http://localhost:3000/api/v1/tasks -i`,
          language: "bash",
          explanation: "1) Keunggulan Edukatif: Mahasiswa dapat menguji endpoint REST API langsung di peramban via halaman Mobile API Tester (/tasks/api-tester) tanpa perlu menginstal aplikasi eksternal seperti Postman. 2) Verifikasi Lengkap: Menjamin bahwa kedua arsitektur (Web Monolith & Mobile REST) berjalan harmonis berdampingan."
        }
      ],
      aiPromptTemplate: {
        role: "Senior Cloud Architect, Next.js 16 Specialist & API Security Engineer",
        prompt: `Bertindaklah sebagai Senior Cloud Architect & Next.js 16 Specialist.
Tugas Anda adalah merancang dan mengimplementasikan Arsitektur Ganda (Dual Architecture) serta Otorisasi Berbasis Peran (Pragmatic RBAC: Admin vs Member) pada aplikasi "The Serverless Odyssey":
1. Paradigma 1 (Monolith Web): Dashboard tugas internal berbasis React Server Components, Server Actions ('use server'), form feedback, otorisasi peran (Admin vs Member), dan sinkronisasi pencarian via URL as State (?search=...&page=...).
2. Paradigma 2 (Decoupled Universal REST API): REST API Route Handlers terproteksi (/api/v1/tasks) untuk kebutuhan Klien Mobile (Flutter/React Native) dan integrasi publik lengkap dengan halaman Mobile API Tester Playground di /tasks/api-tester.

PRINSIP KELANJUTAN PROYEK (METODE BOLA SALJU / SNOWBALLING):
Proyek ini adalah KELANJUTAN BERTAHAP dari Modul 1 s.d. Modul 5. Berkas rute /tasks, skema Zod, koneksi Supabase PostgreSQL, dan sistem autentikasi sesi SUDAH ADA di repositori Anda.
Tugas Anda pada Modul 6 ini bersifat MELENGKAPI, MENGHUBUNGKAN, DAN MENYEMPURNAKAN (incremental refactoring) berkas yang sudah ada, BUKAN merombak ulang atau menghapus layout dan middleware yang telah berjalan.

LANGKAH PRE-KONDISI & DEPENDENSI (JALANKAN OTOMATIS JIKA BELUM ADA):
1. Periksa apakah pustaka 'use-debounce' sudah terpasang:
   npm install use-debounce
2. Periksa apakah komponen Shadcn UI yang dibutuhkan sudah ada (Button, Card, Input, Label, Badge, Separator, Table):
   npx shadcn@latest add button card input label badge separator table
3. Migrasi Database Pragmatic RBAC (Jalankan di Supabase SQL Editor jika belum):
   ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('admin', 'member'));

BATASAN ARSITEKTUR KETAT:
1. DILARANG KERAS menggunakan 'SUPABASE_SERVICE_ROLE_KEY' di Route Handler publik atau Server Actions biasa.
2. Next.js 16 Async APIs: Parameter dinamis Route Handler wajib dieksekusi dengan 'const { id } = await params;', dan searchParams di Server Component wajib 'const { search, page } = await searchParams;'.
3. Direktif 'use client' HANYA boleh berada di leaf components (TaskSearchInput, TaskForm, ApiTesterClient). DILARANG di page.tsx atau layout.tsx.
4. Standarisasi Respons Error: Route Handler wajib mengembalikan format IETF RFC 7807 (type, title, status, detail, errors).
5. Zero TypeScript 'any' types.
6. Konsistensi Relasi 3-Tier (Modul 4): Sesuai DDL database, kolom tasks.project_id berstatus NOT NULL REFERENCES projects(id). Baik pada Server Action (createTaskAction) maupun REST API (POST /api/v1/tasks), buat helper auto-resolving 'resolveTargetProjectId' yang memeriksa apakah user memiliki project di tabel 'projects'. Jika ada, gunakan project.id tersebut; jika belum ada, buatkan otomatis proyek default bernama 'Proyek Utama (General)' sehingga tasks.project_id TIDAK PERNAH NULL.
7. Pragmatic RBAC Enforcement: Pengguna dengan role 'admin' berhak mengelola seluruh tugas tim, sedangkan 'member' hanya berhak memanipulasi tugas miliknya sendiri (user_id = auth.uid()).

STRUKTUR 7 BERKAS YANG WAJIB DIRAKIT / DISEMPURNAKAN (SIAP JALAN 100%, TANPA POTONGAN KODE):

BERKAS 1: src/lib/schemas.ts (Shared Single Source of Truth - Sempurnakan yang sudah ada)
- Sempurnakan skema Zod terpusat 'taskSchema' (title min 3 max 100, priority enum low/medium/high, status enum pending/in_progress/completed, project_id: z.string().uuid().optional()).
- Tambahkan 'taskUpdateSchema = taskSchema.partial()'. Ekspor tipe 'TaskInput' dan 'TaskUpdateInput'.

BERKAS 2: src/actions/tasks.ts ('use server' - Hubungkan dengan Kuki Sesi Asli & RBAC)
- Sempurnakan fungsi mutasi agar membaca user aktif dari kuki @supabase/ssr via createClient().
- Sertakan helper 'resolveTargetProjectId(supabase, userId, customProjectId)' agar saat insert tugas baru, 'project_id' selalu terisi UUID valid dan tidak pernah bernilai NULL.
- 'createTaskAction(prevState, formData)': Validasi via taskSchema.safeParse(), resolve project_id, insert user_id & project_id, revalidatePath('/tasks').
- 'deleteTaskAction(id: string)': Cek profil user dari 'profiles'. Jika role 'admin', hapus tugas dengan .eq('id', id); jika role 'member', wajib batasi dengan .eq('id', id).eq('user_id', user.id). revalidatePath('/tasks').
- 'toggleTaskStatusAction(id: string, currentStatus: string)': Update status ke completed/pending, revalidatePath('/tasks').

BERKAS 3: src/components/tasks/task-search-input.tsx + src/components/tasks/task-form.tsx
- task-search-input.tsx ('use client'): Komponen baru untuk sinkronisasi URL search params dengan useDebouncedCallback(300ms).
- task-form.tsx ('use client'): Sempurnakan form tambah tugas menggunakan useActionState & useFormStatus (indikator loading tombol).

BERKAS 4: src/app/(dashboard)/tasks/page.tsx (Server Component - Sempurnakan Dashboard Eksisting)
- Pertahankan struktur dashboard yang sudah ada dari modul sebelumnya.
- Baca profil user untuk mengambil nilai 'role' ('admin' atau 'member').
- Tampilkan Badge peran di samping sapaan header dashboard: '👑 Admin' (badge ungu/indigo) atau '👤 Member' (badge netral).
- Tambahkan pembacaan 'const { search, page = "1" } = await searchParams;'.
- Hitung indeks pagination Supabase: from = (currentPage - 1) * 10, to = from + 9.
- Eksekusi kueri Supabase tasks dengan .range(from, to) dan .ilike('title', \`%\${search}%\`).
- Render form tambah tugas, input pencarian, tabel tugas (dengan tombol hapus yang menghormati role), dan tombol navigasi menuju Mobile API Tester (/tasks/api-tester).

BERKAS 5: src/lib/api-response.ts + src/lib/api-auth.ts (REST Core & Security - Baru Ditambahkan)
- api-response.ts: Objek 'corsHeaders' (Origin: *, Methods, Headers), helper 'apiSuccess(data, meta, status = 200)', dan helper RFC 7807 'apiError(detail, code, status, errors)'.
- api-auth.ts: Helper 'verifyApiAuth(request)' yang mengekstrak 'Authorization: Bearer <token>', memverifikasi via supabase.auth.getUser(token), dan mengembalikan client Supabase berbasis token pengguna (menjaga kepatuhan RLS). Tolak 401 jika token kosong/invalid.

BERKAS 6: src/app/api/v1/tasks/route.ts + src/app/api/v1/tasks/[id]/route.ts (REST Endpoints - Baru Ditambahkan)
- route.ts: Handler OPTIONS (204 No Content), GET (filtering ?search, pagination ?page, ?limit dengan range query), dan POST (validasi Zod taskSchema, auto-resolve project_id ke proyek user jika belum ada, insert dengan project_id & user_id, return 201 atau 422).
- [id]/route.ts: Next.js 16 async params 'const { id } = await params;'. Handler OPTIONS, GET spesifik ID, PUT update (taskUpdateSchema), dan DELETE.

BERKAS 7: src/app/(dashboard)/tasks/api-tester/page.tsx (Mobile REST Sandbox Playground - Baru Ditambahkan)
- Halaman simulator klien mobile interaktif:
  * Pemilih Method: GET, POST, PUT, DELETE.
  * Input Endpoint URL (default: /api/v1/tasks) dan input Header Authorization: Bearer <token> (sediakan tombol otomatis "Salin Token Sesi Saya").
  * Input JSON Body editor (untuk POST/PUT).
  * Tombol aksi "Kirim Request REST API".
  * Panel Inspeksi Respons: Badge HTTP Status semantik (200, 201, 401, 422), latency timer, dan kartu syntax highlighting menampilkan JSON RFC 7807.

BERKAS 8: src/app/page.tsx (ROOT NAVIGATION RULE)
- Perbarui Landing Page root '/' dengan Hero CTA cerdas: tautan menuju Dashboard Web Monolith (/tasks) dan Mobile REST Playground (/tasks/api-tester).`,
        tip: "Dapatkan Access Token sesi aktif Anda langsung dari console peramban via `(await supabase.auth.getSession()).data.session?.access_token`, atau gunakan tombol instan 'Salin Token Sesi Saya' pada halaman /tasks/api-tester!",
        outcome: {
          hasUiImpact: true,
          summary: "Merakit sekaligus sistem Dual Architecture: penyempurnaan Dashboard Web Monolith (/tasks) dengan RBAC & pencarian URL as State PLUS Universal REST API (/api/v1/tasks) dan halaman Mobile API Tester (/tasks/api-tester).",
          deliverables: [
            {
              item: "src/lib/schemas.ts & src/actions/tasks.ts",
              description: "Skema Zod terpusat, auto-resolve project_id, serta Server Actions CRUD tugas dengan pengecekan role Admin vs Member."
            },
            {
              item: "src/components/tasks/task-search-input.tsx, task-form.tsx & .../tasks/page.tsx",
              description: "Dashboard /tasks dengan badge peran, filter pencarian tersinkronisasi URL (?search&page), form Server Action, dan pagination."
            },
            {
              item: "src/lib/api-response.ts, api-auth.ts & src/app/api/v1/tasks/**/route.ts",
              description: "Endpoint REST API universal terproteksi Bearer JWT, dukungan CORS/OPTIONS, serta respons error standar RFC 7807."
            },
            {
              item: ".../tasks/api-tester/page.tsx & src/app/page.tsx",
              description: "Halaman simulator Mobile REST Playground (/tasks/api-tester) dan pembaruan Hero CTA Landing Page '/'."
            }
          ],
          whereToSee: "Buka http://localhost:3000/ (Hero CTA), http://localhost:3000/tasks (Dashboard Monolith & RBAC), dan http://localhost:3000/tasks/api-tester (Playground REST API).",
          uiDescription: "Di /tasks tampil badge peran (Admin/Member), kotak pencarian yang langsung memperbarui URL (?search=), form Server Action, dan daftar tugas. Di /tasks/api-tester tampil simulator ala Postman untuk menguji GET/POST/PUT/DELETE dengan Bearer Token JWT dan JSON RFC 7807."
        },
        steppedPrompts: [
          {
            stepNumber: 1,
            title: "Tahap 1: Paradigma Monolith Web & Otorisasi Role (Server Actions, RSC & URL as State)",
            badge: "Paradigma 1: Monolith Web",
            description: "Membangun dashboard tugas internal berbasis React Server Components, Server Actions ('use server'), otorisasi multi-role (Admin vs Member), form feedback interaktif, serta sinkronisasi kata kunci pencarian dan pagination melalui URL as State.",
            targetFiles: [
              "src/lib/schemas.ts",
              "src/actions/tasks.ts",
              "src/components/tasks/task-search-input.tsx",
              "src/components/tasks/task-form.tsx",
              "src/app/(dashboard)/tasks/page.tsx"
            ],
            prompt: `Bertindaklah sebagai Senior Full-Stack Engineer & Next.js 16 Specialist.
Tugas Anda adalah mengimplementasikan Tahap 1: Paradigma Full-Stack Monolith Web & Pragmatic RBAC (Dashboard Tugas Internal) pada proyek "The Serverless Odyssey".

PRINSIP KELANJUTAN PROYEK (METODE BOLA SALJU / SNOWBALLING):
Proyek ini adalah KELANJUTAN BERTAHAP dari Modul 1–5. Layout dashboard, koneksi database Supabase (Modul 4), dan autentikasi sesi (Modul 5) SUDAH TERSEDIA di repositori.
Tugas Anda adalah MELENGKAPI dan MENYEMPURNAKAN berkas yang sudah ada (incremental refinement), BUKAN merombak ulang atau menghapus layout/middleware yang sudah berjalan.

LANGKAH PRE-KONDISI & DEPENDENSI:
1. Pastikan pustaka 'use-debounce' terpasang:
   npm install use-debounce
2. Pastikan komponen Shadcn UI tersedia (Button, Card, Input, Label, Badge, Table):
   npx shadcn@latest add button card input label badge table
3. Pastikan kolom 'role' sudah ada di tabel 'profiles' di Supabase SQL Editor:
   ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('admin', 'member'));

BATASAN ARSITEKTUR KETAT:
1. Server Components (RSC): Halaman tasks/page.tsx adalah Server Component. Dilarang menambahkan 'use client' di page.tsx.
2. Next.js 16 Async searchParams: Props searchParams bertipe Promise, wajib dieksekusi dengan 'const { search, page = "1" } = await searchParams;'.
3. Form Feedback: Gunakan hook React 19 useActionState dan useFormStatus untuk umpan balik interaktif tanpa page reload.
4. Cache Invalidation: Wajib panggil revalidatePath('/tasks') di setiap Server Action mutasi.
5. Zero TypeScript 'any' types.
6. Relasi 3-Tier (tasks.project_id NOT NULL): Sediakan helper 'resolveTargetProjectId(supabase, userId, customProjectId)' agar tasks.project_id selalu terisi UUID proyek aktif atau auto-create 'Proyek Utama (General)' jika kosong.
7. Otorisasi Multi-Role (Admin vs Member): Pengguna dengan role 'admin' dapat menghapus semua tugas, sedangkan 'member' hanya diizinkan menghapus tugas miliknya sendiri.

STRUKTUR 5 BERKAS YANG WAJIB DIBUAT/DIPERBARUI:

BERKAS 1: src/lib/schemas.ts (Shared Single Source of Truth - Sempurnakan yang sudah ada)
- Deklarasikan skema Zod terpusat 'taskSchema' (title: string min 3 max 100, priority: enum ['low', 'medium', 'high'] default 'medium', status: enum ['pending', 'in_progress', 'completed'] default 'pending', project_id: z.string().uuid().optional()).
- Ekspor 'taskUpdateSchema = taskSchema.partial()', tipe 'TaskInput' dan 'TaskUpdateInput'.

BERKAS 2: src/actions/tasks.ts ('use server' - Hubungkan dengan Kuki Sesi Asli & Otorisasi)
- Buat helper 'resolveTargetProjectId' yang memeriksa apakah user memiliki proyek di tabel 'projects'. Jika ada kembalikan project.id, jika belum ada buatkan otomatis proyek default 'Proyek Utama (General)'.
- 'createTaskAction(prevState: unknown, formData: FormData)': Baca user via cookies @supabase/ssr, validasi input via taskSchema.safeParse(), resolve target project_id, insert { ...parsed.data, project_id, user_id: user.id } ke tabel public.tasks, revalidatePath('/tasks'). Kembalikan { success: true } atau { success: false, errors }.
- 'deleteTaskAction(id: string)': Cek profil user dari 'profiles'. Jika role 'admin', eksekusi .delete().eq('id', id); jika role 'member', eksekusi .delete().eq('id', id).eq('user_id', user.id). revalidatePath('/tasks').
- 'toggleTaskStatusAction(id: string, currentStatus: string)': Update status tugas menjadi 'completed' atau 'pending', revalidatePath('/tasks').

BERKAS 3: src/components/tasks/task-search-input.tsx ('use client' - Komponen Baru)
- Input pencarian tersinkronisasi URL via useRouter(), usePathname(), dan useSearchParams() dengan debounce 300ms dari 'use-debounce'.
- Saat teks berubah, set parameter ?search=... dan reset ?page=1.

BERKAS 4: src/components/tasks/task-form.tsx ('use client' - Sempurnakan yang sudah ada)
- Form tambah tugas menggunakan useActionState(createTaskAction, null) dan hook useFormStatus() untuk menampilkan spinner/status pending pada tombol submit. Tampilkan pesan kesalahan Zod per field jika ada.

BERKAS 5: src/app/(dashboard)/tasks/page.tsx (Server Component - Sempurnakan Dashboard Eksisting)
- Baca 'const { search, page = "1" } = await searchParams;'.
- Ambil profil user untuk menampilkan Badge Peran: '👑 Admin' atau '👤 Member'.
- Hitung from = (parseInt(page) - 1) * 10 dan to = from + 9.
- Eksekusi kueri Supabase dengan .range(from, to) dan .ilike('title', \`%\${search}%\`).
- Render UI dashboard elegan: Header dengan Badge Peran & tombol CTA menuju "/tasks/api-tester", komponen TaskSearchInput, komponen TaskForm, tabel daftar tugas dengan badge prioritas, dan tombol navigasi pagination.`,
            checkpoint: "Jalankan 'npm run dev' dan buka http://localhost:3000/tasks di peramban. Pastikan form input tugas dapat menambahkan data baru tanpa full page reload via Server Actions, dan ketikan di kotak pencarian memperbarui URL (?search=...) secara halus dengan jeda debounce 300ms.",
            tip: "Pastikan Anda sudah login terlebih dahulu agar kuki sesi pengguna aktif dikenali oleh Server Actions dan kueri RSC.",
            outcome: {
              hasUiImpact: true,
              summary: "Menyempurnakan Dashboard Tugas (/tasks) dengan skema Zod terpusat, Server Actions berbasis role (Admin vs Member), pencarian tersinkronisasi URL, form React 19, dan pagination.",
              deliverables: [
                {
                  item: "src/lib/schemas.ts & src/actions/tasks.ts",
                  description: "Skema Zod taskSchema/taskUpdateSchema, helper resolveTargetProjectId, dan aksi createTaskAction/deleteTaskAction/toggleTaskStatusAction."
                },
                {
                  item: "src/components/tasks/task-search-input.tsx & task-form.tsx",
                  description: "Kotak pencarian debounce 300ms ke URL (?search=) dan form tambah tugas dengan useActionState + useFormStatus."
                },
                {
                  item: "src/app/(dashboard)/tasks/page.tsx",
                  description: "Halaman Server Component /tasks menampilkan Badge Peran ('👑 Admin' / '👤 Member'), daftar tugas paginasi, dan tombol ke /tasks/api-tester."
                }
              ],
              whereToSee: "Buka http://localhost:3000/tasks di peramban (pastikan sudah login dan menjalankan ALTER TABLE profiles ADD COLUMN role).",
              uiDescription: "Header dashboard menampilkan badge peran pengguna. Ketik kata kunci pada pencarian maka query URL (?search=...) berubah setelah 300ms, form menambah tugas tanpa reload halaman, dan tombol hapus tunduk pada aturan Admin vs Member."
            }
          },
          {
            stepNumber: 2,
            title: "Tahap 2: Paradigma Universal REST API & Mobile Tester Sandbox",
            badge: "Paradigma 2: Universal REST API",
            description: "Membangun endpoint REST API serverless (/api/v1/tasks) untuk klien mobile multi-platform, pengamanan stateless Bearer Token JWT, kepatuhan RLS, penanganan CORS Preflight OPTIONS, kontrak error RFC 7807, serta halaman simulator Mobile Playground di /tasks/api-tester.",
            targetFiles: [
              "src/lib/api-response.ts",
              "src/lib/api-auth.ts",
              "src/app/api/v1/tasks/route.ts",
              "src/app/api/v1/tasks/[id]/route.ts",
              "src/app/(dashboard)/tasks/api-tester/page.tsx",
              "src/app/page.tsx"
            ],
            prompt: `Bertindaklah sebagai Senior Cloud Architect & API Security Specialist.
Tugas Anda adalah mengimplementasikan Tahap 2: Paradigma Decoupled Universal REST API Gateway & Mobile Sandbox Tester pada proyek "The Serverless Odyssey".

PRINSIP KELANJUTAN PROYEK (METODE BOLA SALJU / SNOWBALLING):
Tahap 2 menambahkan lapisan endpoint HTTP universal (/api/v1/tasks/...) dan Mobile Tester Sandbox (/tasks/api-tester) untuk melayani klien mobile (Flutter/React Native) dan integrasi eksternal, berdampingan secara harmonis dengan Monolith Web yang telah disempurnakan di Tahap 1. Dilarang merusak rute dashboard web /tasks yang sudah ada.

BATASAN ARSITEKTUR KETAT:
1. DILARANG KERAS menggunakan 'SUPABASE_SERVICE_ROLE_KEY' di Route Handler publik. Wajib menggunakan ANON_KEY + Bearer Token pengguna agar RLS PostgreSQL tetap aktif.
2. Next.js 16 Async params: Parameter dinamis kedua [id] bertipe Promise<{ id: string }>, wajib di-await: 'const { id } = await params;'.
3. Kontrak Error RFC 7807: Wajib mengembalikan struktur JSON terstandarisasi (type, title, status, detail, errors).
4. Penanganan CORS: Seluruh handler wajib menyertakan header CORS dan mendukung method OPTIONS (status 204 No Content).
5. Zero TypeScript 'any' types.
6. Relasi 3-Tier (tasks.project_id NOT NULL): Handler POST /api/v1/tasks meng-auto-resolve project_id jika body JSON klien tidak menyertakannya (mencari proyek user pertama atau membuatkan proyek default), sehingga operasi insert tidak memicu pelanggaran konstrain NOT NULL.

STRUKTUR 6 BERKAS YANG WAJIB DIBUAT/DIPERBARUI:

BERKAS 1: src/lib/api-response.ts (Baru Ditambahkan)
- Ekspor objek 'corsHeaders' (Access-Control-Allow-Origin: '*', Methods: GET, POST, PUT, DELETE, OPTIONS, Headers: Content-Type, Authorization).
- Ekspor fungsi 'apiSuccess(data, meta?, status = 200)' dengan header CORS.
- Ekspor fungsi 'apiError(detail, code = "BAD_REQUEST", status = 400, errors?)' dengan struktur spesifikasi IETF RFC 7807.

BERKAS 2: src/lib/api-auth.ts (Baru Ditambahkan)
- Ekspor fungsi 'verifyApiAuth(request: Request)':
  1. Baca header 'Authorization'. Jika tidak diawali 'Bearer ', tolak dengan pesan error.
  2. Ekstrak token dan bangun instance client Supabase: createClient(url, key, { global: { headers: { Authorization: \`Bearer \${token}\` } } }).
  3. Panggil supabase.auth.getUser(token). Jika gagal/kedaluwarsa, return { user: null, supabase: null, error: 'Token invalid atau kedaluwarsa' }.
  4. Return { user, supabase, error: null }.

BERKAS 3: src/app/api/v1/tasks/route.ts (Collection Endpoint - Baru Ditambahkan)
- 'OPTIONS()': Return new Response(null, { status: 204, headers: corsHeaders }).
- 'GET(request)': Ekstraksi query string (?search, ?page, ?limit), jalankan kueri Supabase range(from, to), return apiSuccess(data, { page, limit, total }).
- 'POST(request)': Baca await request.json(), validasi via taskSchema.safeParse(body). Jika gagal return apiError('Validasi gagal', 'VALIDATION_ERROR', 422, errors). Auto-resolve project_id ke proyek aktif user atau buat proyek default jika tidak ada. Sisipkan user_id: user.id & project_id, simpan ke database. Return apiSuccess(data, undefined, 201).

BERKAS 4: src/app/api/v1/tasks/[id]/route.ts (Item Dynamic Endpoint - Baru Ditambahkan)
- 'const { id } = await params;' di semua method.
- 'OPTIONS()': Handler preflight 204 No Content.
- 'GET(request, { params })': Ambil detail tugas by ID dengan .eq('id', id).single(). Return 404 jika tidak ditemukan.
- 'PUT(request, { params })': Validasi body via taskUpdateSchema.safeParse(), update data tugas milik user, return data terbaru.
- 'DELETE(request, { params })': Hapus tugas by ID, return konfirmasi sukses 200 OK.

BERKAS 5: src/app/(dashboard)/tasks/api-tester/page.tsx (Mobile API Tester Sandbox - Baru Ditambahkan)
- Halaman Client Component ('use client') bergaya Mobile / Postman API Playground:
  * Tab pemilih method: GET, POST, PUT, DELETE.
  * Input URL endpoint (default: /api/v1/tasks).
  * Input Bearer Token dengan tombol cerdas "Gunakan Token Sesi Saya" (mengambil token aktif dari session Supabase browser).
  * Textarea input JSON Request Body untuk method POST dan PUT.
  * Tombol pemicu "Kirim Request HTTP".
  * Panel Inspeksi Respons: Badge status HTTP (200, 201, 401, 422), latency timer, dan kotak syntax highlighting menampilkan respons JSON RFC 7807.

BERKAS 6: src/app/page.tsx (ROOT NAVIGATION RULE)
- Perbarui Landing Page root '/' dengan Hero CTA jelas yang menghubungkan pengguna ke Dashboard Web Monolith (/tasks) dan Mobile REST Playground (/tasks/api-tester).`,
            checkpoint: "Buka http://localhost:3000/tasks/api-tester di peramban. Uji pemanggilan GET tanpa token (harus gagal 401 Unauthorized), lalu klik tombol 'Gunakan Token Sesi Saya' dan kirim request POST tugas baru. Verifikasi respons mengembalikan status 201 Created dan JSON berformat RFC 7807.",
            tip: "Token Bearer JWT dapat disalin otomatis melalui tombol 'Gunakan Token Sesi Saya' di halaman /tasks/api-tester, atau via console browser: (await supabase.auth.getSession()).data.session?.access_token",
            outcome: {
              hasUiImpact: true,
              summary: "Membangun endpoint Universal REST API (/api/v1/tasks & /api/v1/tasks/[id]) terproteksi Bearer JWT + CORS + RFC 7807, halaman Playground /tasks/api-tester, dan pembaruan Root Hero CTA /.",
              deliverables: [
                {
                  item: "src/lib/api-response.ts & src/lib/api-auth.ts",
                  description: "Helper corsHeaders, apiSuccess(), apiError() berstandar RFC 7807, dan verifikasi stateless Bearer JWT via getUser(token)."
                },
                {
                  item: "src/app/api/v1/tasks/route.ts & [id]/route.ts",
                  description: "Route Handler GET, POST, PUT, DELETE, dan OPTIONS (204) lengkap dengan Next.js 16 async params & auto-resolve project_id."
                },
                {
                  item: "src/app/(dashboard)/tasks/api-tester/page.tsx",
                  description: "Halaman simulator Mobile / Postman API Tester dengan pemilih method, tombol 'Gunakan Token Sesi Saya', dan inspektor JSON."
                },
                {
                  item: "src/app/page.tsx",
                  description: "Root Landing Page dengan Hero CTA menuju /tasks dan /tasks/api-tester."
                }
              ],
              whereToSee: "Buka http://localhost:3000/tasks/api-tester serta tombol Hero CTA di Landing Page http://localhost:3000/.",
              uiDescription: "Di /tasks/api-tester tersedia tab method GET/POST/PUT/DELETE, pengisi token sesi otomatis, editor body JSON, indikator HTTP status (200/201/401/422), latency timer, dan respons terformat RFC 7807."
            }
          }
        ]
      },
      warningZone: {
        title: "Zona Bahaya Keamanan: Kebocoran Data Lintas Pengguna via Service Role Key",
        desc: "DILARANG KERAS mengimpor SUPABASE_SERVICE_ROLE_KEY di Route Handler publik atau Server Actions klien biasa. Kunci ini membypass 100% kebijakan Row Level Security (RLS) PostgreSQL, sehingga penyerang dapat membaca dan menghapus data milik pengguna lain hanya dengan menebak parameter UUID."
      }
    },
    mission: {
      taskTitle: "Misi Minggu 6: Implementasi Arsitektur Ganda (Monolith Web & REST API Mobile)",
      taskDesc: "Bangun sistem tugas berarsitektur ganda: Dashboard Web internal berbasis Server Actions dan URL as State, serta Universal REST API Route Handlers terproteksi Bearer JWT dan CORS lengkap dengan Mobile API Tester Playground.",
      definitionOfDone: [
        "Skema validasi Zod terpusat (src/lib/schemas.ts) memvalidasi form web sekaligus payload REST API (Prinsip DRY)",
        "Halaman dashboard web (/tasks) memuat data via RSC, mendukung filter pencarian tersinkronisasi URL (debounce 300ms), dan menjalankan mutasi via Server Actions",
        "Otorisasi multi-role (Admin vs Member) aktif di mana Admin dapat mengelola seluruh tugas tim sedangkan Member dibatasi pada tugas miliknya sendiri",
        "Endpoint REST API GET & POST /api/v1/tasks mendukung pagination berindeks, validasi skema Zod (201 / 422), dan format respons RFC 7807",
        "Endpoint dinamis /api/v1/tasks/[id] mendukung async params Next.js 16 (await params) untuk operasi GET, PUT, dan DELETE terproteksi Bearer JWT",
        "Header CORS (Access-Control-Allow-*) dan preflight OPTIONS 204 No Content terpasang aktif pada seluruh route handler",
        "Halaman Mobile API Tester Sandbox (/tasks/api-tester) berhasil mensimulasikan pemanggilan REST API dengan header Bearer Token dan menampilkan status HTTP semantik di peramban"
      ],
      gitBranchTask: "git checkout -b feature/crud-rest-api-security"
    },
    quiz: {
      totalQuestions: 7,
      passingScore: 80,
      questions: [
        {
          id: 1,
          question: "Mengapa fungsi Server Actions Next.js ('use server') tidak cocok dikonsumsi secara langsung oleh aplikasi mobile (Flutter / React Native), dan bagaimana Route Handlers (route.ts) menyelesaikan kebutuhan arsitektur ini?",
          rubric: "Mahasiswa wajib menjelaskan bahwa Server Actions menggunakan format serialisasi internal Next.js (Flight RPC) yang terikat dengan browser cookie session dan siklus render React Web. Route Handlers menyelesaikan masalah ini dengan menyediakan endpoint HTTP RESTful universal berbasis format JSON standar (application/json) dan status code HTTP semantik yang dapat dikonsumsi oleh HTTP client multi-platform.",
          keyConcepts: ["Flight RPC vs JSON REST", "Browser Cookie Session vs Stateless HTTP", "Universal Client Interoperability", "Route Handlers sebagai API Gateway"],
          weight: 15,
          socraticHint: "Bandingkan format data yang dihasilkan oleh Server Action saat form disubmit dengan respons JSON murni dari endpoint REST API. Bagaimana aplikasi mobile di luar browser menangani kedua format tersebut?"
        },
        {
          id: 2,
          question: "Jelaskan alur verifikasi autentikasi Bearer Token JWT pada Route Handler Next.js 16! Mengapa pendekatan ini disebut stateless dibanding sistem sesi berbasis kuki peramban tradisional?",
          rubric: "Mahasiswa wajib menguraikan bahwa klien mobile menyertakan token JWT pada header 'Authorization: Bearer <jwt>'. Route Handler mengekstrak token dan memverifikasinya melalui supabase.auth.getUser(token) secara kriptografis tanpa mencari session ID di memori RAM server, sehingga cocok dengan karakteristik serverless yang scale-to-zero.",
          keyConcepts: ["Header Authorization: Bearer", "Stateless JWT Verification", "Scale-to-Zero Compatibility", "supabase.auth.getUser()"],
          weight: 15,
          socraticHint: "Pikirkan apa yang terjadi jika serverless function mati setelah mengeksekusi request. Mengapa server tidak perlu mengingat sesi login sebelumnya saat memproses Bearer Token pada request berikutnya?"
        },
        {
          id: 3,
          question: "Apa itu mekanisme CORS Preflight (HTTP OPTIONS) dan mengapa peramban web mengirimkannya secara otomatis sebelum memproses request POST, PUT, atau DELETE ke endpoint REST API yang berbeda origin?",
          rubric: "Mahasiswa wajib menjelaskan mekanisme Same-Origin Policy pada peramban, peran HTTP OPTIONS sebagai preflight handshake untuk menanyakan izin apakah origin, method, dan header (seperti Authorization) diizinkan oleh server, serta kewajiban Route Handler merespons dengan header Access-Control-Allow-* dan status 204 No Content.",
          keyConcepts: ["Cross-Origin Resource Sharing (CORS)", "Preflight Request (OPTIONS)", "Same-Origin Policy", "Access-Control-Allow-Headers", "204 No Content"],
          weight: 15,
          socraticHint: "Bayangkan sebuah website jahat di browser mencoba memanggil API bank Anda secara diam-diam dengan membawa kredensial Anda. Bagaimana preflight OPTIONS melindungi pengguna sebelum request mutasi data dieksekusi?"
        },
        {
          id: 4,
          question: "Mengapa penggunaan SUPABASE_SERVICE_ROLE_KEY di dalam Route Handler publik merupakan bencana keamanan fatal (Privilege Escalation)? Serta bagaimana arsitektur otorisasi multi-role (Admin vs Member) ditegakkan secara aman menggunakan kebijakan Row Level Security (RLS) PostgreSQL?",
          rubric: "Mahasiswa wajib menjelaskan bahwa Service Role Key membypass 100% kebijakan Row Level Security (RLS) PostgreSQL sehingga penyerang dapat membaca dan memanipulasi data milik semua pengguna. Pendekatan yang benar adalah menggunakan ANON_KEY yang dikombinasikan dengan token pengguna pada header Authorization agar PostgreSQL tetap menerapkan isolasi RLS. Untuk otorisasi multi-role, mahasiswa harus menguraikan klausul RLS: USING (auth.uid() = user_id OR EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')), di mana Admin memiliki akses menyeluruh dan Member dibatasi pada baris miliknya sendiri.",
          keyConcepts: ["Bypass Row Level Security (RLS)", "Privilege Escalation Vulnerability", "Anon Key + Bearer Header", "Pragmatic RBAC in RLS", "Admin vs Member Subquery"],
          weight: 15,
          socraticHint: "Apa yang terjadi pada evaluasi klausul 'USING (auth.uid() = user_id)' di PostgreSQL jika koneksi memakai service_role? Dan bagaimana Anda mengizinkan Admin membaca tugas milik orang lain tanpa merusak proteksi data bagi Member biasa?"
        },
        {
          id: 5,
          question: "Mengapa pada aplikasi web Next.js Server Components, state pencarian dan pagination sebaiknya disimpan di URL Search Parameters (?search=...&page=...) dibanding hanya di-state lokal React (useState)?",
          rubric: "Mahasiswa wajib menjelaskan konsep URL as Single Source of Truth: halaman menjadi shareable, bookmarkable, mendukung navigasi browser (back/forward history), serta memungkinkan Server Component membaca searchParams secara langsung di sisi server untuk fetching data teroptimasi tanpa client-side waterfall.",
          keyConcepts: ["URL as Single Source of Truth", "Bookmarkable & Shareable State", "Server-Side Fetching via searchParams", "Browser History Navigation", "Debounce Input"],
          weight: 14,
          socraticHint: "Jika Anda memfilter daftar tugas dengan kata kunci 'penting' dan menyalin link di address bar peramban untuk dikirimkan ke teman, apa yang terjadi jika filter tersebut hanya disimpan di useState lokal?"
        },
        {
          id: 6,
          question: "Bagaimana standarisasi format respons JSON (RFC 7807) dan penggunaan semantika HTTP Status Code (200, 201, 400, 401, 404, 422, 500) meningkatkan stabilitas aplikasi mobile klien?",
          rubric: "Mahasiswa wajib menjelaskan bahwa format terstruktur (status, data, error, code, details) memudahkan deserialisasi model di aplikasi mobile (seperti Dart di Flutter), dan status code semantik memungkinkan klien menentukan alur UI secara otomatis (misal: redirect ke login saat 401, mapping error ke form field saat 422, atau menampilkan banner retry saat 500).",
          keyConcepts: ["RFC 7807 Problem Details", "HTTP Status Code Semantics", "Mobile Deserialization Stability", "Error Mapping (422 vs 401 vs 500)"],
          weight: 13,
          socraticHint: "Bagaimana developer aplikasi mobile Flutter membedakan antara 'token login habis' dan 'input form judul kosong' jika backend selalu mengembalikan HTTP status 200 OK untuk semua kondisi?"
        },
        {
          id: 7,
          question: "Bagaimana cara kerja rumus pemetaan pagination Supabase '.range(from, to)' dari parameter query 'page' dan 'limit'? Jelaskan keunggulan query range berindeks dibanding pemuatan seluruh data ke memori!",
          rubric: "Mahasiswa wajib menjelaskan rumus matematika: from = (page - 1) * limit dan to = from + limit - 1. Selanjutnya menjelaskan bahwa membatasi pembacaan data di level database engine mencegah overhead transmisi memori jaringan (O(1) memory per page) dibanding memuat 10.000 baris ke RAM aplikasi, serta memanfaatkan indeks B-Tree PostgreSQL untuk pemindaian cepat.",
          keyConcepts: ["Supabase .range(from, to)", "Rumus from & to", "Index Scan vs Full Table Scan", "Memory Overhead Prevention", "Scalable Server-Side Pagination"],
          weight: 13,
          socraticHint: "Jika tabel Anda memiliki 50.000 baris tugas, mengapa query .range(0, 9) jauh lebih hemat memori dan cepat dibanding mengambil semua data lalu melakukan .slice(0, 10) di memori JavaScript?"
        }
      ]
    }
  },
  {
    id: 7,
    worldId: "world-1",
    worldTitle: "Dunia 1: Fondasi & Backend Serverless",
    weekNumber: 7,
    title: "Advanced UI/UX 1: Animasi & Framer Motion (Transisi Layout, Exit Animations & Micro-Interactions)",
    subtitle: "Menghidupkan antarmuka web modern dengan animasi deklaratif, fisika pegas (spring physics), transisi layout FLIP, exit animations (AnimatePresence), gesture micro-interactions, dan akselerasi GPU 60 FPS pada Next.js 16.",
    cpmk: "Mahasiswa mampu merancang dan mengimplementasikan animasi antarmuka web tingkat lanjut menggunakan pustaka Framer Motion pada Next.js 16, menguasai fisika pegas (spring physics), orkestrasi variants bertingkat (stagger children), penanganan exit animations via AnimatePresence, transisi layout otomatis (layoutId shared element transitions), gesture micro-interactions (whileHover, whileTap), serta menerapkan optimasi performa komposit GPU (transform/opacity) dan aksesibilitas reduced motion.",
    cpmkPoints: [
      {
        code: "CPMK 7.1",
        badge: "Declarative & Springs",
        title: "Penguasaan Paradigma Animasi Deklaratif & Fisika Pegas (Spring Physics)",
        desc: "Merancang animasi berbasis fisika pegas (`stiffness`, `damping`, `mass`) menggunakan `motion.*` primitives yang adaptif terhadap interupsi pengguna, membedakannya dari kurva durasi waktu linier kaku CSS Transitions, serta mengisolasi eksekusi pada Client Component boundary (`'use client'`) daun terluar.",
        keywords: ["Framer Motion", "Spring Physics", "stiffness & damping", "Declarative Animation", "RSC Client Boundary"]
      },
      {
        code: "CPMK 7.2",
        badge: "Variants & Stagger",
        title: "Orkestrasi State Visual Bersarang (Variants & Stagger Children)",
        desc: "Mengorkestrasi perubahan state antarmuka kompleks secara deklaratif menggunakan objek *Variants*, propagasi state visual otomatis dari kontainer induk ke elemen turunan (*parent-child propagation*), efek sekuensial bertahap (*stagger children*), serta injeksi prop dinamis berbasis indeks (*custom variants*).",
        keywords: ["Framer Variants", "staggerChildren", "Visual State Orchestration", "Parent-Child Propagation", "Dynamic Variants"]
      },
      {
        code: "CPMK 7.3",
        badge: "AnimatePresence & LayoutId",
        title: "Siklus Hidup Unmounting (AnimatePresence) & Transisi Layout (FLIP & layoutId)",
        desc: "Mengatasi kendala unmounting instan React dengan pembungkus `AnimatePresence` untuk transisi elemen keluar (*exit animations*), mengotomasi transisi perubahan posisi DOM melalui algoritma *FLIP (First, Last, Invert, Play)* via prop `layout`, serta merancang *Shared Element Transitions* magis menggunakan `layoutId`.",
        keywords: ["AnimatePresence", "Exit Animations", "FLIP Technique", "layout Prop", "Shared Element (layoutId)"]
      },
      {
        code: "CPMK 7.4",
        badge: "Micro-Gestures & 60 FPS",
        title: "Mikro-Interaksi Gestur Taktil & Rekayasa Performa GPU 60 FPS",
        desc: "Mengembangkan respons antarmuka taktil instan melalui gestur `whileHover`, `whileTap`, dan `whileFocus`, mencegah *layout thrashing* dengan membatasi animasi pada lapisan komposit GPU (`transform` & `opacity`), serta menerapkan kepatuhan aksesibilitas universal menggunakan hook `useReducedMotion`.",
        keywords: ["Micro-interactions", "whileHover & whileTap", "GPU Compositing (60 FPS)", "Layout Thrashing Prevention", "useReducedMotion"]
      }
    ],
    duration: "150 Menit Lab + 180 Menit Mandiri",
    xp: 400,
    concepts: {
      summary: "Animasi antarmuka pada rekayasa web modern bukan sekadar pemanis visual (gimmick), melainkan instrumen kognitif krusial yang memberikan umpan balik spasial (spatial orientation), mengomunikasikan hubungan sebab-akibat (affordance), dan meningkatkan persepsi kecepatan aplikasi. Menggunakan pustaka Framer Motion di Next.js 16, kita mentransformasi antarmuka statis menjadi sistem interaktif yang hidup melalui 4 pilar utama: fisika pegas (spring physics) yang adaptif terhadap interupsi pengguna, orkestrasi variants dan stagger sekuensial, penanganan siklus unmount dengan AnimatePresence dan transisi layoutId yang magis, serta rekayasa mikro-interaksi gestur yang terakselerasi penuh pada lapisan GPU 60 FPS tanpa mengorbankan performa bundle Server Components.",
      points: [
        { title: "Declarative Spring Physics", desc: "Animasi berbasis gaya fisika alamiah (kekakuan/stiffness dan peredam/damping) yang adaptif dan elastis saat diinterupsi oleh interaksi pengguna yang cepat." },
        { title: "Variants & Stagger Orchestration", desc: "Pemisahan state visual dari deklarasi JSX; propagasi state otomatis dari parent ke anak menghasilkan efek stagger grid kartu yang mewah dan teratur." },
        { title: "AnimatePresence & FLIP Layout", desc: "Menahan komponen di Virtual DOM hingga animasi keluar (exit) tuntas, serta menghitung transisi pergeseran layout otomatis tanpa lag via algoritma FLIP dan layoutId." },
        { title: "Micro-Gestures & 60 FPS GPU Composite", desc: "Umpan balik taktil instan (whileHover & whileTap) yang diakselerasi langsung oleh GPU (transform & opacity) dengan perlindungan aksesibilitas useReducedMotion." }
      ],
      diagramNote: "User Gesture (whileHover/Tap) ➔ Spring Physics Engine (Stiffness/Damping) ➔ GPU Compositor (Transform & Opacity Layer) ➔ AnimatePresence Exit Hold ➔ FLIP Layout Reconciler (layoutId) ➔ 60 FPS Zero-Jank UI",
      deepDiveSections: [
        {
          title: "1. Paradigma Animasi Modern: Fisika Pegas (Spring Physics) vs Transisi Durasi Linier & Batasan RSC Next.js 16",
          badge: "Pilar 1: Fondasi Fisika Animasi",
          content: "Sebelum era pustaka fisika modern, animasi web didominasi oleh transisi waktu linier CSS (`transition: all 300ms ease-in-out`). Pendekatan ini memiliki kelemahan fundamental: jika pengguna mengklik elemen di tengah-tengah animasi, browser akan memotong jalur gerakan secara tiba-tiba (*jarring snap*) atau membalikkan waktu secara tidak natural.\n\n" +
                   "Framer Motion merevolusi cara kerja ini dengan memperkenalkan **Fisika Pegas (Spring Physics)** yang mensimulasikan hukum fisika dunia nyata: elemen memiliki massa (*mass*), gaya lentur pegas (*stiffness*), dan hambatan gesek (*damping*). Gerakan tidak lagi ditentukan oleh durasi detik yang kaku, melainkan oleh keseimbangan energi kinetik yang elastis dan mulus.\n\n" +
                   "Di lingkungan **Next.js 16 App Router**, animasi melibatkan komputasi Virtual DOM dan event listener browser pada setiap frame (60–120 FPS). Oleh karena itu, kita wajib menerapkan arsitektur *'Pushing use client to the Leaves'*: menjaga Server Components (RSC) tetap murni 0 kB bundle di level layout dan halaman, lalu membungkus animasi ke dalam komponen daun (*leaf components*) terluar.",
          subpoints: [
            {
              label: "Anatomi Animasi Deklaratif: Motion Primitives, Properti initial, animate, & transition",
              text: "1. Konsep Dasar Motion Primitives:\n" +
                    "Framer Motion menyediakan elemen HTML yang telah disuntikkan kemampuan animasi supercharged melalui namespace `motion.*` (seperti `motion.div`, `motion.button`, `motion.ul`, `motion.li`). Elemen ini menerima properti animasi secara deklaratif tanpa memerlukan manipulasi DOM manual (`document.querySelector`) atau keyframe CSS rumit.\n\n" +
                    "2. Tiga Pilar Properti Utama:\n" +
                    "- **`initial`**: Menentukan state visual awal elemen saat pertama kali masuk ke pohon DOM (misal: transparan `opacity: 0` dan bergeser ke bawah `y: 20`). Jika diset ke `false`, elemen langsung merender state `animate` tanpa transisi awal (berguna untuk Server-Side Rendering).\n" +
                    "- **`animate`**: Menentukan state visual target akhir yang ingin dicapai (misal: `opacity: 1` dan kembali ke posisi normal `y: 0`). Properti ini bereaksi reaktif terhadap perubahan *state* React.\n" +
                    "- **`transition`**: Mengonfigurasi matematika di balik gerakan, menentukan apakah menggunakan fisika pegas (`type: 'spring'`) atau interpolasi kurva bezier (`type: 'tween'`).\n\n" +
                    "3. Mengapa Animasi Deklaratif Lebih Unggul:\n" +
                    "Developer cukup mendeskripsikan *'seperti apa wujud akhirnya'*, dan Framer Motion yang bertugas menghitung diferensial kecepatan, percepatan, serta interpolasi frame per frame secara otomatis.",
              code: `// src/components/ui/fade-in-card.tsx
'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

interface FadeInCardProps {
  children: React.ReactNode;
  delay?: number;
}

export function FadeInCard({ children, delay = 0 }: FadeInCardProps) {
  return (
    <motion.div
      // 1. Posisi awal: tembus pandang dan bergeser 16px ke bawah
      initial={{ opacity: 0, y: 16 }}
      // 2. Posisi target: solid dan berada di posisi koordinat asli
      animate={{ opacity: 1, y: 0 }}
      // 3. Konfigurasi transisi berbasis fisika pegas alami
      transition={{
        type: 'spring',
        stiffness: 300, // Kecepatan respons tarikan pegas
        damping: 24,    // Redaman gesekan agar osilasi berhenti mulus
        delay: delay,   // Jeda sebelum animasi dimulai
      }}
    >
      <Card className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm">
        <CardContent className="p-6">
          {children}
        </CardContent>
      </Card>
    </motion.div>
  );
}`,
              language: "tsx",
              caption: "Anatomi dasar komponen motion.div deklaratif dengan transisi spring physics."
            },
            {
              label: "Fisika Pegas (Spring Physics) vs Kurva Durasi Linier CSS: Mengapa Pegas Terasa Alami?",
              text: "1. Anatomi Parameter Matematika Fisika Pegas:\n" +
                    "- **`stiffness` (Kekakuan Pegas)**: Mengontrol seberapa kuat gaya tarik pegas menuju posisi target. Semakin tinggi nilainya (misal: `400–600`), gerakan semakin cepat dan agresif (*snappy*).\n" +
                    "- **`damping` (Gaya Redaman/Gesekan)**: Mengontrol seberapa cepat osilasi getaran diredam hingga berhenti. Nilai rendah (`< 15`) menghasilkan pantulan elastis (*bouncy*); nilai seimbang (`20–30`) menghasilkan pendaratan mantap tanpa getaran berlebih (*critical damping*).\n" +
                    "- **`mass` (Inersia Bobot)**: Mensimulasikan berat elemen. Elemen berbobot besar (`mass: 2`) membutuhkan energi lebih besar untuk bergerak dan membutuhkan waktu lebih lama untuk berhenti.\n" +
                    "- **`velocity` (Kecepatan Awal)**: Kecepatan bawaan yang diwarisi dari gestur pengguna (misal: kecepatan lemparan saat di-drag).\n\n" +
                    "2. Keunggulan Menghadapi Interupsi Pengguna (Interruption Resilience):\n" +
                    "Dalam antarmuka nyata, pengguna sering mengklik tombol atau berpindah tab secara cepat sebelum animasi sebelumnya selesai. Pada CSS biasa (`transition: 300ms`), membalikkan animasi di tengah jalan memicu lonjakan visual (*visual glitch*). Namun pada Fisika Pegas, vektor kecepatan saat ini langsung diintegrasikan ke arah target baru, menjaga kesinambungan momentum gerak secara organik.",
              code: `// Perbandingan: CSS Duration vs Framer Spring Physics

// ❌ 1. Pendekatan Tradisional (CSS Tween / Easing Kaku)
// Kelemahan: Kecepatan tidak realistis; jika diinterupsi akan terasa kaku dan artifisial
const rigidTransition = {
  type: "tween",
  duration: 0.35, // Memaksa durasi tepat 350 milidetik
  ease: [0.25, 0.1, 0.25, 1.0], // Kurva cubic-bezier statis
};

// ✅ 2. Standar Emas Industri (Framer Motion Spring Physics)
// Keunggulan: Durasi dihitung dinamis oleh hukum fisika; mulus saat diinterupsi
const organicSpringTransition = {
  type: "spring",
  stiffness: 400, // Cepat merespons sentuhan (snappy)
  damping: 28,    // Teredam sempurna tanpa getaran lebay (no-overshoot)
  mass: 1,        // Bobot elemen normal
};`,
              language: "typescript",
              caption: "Perbandingan matematis antara CSS Tween berbasis durasi statis vs Spring Physics adaptif."
            },
            {
              label: "Arsitektur Animasi pada Next.js 16: Pushing 'use client' to the Leaves",
              text: "1. Batasan Arsitektur App Router:\n" +
                    "Pustaka animasi seperti Framer Motion bergantung pada siklus render browser, Web Animations API, dan event listener DOM peramban. Oleh karena itu, komponen yang mengimpor `motion.*` **WAJIB** berada di lingkungan Client Component (`'use client'`).\n\n" +
                    "2. Hukum Dosa: Dilarang Menjadikan Seluruh Page 'use client'!\n" +
                    "Banyak developer pemula secara sembrono menambahkan direktif `'use client'` di puncak file `src/app/(dashboard)/tasks/page.tsx` hanya agar bisa menambahkan animasi fade-in pada halaman. Hal ini menghancurkan seluruh keunggulan Server Components (RSC): data fetching Supabase beralih ke browser, token database terancam bocor, dan bundle JavaScript klien membengkak puluhan kilobyte!\n\n" +
                    "3. Solusi Pola Desain (Interleaving Leaf Pattern):\n" +
                    "- Halaman utama `page.tsx` tetap murni **React Server Component (0 kB)** yang mengambil data tugas langsung dari PostgreSQL Supabase.\n" +
                    "- Data hasil kueri dilewatkan ke komponen pembungkus animasi daun (*leaf component*) seperti `AnimatedTaskList.tsx` yang bertindak sebagai *client boundary* terisolasi.",
              code: `// src/app/(dashboard)/tasks/page.tsx (Server Component - 0 kB Bundle!)
import { createClient } from '@/utils/supabase/server';
import { AnimatedTaskGrid } from '@/components/tasks/animated-task-grid';

export default async function TasksPage() {
  const supabase = await createClient();
  const { data: tasks } = await supabase
    .from('tasks')
    .select('*, project:projects(title)')
    .order('created_at', { ascending: false });

  return (
    <main className="container mx-auto py-8 space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Daftar Tugas Proyek</h1>
      {/* Komponen Leaf 'use client' membungkus render animasi grid */}
      <AnimatedTaskGrid tasks={tasks ?? []} />
    </main>
  );
}`,
              language: "tsx",
              caption: "Pola isolasi daun terluar (Pushing 'use client' to the Leaves) pada Next.js 16 Server Components."
            }
          ]
        },
        {
          title: "2. Orkestrasi Visual Tingkat Lanjut: Arsitektur Variants, Stagger Children & Dynamic Injections",
          badge: "Pilar 2: Orkestrasi & Hierarki",
          content: "Saat membangun antarmuka web modern berskala produksi (seperti dashboard manajemen proyek atau kanban board), kita sering menghadapi antarmuka hierarkis dengan puluhan elemen bersarang: kontainer daftar, kartu tugas, avatar anggota tim, badge status, dan menu dropdown.\n\n" +
                   "Menuliskan properti `initial` dan `animate` secara *inline* pada setiap tag HTML secara terpisah adalah **anti-pattern** yang memicu *code duplication*, sulit dirawat, dan mustahil dikoordinasikan secara sekuensial.\n\n" +
                   "Framer Motion menyediakan solusi arsitektur elegan bernama **Variants**: objek konfigurasi deklaratif yang memisahkan definisi state visual dari struktur JSX, sekaligus memungkinkan propagasi state otomatis dari kontainer induk (*parent*) ke seluruh elemen anak (*children*) dengan orkestrasi waktu bertingkat (*staggered timeline*).",
          subpoints: [
            {
              label: "Masalah Hardcoded Props & Keunggulan Arsitektur Variants",
              text: "1. Anatomi Objek Variants:\n" +
                    "Variant adalah kamus JavaScript murni bertipe `Variants` yang memetakan nama state semantik (misal: `hidden`, `visible`, `hover`, `exit`) ke target properti gaya visual dan konfigurasinya.\n\n" +
                    "2. Mekanisme Propagasi Otomatis (Parent-Child Propagation):\n" +
                    "Ketika komponen induk (`motion.ul`) memiliki variant `hidden` dan `visible`, dan kita mengaktifkan `animate=\"visible\"` pada induk, maka setiap elemen anak (`motion.li`) yang memiliki variant dengan nama kunci yang sama akan otomatis beralih ke state `visible` secara sinkron tanpa perlu menuliskan props `animate` manual pada setiap anak!\n\n" +
                    "3. Dekopel Logika dari Presentasi:\n" +
                    "Seluruh aturan animasi dapat diekstraksi ke berkas konfigurasi tersendiri (misal: `src/lib/animations.ts`), menjaga berkas komponen UI tetap bersih, ramping, dan mudah diuji.",
              code: `// src/lib/animations.ts
import { Variants } from 'framer-motion';

// Variant Kontainer Induk (Mengorkestrasi Waktu & Urutan Elemen Anak)
export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      // 1. Jeda 0.1s sebelum anak pertama mulai muncul
      delayChildren: 0.1,
      // 2. Setiap anak muncul berurutan dengan jeda 0.08 detik
      staggerChildren: 0.08,
    },
  },
};

// Variant Elemen Anak (Kartu Tugas)
export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 350,
      damping: 25,
    },
  },
};`,
              language: "typescript",
              caption: "Definisi modular objek Variants untuk kontainer dan elemen anak."
            },
            {
              label: "Efek Sekuensial Bertahap: Stagger Children & Delay Orchestration",
              text: "1. Mengapa Efek Stagger Sangat Disukai Pengguna:\n" +
                    "Jika 15 kartu tugas dimuat ke layar secara serentak dalam 1 milidetik, mata pengguna mengalami *cognitive sensory overload* karena seluruh layar berubah sekaligus. Dengan menerapkan `staggerChildren: 0.06`, kartu muncul mengalir berurutan dari atas ke bawah seperti air terjun (*waterfall cascade*). Ini memberikan waktu bagi mata untuk menangkap struktur layout secara intuitif.\n\n" +
                    "2. Properti Kunci Orkestrasi Waktu:\n" +
                    "- **`staggerChildren`**: Interval jeda waktu (dalam detik) antara mulainya animasi dari satu anak ke anak berikutnya.\n" +
                    "- **`staggerDirection`**: Arah urutan kemunculan (`1` untuk urutan maju dari indeks pertama, `-1` untuk urutan mundur dari indeks terakhir).\n" +
                    "- **`when`**: Mengontrol urutan relasi induk dan anak. Nilai `\"beforeChildren\"` memastikan animasi transisi induk selesai terlebih dahulu sebelum anak mulai beranimasi; nilai `\"afterChildren\"` berlaku sebaliknya.",
              code: `// src/components/tasks/animated-task-grid.tsx
'use client';

import { motion } from 'framer-motion';
import { containerVariants, itemVariants } from '@/lib/animations';

interface Task {
  id: string;
  title: string;
  status: string;
}

export function AnimatedTaskGrid({ tasks }: { tasks: Task[] }) {
  return (
    // Kontainer Induk mengendalikan alur stagger
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {tasks.map((task) => (
        // Elemen Anak otomatis mewarisi state "hidden" dan "visible"
        <motion.div
          key={task.id}
          variants={itemVariants}
          className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm"
        >
          <h3 className="font-semibold text-zinc-900 dark:text-white">{task.title}</h3>
          <span className="text-xs text-zinc-500 mt-2 inline-block uppercase font-bold tracking-wider">
            {task.status}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}`,
              language: "tsx",
              caption: "Implementasi antarmuka grid tugas dengan efek kemunculan beruntun (staggered cascade)."
            },
            {
              label: "Dynamic Variants Berbasis Indeks (Custom Prop Injections)",
              text: "1. Kebutuhan Animasi Terpersonalisasi per Elemen:\n" +
                    "Terkadang kita membutuhkan perhitungan dinamis pada masing-masing item, misalnya: elemen yang berada di sisi kiri layar meluncur dari kiri (`x: -50`), sedangkan elemen di sisi kanan meluncur dari kanan (`x: 50`), atau jeda waktu yang dihitung berdasarkan rumus matematika kompleks.\n\n" +
                    "2. Cara Kerja Prop `custom`:\n" +
                    "Alih-alih mendefinisikan variant sebagai objek statis, kita dapat menulisnya sebagai sebuah **fungsi** yang menerima argumen: `(custom: T) => TargetAndTransition`. Nilai ini diinjeksikan langsung melalui prop `custom={i}` pada tag `motion.*`.",
              code: `// src/components/tasks/dynamic-stagger-item.tsx
'use client';

import { motion, Variants } from 'framer-motion';

// Variant berupa fungsi dinamis menerima indeks item
const dynamicItemVariants: Variants = {
  hidden: (index: number) => ({
    opacity: 0,
    y: 25,
    // Elemen bernomor genap sedikit miring ke kiri, ganjil ke kanan
    rotate: index % 2 === 0 ? -1.5 : 1.5,
  }),
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 24,
      // Kalkulasi jeda waktu spesifik per nomor urut
      delay: index * 0.05,
    },
  }),
};

export function DynamicTaskItem({ task, index }: { task: any; index: number }) {
  return (
    <motion.div
      custom={index} // Melewatkan indeks ke fungsi variant
      variants={dynamicItemVariants}
      initial="hidden"
      animate="visible"
      className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700"
    >
      <span className="text-xs font-mono text-indigo-500">#{index + 1}</span>
      <p className="text-sm font-medium mt-1">{task.title}</p>
    </motion.div>
  );
}`,
              language: "tsx",
              caption: "Injeksi parameter indeks (custom props) untuk variasi animasi matematis per elemen."
            }
          ]
        },
        {
          title: "3. Siklus Hidup Unmounting (AnimatePresence) & Transisi Layout Magis (FLIP & layoutId)",
          badge: "Pilar 3: Siklus Hidup & Layout",
          content: "Salah satu tantangan terbesar dalam ekosistem React adalah penanganan elemen yang dihapus dari tampilan (*unmounting*). Di React standar, saat sebuah elemen dihilangkan dari Virtual DOM (misal: tugas dihapus atau dialog modal ditutup), React langsung mencabut elemen tersebut dari DOM peramban dalam 0 milidetik. Akibatnya, animasi transisi keluar (*exit animation*) tidak pernah sempat terlihat oleh mata pengguna!\n\n" +
                   "Framer Motion menyelesaikan dilema arsitektur ini melalui komponen sakral **`AnimatePresence`**: sebuah komponen pembungkus yang mampu 'mencegat' proses penghapusan DOM, menahan elemen yang sedang di-unmount di tempatnya, menunggu hingga animasi `exit` selesai diputar, barulah mengizinkan React mencabut node DOM tersebut secara permanen.\n\n" +
                   "Selain itu, Framer Motion menghadirkan kekuatan **Shared Element Transitions** berbasis prop **`layout`** dan **`layoutId`**. Dengan algoritma komputasi FLIP internal, elemen antarmuka yang berpindah posisi atau bertransisi antar kontainer dapat meluncur dengan keanggunan tingkat tinggi tanpa developer perlu menghitung koordinat piksel `getBoundingClientRect()` secara manual.",
          subpoints: [
            {
              label: "Dilema Unmounting React & Cara Kerja AnimatePresence",
              text: "1. Mekanisme Kerja Komponen AnimatePresence:\n" +
                    "Komponen `<AnimatePresence>` bertindak sebagai penjaga gerbang (*lifecycle gatekeeper*). Ketika kondisi rendering berubah (misal: `{isOpen && <Modal />}` atau saat item dihapus dari array), `AnimatePresence` mendeteksi bahwa elemen anak akan dicabut. Ia membaca konfigurasi pada prop `exit` elemen tersebut, mengeksekusinya hingga tuntas, lalu melepas node DOM.\n\n" +
                    "2. Aturan Wajib: Identitas Unik Prop `key`!\n" +
                    "Setiap elemen anak langsung di dalam `<AnimatePresence>` **WAJIB** memiliki prop `key` yang unik dan deterministik (misal: ID database `task.id`). Framer Motion menggunakan `key` untuk melacak apakah sebuah elemen masih ada, sedang masuk, atau sedang keluar. Jangan pernah menggunakan indeks array (`key={index}`) karena akan merusak pelacakan elemen yang dihapus!\n\n" +
                    "3. Mode Eksekusi AnimatePresence:\n" +
                    "- **`mode=\"sync\"` (Default)**: Elemen baru yang masuk dan elemen lama yang keluar beranimasi secara bersamaan.\n" +
                    "- **`mode=\"wait\"`**: Elemen lama menyelesaikan animasi `exit` terlebih dahulu hingga hilang sempurna, barulah elemen baru mulai memutar animasi masuk `initial` ➔ `animate` (sangat ideal untuk transisi halaman atau pergantian tab).\n" +
                    "- **`mode=\"popLayout\"`**: Elemen yang sedang keluar langsung dilepaskan dari aliran layout normal (*popped out of document flow*), sehingga elemen-elemen di sekitarnya dapat segera meluncur mengisi celah kosong tanpa menunggu exit animation selesai.",
              code: `// src/components/tasks/dismissable-task-item.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TaskItemProps {
  task: { id: string; title: string };
  onDelete: (id: string) => void;
}

export function DismissableTaskItem({ task, onDelete }: TaskItemProps) {
  return (
    <motion.div
      key={task.id} // Kunci unik wajib untuk deteksi unmounting
      layout        // Mengaktifkan kalkulasi pergeseran layout otomatis (FLIP)
      initial={{ opacity: 0, scale: 0.9, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      // Properti exit dieksekusi saat elemen dicabut dari array list
      exit={{
        opacity: 0,
        scale: 0.85,
        x: -40, // Efek meluncur ke kiri saat dihapus
        transition: { duration: 0.25, ease: 'easeInOut' }
      }}
      className="flex items-center justify-between p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
    >
      <span className="font-medium text-zinc-900 dark:text-white">{task.title}</span>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(task.id)}
        className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </motion.div>
  );
}`,
              language: "tsx",
              caption: "Penggunaan prop exit dan layout untuk penghapusan item daftar yang anggun."
            },
            {
              label: "Transisi Layout Otomatis (Prop layout) & Algoritma FLIP",
              text: "1. Mengapa Animasi Posisi CSS Tradisional Sangat Lambat:\n" +
                    "Menganimasikan properti geometri CSS seperti `top`, `left`, `width`, atau `height` memaksa mesin peramban melakukan *Layout Reflow* pada setiap frame (menghitung ulang geometri seluruh halaman). Ini adalah penyebab utama antarmuka web patah-patah (*jank*) pada perangkat mobile.\n\n" +
                    "2. Revolusi Algoritma FLIP (First, Last, Invert, Play):\n" +
                    "Saat kita menambahkan prop boolean `layout` pada elemen `motion.*`, Framer Motion secara otomatis menjalankan teknik FLIP:\n" +
                    "- **F (First)**: Merekam posisi awal elemen di layar.\n" +
                    "- **L (Last)**: Membiarkan peramban merender posisi akhir elemen secara instan.\n" +
                    "- **I (Invert)**: Menghitung selisih koordinat (delta X, Y, Scale) dan menggunakan transformasi GPU (`transform: translate(...)`) untuk membalikkan elemen ke posisi awal dalam hitungan fraksi milidetik.\n" +
                    "- **P (Play)**: Memainkan animasi transisi dari posisi terbalik ke posisi akhir menggunakan akselerasi GPU 60 FPS murni!\n\n" +
                    "3. Kasus Penggunaan Nyata:\n" +
                    "Ketika pengguna menyaring daftar tugas berdasarkan status (misal dari 'Semua' ke 'Selesai'), kartu-kartu yang tersisa tidak melompat secara kasar, melainkan bergeser (*glide*) dengan mulus mengisi ruang kosong.",
              code: `// Contoh implementasi layout FLIP pada daftar yang dapat difilter
<motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4">
  <AnimatePresence mode="popLayout">
    {filteredTasks.map((task) => (
      <motion.div
        key={task.id}
        layout // Elemen tetangga meluncur mulus mengisi kekosongan
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      >
        <TaskCard task={task} />
      </motion.div>
    ))}
  </AnimatePresence>
</motion.div>`,
              language: "tsx",
              caption: "Kombinasi layout dan AnimatePresence mode='popLayout' untuk animasi filter instan tanpa lag."
            },
            {
              label: "Shared Element Transitions dengan layoutId: Efek Magis Antar Elemen Terpisah",
              text: "1. Konsep Shared Element Transitions:\n" +
                    "Terkadang kita memiliki dua komponen visual yang berbeda secara hierarki DOM, namun secara mental pengguna memandangnya sebagai satu objek yang berpindah (misal: indikator aktif pill latar belakang pada menu tabs yang meluncur dari satu tab ke tab lain saat diklik).\n\n" +
                    "2. Cara Kerja Prop `layoutId`:\n" +
                    "Cukup berikan prop string yang identik `layoutId=\"activeIndicator\"` pada elemen yang aktif. Saat tab yang aktif berpindah, Framer Motion akan secara otomatis membuat ilusi optik bahwa elemen tersebut terbang dan bertransformasi bentuk dari posisi tab lama ke posisi tab baru secara presisi!",
              code: `// src/components/tasks/animated-filter-tabs.tsx
'use client';

import { motion } from 'framer-motion';

const TABS = ['Semua', 'Berjalan', 'Selesai'] as const;
type TabType = typeof TABS[number];

interface FilterTabsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function AnimatedFilterTabs({ activeTab, onTabChange }: FilterTabsProps) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/60 w-fit">
      {TABS.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={\`relative px-4 py-2 text-sm font-semibold rounded-lg transition-colors z-10 \${
              isActive
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
            }\`}
          >
            {/* Pill Slider Meluncur Magis Menggunakan layoutId */}
            {isActive && (
              <motion.div
                layoutId="activeFilterPill"
                className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200/60 dark:border-zinc-800 -z-10"
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
              />
            )}
            {tab}
          </button>
        );
      })}
    </div>
  );
}`,
              language: "tsx",
              caption: "Pola implementasi Sliding Active Pill Indicator menggunakan layoutId pada tab navigasi."
            }
          ]
        },
        {
          title: "4. Mikro-Interaksi Gestur Taktil & Rekayasa Performa GPU 60 FPS (Zero-Jank UI)",
          badge: "Pilar 4: Gestur & Performa GPU",
          content: "Di era aplikasi modern, antarmuka statis yang tidak bereaksi terhadap sentuhan terasa 'mati' dan tidak responsif. Pengguna mengharapkan respons visual seketika (*micro-interactions*) yang memberikan konfirmasi taktil saat mereka mengarahkan kursor, menekan tombol, atau menggeser elemen.\n\n" +
                   "Namun, antarmuka beranimasi yang tidak dioptimalkan dapat menjadi bumerang performa: konsumsi daya baterai melonjak (*battery drain*), kipas laptop berputar kencang, dan framerate peramban anjlok di bawah 60 FPS (*frame drop / jank*).\n\n" +
                   "Dalam pilar ini, kita mempelajari **Rekayasa Performa Komposit GPU**: prinsip arsitektur yang menjamin animasi berjalan 100% pada chip grafis perangkat tanpa membebani thread utama CPU, disertai penerapan kepatuhan aksesibilitas universal untuk menghormati pengguna dengan kebutuhan *Reduced Motion*.",
          subpoints: [
            {
              label: "Mikro-Interaksi Gestur: whileHover, whileTap, & Haptic Feedback Visual",
              text: "1. Kekuatan Mikro-Interaksi Gestur:\n" +
                    "Framer Motion menyediakan penangan gestur deklaratif yang menyederhanakan *event listener* peramban menjadi props intuitif:\n" +
                    "- **`whileHover`**: State animasi saat kursor mouse berada di atas elemen (misal: elevasi bayangan dan sedikit terangkat `y: -3, scale: 1.02`).\n" +
                    "- **`whileTap`**: State animasi saat tombol mouse ditekan atau layar sentuh disentuh (misal: efek kompresi tombol `scale: 0.96` yang memberikan umpan balik taktil virtual layaknya tombol fisik).\n" +
                    "- **`whileFocus`**: State animasi saat elemen menerima fokus keyboard (aksesibilitas tabulasi).\n" +
                    "- **`whileDrag`**: State visual saat elemen diseret pengguna (misal: rotasi miring dan bayangan melayang tebal).\n\n" +
                    "2. Menghindari Ketergantungan State Manual:\n" +
                    "Kita tidak perlu lagi menulis kode imperatif `const [isHovered, setIsHovered] = useState(false)` yang memicu re-render seluruh pohon komponen. Framer Motion menangani transisi gestur ini secara mandiri di luar siklus render React biasa.",
              code: `// src/components/ui/elastic-button.tsx
'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface ElasticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'default' | 'destructive' | 'outline';
}

export function ElasticButton({ children, onClick, className }: ElasticButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      // Mikro-interaksi saat kursor melayang (Elevasi Halus)
      whileHover={{
        scale: 1.03,
        y: -1.5,
        transition: { type: 'spring', stiffness: 500, damping: 15 },
      }}
      // Mikro-interaksi saat tombol ditekan (Sensasi Haptic Taktil)
      whileTap={{
        scale: 0.95,
        y: 0,
        transition: { type: 'spring', stiffness: 500, damping: 15 },
      }}
      className="px-5 py-2.5 rounded-xl font-semibold text-sm bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/20 active:shadow-none transition-colors"
    >
      {children}
    </motion.button>
  );
}`,
              language: "tsx",
              caption: "Komponen tombol elastis dengan umpan balik gestur whileHover dan whileTap."
            },
            {
              label: "Rekayasa Performa 60 FPS: Mengapa Wajib Hanya Properti Komposit GPU?",
              text: "1. Pipeline Rendering Peramban (Browser Rendering Pipeline):\n" +
                    "Setiap kali peramban menggambar ulang layar, ada 4 tahapan eksekusi:\n" +
                    "- **1. JavaScript/Recalculate Style**: Menghitung aturan CSS yang berlaku.\n" +
                    "- **2. Layout (Reflow)**: Menghitung koordinat posisi dan dimensi setiap kotak elemen di layar (Sangat Berat untuk CPU!).\n" +
                    "- **3. Paint (Repaint)**: Mengisi warna piksel, teks, gambar, dan bayangan ke dalam layer bitmap.\n" +
                    "- **4. Composite Layers**: Mengirim layer bitmap ke GPU untuk digabungkan dan diproyeksikan ke layar monitor.\n\n" +
                    "2. Dua Properti Ajaib yang Diakselerasi GPU (Transform & Opacity):\n" +
                    "Hanya ada **DUA** properti yang dapat dianimasikan sepenuhnya di tahap **Composite** tanpa memicu Layout atau Paint berulang:\n" +
                    "- **`transform`**: Termasuk `translateX`, `translateY`, `translateZ`, `scale`, dan `rotate`.\n" +
                    "- **`opacity`**: Mengatur transparansi layer.\n\n" +
                    "3. Dosa Besar Animasi: Menganimasikan Geometri Layout:\n" +
                    "Jangan pernah menganimasikan `height`, `width`, `top`, `left`, `margin`, atau `padding`. Menganimasikan properti ini memaksa CPU menghitung ulang layout seluruh halaman pada kecepatan 60 kali per detik, menyebabkan *dropped frames* dan tampilan macet (*stuttering*).",
              code: `// Tabel Rekayasa Performa Properti Animasi Web

// ❌ 1. PROPERTI TERLARANG (MEMICU CPU REFLOW & PAINT SETIAP FRAME):
// height, width, top, left, right, bottom, margin, padding, border-width
const badAnimation = {
  animate: { height: 200, width: 300, top: 50 }, // ⚠️ HINDARI! 15 FPS di Mobile
};

// ✅ 2. PROPERTI STANDAR EMAS (100% HARDWARE ACCELERATED PADA GPU COMPOSITOR):
// transform (x, y, z, scale, rotate), opacity
const performantAnimation = {
  animate: { x: 50, scale: 1.1, opacity: 1 }, // 🚀 60-120 FPS Mulus di Semua Device
  transition: { type: 'spring', stiffness: 350, damping: 25 },
};`,
              language: "typescript",
              caption: "Panduan pemilihan properti animasi ramah GPU vs properti berat pemicu CPU reflow."
            },
            {
              label: "Etika Aksesibilitas Web: Menghormati Reduced Motion (WCAG 2.1 AAA)",
              text: "1. Mengapa Aksesibilitas Gerak Penting:\n" +
                    "Bagi pengguna yang menderita gangguan vestibular (gangguan keseimbangan telinga dalam), animasi pergerakan cepat, pergeseran skala besar, atau efek zooming dapat memicu rasa pusing, mual, dan disorientasi spasial yang parah.\n\n" +
                    "2. Fitur Sistem Operasi 'Prefers Reduced Motion':\n" +
                    "Sistem operasi modern (macOS, Windows, iOS, Android) menyediakan pengaturan sistem untuk membatasi animasi berlebihan (*Reduce Motion*).\n\n" +
                    "3. Hook Penyelamat: `useReducedMotion()`:\n" +
                    "Framer Motion menyediakan hook `useReducedMotion()` yang mendeteksi preferensi pengguna ini. Jika aktif, kita dapat mengganti animasi perpindahan koordinat (`x`, `y`, `scale`) dengan transisi `opacity` (fade) yang lembut dan aman bagi semua kalangan.",
              code: `// src/components/ui/accessible-motion-card.tsx
'use client';

import { motion, useReducedMotion } from 'framer-motion';

export function AccessibleMotionCard({ children }: { children: React.ReactNode }) {
  // Mendeteksi apakah sistem operasi pengguna meminta pembatasan gerakan
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      // Jika user memilih reduced motion, gunakan hanya fade-in tanpa gerakan translasi
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : undefined,
        type: shouldReduceMotion ? 'tween' : 'spring',
        stiffness: 300,
        damping: 25,
      }}
      className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
    >
      {children}
    </motion.div>
  );
}`,
              language: "tsx",
              caption: "Penerapan hook useReducedMotion demi kepatuhan aksesibilitas universal WCAG 2.1 AAA."
            }
          ],
          comparisonTable: {
            headers: ["Fitur / Kriteria", "CSS Transitions Murni", "Framer Motion (React)", "Imperative JS (GSAP)"],
            rows: [
              ["Model Matematika", "Durasi Waktu Linier / Easing Bezier Kaku", "Fisika Pegas Alami (Stiffness/Damping)", "Durasi Waktu / Custom Bezier"],
              ["Ketahanan Interupsi", "Patah / Jarring saat interupsi cepat", "Sempurna (Momentum Velocity terjaga)", "Sangat Baik via Overwrite Engine"],
              ["Siklus Unmounting", "Tidak ada (Elemen langsung hilang dari DOM)", "AnimatePresence (Exit Animation otomatis)", "Butuh Callback Manual (onComplete)"],
              ["Transisi Layout", "Harus hitung koordinat manual (Berat)", "Otomatis via FLIP (layout & layoutId)", "Perlu plugin tambahan (Flip Plugin)"],
              ["Integrasi Next.js", "Murni CSS (Bisa di Server Component)", "Wajib Client Component ('use client')", "Wajib Client Component (Ref DOM)"],
              ["Bobot Bundle", "0 kB (Native Browser Engine)", "~30 kB (Gzipped)", "~25-45 kB (Gzipped)"]
            ]
          },
          callout: {
            type: "warning",
            title: "Peringatan Arsitektur: Hindari Animasi di Level page.tsx Root",
            text: "Jangan pernah meletakkan direktif 'use client' pada src/app/(dashboard)/tasks/page.tsx hanya untuk membungkus halaman dengan motion.div. Pertahankan halaman utama sebagai React Server Component (RSC) untuk mengambil data dari Supabase tanpa latensi peramban, lalu delegasikan animasi ke komponen pembungkus daun terluar (seperti AnimatedTaskGrid)."
          }
        }
      ]
    },
    references: [
      { title: "Framer Motion Documentation: Gestures & Animation", url: "https://www.framer.com/motion/", source: "Framer Motion" },
      { title: "React 19 Client Component Composition Patterns", url: "https://react.dev/reference/rsc/use-client", source: "React Foundation" },
      { title: "Google Web Vitals: Interaction to Next Paint (INP) & GPU Acceleration", url: "https://web.dev/explore/fast", source: "Google Chrome Developers" },
      { title: "W3C Web Content Accessibility Guidelines (WCAG) 2.1: Motion Actuation", url: "https://www.w3.org/WAI/WCAG21/Understanding/motion-actuation.html", source: "W3C" }
    ],
    lab: {
      prerequisites: [
        "Repositori Proyek Akhir telah terintegrasi Supabase Auth & CRUD (Modul 1 s.d. 6)",
        "Pustaka Framer Motion terinstal di proyek Next.js 16 (npm install framer-motion)",
        "Pustaka Lucide React dan komponen Button / Card / Dialog Shadcn UI terkonfigurasi"
      ],
      steps: [
        {
          stepNumber: 1,
          badge: "Instalasi & Verifikasi Dependensi",
          instruction: "Pemasangan Pustaka Framer Motion di Proyek Next.js 16",
          code: "npm install framer-motion",
          language: "bash",
          explanation: "Framer Motion kompatibel penuh dengan React 19 dan Next.js 16 App Router sebagai engine animasi deklaratif standar industri.",
          actionType: "manual"
        },
        {
          stepNumber: 2,
          badge: "Arsitektur Animasi Modular",
          instruction: "Membuat Objek Variants Terpusat (src/lib/animations.ts)",
          code: `// src/lib/animations.ts
import { Variants } from 'framer-motion';

export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.08,
    },
  },
};

export const taskCardVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 350,
      damping: 25,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.85,
    x: -30,
    transition: { duration: 0.2 },
  },
};`,
          language: "typescript",
          explanation: "Memisahkan definisi animasi dari komponen JSX agar kode bersih, modular, dan dapat digunakan ulang di seluruh aplikasi.",
          actionType: "manual"
        },
        {
          stepNumber: 3,
          badge: "Komponen Daun Interaktif",
          instruction: "Merakit Grid Tugas Beranimasi Stagger & Exit (src/components/tasks/animated-task-grid.tsx)",
          code: `'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { containerVariants, taskCardVariants } from '@/lib/animations';
import { Trash2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Task {
  id: string;
  title: string;
  status: string;
}

export function AnimatedTaskGrid({
  tasks,
  onDeleteTask
}: {
  tasks: Task[];
  onDeleteTask: (id: string) => void;
}) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      <AnimatePresence mode="popLayout">
        {tasks.map((task) => (
          <motion.div
            key={task.id}
            layout
            variants={taskCardVariants}
            exit="exit"
            whileHover={{ y: -3, transition: { type: 'spring', stiffness: 400, damping: 20 } }}
            className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-mono font-bold text-indigo-500 uppercase">
                  {task.status}
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
              <h3 className="font-semibold text-zinc-900 dark:text-white text-base">
                {task.title}
              </h3>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDeleteTask(task.id)}
                className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 text-xs gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Hapus
              </Button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}`,
          language: "tsx",
          explanation: "Komponen leaf terisolasi yang menerapkan stagger, layout FLIP, mikro-interaksi hover, dan exit animation saat item dihapus.",
          actionType: "manual"
        },
        {
          stepNumber: 4,
          badge: "Shared Element Transitions",
          instruction: "Merakit Tab Filter Geser dengan layoutId (src/components/tasks/animated-filter-tabs.tsx)",
          code: `'use client';

import { motion } from 'framer-motion';

const TABS = ['Semua', 'Berjalan', 'Selesai'] as const;

export function AnimatedFilterTabs({
  activeTab,
  onTabChange
}: {
  activeTab: string;
  onTabChange: (tab: string) => void;
}) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/60 w-fit">
      {TABS.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={\`relative px-4 py-2 text-sm font-semibold rounded-lg transition-colors z-10 \${
              isActive
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
            }\`}
          >
            {isActive && (
              <motion.div
                layoutId="activeFilterPill"
                className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200/60 dark:border-zinc-800 -z-10"
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
              />
            )}
            {tab}
          </button>
        );
      })}
    </div>
  );
}`,
          language: "tsx",
          explanation: "Pill indicator aktif meluncur dinamis menggunakan layoutId antar tab button tanpa komputasi koordinat manual.",
          actionType: "manual"
        },
        {
          stepNumber: 5,
          badge: "Integrasi Halaman & Root Navigation",
          instruction: "Integrasi Komponen Animasi pada Dashboard Tugas (src/app/(dashboard)/tasks/page.tsx)",
          code: `// src/app/(dashboard)/tasks/page.tsx
import { createClient } from '@/utils/supabase/server';
import { AnimatedTaskGrid } from '@/components/tasks/animated-task-grid';
import { AnimatedFilterTabs } from '@/components/tasks/animated-filter-tabs';

export default async function TasksDashboard() {
  const supabase = await createClient();
  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="container mx-auto py-8 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Dashboard Tugas
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Dikelola dengan animasi deklaratif Framer Motion 60 FPS
          </p>
        </div>
      </div>

      {/* Tab Filter Beranimasi layoutId */}
      <AnimatedFilterTabs activeTab="Semua" onTabChange={() => {}} />

      {/* Grid Tugas Beranimasi Stagger & FLIP */}
      <AnimatedTaskGrid tasks={tasks ?? []} onDeleteTask={async () => {}} />
    </div>
  );
}`,
          language: "tsx",
          explanation: "Menghubungkan data dari RSC Supabase ke Client Component grid animasi dengan performa 0 kB bundle pada layout server.",
          actionType: "manual"
        }
      ],
      aiPromptTemplate: {
        role: "Senior Frontend UI/UX Engineer & Next.js 16 / Framer Motion Specialist",
        prompt: `Bertindaklah sebagai Senior Frontend UI/UX Engineer & Next.js 16 Specialist. Kita sedang memoles antarmuka aplikasi "The Serverless Odyssey" dengan pustaka Framer Motion menjelang UTS Milestone 1.

PERIKSA & INSTALL DEPENDENCY TERLEBIH DAHULU:
Periksa apakah paket 'framer-motion' sudah terinstal di package.json. Jika belum, jalankan perintah terminal:
'npm install framer-motion'

PERINGATAN KRUSIAL: INTEGRASI END-TO-END LANGSUNG (DILARANG MEMINTA KONFIRMASI):
Dilarang keras hanya membuat berkas komponen di folder 'src/components/tasks/' lalu berhenti atau bertanya kepada pengguna apakah komponen tersebut ingin dipanggil di halaman!
Anda WAJIB LANGSUNG membuat komponen DAN SEKALIGUS MENGIMPOR serta MERENDER seluruh komponen (AnimatedFilterTabs, AnimatedTaskGrid, AnimatedConfirmModal) secara terpadu di dalam 'src/app/(dashboard)/tasks/page.tsx', serta memperbarui Landing Page 'src/app/page.tsx'.
Eksekusi seluruh pembuatan dan perakitan berkas secara mandiri (autonomous) TANPA MEMINTA KONFIRMASI. Mahasiswa harus dapat langsung membuka browser di http://localhost:3000/tasks dan melihat seluruh animasi bekerja seketika!

BATASAN ARSITEKTURAL & TEKNIS:
1. Next.js 16 App Router: Dilarang keras menambahkan 'use client' di file src/app/page.tsx atau src/app/(dashboard)/tasks/page.tsx. Pertahankan Server Components untuk fetching data langsung ke Supabase!
2. Pushing 'use client' to the Leaves: Seluruh animasi Framer Motion (motion.*, AnimatePresence, useReducedMotion) wajib berada di dalam Client Component daun (misal di src/components/tasks/*).
3. Hanya gunakan animasi berbasis GPU (transform & opacity) dan Spring Physics (stiffness & damping). Jangan menganimasikan properti geometry (height, width, margin).
4. Gunakan token semantik Tailwind CSS yang konsisten mendukung Dark Mode dan Light Mode.

TARGET STRUKTUR BERKAS YANG DIBANGUN & DIINTEGRASIKAN:
1. BERKAS 1: src/lib/animations.ts
   - Ekspor konfigurasi Variants modular: containerVariants (staggerChildren: 0.08, delayChildren: 0.1), taskCardVariants (spring physics stiffness: 350, damping: 25, exit scale 0.85 & fade-out), modalVariants, dan buttonVariants.
2. BERKAS 2: src/components/tasks/animated-filter-tabs.tsx
   - Client Component ('use client') yang merender tab penyaring status ('Semua', 'Berjalan', 'Selesai') dengan shared element transition pill slider magis (layoutId="activeTaskFilterPill").
3. BERKAS 3: src/components/tasks/animated-task-grid.tsx
   - Client Component ('use client') yang merender daftar tugas menggunakan layout FLIP, AnimatePresence mode="popLayout", hover gesture elevasi halus, dan tombol hapus dengan konfirmasi animasi exit.
4. BERKAS 4: src/components/tasks/animated-confirm-modal.tsx
   - Client Component modal dialog konfirmasi hapus data berbasis AnimatePresence (backdrop blur fade-in & modal dialog spring scale 0.95 ➔ 1).
5. BERKAS 5: src/app/(dashboard)/tasks/page.tsx (INTEGRASI WAJIB!)
   - Server Component RSC yang mengambil data tugas dari Supabase dan LANGSUNG MERENDER <AnimatedFilterTabs /> di atas dan <AnimatedTaskGrid /> di bawah secara terpadu tanpa konfirmasi tambahan!
6. BERKAS 6: src/app/page.tsx (ROOT NAVIGATION RULE)
   - Perbarui Landing Page root '/' dengan Hero CTA visual beranimasi micro-interactions yang mengarahkan pengguna langsung ke Dashboard Tugas (/tasks).`,
        tip: "Pastikan selalu menyertakan prop key unik berbasis ID (misal key={task.id}) saat menggunakan AnimatePresence untuk menjamin pelacakan unmounting yang presisi.",
        outcome: {
          hasUiImpact: true,
          summary: "Menginstal framer-motion, membangun seluruh sistem animasi GPU 60 FPS (tab slider layoutId, stagger grid + FLIP layout, modal konfirmasi spring, Reduced Motion), DAN langsung mengintegrasikannya ke /tasks dan Landing Page /.",
          deliverables: [
            {
              item: "src/lib/animations.ts",
              description: "Objek Framer Motion Variants terpusat (containerVariants, taskCardVariants, modalVariants, buttonVariants)."
            },
            {
              item: "src/components/tasks/animated-filter-tabs.tsx",
              description: "Tab filter status dengan indikator pill slider magis via layoutId."
            },
            {
              item: "src/components/tasks/animated-task-grid.tsx & animated-confirm-modal.tsx",
              description: "Grid kartu stagger/FLIP berakselerasi GPU dan modal konfirmasi hapus berfisika spring + AnimatePresence."
            },
            {
              item: "src/app/(dashboard)/tasks/page.tsx & src/app/page.tsx",
              description: "Pemasangan langsung komponen beranimasi di dashboard /tasks dan tombol Hero CTA elastis di Landing Page '/'."
            }
          ],
          whereToSee: "Buka Landing Page http://localhost:3000/ (Hero CTA elastis) dan Dashboard Tugas http://localhost:3000/tasks (tab slider, kartu stagger, modal hapus).",
          uiDescription: "Tab filter di /tasks memiliki indikator pill meluncur halus saat diklik; kartu tugas masuk berurutan (stagger cascade), terangkat ketika disentuh, dan menampilkan modal konfirmasi spring dengan latar blur saat tombol Hapus ditekan."
        },
        steppedPrompts: [
          {
            stepNumber: 1,
            title: "Tahap 1: Instalasi Pustaka & Fondasi Objek Variants Terpusat",
            badge: "Tahap 1: Variants Setup",
            description: "Memasang pustaka framer-motion dan menyiapkan berkas sentral konfigurasi animasi (src/lib/animations.ts).",
            targetFiles: ["src/lib/animations.ts"],
            prompt: `Bertindaklah sebagai Senior Frontend UI/UX Engineer.
Tugas Anda adalah menyiapkan fondasi animasi untuk proyek "The Serverless Odyssey":
1. Periksa apakah paket 'framer-motion' sudah terinstal di package.json. Jika belum, jalankan terminal:
   npm install framer-motion
2. Buatkan berkas sentral 'src/lib/animations.ts' yang mengekspor objek Variants Framer Motion lengkap:
   - containerVariants: initial hidden (opacity 0), visible (opacity 1) dengan transition staggerChildren 0.08 dan delayChildren 0.1.
   - taskCardVariants: hidden (opacity 0, y: 20, scale: 0.95), visible (opacity 1, y: 0, scale: 1 dengan spring stiffness 350 damping 25), exit (opacity 0, scale: 0.85, x: -30, duration 0.2).
   - modalBackdropVariants (opacity 0 ➔ 1) & modalDialogVariants (scale 0.95 ➔ 1, y: 20 ➔ 0).
Eksekusi langsung pembuatan berkas tanpa meminta konfirmasi tambahan!`,
            checkpoint: "Pastikan berkas src/lib/animations.ts bersih dari error TypeScript dan mengekspor tipe Variants secara benar.",
            outcome: {
              hasUiImpact: false,
              summary: "Memasang pustaka framer-motion di package.json dan membuat konfigurasi animasi terpusat (Variants) di src/lib/animations.ts.",
              deliverables: [
                {
                  item: "package.json",
                  description: "Instalasi dependensi framer-motion."
                },
                {
                  item: "src/lib/animations.ts",
                  description: "Ekspor containerVariants (staggerChildren), taskCardVariants (spring stiffness 350, exit), modalBackdropVariants, dan modalDialogVariants."
                }
              ],
              whereToSee: "Belum mengubah tampilan browser. Hasilnya baru terlihat di UI setelah dipasang pada komponen tab dan kartu di Tahap 2 & Tahap 3.",
              uiDescription: "Berupa pustaka terpasang dan berkas konstanta objek animasi murni. Pastikan tipe Variants terimpor tanpa error di IDE."
            }
          },
          {
            stepNumber: 2,
            title: "Tahap 2: Pill Slider Tab dengan layoutId & Integrasi Langsung ke Dashboard",
            badge: "Tahap 2: Shared Element",
            description: "Membangun tab filter status dengan active indicator yang meluncur mulus DAN langsung merendernya di tasks/page.tsx.",
            targetFiles: [
              "src/components/tasks/animated-filter-tabs.tsx",
              "src/app/(dashboard)/tasks/page.tsx"
            ],
            prompt: `Bertindaklah sebagai Senior UI/UX Engineer & Next.js 16 Specialist.
Tugas Anda adalah membangun tab filter status beranimasi DAN LANGSUNG MEMASANGNYA ke dalam halaman dashboard tugas:

1. BUAT KOMPONEN: 'src/components/tasks/animated-filter-tabs.tsx' ('use client')
   - Sediakan tombol tab filter ('Semua', 'Berjalan', 'Selesai').
   - Gunakan motion.div dengan layoutId="activeFilterPill" pada tab yang aktif untuk menghasilkan efek kapsul pill latar belakang yang meluncur halus di bawah teks tab tanpa reload.

2. INTEGRASI LANGSUNG KE HALAMAN (WAJIB):
   - Buka berkas 'src/app/(dashboard)/tasks/page.tsx'.
   - Impor AnimatedFilterTabs dan pasang komponen ini tepat di bawah judul dashboard dan di atas daftar tugas.
   - Tetap pertahankan tasks/page.tsx sebagai React Server Component (RSC). Dilarang menambahkan 'use client' di tasks/page.tsx!

ATURAN EKSEKUSI TANPA KONFIRMASI:
Dilarang keras berhenti hanya setelah membuat file komponen dan bertanya "apakah ingin dipanggil di halaman?". Anda WAJIB LANGSUNG mengimpor dan merendernya di 'src/app/(dashboard)/tasks/page.tsx' sekarang juga!`,
            checkpoint: "Buka http://localhost:3000/tasks di browser; tab filter sudah langsung tampil di atas halaman. Klik salah satu tab dan perhatikan pill aktif meluncur mulus!",
            outcome: {
              hasUiImpact: true,
              summary: "Merakit komponen tab filter status beranimasi pill slider (layoutId) DAN langsung memasangnya di bagian atas halaman /tasks.",
              deliverables: [
                {
                  item: "src/components/tasks/animated-filter-tabs.tsx",
                  description: "Client Component dengan tab 'Semua', 'Berjalan', 'Selesai' memakai motion.div layoutId=\"activeFilterPill\"."
                },
                {
                  item: "src/app/(dashboard)/tasks/page.tsx",
                  description: "Memasang <AnimatedFilterTabs /> tepat di bawah judul dashboard dan di atas daftar tugas."
                }
              ],
              whereToSee: "Buka http://localhost:3000/tasks tepat di bawah header judul dashboard.",
              uiDescription: "Tiga tombol tab filter tampil di bagian atas /tasks. Klik antar-tab untuk melihat kapsul pill latar belakang meluncur mulus (shared element transition) ke tab aktif."
            }
          },
          {
            stepNumber: 3,
            title: "Tahap 3: Grid Tugas Stagger, FLIP Layout & Gantikan Tampilan Statis di Dashboard",
            badge: "Tahap 3: Stagger & Exit",
            description: "Merakit kartu tugas beranimasi kemunculan beruntun dan transisi exit, lalu langsung memasangnya menggantikan daftar lama di tasks/page.tsx.",
            targetFiles: [
              "src/components/tasks/animated-task-grid.tsx",
              "src/app/(dashboard)/tasks/page.tsx"
            ],
            prompt: `Bertindaklah sebagai Frontend Specialist & Next.js 16 Expert.
Tugas Anda adalah merakit grid kartu tugas beranimasi dan LANGSUNG MENGGANTIKAN render daftar tugas statis di halaman dashboard:

1. BUAT KOMPONEN: 'src/components/tasks/animated-task-grid.tsx' ('use client')
   - Menerima props 'tasks' dan callback 'onDeleteTask'.
   - Bungkus daftar kartu tugas dalam motion.div menggunakan 'containerVariants' dari '@/lib/animations'.
   - Bungkus perulangan kartu dengan <AnimatePresence mode="popLayout">.
   - Setiap kartu tugas memiliki prop 'layout' (teknik FLIP), 'variants={taskCardVariants}', 'exit="exit"', mikro-interaksi 'whileHover={{ y: -3 }}', serta tombol aksi Hapus.

2. INTEGRASI LANGSUNG KE HALAMAN (WAJIB):
   - Buka berkas 'src/app/(dashboard)/tasks/page.tsx'.
   - Impor AnimatedTaskGrid dan GANTIKAN tabel atau list kartu tugas lama dengan komponen <AnimatedTaskGrid tasks={tasks ?? []} onDeleteTask={...} />.
   - Jangan biarkan ada dua render list tugas ganda.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Dilarang berhenti untuk meminta konfirmasi pengguna. Anda WAJIB langsung menggantikan tampilan daftar lama di 'src/app/(dashboard)/tasks/page.tsx' dengan AnimatedTaskGrid sekarang!`,
            checkpoint: "Buka http://localhost:3000/tasks di browser; kartu tugas muncul dengan animasi air terjun bertingkat (stagger cascade) 60 FPS yang memukau!",
            outcome: {
              hasUiImpact: true,
              summary: "Merakit grid kartu tugas beranimasi stagger, FLIP layout, hover elevation, serta transisi exit, DAN langsung menggantikan daftar tugas lama di /tasks.",
              deliverables: [
                {
                  item: "src/components/tasks/animated-task-grid.tsx",
                  description: "Grid kartu dengan containerVariants, AnimatePresence mode=\"popLayout\", layout FLIP, dan whileHover."
                },
                {
                  item: "src/app/(dashboard)/tasks/page.tsx",
                  description: "Menggantikan daftar/tabel tugas statis dengan <AnimatedTaskGrid />."
                }
              ],
              whereToSee: "Buka http://localhost:3000/tasks pada bagian daftar kartu tugas.",
              uiDescription: "Saat halaman dibuka atau difilter, kartu-kartu tugas muncul berurutan bertingkat (stagger 0.08s), terangkat halus saat di-hover, dan bergeser posisi mulus ketika daftar berubah."
            }
          },
          {
            stepNumber: 4,
            title: "Tahap 4: Modal Dialog Konfirmasi Spring & Sambungkan ke Tombol Hapus Kartu",
            badge: "Tahap 4: Modal Presence",
            description: "Membuat modal konfirmasi hapus data yang muncul dengan efek spring scale dan langsung menghubungkannya ke kartu tugas.",
            targetFiles: [
              "src/components/tasks/animated-confirm-modal.tsx",
              "src/components/tasks/animated-task-grid.tsx"
            ],
            prompt: `Bertindaklah sebagai Senior UI Engineer.
Tugas Anda adalah membangun modal konfirmasi hapus data dan LANGSUNG MENGHUBUNGKANNYA ke kartu tugas:

1. BUAT KOMPONEN: 'src/components/tasks/animated-confirm-modal.tsx' ('use client')
   - Menerima props 'isOpen', 'onClose', 'onConfirm', 'title', dan 'description'.
   - Gunakan AnimatePresence untuk membungkus modal.
   - Backdrop muncul dengan animasi fade-in blur.
   - Kotak dialog modal muncul dengan efek fisika pegas (spring scale: 0.95 ➔ 1, y: 15 ➔ 0).
   - Saat tombol 'Batal' atau 'Hapus' ditekan, modal melakukan transisi exit yang elegan tanpa kedipan instan.

2. HUBUNGKAN LANGSUNG KE GRID TUGAS (WAJIB):
   - Buka 'src/components/tasks/animated-task-grid.tsx'.
   - Pasang state modal konfirmasi sehingga ketika pengguna mengklik tombol 'Hapus' pada kartu tugas, AnimatedConfirmModal terbuka secara otomatis.
   - Saat dikonfirmasi, jalankan callback onDeleteTask.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Lakukan seluruh pembuatan dan pengkabelan komponen ini secara otomatis tanpa meminta konfirmasi dari pengguna!`,
            checkpoint: "Klik tombol 'Hapus' pada salah satu kartu tugas; modal konfirmasi muncul dengan animasi pembesaran pegas lembut dan latar belakang blur!",
            outcome: {
              hasUiImpact: true,
              summary: "Membangun modal konfirmasi hapus data berfisika pegas (spring) dengan AnimatePresence dan langsung menyambungkannya ke tombol Hapus di AnimatedTaskGrid.",
              deliverables: [
                {
                  item: "src/components/tasks/animated-confirm-modal.tsx",
                  description: "Modal dialog dengan backdrop fade-in blur, spring scale (0.95 -> 1), dan animasi keluar."
                },
                {
                  item: "src/components/tasks/animated-task-grid.tsx",
                  description: "Menghubungkan klik tombol 'Hapus' pada kartu tugas ke state pembuka modal."
                }
              ],
              whereToSee: "Buka http://localhost:3000/tasks lalu klik tombol 'Hapus' pada salah satu kartu tugas.",
              uiDescription: "Mengklik tombol Hapus memunculkan backdrop blur lembut dan kotak dialog konfirmasi yang membesar elastis; mengklik Batal atau Hapus menutup modal secara halus tanpa berkedip."
            }
          },
          {
            stepNumber: 5,
            title: "Tahap 5: Navigasi Root Hero CTA & Kepatuhan Aksesibilitas Reduced Motion",
            badge: "Tahap 5: Root Hero & A11y",
            description: "Memperbarui Landing Page root dengan Hero CTA elastis dan menambahkan useReducedMotion pada komponen animasi.",
            targetFiles: [
              "src/app/page.tsx",
              "src/components/tasks/animated-task-grid.tsx"
            ],
            prompt: `Bertindaklah sebagai Full-Stack Architect & Web Accessibility Specialist.
Tugas Anda adalah menuntaskan integrasi rute utama dan standar aksesibilitas internasional (WCAG 2.1 AAA):

1. PERBARUI LANDING PAGE ROOT: 'src/app/page.tsx' (ROOT NAVIGATION RULE)
   - Buka berkas 'src/app/page.tsx'.
   - Buat Hero Section antarmuka yang memukau dengan judul 'The Serverless Odyssey', subtitle dinamis, dan tombol Hero CTA utama: 'Masuk ke Dashboard Tugas ➔'.
   - Berikan tombol CTA mikro-interaksi gestur elastis Framer Motion (whileHover={{ scale: 1.03, y: -2 }} dan whileTap={{ scale: 0.96 }}) yang mengarahkan pengguna langsung ke rute '/tasks'.

2. DUKUNGAN AKSESIBILITAS WCAG (REDUCED MOTION):
   - Di 'src/components/tasks/animated-task-grid.tsx', impor hook 'useReducedMotion' dari 'framer-motion'.
   - Jika 'useReducedMotion()' bernilai true, gantikan transisi pergeseran translasi dengan transisi opacity fade lembut untuk melindungi pengguna dengan gangguan vestibular.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Selesaikan seluruh instruksi di atas secara langsung dan tuntas!`,
            checkpoint: "Buka http://localhost:3000/ di browser. Klik tombol Hero CTA elastis yang meluncur langsung ke /tasks, dan verifikasi antarmuka 60 FPS berjalan sempurna!",
            outcome: {
              hasUiImpact: true,
              summary: "Memperbarui Landing Page root '/' dengan tombol Hero CTA beranimasi gestur dan menambahkan dukungan aksesibilitas useReducedMotion pada AnimatedTaskGrid.",
              deliverables: [
                {
                  item: "src/app/page.tsx",
                  description: "Hero Section 'The Serverless Odyssey' dengan tombol CTA elastis 'Masuk ke Dashboard Tugas ➔' menuju '/tasks'."
                },
                {
                  item: "src/components/tasks/animated-task-grid.tsx",
                  description: "Integrasi hook useReducedMotion() untuk mengganti gerak translasi menjadi fade lembut bagi pengguna sensitif gerak."
                }
              ],
              whereToSee: "Buka http://localhost:3000/ (Hero CTA) dan http://localhost:3000/tasks (uji fitur Reduce Motion OS bila diaktifkan).",
              uiDescription: "Landing Page root menampilkan tombol CTA elastis saat di-hover/tap yang mengantar ke /tasks, serta otomatis meredam animasi pergeseran apabila pengaturan sistem Reduce Motion aktif."
            }
          }
        ]
      },
      warningZone: {
        title: "Zona Bahaya Performa: Animasi Geometri CSS & Penempatan 'use client' Global",
        desc: "DILARANG KERAS menganimasikan properti geometri (height, width, top, left, margin) karena memicu layout reflow CPU 60 kali per detik. Selalu gunakan properti komposit GPU (transform dan opacity). Selain itu, jangan pernah menambahkan 'use client' di level root layout.tsx atau page.tsx hanya untuk animasi visual!"
      }
    },
    mission: {
      taskTitle: "Misi Minggu 7: Polish Antarmuka Proyek Akhir Menjelang UTS Milestone 1",
      taskDesc: "Transformasikan antarmuka Proyek Akhir Anda dari tampilan statis menjadi antarmuka dinamis dan responsif menggunakan Framer Motion. Terapkan animasi kemunculan bertahap (stagger), indikator tab geser (layoutId), mikro-interaksi gestur taktil pada tombol, dan transisi exit yang elegan sebelum presentasi UTS.",
      definitionOfDone: [
        "Pustaka Framer Motion terinstal dan dikonfigurasi pada Client Components daun (0 kB bundle di Server Components)",
        "Daftar data utama (tugas/proyek) muncul dengan efek sekuensial bertahap (staggerChildren) menggunakan objek Variants terpusat",
        "Penghapusan data atau pergantian status mengimplementasikan AnimatePresence dan prop layout FLIP tanpa lompatan visual kasar",
        "Navigasi tab filter status mengimplementasikan Shared Element Transition yang meluncur mulus via layoutId",
        "Seluruh tombol aksi utama dan kartu interaktif memiliki mikro-interaksi taktil (whileHover dan whileTap elastis)",
        "Animasi bebas dari layout thrashing (hanya menganimasikan transform & opacity) serta mendukung prefers-reduced-motion via useReducedMotion"
      ],
      gitBranchTask: "git checkout -b feature/framer-motion-polish"
    },
    quiz: {
      totalQuestions: 7,
      passingScore: 80,
      questions: [
        {
          id: 1,
          question: "Mengapa animasi berbasis Fisika Pegas (Spring Physics) pada Framer Motion menghasilkan pengalaman antarmuka yang lebih alami dibanding transisi durasi waktu linier CSS biasa (misal: transition 300ms ease-in-out)? Jelaskan apa yang terjadi saat mikro-interaksi gestur pengguna (seperti whileHover atau whileTap beruntun) menginterupsi animasi yang sedang berjalan!",
          rubric: "Mahasiswa wajib menjelaskan konsep fisika pegas (stiffness, damping, mass) yang tidak terikat waktu kaku melainkan keseimbangan gaya alamiah. Mahasiswa juga harus menguraikan fenomena interupsi pada mikro-interaksi gestur: pada CSS linier, interupsi memicu patahan visual (jarring snap) atau pembalikan waktu kaku, sedangkan pada spring physics, vektor kecepatan dan momentum saat ini diintegrasikan secara mulus menuju target baru tanpa distorsi gerak.",
          keyConcepts: ["Spring Physics (Stiffness & Damping)", "Linear CSS Transition Limits", "Momentum & Velocity Preservation", "Interruption Resilience", "Gesture Micro-Interactions (whileHover & whileTap)"],
          weight: 15,
          socraticHint: "Bayangkan Anda melempar bola dan menangkapnya di udara vs tombol stop kontak yang ditekan. Apa perbedaan perilaku fisika ketika gerakan dihentikan atau dibalikkan di tengah jalan saat kursor bergerak cepat?"
        },
        {
          id: 2,
          question: "Jelaskan peran arsitektural objek 'Variants' pada Framer Motion dan bagaimana mekanisme propagasi hierarkis (Parent-Child Propagation) menyederhanakan orkestrasi animasi bersarang seperti efek 'staggerChildren' pada daftar kartu tugas! Bagaimana pula parameter 'custom' memungkinkan variasi animasi dinamis berbasis indeks?",
          rubric: "Mahasiswa wajib menjelaskan bahwa Variants memisahkan definisi state visual (hidden, visible, exit) dari JSX ke dalam objek deklaratif. Mahasiswa harus menguraikan mekanisme propagasi otomatis di mana elemen anak mewarisi nama state variant aktif dari induk tanpa prop drilling manual, peran staggerChildren dalam mengatur jeda waktu kemunculan elemen anak secara berurutan, serta penggunaan fungsi variant dengan parameter custom={index} untuk kalkulasi dinamis (seperti jeda matematika atau rotasi bergantian).",
          keyConcepts: ["Framer Variants Object", "Decoupling State from JSX", "Parent-Child State Propagation", "staggerChildren Orchestration", "Dynamic Custom Variants (custom={index})"],
          weight: 15,
          socraticHint: "Jika Anda memiliki 20 kartu tugas di dalam satu list, bagaimana Variants mencegah Anda menuliskan 'initial' dan 'animate' berulang-ulang pada setiap kartu secara terpisah? Bagaimana jika kartu genap dan ganjil ingin diberi variasi gerakan berbeda?"
        },
        {
          id: 3,
          question: "Mengapa pada aplikasi React biasa, animasi keluar (exit animations) tidak dapat dieksekusi saat sebuah komponen di-unmount, dan bagaimana komponen 'AnimatePresence' dari Framer Motion menyelesaikan masalah ini? Mengapa prop 'key' unik sangat mutlak diperlukan?",
          rubric: "Mahasiswa wajib menjelaskan bahwa siklus hidup React mencabut elemen dari DOM dalam 0 ms saat unmounting terjadi, sehingga CSS exit animation tidak sempat berjalan. AnimatePresence menyelesaikan hal ini dengan mencegat proses unmount, menahan node DOM hingga animasi pada prop 'exit' selesai diputar. Prop 'key' unik mutlak diperlukan agar AnimatePresence dapat membedakan identitas setiap elemen yang masuk atau keluar secara presisi.",
          keyConcepts: ["React Unmounting Lifecycle Dilemma", "AnimatePresence Interception", "exit Prop Execution", "Deterministic Key Requirement"],
          weight: 15,
          socraticHint: "Apa yang terjadi pada elemen DOM peramban saat kondisi {isOpen && <Modal />} berubah menjadi false? Bagaimana AnimatePresence meminta React untuk 'menunggu sebentar' sebelum menghapus elemen tersebut?"
        },
        {
          id: 4,
          question: "Jelaskan cara kerja teknik FLIP (First, Last, Invert, Play) yang diotomasi oleh prop 'layout' pada Framer Motion! Mengapa pendekatan ini jauh lebih cepat (60 FPS) dibanding menganimasikan properti CSS geometri seperti 'top' atau 'height'?",
          rubric: "Mahasiswa wajib menguraikan 4 tahapan FLIP: merekam posisi awal (First), merender posisi akhir instan (Last), membalikkan transformasi koordinat via GPU (Invert), dan memutar transisi halus (Play). Mahasiswa harus membandingkan efisiensi GPU Compositing (transform) yang bebas dari kalkulasi ulang layout dokumen (Reflow) dibanding animasi properti geometri CSS yang membebani CPU secara berat pada setiap frame.",
          keyConcepts: ["FLIP Technique (First, Last, Invert, Play)", "layout Prop Automation", "GPU Compositing vs CPU Reflow", "Layout Thrashing Prevention"],
          weight: 15,
          socraticHint: "Bandingkan apa yang dihitung oleh prosesor peramban saat Anda mengubah 'transform: translateY(20px)' vs saat Anda mengubah 'top: 20px'. Mengapa yang satu melibatkan layouting ulang seluruh dokumen dan yang lain tidak?"
        },
        {
          id: 5,
          question: "Bagaimana cara kerja prop 'layoutId' dalam mewujudkan 'Shared Element Transitions' antar elemen yang terpisah di pohon Virtual DOM? Berikan contoh implementasi praktisnya pada antarmuka navigasi (seperti sliding active tab indicator)!",
          rubric: "Mahasiswa wajib menjelaskan bahwa layoutId menghubungkan dua elemen berbeda di cabang DOM terpisah yang berbagi ID string sama, sehingga Framer Motion memperlakukannya sebagai satu kesatuan fisik yang berpindah dan berinterpolasi bentuk secara mulus. Contoh implementasi: pill latar belakang putih/warna yang meluncur di bawah teks tab yang sedang aktif saat pengguna berpindah tab filter.",
          keyConcepts: ["Shared Element Transitions", "layoutId Identification", "Optical Illusion of Single Entity", "Sliding Active Indicator Pattern"],
          weight: 14,
          socraticHint: "Bagaimana Framer Motion tahu bahwa kotak di Tab 'Semua' dan kotak di Tab 'Selesai' adalah elemen yang sama yang seharusnya berpindah meluncur, bukan dua kotak berbeda yang muncul dan hilang bergantian?"
        },
        {
          id: 6,
          question: "Mengapa pada arsitektur Next.js 16 App Router, kita wajib menerapkan prinsip 'Pushing use client to the Leaves' saat menambahkan animasi Framer Motion? Apa bahaya fatal jika Anda menambahkan direktif 'use client' di berkas 'src/app/(dashboard)/tasks/page.tsx'?",
          rubric: "Mahasiswa wajib menjelaskan bahwa Framer Motion membutuhkan runtime browser (Web Animations API dan React Client Reconciler), sehingga wajib 'use client'. Bahaya menambahkan 'use client' di page.tsx utama: halaman kehilangan keunggulan React Server Components (RSC), data fetching Supabase beralih ke browser, kredensial server terancam terekspos, bundle JavaScript klien membengkak, dan SEO server-side rendering hilang. Solusinya adalah membatasi 'use client' pada leaf component pembungkus.",
          keyConcepts: ["Pushing 'use client' to the Leaves", "RSC 0 kB Bundle Preservation", "Direct Database Security in Server Components", "Client Boundary Isolation"],
          weight: 13,
          socraticHint: "Jika Anda menambahkan 'use client' di file page.tsx paling atas, apa yang terjadi pada kode 'const supabase = await createClient()' dan ukuran berkas JavaScript yang diunduh peramban pengguna?"
        },
        {
          id: 7,
          question: "Mengapa etika aksesibilitas web (WCAG 2.1 AAA) mewajibkan dukungan terhadap preferensi 'prefers-reduced-motion'? Bagaimana cara mengintegrasikan hook 'useReducedMotion()' dari Framer Motion untuk melindungi pengguna penderita gangguan vestibular?",
          rubric: "Mahasiswa wajib menjelaskan bahwa animasi pergerakan cepat dan pergeseran koordinat dapat memicu pusing, mual, dan disorientasi pada pengguna dengan gangguan vestibular. Mahasiswa harus menguraikan penggunaan hook useReducedMotion() untuk mendeteksi preferensi sistem operasi, dan secara elegan menggantikan animasi gerak translasi/skala besar dengan transisi opacity (fade) yang lembut dan aman.",
          keyConcepts: ["WCAG 2.1 AAA Motion Actuation", "Vestibular Disorders Awareness", "useReducedMotion() Hook", "Graceful Degradation to Opacity Fade"],
          weight: 13,
          socraticHint: "Bagaimana aplikasi web Anda merespons jika seorang pengguna telah mengaktifkan opsi 'Kurangi Gerakan / Reduce Motion' di pengaturan Windows atau macOS mereka?"
        }
      ]
    }
  },

  // ==================== BOSS FIGHT 1: UTS (M8) ====================
  {
    id: 8,
    worldId: "boss-1",
    worldTitle: "Boss Fight 1: UTS Milestone 1",
    weekNumber: 8,
    title: "BOSS FIGHT 1: UTS – Prototype Pitching & Code Review",
    subtitle: "Ujian Tengah Semester: Demonstrasi langsung aplikasi MVP yang sudah terintegrasi Auth dan Database.",
    cpmk: "Mahasiswa mampu mempresentasikan fungsionalitas MVP Proyek Akhir, mempertanggungjawabkan arsitektur kode, serta menerima peer review.",
    duration: "Sesi Ujian / Pitching Kelas",
    xp: 500,
    concepts: {
      summary: "Evaluasi Milestone 1 menguji apakah fondasi aplikasi Anda sudah kokoh (Struktur Folder, Skema Database, Autentikasi, dan CRUD).",
      points: [
        { title: "Kriteria Evaluasi UTS", desc: "Kelengkapan skema relasi database (3 tabel), integrasi login, operasi CRUD, dan kualitas UI/UX." },
        { title: "Git Milestone Tagging", desc: "Membuat tag rilis di GitHub untuk mengunci versi kode saat evaluasi UTS." }
      ]
    },
    references: [
      { title: "Git Tagging Guide", url: "https://git-scm.com/book/en/v2/Git-Basics-Tagging", source: "Git SCM" }
    ],
    lab: {
      prerequisites: ["Semua misi Minggu 1-7 selesai"],
      steps: [
        {
          stepNumber: 1,
          instruction: "Buat Git Tag rilis v0.5.0-uts untuk penandaan milestone",
          code: "git tag -a v0.5.0-uts -m \"Release Milestone 1 UTS Submission\"\ngit push origin v0.5.0-uts",
          language: "bash"
        }
      ],
      aiPromptTemplate: {
        role: "Lead Code Reviewer",
        prompt: "Review struktur kode saya berikut untuk memastikan tidak ada celah keamanan dasar atau kebocoran kredensial sebelum presentasi UTS.",
        tip: "Pastikan tidak ada console.log sensitif yang tertinggal di kode Anda.",
        outcome: {
          hasUiImpact: false,
          summary: "Menghasilkan laporan audit keamanan pra-UTS untuk mendeteksi kebocoran kredensial, celah konfigurasi dasar, atau console.log sensitif sebelum presentasi.",
          deliverables: [
            {
              item: "Laporan Audit Keamanan & Kebocoran Secrets",
              description: "Daftar temuan potensi celah keamanan dasar atau kunci API/token yang tertinggal beserta langkah perbaikannya."
            }
          ],
          whereToSee: "Tidak mengubah tampilan aplikasi maupun membuat rute halaman baru; seluruh analisis dan saran muncul di panel chat AI IDE.",
          uiDescription: "Bertindak sebagai checklist code review menjelang demo UTS Milestone 1 (tag v0.5.0-uts). Bersihkan semua temuan kritis sebelum push ke GitHub."
        }
      }
    },
    mission: {
      taskTitle: "Misi Minggu 8: Live Demo & Submission UTS",
      taskDesc: "Presentasikan aplikasi MVP Anda di depan kelas dan kumpulkan link repository GitHub ber-tag v0.5.0-uts.",
      definitionOfDone: [
        "Aplikasi dapat didemokan tanpa crash fatal",
        "Sistem Login dan CRUD berjalan lancar",
        "Tag rilis v0.5.0-uts terlihat di halaman Releases GitHub"
      ],
      gitBranchTask: "git checkout -b release/uts-milestone-1"
    }
  },

  // ==================== DUNIA 2: RICH UI, MEDIA & REALTIME (M9 - M15) ====================
  {
    id: 9,
    worldId: "world-2",
    worldTitle: "Dunia 2: Rich UI, Media & Real-time",
    weekNumber: 9,
    title: "Advanced UI/UX 2: Drag and Drop Kanban Board (@dnd-kit, Optimistic Reordering & Database Position Sync)",
    subtitle: "Membangun papan interaktif drag and drop modern dengan arsitektur headless @dnd-kit, orkestrasi kartu multi-kolom Kanban, pembaruan antarmuka spekulatif 0ms via React 19 useOptimistic, serta strategi persistensi urutan ke PostgreSQL Supabase.",
    cpmk: "Mahasiswa mampu merancang dan mengimplementasikan papan Kanban interaktif multi-kolom menggunakan pustaka @dnd-kit pada Next.js 16, menguasai arsitektur sensor interaksi dan algoritma collision detection, orkestrasi sortable primitives (useSortable & SortableContext) lintas kontainer, pembaruan antarmuka spekulatif tanpa jeda (Optimistic UI 0ms) via React 19 useOptimistic disertai mekanisme rollback otomatis, serta merekayasa strategi persistensi urutan data atomik ke PostgreSQL Supabase menggunakan Stored Procedure (RPC) dan Server Actions.",
    cpmkPoints: [
      {
        code: "CPMK 9.1",
        badge: "Core Architecture & Sensors",
        title: "Arsitektur Modular @dnd-kit & Rekayasa Sensor Aksesibel",
        desc: "Menganalisis arsitektur headless `@dnd-kit/core` berbasis `DndContext`, merancang deteksi tabrakan presisi (`closestCorners`, `rectIntersection`), mengonfigurasi batasan aktivasi sensor (`PointerSensor`, `TouchSensor`, `KeyboardSensor`), serta membedakan keunggulannya dibanding HTML5 Drag and Drop API standar industri.",
        keywords: ["@dnd-kit/core", "DndContext", "Collision Detection", "activationConstraint", "Accessible Sensors (WAI-ARIA)"]
      },
      {
        code: "CPMK 9.2",
        badge: "Sortable & Multi-Container",
        title: "Sortable Primitives & Orkestrasi Multi-Container Kanban",
        desc: "Mengimplementasikan primitif pengurutan `@dnd-kit/sortable` menggunakan hook `useSortable`, teknik transformasi koordinat tanpa distorsi geometri (`CSS.Translate.toString`), strategi pengurutan imutabel `arrayMove`, serta mengorkestrasi perpindahan kartu lintas kolom (`onDragOver` vs `onDragEnd`) pada arsitektur Kanban multi-kolom.",
        keywords: ["useSortable", "SortableContext", "CSS.Translate vs CSS.Transform", "Multi-Container Kanban", "arrayMove Immutability"]
      },
      {
        code: "CPMK 9.3",
        badge: "Optimistic UI 0ms",
        title: "State Spekulatif React 19 useOptimistic & Rollback Otomatis",
        desc: "Mengembangkan antarmuka responsif tanpa jeda jaringan (0ms latency) memanfaatkan hook React 19 `useOptimistic`, merancang transisi state spekulatif multi-kolom, mencegah distorsi visual (*flicker*) saat sinkronisasi server, serta membangun mekanisme rollback pemulihan otomatis saat terjadi kegagalan transmisi mutasi jaringan.",
        keywords: ["useOptimistic (React 19)", "Zero-Latency UI", "Speculative State Transitions", "Automatic Rollback", "Debounced Network Dispatcher"]
      },
      {
        code: "CPMK 9.4",
        badge: "DB Persistence & Batch RPC",
        title: "Strategi Persistensi Urutan Database PostgreSQL & Integrasi Supabase RPC",
        desc: "Membandingkan efisiensi algoritma persistensi urutan data (Integer Sequence Reindexing O(N) vs Fractional Indexing / Lexorank O(1)), merancang fungsi tersimpan atomik PostgreSQL (RPC `reorder_kanban_tasks`) berbasis `jsonb_to_recordset`, serta mengintegrasikannya secara aman melalui Next.js 16 Server Actions terproteksi Row Level Security (RLS).",
        keywords: ["Integer Reordering vs Lexorank", "PostgreSQL Stored Procedure (RPC)", "jsonb_to_recordset", "Atomic Batch Mutation", "Next.js 16 Server Actions"]
      }
    ],
    duration: "150 Menit Lab + 180 Menit Mandiri",
    xp: 450,
    concepts: {
      summary: "Interaksi Drag & Drop (DnD) pada papan Kanban merupakan puncak rekayasa antarmuka web modern yang menggabungkan tiga disiplin komputasi: manipulasi koordinat pointer berkecepatan 60 FPS di sisi klien, manajemen state optimistik tanpa jeda (0ms latency), dan sinkronisasi urutan persisten ke database relasional. Pada modul ini, kita menguasai pustaka modern @dnd-kit di Next.js 16 yang memisahkan logika matematika drag dari elemen DOM (headless architecture). Kita merekayasa sensor interaksi aksesibel (Pointer, Touch, dan Keyboard WAI-ARIA), algoritma deteksi tabrakan (Collision Detection), serta primitif Sortable lintas kontainer. Lebih jauh lagi, kita mengintegrasikan hook resmi React 19 useOptimistic untuk menghadirkan umpan balik instan sebelum server merespons, serta menyusun fungsi tersimpan PostgreSQL (Stored Procedure RPC) untuk memperbarui urutan kartu secara atomik (ACID) dalam satu kueri efisien tanpa membebani serverless backend.",
      points: [
        { title: "Headless @dnd-kit Architecture & Sensors", desc: "Pustaka drag and drop modular berbasis React Context yang ringan, zero-dependency, mendukung layar sentuh seluler, dan ramah aksesibilitas keyboard WAI-ARIA." },
        { title: "Sortable Primitives & Multi-Container", desc: "Orkestrasi kartu lintas kolom status (Todo, In Progress, Done) dengan transform CSS anti-distorsi dan utilitas imutabel arrayMove." },
        { title: "Optimistic UI 0ms via React 19 useOptimistic", desc: "Pembaruan visual instan di layar sebelum permintaan mutasi server selesai, dilengkapi mekanisme pemulihan rollback otomatis jika transmisi jaringan terputus." },
        { title: "Atomic Database Reordering (PostgreSQL RPC)", desc: "Strategi persistensi urutan data di Supabase menggunakan Stored Procedure reorder_kanban_tasks berbasis jsonb_to_recordset yang mengeksekusi update batch dalam satu transaksi aman." }
      ],
      diagramNote: "Pointer/Touch/Keyboard Sensor (activationConstraint) ➔ DndContext Lifecycle ➔ Collision Detection (closestCorners) ➔ useSortable (CSS.Translate) ➔ Multi-Container onDragOver Reorder ➔ React 19 useOptimistic (0ms Feedback) ➔ Debounced Server Action ➔ PostgreSQL Atomic RPC (jsonb_to_recordset) ➔ ACID Persistence",
      deepDiveSections: [
        {
          title: "1. Arsitektur Inti @dnd-kit, Sensor Primitives, & Algoritma Collision Detection",
          badge: "Pilar 1: Arsitektur Headless & Sensor",
          content: "Interaksi Drag & Drop adalah salah satu tantangan rekayasa frontend paling kompleks karena menuntut sinkronisasi antara pergerakan pointer perangkat keras (mouse/touch/stylus) pada frekuensi 60–120 FPS dengan rekonsiliasi pohon Virtual DOM React.\n\n" +
                   "HTML5 Drag and Drop API standar (`draggable=\"true\"`) telah lama ditinggalkan pada aplikasi modern karena keterbatasan fundamental: tidak mendukung layar sentuh seluler (*touch devices*), sangat kaku dalam kustomisasi tampilan drag image, dan memiliki aksesibilitas keyboard yang sangat buruk bagi pengguna disabilitas.\n\n" +
                   "Pustaka `@dnd-kit` merevolusi paradigma ini dengan menghadirkan arsitektur **Headless & Modular**: library ini tidak memaksakan struktur CSS atau elemen DOM tertentu, melainkan hanya menyediakan logika matematika murni (vektor koordinat, matriks transformasi, dan collision detection). Pada arsitektur **Next.js 16 App Router**, seluruh komputasi interaksi ini diisolasi secara elegan pada komponen daun terluar (*leaf Client Component*) ber-`'use client'`, menjaga komponen halaman server tetap murni 0 kB JavaScript bundle.",
          subpoints: [
            {
              label: "Anatomi DndContext, Collision Detection Algorithms (closestCorners vs rectIntersection), & Event Lifecycle",
              text: "1. Anatomi dan Tanggung Jawab `DndContext`:\n" +
                    "`DndContext` bertindak sebagai penyedia konteks tunggal (*context provider*) yang membungkus seluruh area interaksi drag and drop. Komponen ini mendengarkan event sensor, menghitung posisi kursor relatif terhadap viewport, dan mempublikasikan data koordinat ke seluruh elemen anak yang terdaftar.\n\n" +
                    "2. Matriks Algoritma Collision Detection:\n" +
                    "Dalam arsitektur Kanban multi-kolom, kita wajib memilih algoritma deteksi tabrakan yang tepat:\n" +
                    "- **`rectIntersection`**: Mendeteksi tabrakan hanya jika kotak pembatas (*bounding box*) elemen yang ditarik secara fisik berpotongan dengan kontainer target. Algoritma ini kurang optimal untuk kartu Kanban yang ditarik cepat ke kolom kosong.\n" +
                    "- **`closestCorners` (Sangat Direkomendasikan)**: Menghitung jarak Euclidean terkecil antara keempat sudut kartu yang ditarik dengan sudut-sudut kontainer di sekitarnya. Algoritma ini memberikan rasa navigasi yang sangat alami dan presisi tinggi saat kartu melayang di antara dua kolom berdekatan.\n" +
                    "- **`pointerWithin`**: Menentukan target berdasarkan koordinat tepat ujung kursor mouse/titik sentuh pengguna.\n\n" +
                    "3. Empat Siklus Event Dragging Utama:\n" +
                    "- **`onDragStart`**: Dipicu saat elemen mulai diangkat; digunakan untuk merekam ID elemen aktif (`activeId`) dan menampilkan kartu pratinjau.\n" +
                    "- **`onDragOver`**: Dipicu berulang kali saat elemen melayang di atas target lain; krusial untuk memindahkan kartu sementara ke kolom baru saat melintasi batas kolom.\n" +
                    "- **`onDragEnd`**: Dipicu saat elemen dilepaskan pengguna; tempat kita memfinalisasi urutan data dan memicu persistensi database.\n" +
                    "- **`onDragCancel`**: Dipicu jika interaksi dibatalkan (misal tombol Escape ditekan atau koneksi sentuh terputus), mengembalikan kartu ke koordinat asal secara aman.",
              code: `// src/components/kanban/dnd-kanban-provider.tsx
'use client';

import React, { useState } from 'react';
import {
  DndContext,
  closestCorners,
  DragStartEvent,
  DragEndEvent,
  useSensor,
  useSensors,
  PointerSensor,
  KeyboardSensor,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';

interface DndKanbanProviderProps {
  children: React.ReactNode;
}

export function DndKanbanProvider({ children }: DndKanbanProviderProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  // 1. Inisialisasi sensor dengan toleransi pergerakan pointer dan navigasi keyboard
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Mengabaikan klik biasa; drag hanya aktif setelah geser 8px
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners} // Presisi jarak Euclidean 4 sudut kartu
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      {children}
    </DndContext>
  );
}`,
              language: "tsx",
              caption: "Inisialisasi DndContext dengan algoritma closestCorners dan pelacakan activeId pada Next.js 16."
            },
            {
              label: "Rekayasa Sensor Interaksi: Pointer, Touch, & Navigasi Keyboard WAI-ARIA Aksesibel",
              text: "1. Masalah Konflik Klik vs Drag pada Elemen UI:\n" +
                    "Jika sebuah kartu tugas memiliki tombol aksi (seperti tombol edit, hapus, atau link ke halaman detail), browser seringkali bingung membedakan antara aksi 'klik biasa' dengan 'tarikan kartu'. Tanpa batasan yang presisi, pengguna yang hanya ingin mengklik judul tugas akan secara tidak sengaja memicu status drag.\n\n" +
                    "2. Konfigurasi `activationConstraint` pada Sensor:\n" +
                    "- **Jarak Gerak Piksel (`distance: 8`)**: Mengharuskan kursor mouse bergerak minimal 8 piksel sebelum interaksi drag dianggap sah. Ini memungkinkan klik biasa tetap dieksekusi dengan normal tanpa lag.\n" +
                    "- **Penundaan Waktu Sentuh (`delay: 250, tolerance: 5`)**: Pada layar sentuh seluler (Touch), penundaan 250 milidetik memberi kesempatan browser membedakan antara gestur scroll halaman vertikal dengan gestur mengangkat kartu tugas.\n\n" +
                    "3. Aksesibilitas Universal dengan `KeyboardSensor` (WAI-ARIA):\n" +
                    "`@dnd-kit` menyertakan `KeyboardSensor` yang telah memenuhi standar WAI-ARIA Authoring Practices Guide: pengguna disabilitas motorik dapat menekan tombol `Space` atau `Enter` untuk mengangkat kartu, tombol panah (`Up`/`Down`/`Left`/`Right`) untuk memindahkan posisi, dan `Space`/`Enter` kembali untuk menjatuhkan kartu, dengan pengumuman pembaca layar (*screen reader live region announcements*) otomatis.",
              code: `// src/components/kanban/kanban-sensors.ts
import {
  useSensors,
  useSensor,
  PointerSensor,
  TouchSensor,
  KeyboardSensor,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';

/**
 * Hook khusus konfigurasi sensor multi-perangkat terkalibrasi:
 * - Desktop Mouse: Respon instan dengan constraint jarak 8px (mencegah klik palsu)
 * - Layar Sentuh Mobile: Jeda 250ms dengan toleransi 5px (membedakan scroll vs drag)
 * - Keyboard: Navigasi tombol panah WAI-ARIA ramah pembaca layar (screen reader)
 */
export function useKanbanSensors() {
  return useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Membutuhkan pergeseran 8px sebelum drag terpicu
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,   // Tahan 250ms untuk mengangkat kartu di mobile
        tolerance: 5, // Toleransi goyangan jari 5px selama jeda
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );
}`,
              language: "typescript",
              caption: "Konfigurasi presisi sensors dengan batasan aktivasi jarak (8px) dan koordinat navigasi keyboard WAI-ARIA."
            },
            {
              label: "Primitif DragOverlay & Portal Rendering: Menghindari Z-Index Clipping & DOM Layout Shift",
              text: "1. Dilema Reflow & Z-Index saat Dragging Berlangsung:\n" +
                    "Saat sebuah elemen HTML ditarik keluar dari posisinya, elemen tersebut seringkali terpotong (*clipped*) oleh kontainer induk yang memiliki properti CSS `overflow: hidden` atau `overflow: auto`. Selain itu, konflik `z-index` dan *stacking context* sering menyebabkan kartu tenggelam di balik kolom tetangga.\n\n" +
                    "2. Keunggulan `DragOverlay` vs Kloning DOM Konvensional:\n" +
                    "Komponen `<DragOverlay>` dari `@dnd-kit/core` merender salinan visual elemen langsung ke luar hierarki DOM reguler (menggunakan React Portal ke `document.body`). Kartu asli di dalam kolom dapat dirender dengan efek transparan samar (`opacity: 0.4`), sementara kartu di dalam `DragOverlay` melayang bebas di atas seluruh lapisan antarmuka tanpa terikat batasan overflow kontainer mana pun.\n\n" +
                    "3. Pengayaan Visual Taktil dengan Rotasi & Elevasi Bayangan:\n" +
                    "Karena `DragOverlay` sepenuhnya dapat dikustomisasi, kita dapat menambahkan efek fisika sentuhan halus: kartu yang melayang diberi sedikit rotasi miring (`rotate-2` atau `rotate-[3deg]`), skala membesar lembut (`scale-105`), dan bayangan tebal (`shadow-2xl`) untuk memberikan sensasi fisik bahwa kartu benar-benar sedang diangkat dari permukaan layar.",
              code: `// src/components/kanban/kanban-drag-overlay.tsx
'use client';

import { DragOverlay } from '@dnd-kit/core';
import { Card, CardContent } from '@/components/ui/card';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: string;
}

interface KanbanDragOverlayProps {
  activeTask: Task | null;
}

export function KanbanDragOverlay({ activeTask }: KanbanDragOverlayProps) {
  // Hanya render overlay jika ada task yang sedang ditarik aktif
  return (
    <DragOverlay dropAnimation={{
      duration: 250,
      easing: 'cubic-bezier(0.18, 0.67, 0.6, 1.22)',
    }}>
      {activeTask ? (
        <div className="rotate-2 scale-105 cursor-grabbing shadow-2xl ring-2 ring-indigo-500/50 rounded-xl transition-transform">
          <Card className="border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-zinc-900">
            <CardContent className="p-4">
              <h4 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                {activeTask.title}
              </h4>
              {activeTask.description && (
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                  {activeTask.description}
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      ) : null}
    </DragOverlay>
  );
}`,
              language: "tsx",
              caption: "Implementasi DragOverlay dengan dropAnimation kubik bezier, efek kemiringan rotasi 2 derajat, dan elevasi bayangan tebal."
            }
          ],
          comparisonTable: {
            headers: ["Fitur & Karakteristik", "HTML5 Drag and Drop API Native", "@dnd-kit Modern Architecture"],
            rows: [
              ["Dukungan Mobile & Touch", "❌ Tidak Mendukung (hanya mouse desktop)", "✅ Mendukung Penuh (TouchSensor dengan delay/toleransi)"],
              ["Aksesibilitas (WAI-ARIA)", "❌ Sangat Buruk (tanpa keyboard navigation)", "✅ Kelas Dunia (KeyboardSensor & Live Announcements)"],
              ["Kustomisasi Drag Image", "❌ Sangat Terbatas (gambar hantu bitmap kaku)", "✅ Tak Terbatas via <DragOverlay> & React Portal"],
              ["Keterikatan Gaya (Styling)", "❌ Terikat gaya peramban internal", "✅ Headless Murni (Tailwind CSS, Shadcn UI, Framer Motion)"],
              ["Performa Rendering", "⚠️ Sering memicu CPU Layout Thrashing", "✅ Terakselerasi GPU via CSS.Translate (60 FPS)"]
            ]
          },
          callout: {
            type: "tip",
            title: "Optimasi Layar Sentuh Mobile (Touch Action)",
            text: "Selalu tambahkan kelas utilitas Tailwind 'touch-none' pada elemen pegangan drag (drag handle) kartu tugas. Properti CSS 'touch-action: none' mencegah peramban seluler (seperti Safari iOS dan Chrome Android) menginterupsi proses dragging dengan gestur bawaan seperti pinch-to-zoom atau pull-to-refresh."
          }
        },
        {
          title: "2. Primitif Sortable, Transform Matrix, & Arsitektur Multi-Column Kanban",
          badge: "Pilar 2: Multi-Container Kanban",
          content: "Dalam arsitektur papan Kanban modern, elemen kartu tugas tidak hanya diurutkan dalam satu kolom vertikal tunggal (*intra-column sorting*), melainkan harus dapat dipindahkan melintasi kolom-kolom status yang berbeda (*inter-column transfer* seperti Todo ➔ In Progress ➔ Done).\n\n" +
                   "Paket `@dnd-kit/sortable` menyediakan fondasi komputasi untuk skenario ini melalui hook `useSortable` dan pembungkus `SortableContext`. Kunci keberhasilan implementasi ini terletak pada pemisahan yang jelas antara state visual sementara saat dragging berlangsung dengan state data terurut (*ordered data truth*), serta penanganan matriks transformasi geometri yang presisi agar kartu tidak mengalami distorsi skala.",
          subpoints: [
            {
              label: "Hook useSortable, Matriks Geometri CSS, & Perbedaan Kritis CSS.Translate vs CSS.Transform",
              text: "1. Anatomi Nilai Kembalian `useSortable`:\n" +
                    "Hook `useSortable({ id })` mengembalikan sekumpulan properti esensial:\n" +
                    "- **`setNodeRef`**: Callback ref untuk merekatkan elemen DOM fisik ke sistem pemantau posisi `@dnd-kit`.\n" +
                    "- **`attributes` & `listeners`**: Kumpulan atribut ARIA dan event handler (`onPointerDown`, `onKeyDown`) yang diikatkan ke elemen kartu atau gagang drag.\n" +
                    "- **`transform`**: Objek koordinat `{ x, y, scaleX, scaleY }` yang menunjukkan pergeseran kartu relatif terhadap posisi aslinya.\n" +
                    "- **`transition`**: String transisi CSS dinamis yang disediakan oleh dnd-kit untuk menganimasikan pergeseran kartu di sekitarnya secara otomatis.\n\n" +
                    "2. Perbedaan Kritis: `CSS.Translate.toString` vs `CSS.Transform.toString`:\n" +
                    "Ini adalah salah satu kesalahan paling umum (*pitfall*) developer saat menggunakan `@dnd-kit/sortable`:\n" +
                    "- **`CSS.Transform.toString(transform)` (Anti-Pattern pada Kartu Teks)**: Mengaplikasikan matriks transformasi lengkap termasuk `scaleX` dan `scaleY`. Jika ukuran kartu target sedikit berbeda, kartu yang ditarik akan tampak terdistorsi, teks memanjang, atau gambar buram (*stretched visual*).\n" +
                    "- **`CSS.Translate.toString(transform)` (Best Practice Standar Industri)**: Hanya mengaplikasikan pergeseran translasi koordinat horizontal dan vertikal (`translate3d(x, y, 0)`), menjaga dimensi lebar, tinggi, dan rasio teks kartu 100% konsisten tanpa distorsi skala.\n\n" +
                    "3. Pemisahan Drag Handle vs Area Konten Interaktif:\n" +
                    "Daripada mengikatkan `listeners` ke seluruh bodi kartu, praktik terbaik adalah menyematkannya pada tombol khusus drag handle (misal: ikon titik enam `GripVertical`). Hal ini memungkinkan pengguna tetap dapat menyeleksi teks, mengklik checkbox, atau membuka menu dropdown di dalam kartu tanpa takut memicu dragging yang tidak disengaja.",
              code: `// src/components/kanban/sortable-task-card.tsx
'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: string;
}

interface SortableTaskCardProps {
  task: Task;
}

export function SortableTaskCard({ task }: SortableTaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, data: { task } });

  // PENTING: Gunakan CSS.Translate untuk mencegah teks terdistorsi / melar
  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={\`group relative flex items-start gap-3 p-4 rounded-xl border bg-card text-card-foreground shadow-sm transition-all \${
        isDragging ? 'opacity-30 border-dashed border-indigo-500' : 'hover:border-zinc-300 dark:hover:border-zinc-700'
      }\`}
    >
      {/* Tombol Gagang Drag Khusus (Dedicated Drag Handle) */}
      <button
        {...attributes}
        {...listeners}
        type="button"
        aria-label="Geser Kartu Tugas"
        className="mt-0.5 p-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-grab active:cursor-grabbing touch-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <GripVertical className="w-4 h-4" />
      </button>

      {/* Konten Kartu Tugas Bebas Diklik Tanpa Memicu Drag */}
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-sm truncate text-zinc-900 dark:text-zinc-100">
          {task.title}
        </h4>
        {task.description && (
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
            {task.description}
          </p>
        )}
      </div>
    </div>
  );
}`,
              language: "tsx",
              caption: "Implementasi SortableTaskCard dengan pemisahan drag handle titik enam dan penggunaan CSS.Translate.toString."
            },
            {
              label: "SortableContext, Strategi verticalListSortingStrategy, & Utilitas Imutabel arrayMove",
              text: "1. Peran `SortableContext` sebagai Boundary ID Koleksi:\n" +
                    "Setiap kolom Kanban wajib dibungkus oleh komponen `<SortableContext items={itemIds} strategy={...}>`. Prop `items` menerima array string atau angka ID unik dari kartu-kartu yang berada di dalam kolom tersebut. `SortableContext` menggunakan array ini untuk menentukan indeks relatif elemen dan mengarahkan ke mana elemen lain harus bergeser saat sebuah kartu melayang di atasnya.\n\n" +
                    "2. Pilihan Strategi Pengurutan (`SortingStrategy`):\n" +
                    "- **`verticalListSortingStrategy`**: Dioptimalkan khusus untuk daftar kartu yang tersusun vertikal satu dimensi dari atas ke bawah (seperti kolom Kanban standar). Strategi ini mengabaikan pergeseran sumbu X dan hanya menganimasikan sumbu Y, menghemat siklus komputasi peramban.\n" +
                    "- **`horizontalListSortingStrategy`**: Digunakan untuk daftar horizontal (misal tab atau carousel).\n" +
                    "- **`rectSortingStrategy`**: Digunakan untuk grid dua dimensi (misal galeri foto multi-baris).\n\n" +
                    "3. Kalkulasi Indeks Baru Imutabel via `arrayMove`:\n" +
                    "Ketika kartu digeser dari indeks 3 ke indeks 1, kita tidak boleh memutasi array asli secara langsung (`Array.prototype.splice` in-place). `@dnd-kit/sortable` menyediakan fungsi utilitas murni `arrayMove(array, fromIndex, toIndex)` yang mengembalikan salinan array baru secara imutabel tanpa merusak referensi state React.",
              code: `// src/components/kanban/kanban-column.tsx
'use client';

import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { SortableTaskCard } from './sortable-task-card';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: string;
}

interface KanbanColumnProps {
  columnId: string;
  title: string;
  tasks: Task[];
}

export function KanbanColumn({ columnId, title, tasks }: KanbanColumnProps) {
  // Jadikan kolom sebagai droppable target mandiri (berguna jika kolom kosong)
  const { setNodeRef, isOver } = useDroppable({
    id: columnId,
    data: { type: 'column', columnId },
  });

  const taskIds = tasks.map((t) => t.id);

  return (
    <div
      ref={setNodeRef}
      className={\`flex flex-col w-80 min-w-[20rem] rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 p-4 transition-colors \${
        isOver ? 'ring-2 ring-indigo-500/50 bg-indigo-50/20 dark:bg-indigo-950/20' : ''
      }\`}
    >
      <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800 mb-3">
        <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
          {title}
          <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-200 dark:bg-zinc-800 font-mono">
            {tasks.length}
          </span>
        </h3>
      </div>

      {/* SortableContext mengelola array ID kartu secara vertikal */}
      <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
        <div className="flex-1 flex flex-col gap-2.5 min-h-[10rem]">
          {tasks.map((task) => (
            <SortableTaskCard key={task.id} task={task} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}`,
              language: "tsx",
              caption: "Komponen KanbanColumn membungkus kartu dalam SortableContext dan verticalListSortingStrategy."
            },
            {
              label: "Orkestrasi Multi-Container: Pembagian Peran onDragOver vs onDragEnd & Transfer Antar-Kolom",
              text: "1. Tantangan Pemindahan Antar-Wadah (Inter-Container Transfer):\n" +
                    "Ketika kartu ditarik dari kolom 'Todo' ke kolom 'In Progress', terdapat dua kebutuhan yang saling bertentangan: antarmuka harus segera memperlihatkan kartu berpindah kolom agar pengguna tahu di mana kartu akan mendarat (*real-time feedback*), namun database hanya boleh diperbarui satu kali setelah pengguna benar-benar melepas klik mouse (*commit phase*).\n\n" +
                    "2. Pembagian Peran Baku: `onDragOver` vs `onDragEnd`:\n" +
                    "- **`onDragOver` (Visual Staging)**: Dipanggil secara kontinu saat kartu aktif melintasi perbatasan kolom yang berbeda. Di sinilah kita mendeteksi bahwa kartu milik Kolom A sedang berada di atas Kolom B, lalu secara dinamis memindahkan kartu tersebut ke array Kolom B di state visual sementara. Ini menciptakan celah kosong yang rapi di kolom tujuan sebelum kartu dijatuhkan.\n" +
                    "- **`onDragEnd` (Commit & Persistence)**: Dipanggil tepat satu kali saat tombol mouse/jari dilepaskan. Di sinilah kita memeriksa apakah kolom atau urutan kartu final benar-benar berubah, memperbarui state permanen, dan mengirim payload mutasi ke Server Action.\n\n" +
                    "3. Menangani Skenario Khusus Kolom Kosong (*Empty Column Droppable Area*):\n" +
                    "Jika sebuah kolom Kanban belum memiliki kartu sama sekali, `SortableContext` tidak memiliki item untuk dideteksi tabrakannya. Solusinya: jadikan kontainer kolom itu sendiri sebagai target droppable mandiri menggunakan `useDroppable({ id: columnId })` sehingga kartu dapat dijatuhkan ke kolom kosong dengan mulus.",
              code: `// src/components/kanban/kanban-board.tsx
'use client';

import React, { useState } from 'react';
import { DragOverEvent, DragEndEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in_progress' | 'done';
}

export function useMultiContainerKanban(initialTasks: Task[]) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  // Helper mencari status kolom dari ID tugas atau ID kolom
  const findContainer = (id: string): 'todo' | 'in_progress' | 'done' | null => {
    const task = tasks.find((t) => t.id === id);
    if (task) return task.status;
    if (['todo', 'in_progress', 'done'].includes(id)) return id as any;
    return null;
  };

  // 1. onDragOver: Mengatur perpindahan kartu visual sementara saat melintasi kolom
  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeContainer = findContainer(String(active.id));
    const overContainer = findContainer(String(over.id));

    if (!activeContainer || !overContainer || activeContainer === overContainer) {
      return;
    }

    // Pindahkan kartu ke kolom baru secara visual di state sementara
    setTasks((prev) => {
      return prev.map((t) => {
        if (t.id === String(active.id)) {
          return { ...t, status: overContainer };
        }
        return t;
      });
    });
  };

  // 2. onDragEnd: Finalisasi urutan indeks baru dan memicu Server Action
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeContainer = findContainer(String(active.id));
    const overContainer = findContainer(String(over.id));

    if (activeContainer && overContainer) {
      const activeIndex = tasks.findIndex((t) => t.id === String(active.id));
      const overIndex = tasks.findIndex((t) => t.id === String(over.id));

      if (activeIndex !== overIndex) {
        const reordered = arrayMove(tasks, activeIndex, overIndex);
        setTasks(reordered);
      }
    }
  };

  return { tasks, handleDragOver, handleDragEnd };
}`,
              language: "tsx",
              caption: "Orkestrasi multi-kolom Kanban: helper findContainer, mutasi visual onDragOver, dan commit onDragEnd."
            }
          ],
          callout: {
            type: "warning",
            title: "Bahaya Penggunaan CSS.Transform pada Komponen dengan Teks Bersarang",
            text: "Menggunakan CSS.Transform.toString(transform) akan meregangkan skala (scaleX/scaleY) elemen anak saat ditarik jika ukuran target tidak identik, menyebabkan teks kartu terlihat buram atau terdistorsi. Selalu gunakan CSS.Translate.toString(transform) untuk translasi koordinat posisi murni."
          }
        },
        {
          title: "3. Optimistic UI Updates & Manajemen State Reaktif React 19",
          badge: "Pilar 3: Latensi 0ms & Rollback",
          content: "Pengalaman pengguna (*UX*) pada aplikasi produktivitas modern menuntut interaksi fisik yang terasa instan. Menunggu respons round-trip jaringan server selama 300–800ms hanya untuk melihat kartu berpindah posisi akan merusak persepsi kelancaran aplikasi (*perceived performance*).\n\n" +
                   "Paradigma **Optimistic UI** memecahkan masalah ini dengan memperbarui antarmuka pengguna di layar secara spekulatif (latensi 0ms) seolah-olah operasi server telah berhasil 100%, sembari mengirimkan mutasi asinkron di latar belakang. React 19 menghadirkan hook resmi `useOptimistic` yang mengubah cara kita mengelola state spekulatif: tidak ada lagi kebutuhan untuk menulis puluhan baris kode rollback manual yang rawan bug dan membingungkan.",
          subpoints: [
            {
              label: "Anatomi React 19 useOptimistic untuk Struktur State Multi-Kolom Kanban",
              text: "1. Perbedaan Paradigma State Tradisional vs React 19 `useOptimistic`:\n" +
                    "Pada React terdahulu, implementasi optimistic updates menuntut developer menyimpan salinan state lama (`previousTasks`), melakukan `setTasks(newTasks)` secara optimistik, lalu di dalam blok `catch` mengembalikan `setTasks(previousTasks)`. Pendekatan ini sangat rawan bug sinkronisasi jika ada beberapa aksi dragging berturut-turut.\n" +
                    "Hook `useOptimistic(passthroughState, updateFn)` dari React 19 merevolusi pola ini: ia menerima data acuan asli dari server (*server truth*), dan menyediakan fungsi dispatcher untuk memproyeksikan state sementara (*optimistic projection*). Begitu operasi server selesai dan halaman direvalidasi, React secara otomatis beralih kembali ke data server tanpa kedipan (*zero-flash*).\n\n" +
                    "2. Desain Action Reducer Spekulatif:\n" +
                    "Fungsi pembaruan optimistik (`updateFn`) bertindak sebagai reducer yang menerima state saat ini dan payload aksi, misalnya:\n" +
                    "- Aksi `REORDER`: Memperbarui urutan kartu di dalam satu kolom yang sama via `arrayMove`.\n" +
                    "- Aksi `MOVE_COLUMN`: Memperbarui `status` dan `position` kartu yang berpindah kolom.\n\n" +
                    "3. Integrasi Wajib dengan React 19 `startTransition`:\n" +
                    "Pembaruan state optimistik `setOptimisticTasks()` **WAJIB** dibungkus di dalam `startTransition(() => { ... })`. Ini memberitahu React runtime bahwa pembaruan antarmuka ini bersifat transisi spekulatif yang dapat disela jika pengguna melakukan interaksi baru.",
              code: `// src/hooks/use-optimistic-kanban.ts
'use client';

import { useOptimistic, startTransition } from 'react';
import { arrayMove } from '@dnd-kit/sortable';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in_progress' | 'done';
  position: number;
}

type OptimisticAction =
  | { type: 'REORDER'; columnId: 'todo' | 'in_progress' | 'done'; activeIndex: number; overIndex: number }
  | { type: 'MOVE_COLUMN'; taskId: string; targetStatus: 'todo' | 'in_progress' | 'done'; newIndex: number };

export function useOptimisticKanban(serverTasks: Task[]) {
  // Hook useOptimistic React 19 mengelola proyeksi state spekulatif 0ms
  const [optimisticTasks, setOptimisticTasks] = useOptimistic(
    serverTasks,
    (currentTasks, action: OptimisticAction) => {
      switch (action.type) {
        case 'REORDER': {
          const colTasks = currentTasks.filter((t) => t.status === action.columnId);
          const otherTasks = currentTasks.filter((t) => t.status !== action.columnId);
          const reordered = arrayMove(colTasks, action.activeIndex, action.overIndex).map(
            (task, idx) => ({ ...task, position: idx + 1 })
          );
          return [...otherTasks, ...reordered];
        }
        case 'MOVE_COLUMN': {
          return currentTasks.map((t) => {
            if (t.id === action.taskId) {
              return { ...t, status: action.targetStatus, position: action.newIndex };
            }
            return t;
          });
        }
        default:
          return currentTasks;
      }
    }
  );

  const applyOptimisticReorder = (columnId: 'todo' | 'in_progress' | 'done', activeIndex: number, overIndex: number) => {
    startTransition(() => {
      setOptimisticTasks({ type: 'REORDER', columnId, activeIndex, overIndex });
    });
  };

  return { optimisticTasks, applyOptimisticReorder };
}`,
              language: "typescript",
              caption: "Custom hook useOptimisticKanban berbasis React 19 useOptimistic dan startTransition."
            },
            {
              label: "Pencegahan Glitch Visual: Harmonisasi State Spekulatif Klien vs Revalidasi Cache Server",
              text: "1. Fenomena *Layout Stutter* dan *Flicker* saat Server Selesai Memproses:\n" +
                    "Ketika Server Action selesai mengeksekusi mutasi dan memanggil `revalidatePath('/tasks')`, Next.js 16 akan merender ulang Server Component dan mengirimkan payload RSC baru ke peramban. Jika urutan data yang dikembalikan server berbeda beberapa milidetik dari state optimistik di memori klien, pengguna akan melihat kartu melompat (*flicker*) secara kasar.\n\n" +
                    "2. Harmonisasi State Ganda (Dual-State Harmony):\n" +
                    "Untuk mencegah kedipan visual tersebut, komponen Kanban klien harus mengikatkan daftar kartu ke state optimistik (`optimisticTasks`), bukan ke prop `initialTasks` mentah. Ketika server selesai memperbarui database dan mengirimkan data segar, React 19 secara cerdas menyelaraskan perbedaan Virtual DOM tanpa memicu unmount kartu.\n\n" +
                    "3. Debouncing Mutasi Jaringan untuk Rapid Consecutive Dragging:\n" +
                    "Jika pengguna menggeser 3 kartu dalam rentang waktu 2 detik, kita tidak boleh mengirimkan 3 mutasi jaringan terpisah yang saling bertumpuk (*race condition*). Kita menerapkan teknik debouncing singkat (misal: 300ms): state visual langsung bergerak seketika di layar, namun pengiriman Server Action ke database ditahan hingga gerakan drag pengguna benar-benar berhenti.",
              code: `// src/components/kanban/debounced-sync.ts
interface TaskPayload {
  id: string;
  status: 'todo' | 'in_progress' | 'done';
  position: number;
}

type SyncCallback = (payload: TaskPayload[]) => Promise<void>;

/**
 * Utilitas Debounce Network Dispatcher:
 * Menahan pengiriman mutasi jaringan ke server hingga 300ms setelah gestur drag terakhir,
 * mencegah N request bertumpuk (race conditions) saat pengguna memindahkan kartu cepat.
 */
export function createDebouncedSync(syncFn: SyncCallback, waitMs = 300) {
  let timer: NodeJS.Timeout | null = null;

  return (tasks: TaskPayload[]) => {
    if (timer) clearTimeout(timer);

    timer = setTimeout(async () => {
      try {
        await syncFn(tasks);
      } catch (error) {
        console.error('Debounced sync failed:', error);
      }
    }, waitMs);
  };
}`,
              language: "typescript",
              caption: "Utilitas debounced network dispatcher untuk mencegah race condition pada mutasi beruntun."
            },
            {
              label: "Pola Penanganan Error, Rollback Otomatis, & Notifikasi Toast Pemulihan",
              text: "1. Skenario Kegagalan Transaksi Nyata:\n" +
                    "Di dunia nyata, mutasi jaringan dapat gagal karena berbagai alasan tak terduga: koneksi internet pengguna terputus saat di perjalanan, token autentikasi sesi JWT kedaluwarsa, atau terjadi konflik hak akses (RLS error 403 Forbidden).\n\n" +
                    "2. Mekanisme Rollback Otomatis `useOptimistic`:\n" +
                    "Keunggulan magis dari React 19 `useOptimistic` adalah: jika Server Action yang dibungkus di dalam `startTransition` melempar *error* atau mengembalikan status gagal, React secara otomatis membatalkan proyeksi spekulatif dan merender kembali kartu ke posisi semula sebelum di-drag, **tanpa perlu menulis 1 baris pun kode pembalikan array manual**!\n\n" +
                    "3. Standar Umpan Balik UX Berbasis Notifikasi Toast:\n" +
                    "Meskipun rollback terjadi secara otomatis, pengguna tidak boleh dibiarkan bingung mengapa kartu mereka tiba-tiba kembali ke kolom lama. Kita wajib memunculkan notifikasi peringatan (menggunakan pustaka Toast seperti Sonner atau Shadcn Toast) yang menginformasikan kegagalan jaringan secara ramah dan menyediakan tombol aksi 'Coba Lagi' (*Retry*).",
              code: `// src/components/kanban/kanban-error-recovery.tsx
'use client';

interface ReorderResult {
  success: boolean;
  error?: string;
}

export async function handlePersistReorder(
  payload: { id: string; status: 'todo' | 'in_progress' | 'done'; position: number }[],
  reorderAction: (data: typeof payload) => Promise<ReorderResult>,
  notifyError: (msg: string) => void
) {
  try {
    const result = await reorderAction(payload);
    if (!result.success) {
      // Notifikasi toast jika validasi server atau database menolak mutasi
      notifyError(result.error || 'Gagal menyinkronkan urutan kartu ke database');
    }
  } catch (err) {
    // Tangani kegagalan jaringan fatal (koneksi terputus total)
    notifyError('Koneksi internet terputus. Urutan kartu dikembalikan ke posisi semula.');
  }
}`,
              language: "tsx",
              caption: "Penanganan kegagalan mutasi dengan rollback otomatis useOptimistic dan notifikasi toast sonner."
            }
          ],
          callout: {
            type: "info",
            title: "Prasyarat React 19 startTransition",
            text: "Setiap pemanggilan fungsi pembaruan optimistik setOptimisticTasks() wajib dibungkus di dalam startTransition(() => { ... }). Ini mengaktifkan penjadwalan concurrent React 19 dan memungkinkan sistem melakukan rollback otomatis jika Server Action asinkron di dalamnya mengalami kegagalan."
          }
        },
        {
          title: "4. Persistensi Urutan Database PostgreSQL & Integrasi Supabase RPC",
          badge: "Pilar 4: Arsitektur Basis Data & Persistensi",
          content: "Tantangan terbesar dalam rekayasa Drag & Drop bukan terletak pada animasi pergeseran kartu di browser, melainkan bagaimana data urutan tersebut disimpan ke dalam database relasional secara efisien, konsisten, dan tahan banting.\n\n" +
                   "Jika sebuah kolom Todo memiliki ratusan tugas, menggeser satu kartu dari posisi paling bawah ke posisi paling atas tidak boleh memicu ratusan perintah `UPDATE` individual (anti-pattern N+1 query yang membebani koneksi database). Kita membedah dua pendekatan arsitektur data: **Integer Sequence Reindexing** berbasis Stored Procedure (RPC) PostgreSQL dan **Fractional Indexing (Lexorank)**, serta mengintegrasikannya secara aman dengan Next.js 16 Server Actions.",
          subpoints: [
            {
              label: "Komparasi Skema Urutan: Integer Indexing O(N) vs Fractional Indexing / Lexorank O(1)",
              text: "1. Model Konvensional Integer Reordering (`position INT` atau `sort_order INT`):\n" +
                    "- Setiap kartu memiliki nomor urut bulat rapat (misal: 1, 2, 3, 4, 5).\n" +
                    "- Saat kartu nomor 5 dipindahkan ke posisi 2, maka kartu posisi 2, 3, dan 4 harus digeser bertambah 1 (+1). Ini menuntut operasi pembaruan beberapa baris (*batch update* O(N)).\n" +
                    "- Kelebihan: Sangat mudah dipahami, kueri pengurutan SQL murni `ORDER BY position ASC` berjalan sangat cepat dengan indeks B-Tree standar.\n\n" +
                    "2. Model Modern Fractional Indexing / Lexorank (Midpoint Calculation):\n" +
                    "- Alih-alih bilangan bulat rapat, posisi disimpan sebagai bilangan pecahan mengambang (*floating point*) atau string alfanumerik leksikografis (seperti algoritma Jira Lexorank).\n" +
                    "- Saat kartu disisipkan di antara posisi `10.0` dan `20.0`, posisinya dihitung dari titik tengah: `(10.0 + 20.0) / 2 = 15.0`. Hanya **1 baris** yang perlu di-update di database (kompleksitas O(1) tunggal)!\n" +
                    "- Kelemahan: Memerlukan penanganan presisi floating point (risiko batas pecahan mikroskopis setelah ratusan kali penyisipan di titik yang sama) yang menuntut proses *rebalancing* berkala.\n\n" +
                    "3. Matriks Keputusan Rekayasa Proyek:\n" +
                    "Untuk aplikasi skala tugas perkuliahan dan tim kerja hingga ribuan item per kolom, **Integer Reindexing dengan Stored Procedure PostgreSQL** adalah solusi paling pragmatis, kokoh, dan bebas dari kerumitan floating precision limit.",
              code: `-- supabase/migrations/04_kanban_tasks_schema.sql
-- 1. Pastikan kolom status, position, user_id, dan updated_at tersedia
ALTER TABLE public.tasks
ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
ADD COLUMN IF NOT EXISTS position INT NOT NULL DEFAULT 1,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

-- Normalisasi constraint status Kanban ('todo', 'in_progress', 'done')
DO $$
DECLARE r RECORD;
BEGIN
  FOR r IN (
    SELECT conname FROM pg_constraint
    WHERE conrelid = 'public.tasks'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%status%'
  ) LOOP
    EXECUTE 'ALTER TABLE public.tasks DROP CONSTRAINT IF EXISTS ' || quote_ident(r.conname);
  END LOOP;
END $$;

ALTER TABLE public.tasks
ADD CONSTRAINT tasks_status_check CHECK (status IN ('todo', 'in_progress', 'done'));

-- 2. Buat composite index untuk pengurutan super cepat O(log N)
CREATE INDEX IF NOT EXISTS idx_tasks_user_status_position
ON public.tasks (user_id, status, position ASC);

-- 3. Verifikasi proteksi RLS
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;`,
              language: "sql",
              caption: "Skema tabel tasks dengan kolom status, position, user_id, updated_at, dan composite index."
            },
            {
              label: "Stored Procedure PostgreSQL (RPC) untuk Atomic Batch Reordering via jsonb_to_recordset",
              text: "1. Mengapa Single Loop Update di Browser adalah Anti-Pattern Fatal:\n" +
                    "Mengeksekusi perulangan `for (const item of reordered) await supabase.from('tasks').update(...)` langsung dari browser menimbulkan 3 bahaya besar: memicu puluhan HTTP request terpisah (N+1 query), menghabiskan kuota koneksi serverless Supabase, dan jika koneksi internet terputus di tengah perulangan, urutan data di database akan korup dan berantakan (*inconsistent state*).\n\n" +
                    "2. Prinsip Transaksi Atomik (ACID Transaction):\n" +
                    "Seluruh pembaruan urutan kartu harus dieksekusi dengan prinsip 'semua berhasil atau semua gagal sama sekali' (*all-or-nothing*). Ini diwujudkan dengan membuat Stored Procedure (fungsi database) di PostgreSQL bernama `reorder_kanban_tasks`.\n\n" +
                    "3. Mengurai Array JSON Menggunakan `jsonb_to_recordset`:\n" +
                    "Fungsi PostgreSQL menerima parameter tunggal bertipe `JSONB` yang memuat array objek `[{ id, status, position }]`. Di dalam fungsi, fungsi bawaan `jsonb_to_recordset` mengubah array JSON tersebut menjadi tabel sementara (*virtual recordset*) secara instan dalam memori RAM PostgreSQL, lalu melakukan `UPDATE ... FROM` dalam **1 perintah SQL tunggal** berkecepatan mikrodetik.",
              code: `-- supabase/migrations/04_kanban_reorder_rpc.sql
-- Lepas fungsi versi lama bila signature/return type pernah berbeda (mencegah error 42P13)
DROP FUNCTION IF EXISTS public.reorder_kanban_tasks(JSONB);

CREATE OR REPLACE FUNCTION public.reorder_kanban_tasks(payload JSONB)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  updated_count INTEGER := 0;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Unauthorized: sesi login diperlukan untuk memindahkan kartu';
  END IF;

  -- Lakukan batch update atomik dari array JSON payload
  UPDATE public.tasks AS t
  SET
    status = v.status,
    position = v.position,
    updated_at = NOW()
  FROM jsonb_to_recordset(payload) AS v(id UUID, status TEXT, position INT)
  WHERE t.id = v.id
    AND (
      t.user_id = auth.uid()
      OR t.user_id IS NULL
      OR EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = t.project_id
          AND COALESCE(to_jsonb(p)->>'user_id', to_jsonb(p)->>'profile_id') = auth.uid()::text
      )
    );

  GET DIAGNOSTICS updated_count = ROW_COUNT;
  RETURN updated_count;
END;
$$;

GRANT EXECUTE ON FUNCTION public.reorder_kanban_tasks(JSONB) TO authenticated;`,
              language: "sql",
              caption: "Stored procedure PostgreSQL reorder_kanban_tasks dengan jsonb_to_recordset, proteksi auth.uid(), dan return updated_count."
            },
            {
              label: "Integrasi Next.js 16 Server Actions dengan Supabase RPC, Zod Validation, & revalidatePath",
              text: "1. Arsitektur Pemanggilan `supabase.rpc()` di Sisi Server:\n" +
                    "Server Action `reorderTasksAction` bertindak sebagai gerbang aman (*secure gateway*) yang menghubungkan peramban klien dengan Stored Procedure database. Menggunakan `@supabase/ssr` berbasis `async cookies()`, Server Action menjamin identitas pengguna diautentikasi secara sah sebelum RPC dipanggil.\n\n" +
                    "2. Validasi Skema Payload Ketat Menggunakan Zod:\n" +
                    "Sebelum data dikirim ke PostgreSQL, payload array divalidasi secara ketat: memastikan setiap elemen memiliki format UUID v4 yang valid, status kolom yang diizinkan (`todo`, `in_progress`, `done`), dan nilai posisi bertipe angka non-negatif (`z.number().int().min(0)`).\n\n" +
                    "3. Revalidasi Cache Terkendali (`revalidatePath`):\n" +
                    "Setelah RPC berhasil dieksekusi, Server Action memanggil `revalidatePath('/tasks/kanban')` dan `revalidatePath('/tasks')`. Next.js 16 menandai cache rute tersebut sebagai usang dan menyegarkan data server di latar belakang tanpa mengganggu jalannya animasi drag and drop yang sedang dinikmati pengguna.",
              code: `// src/actions/kanban.ts
'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const ReorderItemSchema = z.object({
  id: z.string().uuid({ message: 'ID Tugas wajib berformat UUID v4 valid' }),
  status: z.enum(['todo', 'in_progress', 'done']),
  position: z.number().int().min(1, { message: 'Posisi wajib bernilai minimal 1' }),
});

const ReorderPayloadSchema = z.array(ReorderItemSchema);

export async function reorderTasksAction(payload: unknown) {
  // 1. Validasi skema runtime Zod
  const parsed = ReorderPayloadSchema.safeParse(payload);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  // 2. Inisialisasi Supabase Server Client berbasis Async Cookies Next.js 16
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, error: 'Sesi autentikasi tidak valid atau telah berakhir' };
  }

  // 3. Eksekusi Stored Procedure Atomik (RPC)
  const { error: rpcError } = await supabase.rpc('reorder_kanban_tasks', {
    payload: parsed.data,
  });

  if (rpcError) {
    console.error('RPC Error reordering tasks:', rpcError);
    return { success: false, error: 'Gagal memperbarui urutan kartu di database' };
  }

  // 4. Revalidasi cache halaman tanpa merusak animasi klien
  revalidatePath('/tasks/kanban');
  revalidatePath('/tasks');
  return { success: true };
}`,
              language: "typescript",
              caption: "Server Action reorderTasksAction dengan validasi Zod array, pemanggilan RPC Supabase, dan revalidasi cache."
            }
          ],
          comparisonTable: {
            headers: ["Parameter Arsitektur", "Integer Sequence Reindexing (Batch RPC)", "Fractional Indexing / Lexorank"],
            rows: [
              ["Kompleksitas Update DB", "O(N) baris dalam satu kolom", "O(1) baris tunggal (hanya kartu yang dipindah)"],
              ["Kueri SQL Pengurutan", "Sangat Cepat (`ORDER BY position ASC`)", "Sangat Cepat (`ORDER BY lexorank ASC`)"],
              ["Kebutuhan Rebalancing", "❌ Tidak Perlu (urutan selalu rapat)", "⚠️ Wajib (saat floating precision mendekati batas CPU)"],
              ["Kompleksitas Kode Klien", "Rendah (cukup arrayMove indeks)", "Tinggi (algoritma string midpoint calculation)"],
              ["Rekomendasi Penggunaan", "Aplikasi tim/proyek hingga ribuan item", "Aplikasi skala raksasa (Jira/Trello dengan jutaan kartu)"]
            ]
          },
          callout: {
            type: "warning",
            title: "Anti-Pattern: Menjalankan Loop Update Individual dari Klien",
            text: "DILARANG KERAS mengeksekusi loop update (misal: for (const task of tasks) await supabase.from('tasks').update(...)) langsung dari browser. Ini memicu N+1 network requests, menghabiskan batas koneksi database, dan tidak memiliki garansi atomisitas jika koneksi terputus di tengah jalan."
          }
        }
      ]
    },
    references: [
      { title: "@dnd-kit Core & Sortable Official Documentation", url: "https://docs.dndkit.com/", source: "DND Kit" },
      { title: "React 19 useOptimistic Hook Reference", url: "https://react.dev/reference/react/useOptimistic", source: "React Official" },
      { title: "PostgreSQL JSON Functions: jsonb_to_recordset", url: "https://www.postgresql.org/docs/current/functions-json.html", source: "PostgreSQL Docs" },
      { title: "Atlassian Jira Lexorank Architecture Guide", url: "https://www.atlassian.com/engineering/lexorank", source: "Atlassian Engineering" }
    ],
    lab: {
      prerequisites: [
        "Repositori Proyek Akhir aktif pasca-UTS Milestone 1 (Modul 1 s.d. 8) dengan Next.js 16 App Router dan Supabase Auth/CRUD",
        "Halaman daftar tugas (/tasks) dan tabel tasks di PostgreSQL Supabase sudah tersedia (migrasi Tahap 1 akan menormalisasi kolom position, updated_at, user_id, dan status 'todo' | 'in_progress' | 'done')",
        "Komponen Shadcn UI (button, badge, card, dialog, skeleton) dan pustaka lucide-react telah terkonfigurasi di proyek",
        "Node.js v20+ dan peramban web modern yang mendukung W3C Pointer Events API & CSS touch-action: none"
      ],
      warningZone: {
        title: "Peringatan Arsitektur: Cegah Distorsi Skala, Jebakan useOptimistic onDragOver, & Silent 0-Row DB Failure",
        desc: "1) WAJIB menggunakan CSS.Translate.toString(transform) BUKAN CSS.Transform.toString(transform) agar kartu tidak melar/gepeng. 2) Jangan memanggil setter useOptimistic secara langsung di dalam onDragOver di luar startTransition karena React 19 akan langsung membatalkannya saat frame berikutnya; gunakan useState untuk live preview onDragOver dan sinkronkan dengan useOptimistic + startTransition + rollback snapshot di onDragEnd. 3) Pastikan skrip SQL 04_kanban_reorder_rpc.sql dijalankan agar kolom updated_at, user_id, constraint status ('todo', 'in_progress', 'done'), dan fungsi RPC mengembalikan jumlah baris ter-update (bukan silent 0 rows)."
      },
      steps: [
        {
          stepNumber: 1,
          badge: "Instalasi Dependensi @dnd-kit",
          instruction: "Pemasangan Paket Inti @dnd-kit dan Utilitas Koordinat di Next.js 16",
          code: "npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities",
          language: "bash",
          explanation: "@dnd-kit/core mengelola DndContext, deteksi tabrakan (collision detection), dan sensor pointer/touch/keyboard. @dnd-kit/sortable menyediakan hook useSortable dan fungsi arrayMove. @dnd-kit/utilities menyediakan helper transformasi CSS (CSS.Translate).",
          actionType: "manual",
          targetPromptStep: 1
        },
        {
          stepNumber: 2,
          badge: "Migrasi Database Supabase (SQL RPC)",
          instruction: "Migrasi Kolom Posisi, Normalisasi Kolom/Status, Indeks Komposit, & Stored Procedure Batch Reorder",
          code: `-- 1. Pastikan seluruh kolom wajib Kanban tersedia di tabel tasks & profiles
ALTER TABLE public.tasks
ADD COLUMN IF NOT EXISTS position INTEGER NOT NULL DEFAULT 0,
ADD COLUMN IF NOT EXISTS description TEXT,
ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'member';

-- 2. Lepas CHECK constraint status lama lebih dulu agar normalisasi UPDATE tidak ditolak
DO $$
DECLARE r RECORD;
BEGIN
  FOR r IN (
    SELECT conname FROM pg_constraint
    WHERE conrelid = 'public.tasks'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%status%'
  ) LOOP
    EXECUTE 'ALTER TABLE public.tasks DROP CONSTRAINT IF EXISTS ' || quote_ident(r.conname);
  END LOOP;
END $$;

-- 3. Normalisasi status warisan Modul 6 ('pending'/'completed') ke status Kanban ('todo'/'done')
UPDATE public.tasks SET status = 'todo' WHERE status = 'pending';
UPDATE public.tasks SET status = 'done' WHERE status = 'completed';

ALTER TABLE public.tasks ALTER COLUMN status SET DEFAULT 'todo';
ALTER TABLE public.tasks
ADD CONSTRAINT tasks_status_check CHECK (status IN ('todo', 'in_progress', 'done'));

-- 4. Buat composite index untuk akselerasi query pemilahan kolom
CREATE INDEX IF NOT EXISTS idx_tasks_user_status_pos
ON public.tasks(user_id, status, position ASC);

-- 5. Stored Procedure RPC untuk Batch Reorder Atomik
-- Wajib DROP FUNCTION lebih dahulu agar pergantian return type (misal VOID -> INTEGER) tidak memicu ERROR 42P13
DROP FUNCTION IF EXISTS public.reorder_kanban_tasks(JSONB);

CREATE OR REPLACE FUNCTION public.reorder_kanban_tasks(payload JSONB)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  updated_count INTEGER := 0;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Unauthorized: silakan login terlebih dahulu sebelum memindahkan kartu';
  END IF;

  UPDATE public.tasks AS t
  SET
    status = (item->>'status')::TEXT,
    position = (item->>'position')::INTEGER,
    updated_at = NOW()
  FROM jsonb_array_elements(payload) AS item
  WHERE t.id = (item->>'id')::UUID
    AND (
      t.user_id = auth.uid()
      OR t.user_id IS NULL
      OR EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = t.project_id
          AND COALESCE(to_jsonb(p)->>'user_id', to_jsonb(p)->>'profile_id') = auth.uid()::text
      )
      OR EXISTS (
        SELECT 1 FROM public.profiles pr
        WHERE pr.id = auth.uid() AND pr.role = 'admin'
      )
    );

  GET DIAGNOSTICS updated_count = ROW_COUNT;
  RETURN updated_count;
END;
$$;

REVOKE ALL ON FUNCTION public.reorder_kanban_tasks(JSONB) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.reorder_kanban_tasks(JSONB) TO authenticated;`,
          language: "sql",
          explanation: "Skrip migrasi defensif ini memastikan kolom updated_at, user_id, dan description tersedia, menormalisasi status warisan ('pending'/'completed') serta CHECK constraint, dan membuat fungsi RPC yang mengembalikan updated_count agar kegagalan 0-row tidak terjadi diam-diam (silent rollback).",
          actionType: "manual",
          targetPromptStep: 1
        },
        {
          stepNumber: 3,
          badge: "Kontrak Validasi & Server Action",
          instruction: "Membuat Skema Zod dan Server Action Batch Reorder (src/actions/kanban.ts)",
          code: `'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const ReorderItemSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(['todo', 'in_progress', 'done']),
  position: z.number().int().min(0),
});

const ReorderPayloadSchema = z.array(ReorderItemSchema).min(1);

export async function reorderTasksAction(rawPayload: unknown) {
  const parseResult = ReorderPayloadSchema.safeParse(rawPayload);
  if (!parseResult.success) {
    return { success: false, error: 'Payload mutasi urutan tidak valid' };
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      success: false,
      error: 'Sesi login tidak ditemukan atau telah berakhir. Silakan login ulang di /login.',
    };
  }

  const { data: updatedCount, error } = await supabase.rpc('reorder_kanban_tasks', {
    payload: parseResult.data,
  });

  if (error) {
    console.error('Gagal sinkronisasi urutan Kanban:', error.message);
    return { success: false, error: error.message };
  }

  if (typeof updatedCount === 'number' && updatedCount === 0) {
    return {
      success: false,
      error:
        'Database tidak memperbarui baris apa pun (0 rows updated). Pastikan migrasi 04_kanban_reorder_rpc.sql terbaru sudah dijalankan.',
    };
  }

  revalidatePath('/tasks/kanban');
  revalidatePath('/tasks');
  return { success: true };
}`,
          language: "typescript",
          explanation: "Server Action memverifikasi autentikasi pengguna via getUser(), memvalidasi payload lewat Zod, memanggil RPC Supabase, dan menolak secara eksplisit jika updatedCount === 0 sehingga UI langsung menampilkan pesan kesalahan yang jelas.",
          actionType: "manual",
          targetPromptStep: 3
        },
        {
          stepNumber: 4,
          badge: "Primitif Sortable Item",
          instruction: "Merakit Primitif Kartu Kanban dengan CSS.Translate (src/components/kanban/kanban-card.tsx)",
          code: `'use client';

import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import { KanbanTask } from '@/types/kanban';

export function KanbanCardPreview({
  task,
  isDragging = false,
  isOverlay = false,
  dragHandleProps,
}: {
  task: KanbanTask;
  isDragging?: boolean;
  isOverlay?: boolean;
  dragHandleProps?: React.HTMLAttributes<HTMLButtonElement>;
}) {
  return (
    <div
      className={\`p-3.5 rounded-xl border bg-card text-card-foreground shadow-xs transition-shadow flex items-start gap-2.5 \${
        isOverlay
          ? 'shadow-2xl ring-2 ring-indigo-500/40'
          : isDragging
          ? 'opacity-30 border-dashed border-indigo-400'
          : 'hover:shadow-md'
      }\`}
    >
      <button
        {...dragHandleProps}
        type="button"
        className="text-muted-foreground hover:text-foreground cursor-grab active:cursor-grabbing p-1 rounded-md touch-none"
        aria-label="Pindahkan tugas"
      >
        <GripVertical className="w-4 h-4" />
      </button>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold truncate">{task.title}</h4>
        {task.description && (
          <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{task.description}</p>
        )}
      </div>
    </div>
  );
}

export function KanbanCard({ task }: { task: KanbanTask }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, data: { task } });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <KanbanCardPreview
        task={task}
        isDragging={isDragging}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
    </div>
  );
}`,
          language: "tsx",
          explanation: "useSortable menyinkronkan node DOM dengan sistem koordinat dnd-kit. Penggunaan CSS.Translate.toString menjamin pergeseran kartu bebas dari distorsi skala, dan tombol drag handle diisolasi dengan touch-none.",
          actionType: "manual",
          targetPromptStep: 4
        },
        {
          stepNumber: 5,
          badge: "Kontainer Kolom Droppable",
          instruction: "Merakit Kolom Kanban dengan SortableContext (src/components/kanban/kanban-column.tsx)",
          code: `'use client';

import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { KanbanColumn as ColumnType, KanbanTask } from '@/types/kanban';
import { KanbanCard } from './kanban-card';
import { Badge } from '@/components/ui/badge';

export function KanbanColumn({
  column,
  tasks,
}: {
  column: ColumnType;
  tasks: KanbanTask[];
}) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div
      ref={setNodeRef}
      className={\`flex flex-col w-full min-h-[500px] rounded-2xl border p-4 bg-muted/30 transition-colors \${
        isOver ? 'ring-2 ring-indigo-500/50 bg-indigo-50/20 dark:bg-indigo-950/20' : ''
      }\`}
    >
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
          <h3 className="font-bold text-sm text-foreground">{column.title}</h3>
        </div>
        <Badge variant="secondary" className="text-xs font-mono">
          {tasks.length}
        </Badge>
      </div>

      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-2.5 flex-1">
          {tasks.map((task) => (
            <KanbanCard key={task.id} task={task} />
          ))}
          {tasks.length === 0 && (
            <div className="flex-1 flex items-center justify-center border-2 border-dashed border-border/60 rounded-xl p-4 text-xs text-muted-foreground">
              Tarik kartu ke sini
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  );
}`,
          language: "tsx",
          explanation: "SortableContext membungkus array ID kartu dengan strategi verticalListSortingStrategy. Hook useDroppable memungkinkan kolom kosong menerima kartu dari kolom lain.",
          actionType: "manual",
          targetPromptStep: 4
        },
        {
          stepNumber: 6,
          badge: "Orkestrator Board & Optimistic UI",
          instruction: "Merakit Orkestrator Papan Kanban Utama dengan Rollback Snapshot & DragOverlay (src/components/kanban/kanban-board.tsx)",
          code: `'use client';

import React, { useState, useEffect, useRef, useOptimistic, useTransition } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  KeyboardSensor,
  MeasuringStrategy,
  useSensor,
  useSensors,
  closestCorners,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
} from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { createPortal } from 'react-dom';
import { KanbanTask, KanbanColumn as ColumnType, KanbanStatus } from '@/types/kanban';
import { KanbanColumn } from './kanban-column';
import { KanbanCardPreview } from './kanban-card';
import { reorderTasksAction } from '@/actions/kanban';

function reindexTasksByColumn(list: KanbanTask[]): KanbanTask[] {
  const counters: Record<KanbanStatus, number> = {
    todo: 0,
    in_progress: 0,
    done: 0,
  };
  return list.map((task) => {
    const pos = counters[task.status] ?? 0;
    counters[task.status] = pos + 1;
    return { ...task, position: pos };
  });
}

export function KanbanBoard({
  initialTasks,
  columns,
}: {
  initialTasks: KanbanTask[];
  columns: ColumnType[];
}) {
  const [tasks, setTasks] = useState<KanbanTask[]>(initialTasks);
  const [optimisticTasks, setOptimisticTasks] = useOptimistic(
    tasks,
    (_state, update: KanbanTask[]) => update
  );
  const [, startTransition] = useTransition();
  const [activeTask, setActiveTask] = useState<KanbanTask | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  const tasksRef = useRef<KanbanTask[]>(initialTasks);
  const snapshotRef = useRef<KanbanTask[]>(initialTasks);
  const isDraggingRef = useRef<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isDraggingRef.current) {
      tasksRef.current = initialTasks;
      setTasks(initialTasks);
    }
  }, [initialTasks]);

  const commitLocalTasks = (next: KanbanTask[]) => {
    tasksRef.current = next;
    setTasks(next);
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event: DragStartEvent) => {
    isDraggingRef.current = true;
    const currentList = tasksRef.current;
    snapshotRef.current = currentList;
    setSyncError(null);
    const task = currentList.find((t) => t.id === String(event.active.id));
    if (task) setActiveTask(task);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);
    if (activeId === overId) return;

    const currentList = tasksRef.current;
    const currentActive = currentList.find((t) => t.id === activeId);
    if (!currentActive) return;

    const targetColumn = columns.find((c) => c.id === overId);
    const overTask = currentList.find((t) => t.id === overId);
    const newStatus = targetColumn ? targetColumn.id : overTask?.status;

    if (!newStatus) return;

    if (currentActive.status !== newStatus) {
      let updated = currentList.map((t) =>
        t.id === activeId ? { ...t, status: newStatus } : t
      );
      if (overTask) {
        const oldIdx = updated.findIndex((t) => t.id === activeId);
        const newIdx = updated.findIndex((t) => t.id === overId);
        if (oldIdx !== -1 && newIdx !== -1 && oldIdx !== newIdx) {
          updated = arrayMove(updated, oldIdx, newIdx);
        }
      }
      commitLocalTasks(reindexTasksByColumn(updated));
    }
  };

  const handleDragCancel = () => {
    isDraggingRef.current = false;
    setActiveTask(null);
    commitLocalTasks(snapshotRef.current);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    isDraggingRef.current = false;
    setActiveTask(null);
    const { active, over } = event;
    if (!over) {
      commitLocalTasks(snapshotRef.current);
      return;
    }

    const activeId = String(active.id);
    const overId = String(over.id);
    const currentList = tasksRef.current;
    const activeItem = currentList.find((t) => t.id === activeId);
    if (!activeItem) return;

    // Pastikan status kolom tujuan selalu terdeteksi pada onDragEnd (baik di atas kolom kosong maupun kartu)
    const overColumn = columns.find((c) => c.id === overId);
    const overTask = currentList.find((t) => t.id === overId);
    const targetStatus: KanbanStatus = overColumn
      ? overColumn.id
      : overTask
      ? overTask.status
      : activeItem.status;

    let nextTasks = currentList.map((t) =>
      t.id === activeId ? { ...t, status: targetStatus } : t
    );

    if (activeId !== overId && overTask) {
      const oldIndex = nextTasks.findIndex((t) => t.id === activeId);
      const newIndex = nextTasks.findIndex((t) => t.id === overId);
      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        nextTasks = arrayMove(nextTasks, oldIndex, newIndex);
      }
    }

    const finalized = reindexTasksByColumn(nextTasks);

    const hasChanged = finalized.some((t) => {
      const orig = snapshotRef.current.find((s) => s.id === t.id);
      return !orig || orig.status !== t.status || orig.position !== t.position;
    });
    if (!hasChanged) return;

    commitLocalTasks(finalized);
    startTransition(async () => {
      setOptimisticTasks(finalized);
      const result = await reorderTasksAction(
        finalized.map((t) => ({ id: t.id, status: t.status, position: t.position }))
      );
      if (!result.success) {
        commitLocalTasks(snapshotRef.current);
        setSyncError(result.error || 'Gagal memperbarui urutan kartu di database.');
      }
    });
  };

  return (
    <div className="space-y-4">
      {syncError && (
        <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          <strong>Sinkronisasi Gagal (Rollback):</strong> {syncError}
        </div>
      )}

      <DndContext
        id="kanban-dnd-context"
        sensors={sensors}
        collisionDetection={closestCorners}
        measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragCancel={handleDragCancel}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map((col) => (
            <KanbanColumn
              key={col.id}
              column={col}
              tasks={optimisticTasks
                .filter((t) => t.status === col.id)
                .sort((a, b) => a.position - b.position)}
            />
          ))}
        </div>

        {mounted &&
          createPortal(
            <DragOverlay>
              {activeTask ? (
                <div className="rotate-2 scale-105">
                  <KanbanCardPreview task={activeTask} isOverlay />
                </div>
              ) : null}
            </DragOverlay>,
            document.body
          )}
      </DndContext>
    </div>
  );
}`,
          language: "tsx",
          explanation: "Mengorkestrasi siklus penuh React 19 + @dnd-kit: useState menyimpan preview live onDragOver agar tidak dibatalkan React 19 sebelum drop, onDragEnd selalu memetakan targetStatus baik di atas kolom kosong maupun kartu, dan startTransition + useOptimistic melakukan rollback otomatis dengan pesan error jika database gagal.",
          actionType: "manual",
          targetPromptStep: 5
        },
        {
          stepNumber: 7,
          badge: "Integrasi Halaman & Tautan Navigasi",
          instruction: "Memasang <KanbanBoard /> di Halaman /tasks/kanban & Menambah Link Navigasi di /tasks serta /",
          code: `// 1. Halaman Server RSC: src/app/(dashboard)/tasks/kanban/page.tsx (atau src/app/tasks/kanban/page.tsx)
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import { KanbanBoard } from '@/components/kanban/kanban-board';
import { KANBAN_COLUMNS, KanbanStatus, KanbanTask } from '@/types/kanban';

export const dynamic = 'force-dynamic';

export default async function TasksKanbanPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login?next=/tasks/kanban');

  const { data: rawTasks } = await supabase
    .from('tasks')
    .select('*')
    .order('position', { ascending: true })
    .order('created_at', { ascending: true });

  const tasks: KanbanTask[] = (rawTasks ?? []).map((t) => ({
    ...t,
    status: (t.status === 'pending' ? 'todo' : t.status === 'completed' ? 'done' : t.status) as KanbanStatus,
    position: t.position ?? 0,
  }));

  return (
    <div className="container mx-auto py-8 px-4 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Papan Kanban Tugas</h1>
          <p className="text-sm text-muted-foreground">Seret dan lepas kartu antar kolom status secara real-time.</p>
        </div>
        <Link href="/tasks" className="px-4 py-2 rounded-lg border text-sm font-medium hover:bg-muted">
          ← Kembali ke List View
        </Link>
      </div>
      <KanbanBoard initialTasks={tasks} columns={KANBAN_COLUMNS} />
    </div>
  );
}

// 2. Di halaman dashboard daftar tugas eksisting (src/app/(dashboard)/tasks/page.tsx atau src/app/tasks/page.tsx):
// Tambahkan tombol navigasi langsung ke papan Kanban:
// <Link href="/tasks/kanban" className="...">🗂️ Buka Papan Kanban ➔</Link>`,
          language: "tsx",
          explanation: "Menghubungkan <KanbanBoard /> ke rute Server Component /tasks/kanban yang sejajar dengan folder tasks eksisting, menormalisasi status warisan, dan menyematkan tautan navigasi dua arah antara /tasks dan /tasks/kanban.",
          actionType: "manual",
          targetPromptStep: 6
        }
      ],
      aiPromptTemplate: {
        role: "Senior Frontend UI/UX Engineer & Next.js 16 / @dnd-kit Specialist",
        prompt: `Bertindaklah sebagai Senior Frontend UI/UX Engineer & Next.js 16 Specialist. Kita sedang mengimplementasikan papan interaktif Drag and Drop Kanban Board pada aplikasi "The Serverless Odyssey" pasca-UTS Milestone 1 menggunakan pustaka @dnd-kit, React 19 useOptimistic, dan Supabase PostgreSQL RPC.

PERIKSA & INSTALL DEPENDENCY TERLEBIH DAHULU:
Periksa apakah paket '@dnd-kit/core', '@dnd-kit/sortable', dan '@dnd-kit/utilities' sudah terinstal di package.json. Jika belum, jalankan perintah terminal:
'npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities'

PERINGATAN KRUSIAL: DETEKSI STRUKTUR PROYEK & INTEGRASI END-TO-END LANGSUNG (DILARANG MEMINTA KONFIRMASI):
1. DETEKSI RUTE EKSISTING TERLEBIH DAHULU: Periksa struktur folder proyek Anda apakah halaman tugas utama berada di 'src/app/(dashboard)/tasks/page.tsx' atau 'src/app/tasks/page.tsx', serta cek berkas layout/navbar yang ada (misal 'src/app/(dashboard)/layout.tsx' atau komponen Navbar).
2. DILARANG keras hanya membuat berkas komponen di folder 'src/components/kanban/' lalu berhenti! Anda WAJIB LANGSUNG:
   - Memasang komponen <KanbanBoard /> ke rute server 'kanban/page.tsx' di dalam folder 'tasks' yang sejajar dengan 'tasks/page.tsx' eksisting (sehingga URL publiknya adalah '/tasks/kanban' dan mewarisi layout/navbar yang sama).
   - MENGEDIT halaman daftar tugas eksisting ('tasks/page.tsx') untuk menambahkan tombol/link navigasi yang mencolok menuju '/tasks/kanban' (misal: <Link href="/tasks/kanban">🗂️ Buka Papan Kanban ➔</Link>).
   - MENGEDIT Navbar / Dashboard Layout (jika ada) untuk menambahkan menu link 'Kanban Board' (/tasks/kanban).
   - MEMPERBARUI Landing Page root 'src/app/page.tsx' dengan tombol Hero CTA langsung menuju '/tasks/kanban' dan '/tasks'.
Eksekusi seluruh pembuatan dan penyambungan berkas secara mandiri (autonomous) TANPA MEMINTA KONFIRMASI agar mahasiswa dapat langsung membuka '/tasks' maupun '/tasks/kanban' dan menguji drag-and-drop seketika!

BATASAN ARSITEKTURAL & TEKNIS (NEXT.JS 16 & REACT 19):
1. Next.js 16 App Router: Dilarang keras menambahkan 'use client' di file src/app/page.tsx atau kanban/page.tsx. Pertahankan Server Components untuk fetching data langsung ke Supabase dan verifikasi sesi user via 'await supabase.auth.getUser()'.
2. Pushing 'use client' to the Leaves: Seluruh komponen interaktif @dnd-kit (DndContext, useSortable, useDroppable, DragOverlay) wajib berada di Client Component daun (src/components/kanban/*).
3. Transformasi CSS Anti-Distorsi: WAJIB menggunakan 'CSS.Translate.toString(transform)' BUKAN 'CSS.Transform.toString(transform)' untuk mencegah distorsi ukuran/font kartu saat di-drag.
4. Sensor Interaksi Aman & Hydration Safe: Konfigurasikan PointerSensor dengan 'activationConstraint: { distance: 8 }', TouchSensor dengan '{ delay: 250, tolerance: 5 }', serta beri prop 'id="kanban-dnd-context"' pada <DndContext> untuk mencegah hydration mismatch Next.js 16.
5. State Multi-Kolom React 19 Tanpa Silent Rollback & Anti-Bug Drag ke-2:
   - JANGAN memanggil setter useOptimistic secara langsung di onDragOver di luar startTransition (React 19 akan langsung membatalkannya sebelum drop!).
   - Gunakan 'useState<KanbanTask[]>(initialTasks)' + 'tasksRef = useRef(initialTasks)' + 'isDraggingRef = useRef(false)'. Pada 'useEffect(() => { if (!isDraggingRef.current) { tasksRef.current = initialTasks; setTasks(initialTasks); } }, [initialTasks])' agar pembaruan RSC tidak menimpa state saat sedang drag.
   - Simpan snapshot state sebelum drag di 'useRef' pada onDragStart ('snapshotRef.current = tasksRef.current').
   - Pasang 'measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}' (import MeasuringStrategy dari '@dnd-kit/core') dan 'onDragCancel' pada <DndContext> agar koordinat kolom selalu terukur ulang pada drag ke-2, ke-3, dst.
   - onDragOver: Baca 'tasksRef.current', pindah kartu hanya saat 'currentActive.status !== newStatus', hitung ulang 'position' per kolom (0, 1, 2...) memakai helper 'reindexTasksByColumn', lalu perbarui lewat 'commitLocalTasks' ('tasksRef.current = next; setTasks(next);') agar render '.sort(a.position - b.position)' tidak bentrok!
   - onDragEnd: Set 'isDraggingRef.current = false', bersihkan activeTask. Baca 'tasksRef.current', tentukan 'targetStatus' secara eksplisit dari 'over.id' (baik di atas kolom kosong maupun kartu lain), jalankan arrayMove jika jatuh di atas kartu, panggil 'reindexTasksByColumn', cek perubahan terhadap snapshotRef.current, panggil 'commitLocalTasks(finalized)', lalu jalankan 'startTransition(async () => { setOptimisticTasks(finalized); const res = await reorderTasksAction(...); if (!res.success) { commitLocalTasks(snapshotRef.current); setSyncError(res.error); } })'.
   - Tampilkan banner alert error yang jelas jika 'syncError' muncul.
6. DragOverlay Portal Aman (Bebas Duplikasi useSortable): Ekspor komponen presentasional murni 'KanbanCardPreview' (TANPA memanggil useSortable) di kanban-card.tsx dan render '<KanbanCardPreview task={activeTask} isOverlay />' di dalam React Portal ('createPortal(..., document.body)') dengan guard state 'mounted'. DILARANG merender '<KanbanCard />' (yang memanggil useSortable) di dalam <DragOverlay> karena registrasi ID ganda membuat node droppable kartu ter-unregister setelah drag ke-1!
7. Persistensi Atomik Database & Skema Konsisten: Skrip SQL '04_kanban_reorder_rpc.sql' wajib menjamin kolom 'position', 'description', 'user_id', dan 'updated_at' ada di tabel 'tasks', melepas CHECK constraint status lama LEBIH DULU sebelum menormalisasi status ('pending'->'todo', 'completed'->'done') beserta CHECK constraint ('todo', 'in_progress', 'done') & DEFAULT 'todo', WAJIB menyertakan 'DROP FUNCTION IF EXISTS public.reorder_kanban_tasks(JSONB);' sebelum CREATE OR REPLACE FUNCTION (mencegah ERROR 42P13 saat ganti return type), dan mengembalikan INTEGER (ROW_COUNT) agar kegagalan 0-row langsung terdeteksi!
8. Gunakan token semantik Tailwind CSS (bg-card, border-border, text-card-foreground) yang mendukung Dark Mode dan Light Mode.

TARGET STRUKTUR BERKAS YANG DIBANGUN & DIINTEGRASIKAN:
1. BERKAS 1: supabase/migrations/04_kanban_reorder_rpc.sql
   - Tambahkan kolom 'position INTEGER NOT NULL DEFAULT 0', 'description TEXT', 'user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE', dan 'updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()' ke 'public.tasks', serta 'role TEXT NOT NULL DEFAULT '\''member'\''' ke 'public.profiles'.
   - Lepas semua CHECK constraint kolom status yang sudah ada LEBIH DULU (blok DO ... pg_constraint LOOP DROP CONSTRAINT), baru jalankan UPDATE normalisasi ('pending' -> 'todo', 'completed' -> 'done'), set DEFAULT 'todo', dan pasang CHECK constraint status ('todo', 'in_progress', 'done').
   - Buat indeks komposit 'idx_tasks_user_status_pos (user_id, status, position ASC)'.
   - WAJIB tulis 'DROP FUNCTION IF EXISTS public.reorder_kanban_tasks(JSONB);' terlebih dahulu (mencegah error 42P13 jika fungsi lama bertipe void sudah ada), lalu buat 'CREATE OR REPLACE FUNCTION public.reorder_kanban_tasks(payload JSONB) RETURNS INTEGER' dengan 'SECURITY DEFINER SET search_path = public', verifikasi 'auth.uid() IS NOT NULL', update status/position/updated_at via 'jsonb_array_elements(payload)' untuk baris milik user ('t.user_id = auth.uid() OR t.user_id IS NULL OR pemilik project memakai COALESCE(to_jsonb(p)->>'\''user_id'\'', to_jsonb(p)->>'\''profile_id'\'') = auth.uid()::text OR admin'), kembalikan ROW_COUNT via GET DIAGNOSTICS, dan berikan GRANT EXECUTE TO authenticated.
2. BERKAS 2: src/types/kanban.ts
   - Ekspor: KanbanStatus ('todo' | 'in_progress' | 'done'), KanbanTask, KanbanColumn, dan KANBAN_COLUMNS ([{ id: 'todo', title: 'Belum Dikerjakan' }, { id: 'in_progress', title: 'Sedang Dikerjakan' }, { id: 'done', title: 'Selesai' }]).
3. BERKAS 3: src/lib/schemas/kanban.ts
   - Skema Zod: ReorderItemSchema (id uuid, status enum ['todo', 'in_progress', 'done'], position int >= 0) dan ReorderPayloadSchema (array min 1).
4. BERKAS 4: src/actions/kanban.ts
   - Server Action ('use server'): 'reorderTasksAction(rawPayload)' memvalidasi Zod, memeriksa sesi 'await supabase.auth.getUser()', memanggil 'supabase.rpc("reorder_kanban_tasks", { payload })', menolak jika 'error' atau 'updatedCount === 0', dan memanggil 'revalidatePath("/tasks/kanban")' serta 'revalidatePath("/tasks")'.
5. BERKAS 5: src/components/kanban/kanban-card.tsx
   - Client Component ('use client'): Ekspor 'KanbanCardPreview' (tampilan presentasional murni TANPA useSortable, menerima isDragging, isOverlay, dragHandleProps) dan 'KanbanCard' (memanggil 'useSortable', 'CSS.Translate.toString', lalu me-render '<KanbanCardPreview />' dengan tombol drag handle GripVertical berkelas 'touch-none').
6. BERKAS 6: src/components/kanban/kanban-column.tsx
   - Client Component ('use client'): Kolom droppable dengan 'useDroppable({ id: column.id })', SortableContext 'verticalListSortingStrategy', badge jumlah kartu, dan dropzone kosong.
7. BERKAS 7: src/components/kanban/kanban-board.tsx
   - Client Component ('use client'): Orkestrator papan Kanban lengkap dengan 'id="kanban-dnd-context"', 'measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}', sensor Pointer/Touch/Keyboard, collisionDetection={closestCorners}, 'tasksRef' + 'isDraggingRef' + 'reindexTasksByColumn', React 19 useState + useOptimistic + startTransition + snapshot rollback + alert error, onDragCancel, dan DragOverlay merender '<KanbanCardPreview task={activeTask} isOverlay />' di dalam mounted portal.
8. BERKAS 8: .../tasks/kanban/page.tsx (SESUAI STRUKTUR FOLDER TASKS EKSISTING - INTEGRASI WAJIB!)
   - Server Component (RSC, export const dynamic = 'force-dynamic'): Cek sesi user (redirect ke '/login?next=/tasks/kanban' jika belum login), fetch tabel 'tasks' (order by 'position ASC' lalu 'created_at ASC'), normalisasi status fallback ('pending'->'todo', 'completed'->'done'), tampilkan header dengan tombol kembali ke '/tasks', dan render '<KanbanBoard initialTasks={tasks} columns={KANBAN_COLUMNS} />'.
9. BERKAS 9: .../tasks/page.tsx & Layout/Navbar Eksisting (TAUTAN NAVIGASI WAJIB!)
   - Buka 'tasks/page.tsx' yang sudah ada dan tambahkan tombol navigasi mencolok '<Link href="/tasks/kanban">🗂️ Papan Kanban ➔</Link>' di header dashboard agar user bisa berpindah dari List View ke Kanban View dalam 1 klik! Tambahkan juga link '/tasks/kanban' di Navbar/Layout dashboard jika tersedia.
10. BERKAS 10: src/app/page.tsx (ROOT NAVIGATION RULE)
   - Perbarui Landing Page root '/' dengan Hero CTA yang menautkan pengunjung langsung ke '/tasks/kanban' ('Buka Kanban Board Tugas ➔') dan '/tasks'.`,
        tip: "Selalu jalankan migrasi SQL 04_kanban_reorder_rpc.sql di Supabase SQL Editor setelah dibuat, pastikan pengguna sudah login saat menguji /tasks/kanban, dan gunakan state lokal + snapshotRef untuk mendampingi useOptimistic agar pemindahan antar kolom tidak mengalami silent rollback di React 19.",
        outcome: {
          hasUiImpact: true,
          summary: "Merakit sekaligus keseluruhan sistem Papan Kanban Drag & Drop dari migrasi SQL RPC, tipe & skema Zod, Server Action, komponen @dnd-kit, hingga halaman /tasks/kanban serta tautan navigasi dari /tasks, Navbar, dan Landing Page /.",
          deliverables: [
            {
              item: "supabase/migrations/04_kanban_reorder_rpc.sql",
              description: "Migrasi kolom position, updated_at, user_id, normalisasi status, serta Stored Procedure reorder_kanban_tasks (RETURNS INTEGER)."
            },
            {
              item: "src/types/kanban.ts & src/lib/schemas/kanban.ts",
              description: "Tipe KanbanTask, KANBAN_COLUMNS (todo, in_progress, done), dan skema validasi Zod ReorderPayloadSchema."
            },
            {
              item: "src/actions/kanban.ts",
              description: "Server Action reorderTasksAction dengan pengecekan sesi user, eksekusi RPC, deteksi 0-row update, dan revalidatePath."
            },
            {
              item: "src/components/kanban/* (card, column, board)",
              description: "Komponen client @dnd-kit dengan sensor Pointer/Touch/Keyboard, useOptimistic + snapshot rollback, dan DragOverlay portal."
            },
            {
              item: ".../tasks/kanban/page.tsx, .../tasks/page.tsx & src/app/page.tsx",
              description: "Halaman Server Component /tasks/kanban beserta tautan navigasi dari /tasks, Navbar/Layout, dan Hero CTA Landing Page '/'."
            }
          ],
          whereToSee: "Buka http://localhost:3000/ (Hero CTA), http://localhost:3000/tasks (tombol '🗂️ Papan Kanban ➔'), dan halaman utama papan di http://localhost:3000/tasks/kanban (setelah login dan menjalankan migrasi SQL di Supabase SQL Editor).",
          uiDescription: "Menampilkan papan Kanban 3 kolom ('Belum Dikerjakan', 'Sedang Dikerjakan', 'Selesai') beserta badge metrik per kolom. Seret kartu lewat pegangan GripVertical: kartu melayang mulus di DragOverlay, langsung berpindah kolom (0ms), dan tetap bertahan saat halaman di-refresh."
        },
        steppedPrompts: [
          {
            stepNumber: 1,
            title: "Tahap 1: Instalasi Pustaka @dnd-kit & Migrasi SQL Stored Procedure Supabase",
            badge: "Tahap 1: CLI & Database RPC",
            description: "Memasang paket @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities serta mengeksekusi migrasi SQL untuk kolom position, updated_at, user_id, normalisasi status, dan stored procedure reorder_kanban_tasks.",
            targetFiles: ["supabase/migrations/04_kanban_reorder_rpc.sql"],
            manualAction: {
              required: true,
              title: "Eksekusi DDL di Supabase SQL Editor",
              location: "Supabase Dashboard ➔ SQL Editor",
              description: "Buka dashboard Supabase ➔ SQL Editor ➔ Jalankan skrip DDL migrasi dari supabase/migrations/04_kanban_reorder_rpc.sql. Skrip ini memastikan kolom position, updated_at, user_id tersedia, menyelaraskan CHECK constraint status ('todo', 'in_progress', 'done'), dan membuat fungsi RPC atomik yang mengembalikan jumlah baris ter-update.",
              simulatorKey: "supabase-sql-editor",
              note: "⚠️ Wajib dijalankan di Supabase SQL Editor meskipun Anda sudah pernah membuat tabel tasks di Modul 4/6, agar kolom updated_at, user_id, constraint status Kanban, dan fungsi RPC 100% sinkron dan tidak memicu rollback saat drag-and-drop.",
              codeSnippet: {
                code: `-- 1. Pastikan seluruh kolom wajib Kanban tersedia di tabel tasks & profiles
ALTER TABLE public.tasks
ADD COLUMN IF NOT EXISTS position INTEGER NOT NULL DEFAULT 0,
ADD COLUMN IF NOT EXISTS description TEXT,
ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'member';

-- 2. Lepas CHECK constraint status lama lebih dulu agar normalisasi UPDATE tidak ditolak
DO $$
DECLARE r RECORD;
BEGIN
  FOR r IN (
    SELECT conname FROM pg_constraint
    WHERE conrelid = 'public.tasks'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%status%'
  ) LOOP
    EXECUTE 'ALTER TABLE public.tasks DROP CONSTRAINT IF EXISTS ' || quote_ident(r.conname);
  END LOOP;
END $$;

-- 3. Normalisasi status warisan Modul 6 ('pending'/'completed') ke status Kanban ('todo'/'done')
UPDATE public.tasks SET status = 'todo' WHERE status = 'pending';
UPDATE public.tasks SET status = 'done' WHERE status = 'completed';

ALTER TABLE public.tasks ALTER COLUMN status SET DEFAULT 'todo';
ALTER TABLE public.tasks
ADD CONSTRAINT tasks_status_check CHECK (status IN ('todo', 'in_progress', 'done'));

-- 4. Buat composite index untuk akselerasi query pemilahan kolom
CREATE INDEX IF NOT EXISTS idx_tasks_user_status_pos
ON public.tasks(user_id, status, position ASC);

-- 5. Stored Procedure RPC untuk Batch Reorder Atomik
-- Wajib DROP FUNCTION lebih dahulu agar pergantian return type (misal VOID -> INTEGER) tidak memicu ERROR 42P13
DROP FUNCTION IF EXISTS public.reorder_kanban_tasks(JSONB);

CREATE OR REPLACE FUNCTION public.reorder_kanban_tasks(payload JSONB)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  updated_count INTEGER := 0;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Unauthorized: silakan login terlebih dahulu sebelum memindahkan kartu';
  END IF;

  UPDATE public.tasks AS t
  SET
    status = (item->>'status')::TEXT,
    position = (item->>'position')::INTEGER,
    updated_at = NOW()
  FROM jsonb_array_elements(payload) AS item
  WHERE t.id = (item->>'id')::UUID
    AND (
      t.user_id = auth.uid()
      OR t.user_id IS NULL
      OR EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = t.project_id
          AND COALESCE(to_jsonb(p)->>'user_id', to_jsonb(p)->>'profile_id') = auth.uid()::text
      )
      OR EXISTS (
        SELECT 1 FROM public.profiles pr
        WHERE pr.id = auth.uid() AND pr.role = 'admin'
      )
    );

  GET DIAGNOSTICS updated_count = ROW_COUNT;
  RETURN updated_count;
END;
$$;

REVOKE ALL ON FUNCTION public.reorder_kanban_tasks(JSONB) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.reorder_kanban_tasks(JSONB) TO authenticated;`,
                language: "sql"
              }
            },
            prompt: `Bertindaklah sebagai Database Engineer & Next.js Full-Stack Specialist.
Tugas Anda adalah menyiapkan fondasi dependensi dan migrasi database PostgreSQL untuk papan Kanban:

1. PERIKSA & INSTAL DEPENDENSI:
   Periksa package.json. Jika belum ada, jalankan terminal CLI:
   npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities

2. BUAT BERKAS MIGRASI DATABASE: 'supabase/migrations/04_kanban_reorder_rpc.sql'
   Tulis skrip SQL lengkap yang memuat:
   - ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS position INTEGER NOT NULL DEFAULT 0, ADD COLUMN IF NOT EXISTS description TEXT, ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE, ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
   - ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'member';
   - Lepas semua CHECK constraint kolom status yang sudah ada LEBIH DULU (blok DO ... pg_constraint LOOP DROP CONSTRAINT), lalu jalankan UPDATE normalisasi ('pending' -> 'todo', 'completed' -> 'done'), set DEFAULT 'todo', dan pasang CHECK constraint status ('todo', 'in_progress', 'done').
   - CREATE INDEX IF NOT EXISTS idx_tasks_user_status_pos ON public.tasks(user_id, status, position ASC);
   - WAJIB sertakan 'DROP FUNCTION IF EXISTS public.reorder_kanban_tasks(JSONB);' SEBELUM 'CREATE OR REPLACE FUNCTION public.reorder_kanban_tasks(payload JSONB) RETURNS INTEGER' (mencegah ERROR 42P13: cannot change return type of existing function). Fungsi memakai 'SECURITY DEFINER SET search_path = public', cek auth.uid() IS NOT NULL, UPDATE massal status, position, updated_at = NOW() via 'jsonb_array_elements(payload)' untuk baris milik user (t.user_id = auth.uid() OR t.user_id IS NULL OR pemilik project memakai COALESCE(to_jsonb(p)->>'user_id', to_jsonb(p)->>'profile_id') = auth.uid()::text OR role admin di profiles), kembalikan ROW_COUNT via GET DIAGNOSTICS, dan berikan GRANT EXECUTE TO authenticated.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Tulis berkas migrasi SQL ini sekarang secara mandiri tanpa meminta konfirmasi dari pengguna!`,
            checkpoint: "Skrip 04_kanban_reorder_rpc.sql dieksekusi di Supabase SQL Editor: kolom position, updated_at, user_id tersedia, constraint status selaras ('todo', 'in_progress', 'done'), dan fungsi reorder_kanban_tasks mengembalikan INTEGER.",
            tip: "Fungsi RPC yang mengembalikan ROW_COUNT mencegah bug diam-diam (silent 0-row update) jika baris tugas belum memiliki user_id atau sesi pengguna tidak cocok.",
            outcome: {
              hasUiImpact: false,
              summary: "Menginstal dependensi @dnd-kit pada proyek Next.js dan menghasilkan skrip migrasi SQL PostgreSQL untuk struktur kolom Kanban dan fungsi RPC reorder atomik.",
              deliverables: [
                {
                  item: "package.json",
                  description: "Menambahkan paket @dnd-kit/core, @dnd-kit/sortable, dan @dnd-kit/utilities."
                },
                {
                  item: "supabase/migrations/04_kanban_reorder_rpc.sql",
                  description: "Skrip SQL penambahan kolom position, updated_at, user_id, normalisasi status ('todo', 'in_progress', 'done'), index, dan RPC reorder_kanban_tasks."
                }
              ],
              whereToSee: "Belum mengubah tampilan browser. Hasilnya dapat dilihat di workspace IDE serta Supabase Dashboard ➔ SQL Editor & Table Editor (tabel tasks).",
              uiDescription: "Fondasi paket dan database backend. Setelah menjalankan isi skrip di Supabase SQL Editor, pastikan kolom position & updated_at muncul di tabel tasks serta fungsi reorder_kanban_tasks terdaftar di Database Functions."
            }
          },
          {
            stepNumber: 2,
            title: "Tahap 2: Definisi Tipe Data Kanban & Skema Validasi Zod Terbagi",
            badge: "Tahap 2: Tipe & Skema Zod",
            description: "Menyusun kontrak tipe data task, column, status kanban, dan skema validasi Zod untuk payload sinkronisasi urutan.",
            targetFiles: ["src/types/kanban.ts", "src/lib/schemas/kanban.ts"],
            prompt: `Bertindaklah sebagai TypeScript & Schema Specialist.
Tugas Anda adalah membuat kontrak tipe data dan skema validasi Zod untuk papan Kanban:

1. BUAT BERKAS TIPE DATA: 'src/types/kanban.ts'
   Definisikan dan ekspor tipe-tipe berikut:
   - export type KanbanStatus = 'todo' | 'in_progress' | 'done';
   - export interface KanbanTask { id: string; title: string; description?: string | null; status: KanbanStatus; position: number; user_id?: string | null; created_at?: string; }
   - export interface KanbanColumn { id: KanbanStatus; title: string; }
   - export const KANBAN_COLUMNS: KanbanColumn[] = [ { id: 'todo', title: 'Belum Dikerjakan' }, { id: 'in_progress', title: 'Sedang Dikerjakan' }, { id: 'done', title: 'Selesai' } ];

2. BUAT SKEMA VALIDASI ZOD: 'src/lib/schemas/kanban.ts'
   - Impor z dari 'zod'.
   - Ekspor ReorderItemSchema: z.object({ id: z.string().uuid(), status: z.enum(['todo', 'in_progress', 'done']), position: z.number().int().min(0) }).
   - Ekspor ReorderPayloadSchema: z.array(ReorderItemSchema).min(1).
   - Ekspor type ReorderPayload = z.infer<typeof ReorderPayloadSchema>.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Buat kedua berkas di atas secara lengkap dengan 0 tipe any dan ekspor modular!`,
            checkpoint: "Tipe KanbanTask, KanbanColumn, KANBAN_COLUMNS, dan ReorderPayloadSchema dapat diimpor tanpa kesalahan tipe TypeScript (0 errors).",
            tip: "Gunakan union literal type untuk status ('todo' | 'in_progress' | 'done') agar autocomplete dan type narrowing berjalan sempurna di seluruh komponen.",
            outcome: {
              hasUiImpact: false,
              summary: "Menghasilkan kontrak tipe data TypeScript dan skema validasi Zod untuk menstandardisasi payload perpindahan kartu Kanban.",
              deliverables: [
                {
                  item: "src/types/kanban.ts",
                  description: "Ekspor KanbanStatus ('todo' | 'in_progress' | 'done'), KanbanTask, KanbanColumn, dan konstanta 3 kolom KANBAN_COLUMNS."
                },
                {
                  item: "src/lib/schemas/kanban.ts",
                  description: "Skema Zod ReorderItemSchema & ReorderPayloadSchema untuk memvalidasi ID UUID, enum status, dan posisi >= 0."
                }
              ],
              whereToSee: "Belum terlihat di halaman web. Periksa kedua berkas langsung di IDE dan pastikan tidak ada error TypeScript.",
              uiDescription: "Berisi definisi tipe statis dan schema runtime murni tanpa JSX. Memastikan Server Action dan komponen klien memakai kontrak status ('todo', 'in_progress', 'done') yang seragam."
            }
          },
          {
            stepNumber: 3,
            title: "Tahap 3: Server Action Batch Reorder dengan Proteksi Sesi & Deteksi 0-Row",
            badge: "Tahap 3: Server Action Gateway",
            description: "Membangun fungsi Server Action yang memvalidasi payload via Zod, memeriksa sesi login user, memanggil RPC reorder_kanban_tasks, dan merevalidasi rute /tasks/kanban serta /tasks.",
            targetFiles: ["src/actions/kanban.ts"],
            prompt: `Bertindaklah sebagai Backend Next.js Specialist.
Tugas Anda adalah merakit Server Action untuk persistensi urutan kartu Kanban:

BUAT BERKAS: 'src/actions/kanban.ts' ('use server')
1. Impor createClient dari '@/utils/supabase/server' dan revalidatePath dari 'next/cache'.
2. Impor ReorderPayloadSchema dari '@/lib/schemas/kanban'.
3. Buat dan ekspor fungsi:
   export async function reorderTasksAction(rawPayload: unknown)
4. Validasi input menggunakan ReorderPayloadSchema.safeParse(rawPayload). Jika gagal, kembalikan { success: false, error: 'Payload tidak valid' }.
5. Inisialisasi Supabase server client dengan 'const supabase = await createClient();', lalu cek user aktif via 'const { data: { user }, error: authError } = await supabase.auth.getUser();'. Jika gagal atau user null, kembalikan { success: false, error: 'Sesi login tidak ditemukan. Silakan login terlebih dahulu.' }.
6. Panggil Stored Procedure:
   const { data: updatedCount, error } = await supabase.rpc('reorder_kanban_tasks', { payload: parseResult.data });
7. Jika terjadi error RPC, catat ke console.error dan kembalikan { success: false, error: error.message }.
8. Jika typeof updatedCount === 'number' && updatedCount === 0, kembalikan { success: false, error: 'Database tidak memperbarui baris tugas (0 rows updated). Jalankan ulang migrasi 04_kanban_reorder_rpc.sql atau cek kepemilikan user_id.' }.
9. Panggil BOTH revalidatePath('/tasks/kanban') DAN revalidatePath('/tasks'), lalu kembalikan { success: true }.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Rakit Server Action ini secara mandiri dengan penanganan error komprehensif!`,
            checkpoint: "Fungsi reorderTasksAction memverifikasi autentikasi user, memanggil RPC, mendeteksi jika 0 baris berubah, dan menyegarkan cache /tasks/kanban serta /tasks.",
            tip: "Ingat konvensi Next.js 16: utilitas createClient di src/utils/supabase/server.ts bersifat async sehingga wajib diawali await createClient().",
            outcome: {
              hasUiImpact: false,
              summary: "Menghasilkan fungsi Server Action gateway untuk memvalidasi input drag-and-drop dan menyimpannya ke PostgreSQL melalui fungsi RPC.",
              deliverables: [
                {
                  item: "src/actions/kanban.ts",
                  description: "Fungsi reorderTasksAction ('use server') lengkap dengan validasi Zod, cek sesi user, pemanggilan RPC, deteksi 0-row update, dan revalidatePath."
                }
              ],
              whereToSee: "Belum mengubah tampilan browser. Akan bekerja di balik layar saat kartu Kanban digeser pada Tahap 5.",
              uiDescription: "Berjalan sebagai endpoint mutasi server Next.js. Mengembalikan { success: true } saat baris di PostgreSQL ter-update, atau { success: false, error } bila 0 baris cocok agar board bisa rollback otomatis dengan pesan error."
            }
          },
          {
            stepNumber: 4,
            title: "Tahap 4: Merakit Komponen SortableCard & KanbanColumn (@dnd-kit/sortable)",
            badge: "Tahap 4: Primitif Klien Sortable",
            description: "Membangun kartu sortable dengan CSS.Translate, drag handle aksesibel, status visual isDragging, dan kolom droppable dengan SortableContext.",
            targetFiles: [
              "src/components/kanban/kanban-card.tsx",
              "src/components/kanban/kanban-column.tsx"
            ],
            prompt: `Bertindaklah sebagai Senior Frontend UI Engineer.
Tugas Anda adalah merakit dua primitif komponen klien untuk @dnd-kit:

1. BUAT KOMPONEN KARTU: 'src/components/kanban/kanban-card.tsx' ('use client')
   - Impor useSortable dari '@dnd-kit/sortable' dan CSS dari '@dnd-kit/utilities'.
   - Impor GripVertical dari 'lucide-react'.
   - WAJIB ekspor komponen presentasional murni 'KanbanCardPreview({ task, isDragging, isOverlay, dragHandleProps })' TANPA memanggil useSortable (komponen ini nantinya dirender oleh <DragOverlay> pada Tahap 5 agar tidak mendaftarkan id kartu ganda ke @dnd-kit!).
   - Ekspor 'KanbanCard({ task }: { task: KanbanTask })' yang memanggil useSortable({ id: task.id, data: { task } }), menerapkan 'transform: CSS.Translate.toString(transform)' (DILARANG keras CSS.Transform.toString!), dan me-render '<KanbanCardPreview />' dengan '{...attributes} {...listeners}' pada tombol handle GripVertical berkelas 'touch-none'.
   - Berikan feedback visual saat isDragging aktif (opacity 30% dan border putus-putus indigo) dan saat isOverlay aktif (shadow-2xl).

2. BUAT KOMPONEN KOLOM: 'src/components/kanban/kanban-column.tsx' ('use client')
   - Impor useDroppable dari '@dnd-kit/core' dan SortableContext, verticalListSortingStrategy dari '@dnd-kit/sortable'.
   - Menerima props 'column: KanbanColumn' dan 'tasks: KanbanTask[]'.
   - Pasang hook useDroppable({ id: column.id }) pada kontainer kolom terluar.
   - Bungkus list kartu dengan <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>.
   - Tampilkan header kolom dengan nama kolom dan badge penunjuk jumlah kartu.
   - Sediakan placeholder 'Tarik kartu ke sini' jika kolom kosong.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Buat kedua komponen ini secara modular dengan styling Tailwind semantik yang adaptif Dark Mode & Light Mode!`,
            checkpoint: "Komponen kartu dan kolom merender tata letak flex/grid dengan styling Tailwind yang rapi, badge status semantik, dan drag handle yang siap menerima gestur.",
            tip: "Sertakan styling touch-action: none pada elemen tombol drag handle agar gestur sentuh di layar smartphone tidak memicu scroll peramban.",
            outcome: {
              hasUiImpact: false,
              summary: "Merakit dua komponen Client Component dasar (@dnd-kit/sortable): kartu tugas draggable dan kolom penampung droppable.",
              deliverables: [
                {
                  item: "src/components/kanban/kanban-card.tsx",
                  description: "Komponen kartu tugas sortable dengan CSS.Translate.toString anti-distorsi, handle GripVertical (touch-none), dan feedback isDragging."
                },
                {
                  item: "src/components/kanban/kanban-column.tsx",
                  description: "Komponen kolom droppable (useDroppable), SortableContext vertical, badge jumlah kartu, serta placeholder kolom kosong."
                }
              ],
              whereToSee: "Belum tampil di browser karena kedua komponen masih berdiri terisolasi di src/components/kanban/ (baru dipasang ke halaman web di Tahap 5).",
              uiDescription: "Berisi struktur JSX kartu dan kolom yang siap dirangkai. Saat dipanggil oleh <KanbanBoard /> di Tahap 5, tiap kartu tampil bersih dengan ikon pegangan di kiri dan kolom memiliki area drop yang jelas."
            }
          },
          {
            stepNumber: 5,
            title: "Tahap 5: Orkestrator Board, Rollback Aman, & Pasang Langsung ke Halaman Web",
            badge: "Tahap 5: Board & Direct Mount",
            description: "Merakit KanbanBoard dengan React 19 useState + useOptimistic + snapshot rollback yang tahan bug pemindahan antar-kolom, SEKALIGUS memasangnya ke halaman /tasks/kanban dan menautkannya dari /tasks.",
            targetFiles: [
              "src/components/kanban/kanban-board.tsx",
              "src/app/(dashboard)/tasks/kanban/page.tsx",
              "src/app/(dashboard)/tasks/page.tsx"
            ],
            prompt: `Bertindaklah sebagai Senior Frontend Architect & React 19 Specialist.
Tugas Anda adalah merakit orkestrator papan Kanban yang bebas bug rollback DAN LANGSUNG MEMASANGNYA ke rute web agar bisa langsung dilihat dan diuji di browser!

1. BUAT BERKAS: 'src/components/kanban/kanban-board.tsx' ('use client')
   - Impor DndContext, DragOverlay, PointerSensor, TouchSensor, KeyboardSensor, MeasuringStrategy, useSensor, useSensors, closestCorners dari '@dnd-kit/core'.
   - Impor arrayMove, sortableKeyboardCoordinates dari '@dnd-kit/sortable'.
   - Impor createPortal dari 'react-dom'.
   - Impor useState, useEffect, useRef, useOptimistic, useTransition dari 'react'.
   - Impor KanbanColumn dan KanbanCardPreview (atau jika kanban-card.tsx belum punya KanbanCardPreview, tambahkan & ekspor KanbanCardPreview TANPA useSortable di ./kanban-card!) serta reorderTasksAction dari '@/actions/kanban'.
   - Konfigurasikan sensors: PointerSensor ({ activationConstraint: { distance: 8 } }), TouchSensor ({ activationConstraint: { delay: 250, tolerance: 5 } }), KeyboardSensor (sortableKeyboardCoordinates).
   - Buat helper 'reindexTasksByColumn(list: KanbanTask[])' yang menghitung ulang 'position' berurut per kolom (0, 1, 2...).
   - MANAJEMEN STATE ANTI-ROLLBACK & ANTI-BUG DRAG KE-2 (KRUSIAL!):
     * Gunakan 'const [tasks, setTasks] = useState<KanbanTask[]>(initialTasks);' + 'tasksRef = useRef<KanbanTask[]>(initialTasks)' + 'isDraggingRef = useRef<boolean>(false)' + helper 'commitLocalTasks = (next) => { tasksRef.current = next; setTasks(next); }'.
     * Guard sync RSC: 'useEffect(() => { if (!isDraggingRef.current) { tasksRef.current = initialTasks; setTasks(initialTasks); } }, [initialTasks]);' agar refresh RSC dari drag ke-1 tidak menimpa state saat drag ke-2!
     * Gunakan 'const [optimisticTasks, setOptimisticTasks] = useOptimistic(tasks, (_state, update: KanbanTask[]) => update);'.
     * Simpan snapshot sebelum drag di 'const snapshotRef = useRef<KanbanTask[]>(initialTasks);'.
     * Simpan state 'syncError' dan 'mounted' (useEffect) untuk createPortal.
     * onDragStart: Set 'isDraggingRef.current = true;', simpan 'snapshotRef.current = tasksRef.current;', kosongkan 'syncError', set 'activeTask' dari 'tasksRef.current'.
     * onDragOver: Baca 'tasksRef.current' (hindari stale closure!), pindah hanya jika 'currentActive.status !== newStatus', lalu panggil 'commitLocalTasks(reindexTasksByColumn(updated))' (BUKAN setOptimisticTasks langsung di luar startTransition!) supaya '.sort(a.position - b.position)' saat render tetap selaras.
     * onDragCancel: Set 'isDraggingRef.current = false;', bersihkan 'activeTask', panggil 'commitLocalTasks(snapshotRef.current)'.
     * onDragEnd: Set 'isDraggingRef.current = false;', bersihkan 'activeTask'. Jika '!over', panggil 'commitLocalTasks(snapshotRef.current); return;'. Baca 'tasksRef.current', tentukan 'targetStatus' secara eksplisit dari 'over.id' (baik kolom kosong seperti 'in_progress'/'done' maupun kartu lain!), jalankan arrayMove jika jatuh di atas kartu, panggil 'const finalized = reindexTasksByColumn(nextTasks)', cek perubahan terhadap 'snapshotRef.current', panggil 'commitLocalTasks(finalized)', lalu jalankan:
       startTransition(async () => {
         setOptimisticTasks(finalized);
         const res = await reorderTasksAction(finalized.map((t) => ({ id: t.id, status: t.status, position: t.position })));
         if (!res.success) {
           commitLocalTasks(snapshotRef.current);
           setSyncError(res.error || 'Gagal menyimpan urutan ke database');
         }
       });
   - Pasang '<DndContext id="kanban-dnd-context" measuring={{ droppable: { strategy: MeasuringStrategy.Always } }} onDragStart={...} onDragOver={...} onDragCancel={...} onDragEnd={...}>' agar bounding rect seluruh kolom selalu diukur ulang pada drag ke-2, ke-3, dst.
   - Tampilkan banner alert merah jika syncError tidak null.
   - Render grid 3 kolom responsif (grid-cols-1 md:grid-cols-3 gap-6) dan DragOverlay di dalam '{mounted && createPortal(..., document.body)}' dengan merender '<KanbanCardPreview task={activeTask} isOverlay />' (DILARANG merender <KanbanCard /> yang memanggil useSortable di dalam DragOverlay karena menyebabkan registrasi ID ganda dan memutus drag ke-2!).

2. PASANG LANGSUNG KE HALAMAN WEB & TAMBAHKAN TAUTAN DI /tasks (WAJIB!):
   - Periksa di repositori Anda apakah halaman daftar tugas berada di 'src/app/(dashboard)/tasks/page.tsx' atau 'src/app/tasks/page.tsx'.
   - Buat file 'kanban/page.tsx' di dalam folder 'tasks/' yang sejajar tersebut (Server Component RSC murni dengan 'export const dynamic = "force-dynamic"'). Cek 'await supabase.auth.getUser()' (redirect ke '/login?next=/tasks/kanban' jika null), ambil data tabel 'tasks' dengan '.order("position", { ascending: true }).order("created_at", { ascending: true })', normalisasi status fallback ('pending'->'todo', 'completed'->'done'), tampilkan header dengan tombol kembali ke '/tasks', dan LANGSUNG render '<KanbanBoard initialTasks={tasks} columns={KANBAN_COLUMNS} />'!
   - Buka 'tasks/page.tsx' eksisting dan tambahkan tombol navigasi '<Link href="/tasks/kanban">🗂️ Papan Kanban ➔</Link>' agar pengguna bisa langsung mengakses halaman Kanban dari dashboard tugas!

ATURAN EKSEKUSI TANPA KONFIRMASI:
Kerjakan seluruh perakitan komponen DAN integrasi halaman di atas secara otomatis tanpa meminta konfirmasi pengguna!`,
            checkpoint: "Buka /tasks, klik tombol '🗂️ Papan Kanban ➔' menuju /tasks/kanban. Tarik kartu dari 'Belum Dikerjakan' ke 'Sedang Dikerjakan', refresh halaman, dan pastikan kartu tetap tersimpan di kolom 'Sedang Dikerjakan' di PostgreSQL!",
            tip: "Menyimpan live preview onDragOver di useState dan mengeksekusi startTransition + useOptimistic + rollback snapshot di onDragEnd adalah kunci mencegah React 19 membatalkan perpindahan antar-kolom saat drag berlangsung.",
            outcome: {
              hasUiImpact: true,
              summary: "Merakit orkestrator <KanbanBoard /> anti-rollback palsu SEKALIGUS memasangnya ke halaman /tasks/kanban dan menautkannya dari halaman /tasks.",
              deliverables: [
                {
                  item: "src/components/kanban/kanban-board.tsx",
                  description: "Orkestrator DndContext dengan Pointer/Touch/KeyboardSensor, state React 19 useState + useOptimistic + rollback snapshot, alert error, dan DragOverlay portal."
                },
                {
                  item: ".../tasks/kanban/page.tsx",
                  description: "Rute Server Component /tasks/kanban yang mengecek login user, mengambil data tasks, dan langsung merender <KanbanBoard />."
                },
                {
                  item: ".../tasks/page.tsx",
                  description: "Menambahkan tombol navigasi '🗂️ Papan Kanban ➔' menuju /tasks/kanban di dashboard daftar tugas."
                }
              ],
              whereToSee: "Buka http://localhost:3000/tasks lalu klik tombol '🗂️ Papan Kanban ➔', atau kunjungi langsung http://localhost:3000/tasks/kanban (setelah login).",
              uiDescription: "Papan Kanban 3 kolom ('Belum Dikerjakan', 'Sedang Dikerjakan', 'Selesai') langsung tampil aktif. Seret kartu lewat pegangan titik enam: bayangan kartu mengikuti kursor miring 2 derajat, pindah kolom instan 0ms, dan tetap tersimpan saat refresh."
            }
          },
          {
            stepNumber: 6,
            title: "Tahap 6: Penyempurnaan UX Halaman Kanban, Link Navbar/Layout & Root Hero CTA",
            badge: "Tahap 6: UX Polish & Navigasi",
            description: "Melengkapi halaman /tasks/kanban dengan statistik jumlah tugas per kolom, tombol kembali ke list view, tautan di Navbar/Layout dashboard, dan Hero CTA di Landing Page (src/app/page.tsx).",
            targetFiles: [
              "src/app/(dashboard)/tasks/kanban/page.tsx",
              "src/app/(dashboard)/layout.tsx",
              "src/app/(dashboard)/tasks/page.tsx",
              "src/app/page.tsx"
            ],
            prompt: `Bertindaklah sebagai Full-Stack Architect & Next.js 16 Specialist.
Tugas Anda adalah WAJIB MENGEDIT antarmuka halaman Kanban, Navbar Dashboard, dan Landing Page '/' sehingga perubahan visual Prompt 6 langsung terlihat nyata di browser (DILARANG melewatkan file dengan alasan sudah mirip!):

1. SEMPURNAKAN HEADER & METRIK HALAMAN KANBAN: 'kanban/page.tsx' (file aktif yang melayani URL /tasks/kanban)
   - Pertahankan sebagai React Server Component (RSC) murni tanpa 'use client'.
   - Pastikan impor 'KANBAN_COLUMNS' dari '@/types/kanban' (bukan COLUMNS).
   - Ubah/perbarui bagian header atas agar menampilkan:
     * Judul jelas 'Papan Kanban Tugas' + subjudul ringkas.
     * 3 badge/kartu ringkasan metrik status langsung di area header atas (misal: 'Belum Dikerjakan: X', 'Sedang Dikerjakan: Y', 'Selesai: Z') menggunakan badge semantik berbeda warna (Zinc/Slate, Amber/Indigo, Emerald).
     * Tombol navigasi kembali ke List View ('/tasks').
   - Jika daftar tugas kosong, tampilkan pesan empty-state ramah dengan tombol menuju '/tasks' untuk menambahkan tugas pertama.
   - Pastikan '<KanbanBoard initialTasks={tasks} columns={KANBAN_COLUMNS} />' terpasang dan menerima data riil Supabase yang diurutkan '.order("position", { ascending: true }).order("created_at", { ascending: true })'.

2. TAMBAHKAN MENU 'Kanban Board' DI NAVBAR & TOMBOL DI '/tasks' (WAJIB CARI FILE NAVBAR AKTIF!):
   - Cari di seluruh folder 'src/' berkas yang merender teks menu navigasi dashboard eksisting (misalnya menu 'Tugas' dan 'Analitik' di 'src/app/(dashboard)/layout.tsx' atau komponen Navbar di 'src/components/*').
   - WAJIB sisipkan tautan menu baru 'Kanban Board' (href="/tasks/kanban") dengan indikator state aktif tepat di sebelah menu 'Tugas' dan 'Analitik' sehingga tampil konsisten di /dashboard, /tasks, maupun /tasks/kanban!
   - Periksa juga halaman daftar tugas ('.../tasks/page.tsx') dan pastikan tombol '<Link href="/tasks/kanban">🗂️ Buka Papan Kanban ➔</Link>' terpasang mencolok.

3. PERBARUI LANDING PAGE ROOT: 'src/app/page.tsx' (WAJIB TERLIHAT BERUBAH DI /!)
   - Buka dan EDIT berkas 'src/app/page.tsx'.
   - Perbarui teks badge tahap di bagian Hero (ganti badge lama seperti 'Tahap 2 · REST API...' menjadi 'Minggu 09 · Interactive Kanban Board (@dnd-kit)').
   - Pasang tombol Hero CTA utama 'Buka Kanban Board Tugas ➔' yang mengarah ke '/tasks/kanban' tepat di samping tombol sekunder menuju '/tasks'.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Cari berkas Navbar aktif dan eksekusi seluruh pembaruan 4 berkas di atas secara mandiri tanpa meminta konfirmasi pengguna!`,
            checkpoint: "Buka http://localhost:3000/ (klik CTA ke /tasks/kanban) maupun http://localhost:3000/tasks (klik tombol Papan Kanban). Papan Kanban tampil rapi dengan metrik kolom dan persistensi drag-and-drop ke Supabase berjalan 100%.",
            tip: "Sesuai Root Navigation Rule di AGENTS.md, halaman utama /, navbar dashboard, dan halaman /tasks wajib menyediakan akses klik langsung ke fitur baru sehingga pengguna tidak perlu mengetik URL manual.",
            outcome: {
              hasUiImpact: true,
              summary: "Menyempurnakan tampilan halaman Kanban dengan ringkasan statistik kolom, serta menyambungkan navigasi dari Navbar dashboard dan Landing Page root /.",
              deliverables: [
                {
                  item: ".../tasks/kanban/page.tsx",
                  description: "Header metrik jumlah tugas per status, tombol kembali ke List View '/tasks', dan tampilan empty-state ramah."
                },
                {
                  item: ".../tasks/page.tsx & Navbar/Layout",
                  description: "Menambahkan menu/tautan 'Kanban Board' (/tasks/kanban) agar akses lintas halaman mulus."
                },
                {
                  item: "src/app/page.tsx",
                  description: "Memperbarui Hero CTA Landing Page '/' dengan tombol langsung ke '/tasks/kanban' dan '/tasks'."
                }
              ],
              whereToSee: "Lihat perubahan di http://localhost:3000/ (Hero CTA), menu Navbar dashboard, halaman http://localhost:3000/tasks, dan bagian atas http://localhost:3000/tasks/kanban.",
              uiDescription: "Landing page '/' memiliki CTA langsung menuju Papan Kanban, Navbar menampilkan menu 'Kanban Board', dan halaman '/tasks/kanban' menampilkan kartu statistik jumlah tugas di tiap status beserta tombol kembali ke '/tasks'."
            }
          }
        ]
      }
    },
    mission: {
      taskTitle: "Misi Minggu 9: Papan Kanban Interaktif & Persistensi Drag and Drop Atomik",
      taskDesc: "Bangun fitur Papan Kanban multi-kolom interaktif (Todo, In Progress, Done) pada Proyek Akhir Anda menggunakan @dnd-kit, responsivitas antarmuka spekulatif 0ms dengan React 19 useOptimistic, serta persistensi urutan kartu atomik ke PostgreSQL Supabase via Stored Procedure (RPC).",
      definitionOfDone: [
        "Dependensi @dnd-kit/core, @dnd-kit/sortable, dan @dnd-kit/utilities terinstal dan terkonfigurasi dengan PointerSensor (activationConstraint 8px) & TouchSensor",
        "Migrasi 04_kanban_reorder_rpc.sql aktif di Supabase: tabel tasks memiliki kolom position, updated_at, user_id, constraint status ('todo', 'in_progress', 'done'), dan fungsi RPC reorder_kanban_tasks mengembalikan jumlah baris ter-update",
        "Komponen kartu tugas menerapkan useSortable dengan CSS.Translate.toString (bebas distorsi skala) dan tombol drag handle aksesibel",
        "Komponen kolom menerapkan SortableContext dan useDroppable untuk mendukung pemindahan kartu antar-kolom di onDragOver dan onDragEnd",
        "Papan Kanban memadukan React 19 useOptimistic dengan state lokal + snapshot rollback sehingga pemindahan kartu antar kolom terasa instan 0ms dan menampilkan pesan error jika gagal",
        "Kartu yang sedang di-drag dirender di dalam <DragOverlay> menggunakan createPortal (dengan guard mounted) sehingga bebas dari pemotongan batas kontainer (overflow clipping)",
        "Perubahan urutan dan status kartu tersinkronisasikan permanen ke Supabase melalui Server Action (tetap bertahan setelah browser di-refresh)",
        "Halaman papan Kanban (/tasks/kanban) terpasang rapi dan dapat diakses melalui tombol/link navigasi dari Dashboard Tugas (/tasks), Navbar, dan Landing Page root (/)"
      ],
      gitBranchTask: "git checkout -b feature/dnd-kanban-board"
    },
    quiz: {
      totalQuestions: 7,
      passingScore: 80,
      questions: [
        {
          id: 1,
          question: "Mengapa HTML5 Drag and Drop API standar industri ('draggable=true') dinilai usang dan tidak memadai untuk aplikasi web modern, dan bagaimana @dnd-kit menyelesaikannya melalui arsitektur 'Headless'? Jelaskan pula peran konfigurasi batasan aktivasi sensor (activationConstraint: { distance: 8 } pada PointerSensor dan { delay: 250, tolerance: 5 } pada TouchSensor) dalam mencegah konflik gestur dengan event klik tombol atau scroll layar sentuh!",
          rubric: "Mahasiswa wajib menjelaskan: 1) Keterbatasan HTML5 DnD yang tidak mendukung layar sentuh seluler (mobile touch), tampilan preview kaku terikat peramban, dan aksesibilitas keyboard buruk bagi pengguna disabilitas. 2) Arsitektur Headless @dnd-kit yang memisahkan logika matematika koordinat dan collision detection dari elemen DOM/CSS sehingga dapat dikustomisasi bebas dan diisolasi pada leaf Client Component. 3) Peran activationConstraint distance: 8 pada PointerSensor untuk mencegah klik biasa pada tombol/link kartu terpicu sebagai drag. 4) Peran TouchSensor (delay 250ms dan tolerance 5px) serta styling touch-action: none untuk membedakan antara gestur scroll vertikal halaman dengan niat menyeret kartu.",
          keyConcepts: [
            "Headless @dnd-kit Architecture",
            "HTML5 Drag and Drop Limits (Mobile/A11y)",
            "PointerSensor activationConstraint (distance: 8px)",
            "TouchSensor vs Browser Scroll (delay & tolerance)",
            "WAI-ARIA Keyboard Accessibility"
          ],
          weight: 15,
          socraticHint: "Bayangkan pengguna membuka papan Kanban di smartphone. Apa yang terjadi jika setiap sentuhan jari langsung dianggap sebagai drag kartu alih-alih scrolling halaman? Dan di desktop, bagaimana cara peramban membedakan antara 'klik tombol edit pada kartu' dengan 'menyeret kartu'?"
        },
        {
          id: 2,
          question: "Mengapa saat menerapkan hook useSortable dari @dnd-kit/sortable, kita WAJIB menggunakan fungsi utilitas CSS.Translate.toString(transform) dan DILARANG KERAS menggunakan CSS.Transform.toString(transform)? Jelaskan fenomena 'Scale Distortion' yang terjadi pada dimensi kartu dan tipografi jika aturan ini dilanggar!",
          rubric: "Mahasiswa wajib menjelaskan: 1) CSS.Transform.toString(transform) mengaplikasikan matriks transformasi lengkap yang mencakup translasi koordinat (X, Y) serta faktor skala (scale factor X dan Y). 2) Saat kartu disortir melintasi item lain atau kontainer dengan dimensi berbeda, @dnd-kit menghitung pergeseran layout yang dapat menyertakan proporsi skala sementara. 3) Jika CSS.Transform digunakan, kartu yang sedang di-drag atau elemen tetangga akan mengalami efek distorsi peregangan (stretching) atau font membesar/mengecil secara visual (scale distortion). 4) Sebaliknya, CSS.Translate.toString(transform) secara eksplisit membatasi transformasi hanya pada translasi koordinat pergeseran translate3d(x, y, 0) tanpa pernah mengubah skala fisik elemen (scale diabaikan), menjamin dimensi, font, dan padding kartu tetap stabil dan proporsional 100%.",
          keyConcepts: [
            "CSS.Translate vs CSS.Transform",
            "Scale Distortion Elimination",
            "useSortable Coordinate Matrix",
            "translate3d GPU Compositing",
            "Layout Geometry Preservation"
          ],
          weight: 15,
          socraticHint: "Perhatikan rumus CSS transform: apa perbedaan antara 'transform: translate3d(x, y, 0)' dengan 'transform: translate3d(x, y, 0) scale(sx, sy)'? Mengapa faktor skala (scale) berbahaya bagi tampilan kartu tugas yang memiliki teks dan padding tetap?"
        },
        {
          id: 3,
          question: "Pada papan Kanban multi-kolom (Todo, In Progress, Done), mengapa perpindahan kartu antar-kolom wajib ditangani secara sementara di event handler onDragOver alih-alih menunggu onDragEnd? Selain itu, jelaskan mengapa elemen preview kartu yang melayang wajib dibungkus di dalam <DragOverlay> menggunakan React Portal (createPortal)!",
          rubric: "Mahasiswa wajib menjelaskan: 1) onDragOver terjadi secara kontinu saat kartu aktif melintasi batas kolom lain; menangani perpindahan sementara di onDragOver memindahkan kartu secara dinamis ke array kolom target sehingga pengguna dapat melihat ruang kosong baru (insertion placeholder gap) terbuka secara real-time sebelum jari/mouse dilepas. 2) Jika hanya ditangani di onDragEnd, kartu tidak akan pernah bisa dijatuhkan ke kolom kosong (karena kolom kosong tidak memiliki item sortable untuk memicu tabrakan) dan pengguna kehilangan kejelasan visual. 3) Kebutuhan <DragOverlay> dengan createPortal: Kolom Kanban umumnya memiliki aturan CSS overflow-hidden atau overflow-y-auto untuk scrolling daftar kartu. Jika kartu yang di-drag tetap berada di dalam hierarki DOM kolom aslinya, kartu tersebut akan terpotong (clipped) atau tersembunyi di balik batas kolom saat diseret keluar. createPortal(..., document.body) merender kartu melayang langsung di level root dokumen dengan z-index tinggi, menjamin kartu bebas melayang melintasi seluruh layar tanpa terpotong.",
          keyConcepts: [
            "Multi-Container onDragOver vs onDragEnd",
            "Insertion Placeholder Gap",
            "Empty Column useDroppable",
            "DragOverlay via createPortal",
            "Overflow Clipping Prevention"
          ],
          weight: 15,
          socraticHint: "Apa yang terjadi jika kolom 'Done' sedang kosong melompong tanpa kartu sama sekali, dan Anda hanya mengandalkan tabrakan antar-kartu di onDragEnd? Dan apa yang terjadi pada kartu yang melayang jika kontainer kolom pembungkusnya memiliki style CSS 'overflow: hidden'?"
        },
        {
          id: 4,
          question: "Bagaimana hook resmi React 19 useOptimistic menghadirkan responsivitas antarmuka 0 milidetik pada interaksi drag-and-drop papan Kanban? Jelaskan peran 'startTransition' dalam mengikat state spekulatif dengan siklus hidup Server Action, serta bagaimana mekanisme rollback otomatis bekerja jika koneksi jaringan terputus (HTTP 500) saat Server Action dieksekusi!",
          rubric: "Mahasiswa wajib menjelaskan: 1) useOptimistic menerima state dasar (tasks dari database) dan fungsi reducer spekulatif; saat kartu dijatuhkan, setOptimisticTasks langsung memperbarui antarmuka dalam 0 ms di memori peramban tanpa menunggu transmisi jaringan server. 2) Peran startTransition: React 19 mewajibkan pemanggilan fungsi updater optimistik berada di dalam callback startTransition(async () => { ... }) yang membungkus Server Action asinkron. React menandai pembaruan ini sebagai transisi konkuren berprioritas rendah. 3) Mekanisme Rollback Otomatis: State optimistik bersifat sementara (ephemeral). Selama Server Action berjalan (pending), UI menampilkan state spekulatif. Jika Server Action berhasil dan server memvalidasi data via revalidatePath, state dasar baru dari server menggantikan state spekulatif secara mulus (cache harmony). Namun jika Server Action melempar exception (misal error jaringan atau HTTP 500), transisi berakhir dan React secara otomatis membuang state spekulatif, mengembalikan (rollback) posisi kartu ke kolom dan indeks aslinya tanpa meninggalkan state yang korup.",
          keyConcepts: [
            "React 19 useOptimistic Reducer",
            "Zero-Latency UI (0ms Feedback)",
            "startTransition Concurrency",
            "Ephemeral State Management",
            "Automatic Rollback on Network Failure"
          ],
          weight: 15,
          socraticHint: "Bayangkan perbedaan antara 'menunggu server membalas 800ms baru memindahkan kartu di layar' vs 'memindahkan kartu di layar detik ini juga (0ms) sambil meminta server menyimpan di latar belakang'. Apa yang dilakukan React jika fungsi asinkron di dalam startTransition mengalami error/throw?"
        },
        {
          id: 5,
          question: "Bandingkan dua pendekatan persistensi urutan kartu di database: 'Integer Sequence Reindexing' dan 'Fractional Indexing / Lexorank'! Jelaskan kelebihan dan kekurangan masing-masing, masalah keterbatasan presisi floating-point (IEEE 754) pada fractional indexing, serta mengapa pendekatan Integer Batch Reordering via Stored Procedure lebih aman dan terprediksi untuk proyek tahap awal!",
          rubric: "Mahasiswa wajib menjelaskan: 1) Integer Sequence Reindexing memberikan indeks bulat terurut (0, 1, 2, 3...). Kelebihan: sederhana, bebas dari masalah presisi, deterministik dengan ORDER BY position ASC. Kekurangan: saat 1 kartu disisipkan ke atas, seluruh N kartu di bawahnya harus diperbarui posisinya (O(N) updates). 2) Fractional Indexing / Lexorank menghitung titik tengah antara dua tetangga (pos = (posA + posB) / 2). Kelebihan: mutasi kartu hanya butuh update 1 baris tunggal (O(1)). 3) Kelemahan Presisi Float (IEEE 754): jika pengguna berulang kali menyisipkan kartu di antara dua posisi yang sama, selisih desimal mengecil hingga mencapai limit presisi 64-bit IEEE 754 (terjadi underflow / precision collapse di mana dua kartu memiliki angka pecahan identik), menuntut algoritma penyeimbangan ulang berkala (rebalancing job) yang sangat rumit. 4) Mengapa Integer via Stored Procedure Lebih Aman: untuk skala puluhan hingga ratusan tugas, overhead O(N) pada PostgreSQL selesai dalam waktu < 5 ms melalui kueri batch UPDATE ... FROM jsonb_array_elements tanpa risiko bug pembulatan desimal, menjamin stabilitas arsitektur tahap awal tanpa over-engineering.",
          keyConcepts: [
            "Integer Sequence Reindexing O(N)",
            "Fractional Indexing / Lexorank O(1)",
            "IEEE 754 Floating-Point Precision Underflow",
            "Rebalancing Complexity",
            "Predictable Architecture Pragmatism"
          ],
          weight: 14,
          socraticHint: "Jika Anda menyisipkan kartu di antara posisi 1.0 dan 2.0, posisinya jadi 1.5. Lalu sisipkan lagi di antara 1.0 dan 1.5 jadi 1.25. Apa yang terjadi jika proses ini diulang 60 kali berturut-turut pada tipe data floating-point komputer? Apa bedanya dengan menyusun ulang nomor urut 0, 1, 2, 3 secara rapi?"
        },
        {
          id: 6,
          question: "Jelaskan bahaya fatal dari anti-pattern pembaruan urutan kartu di mana klien mengeksekusi perulangan (loop) kueri update individual (misal: 'for (const task of tasks) await supabase.from(\"tasks\").update(...)') dari peramban! Bagaimana pembuatan Stored Procedure PostgreSQL 'reorder_kanban_tasks' berbasis 'jsonb_to_recordset' (atau 'jsonb_array_elements') menyelesaikan masalah round-trip jaringan, menjamin prinsip ACID (Atomisitas), serta melindungi keamanan baris data?",
          rubric: "Mahasiswa wajib menjelaskan: 1) Bahaya Anti-Pattern Loop Client-Side: N+1 Network Latency (30 kartu = 30 HTTP requests terpisah bolak-balik ke Supabase yang memicu latency tinggi), risiko koneksi serverless pool habis, serta ketiadaan garansi atomisitas (jika koneksi putus di tengah jalan, sebagian data ter-update dan sebagian tidak, memicu split-brain / urutan korup). 2) Solusi Stored Procedure RPC: mengirimkan 1 payload JSONB dalam 1 round-trip jaringan tunggal, di mana fungsi jsonb_to_recordset(payload) atau jsonb_array_elements(payload) mengonversi array JSON menjadi recordset dalam RAM PostgreSQL dan mengeksekusi UPDATE ... FROM dalam 1 transaksi SQL atomik (semua sukses atau semua dibatalkan). 3) Keamanan: fungsi SECURITY DEFINER dan klausa WHERE t.id = item_id AND t.user_id = auth.uid() menjamin pengguna hanya berhak memperbarui urutan kartu miliknya sendiri, mencegah eskalasi manipulasi posisi tugas pengguna lain.",
          keyConcepts: [
            "N+1 Network Round-Trip Anti-Pattern",
            "Connection Pool Exhaustion",
            "ACID Atomicity (All-or-Nothing)",
            "jsonb_to_recordset or jsonb_array_elements in UPDATE FROM",
            "Row Ownership Enforcement (auth.uid() = user_id)"
          ],
          weight: 13,
          socraticHint: "Apa yang terjadi pada integritas data di database jika koneksi Wi-Fi mahasiswa mati tepat di tengah-tengah loop JavaScript kueri update ke-15 dari 30 kartu? Bandingkan dengan transaksi Stored Procedure yang dibungkus dalam blok atomik database!"
        },
        {
          id: 7,
          question: "Bagaimana Server Action pada Next.js 16 App Router bertindak sebagai gerbang terproteksi antara Client Component Kanban dengan Supabase RPC? Jelaskan mengapa pembacaan cookies wajib menggunakan 'await cookies()' di Next.js 16, bagaimana fungsi 'revalidatePath' menyelaraskan cache server, serta mengapa pola 'Debounced Network Dispatcher' penting dipasang saat pengguna menyeret kartu secara bertubi-tubi dalam tempo cepat!",
          rubric: "Mahasiswa wajib menjelaskan: 1) Server Action sebagai Gerbang Aman: memvalidasi integritas data menggunakan skema Zod di lingkungan runtime server terisolasi sebelum meneruskan payload ke RPC Supabase, melindungi kredensial database. 2) Konvensi Next.js 16 await cookies(): pembacaan cookie bersifat asinkron untuk streaming SSR dan concurrent rendering; inisialisasi createClient() wajib diawali await agar token sesi JWT terbaca sah dari HTTP-only cookie. 3) Penyelarasan Cache via revalidatePath: setelah RPC sukses, revalidatePath('/tasks/kanban') membersihkan cache server dan menyegarkan data ke klien, mencegah data kembali ke urutan lama saat refresh. 4) Kebutuhan Debounce: jika pengguna memindahkan beberapa kartu berturut-turut dengan cepat, tanpa debounce sistem akan menembakkan banyak request Server Action berurutan yang memicu race condition (request lama menimpa request baru yang selesai lebih dulu). Debounce menahan transmisi jaringan hingga pengguna berhenti menggeser kartu, memastikan hanya kondisi final yang dikirim ke server.",
          keyConcepts: [
            "Next.js 16 Server Actions Type-Safety",
            "Async await cookies() Convention",
            "revalidatePath Server Cache Invalidation",
            "Debounced Network Dispatcher",
            "Race Condition Prevention"
          ],
          weight: 13,
          socraticHint: "Jika pengguna memindahkan kartu A, lalu sedetik kemudian memindahkan kartu B, lalu memindahkan kartu C: mengapa berbahaya jika aplikasi mengirim 3 mutasi database secara paralel tanpa jeda debounce? Dan apa yang terjadi jika Server Action lupa memanggil revalidatePath?"
        }
      ]
    }
  },
  {
    id: 10,
    worldId: "world-2",
    worldTitle: "Dunia 2: Rich UI, Media & Real-time",
    weekNumber: 10,
    title: "Manajemen Media & Aset dengan Cloudinary (AI Media CDN & Image Processing)",
    subtitle: "Menguasai pipeline aset media modern di Next.js 16: direct client upload zero-compute, optimasi format f_auto & q_auto, smart crop AI (g_face), serta arsitektur persistensi public_id di Supabase.",
    cpmk: "Mahasiswa mampu merancang dan mengintegrasikan pipeline manajemen media cloud menggunakan Cloudinary (next-cloudinary) pada arsitektur serverless Next.js 16 App Router, membedakan direct browser upload dengan server proxy untuk melewati batas payload 4.5MB, mengonfigurasi transformasi AI dinamis (f_auto, q_auto, smart crop g_face/g_auto, generative fill), mengamankan unggahan dengan HMAC SHA-1 signed upload presets, serta merekayasa skema relasional PostgreSQL Supabase untuk persistensi public_id dan pembersihan aset fisik otomatis.",
    cpmkPoints: [
      {
        code: "CPMK 10.1",
        badge: "Media Architecture & CDN",
        title: "Arsitektur Media Serverless & Global Multi-Tier Edge CDN",
        desc: "Menganalisis inefisiensi penyimpanan biner BLOB pada database relasional dan batasan payload 4.5MB fungsi serverless FaaS, merancang arsitektur distribusi media multi-tier (Edge POP, Origin Shield, Object Store), serta menerapkan negosiasi format dinamis (`f_auto`) dan kompresi perseptual cerdas (`q_auto`) untuk reduksi bobot aset hingga 85%.",
        keywords: ["Database BLOB vs Media CDN", "Vercel 4.5MB Payload Limit", "f_auto (WebP/AVIF)", "q_auto (SSIM Optimization)", "Origin Shield & Edge Caching"]
      },
      {
        code: "CPMK 10.2",
        badge: "Upload Pipeline & Security",
        title: "Direct Client Upload & Otorisasi Kriptografis Signed Presets",
        desc: "Mengimplementasikan direct client upload nir-komputasi (*zero-compute*) menggunakan komponen `<CldUploadWidget>`, membandingkan tingkat keamanan *Unsigned Presets* dengan *HMAC SHA-1 Signed Presets*, serta merancang Server Action penandatangan signature terproteksi autentikasi JWT Supabase.",
        keywords: ["CldUploadWidget", "Zero-Compute Direct Upload", "Unsigned vs Signed Presets", "HMAC SHA-1 Signature", "Server Actions Token Signing"]
      },
      {
        code: "CPMK 10.3",
        badge: "AI Transformations & Web Vitals",
        title: "Transformasi Gambar Dinamis Berbasis AI & Kepatuhan Core Web Vitals",
        desc: "Mengembangkan komponen visual adaptif menggunakan `<CldImage>` dengan fitur AI *Smart Cropping* berbasis deteksi wajah (`c_fill, g_face`) dan salience (`g_auto`), memanfaatkan kemampuan *Generative Fill* (`b_gen_fill`) dan *Background Removal*, serta mengeliminasi Cumulative Layout Shift (CLS = 0.00) melalui LQIP *blur-up* dan otomatisasi `srcset` responsif.",
        keywords: ["<CldImage>", "Smart Crop (c_fill, g_face)", "Generative Fill (b_gen_fill)", "Background Removal", "Zero CLS & LQIP Blur-Up"]
      },
      {
        code: "CPMK 10.4",
        badge: "Schema & Lifecycle Management",
        title: "Arsitektur Skema public_id Supabase, URL Bertanda Tangan & Cleanup",
        desc: "Merekayasa skema database PostgreSQL Supabase dengan menyimpan `public_id` alih-alih URL statis kaku, merancang mekanisme akses dokumen terproteksi (*Authenticated Delivery*) menggunakan URL bertanda tangan berbatas waktu (*expiring signed URLs*), serta mengotomasi siklus hidup pembersihan aset fisik Cloudinary saat baris data dihapus (*orphan asset prevention*).",
        keywords: ["public_id Storage Pattern", "Authenticated Delivery (Expiring URLs)", "Two-Phase Asset Cleanup", "cloudinary.uploader.destroy", "Zombie File Prevention"]
      }
    ],
    duration: "150 Menit Lab + 180 Menit Mandiri",
    xp: 450,
    concepts: {
      summary: "Mengelola file media (foto, avatar, dokumen lampiran) dalam arsitektur serverless memerlukan pemisahan tegas antara penyimpanan data relasional dan pengiriman aset biner. Menyimpan gambar sebagai biner BLOB (BYTEA) di PostgreSQL memicu database bloat, merusak performa backup, dan membebani serverless compute dengan transmisi data lambat yang rentan terhadap batasan 4.5MB Vercel. Pada modul ini, kita mengintegrasikan Cloudinary sebagai AI Media CDN khusus. Kita mempelajari pipeline direct browser upload menggunakan <CldUploadWidget> yang melewati Vercel API gateway secara utuh (zero-compute), transformasi format dan kompresi perseptual otomatis (f_auto, q_auto), pemotongan cerdas AI (g_face), serta arsitektur persistensi public_id pada PostgreSQL Supabase disertai pembersihan aset fisik otomatis guna mencegah penumpukan file zombie.",
      points: [
        { title: "Serverless Media Architecture", desc: "Memisahkan biner gambar ke CDN khusus dan hanya menyimpan referensi public_id di PostgreSQL Supabase untuk menjaga performa serverless tetap ramping." },
        { title: "Direct Browser Uploads", desc: "Mengunggah aset langsung dari peramban ke Cloudinary menggunakan <CldUploadWidget>, mem-bypass batasan payload 4.5MB Vercel tanpa membebani memori FaaS." },
        { title: "AI-Powered Dynamic Transformations", desc: "Mengubah ukuran, rasio aspek, format (WebP/AVIF), dan gravitasi wajah (g_face) secara instan melalui parameter URL on-the-fly." },
        { title: "Lifecycle & Orphan Assets Prevention", desc: "Mengotomasi penghapusan file di Cloudinary saat baris data terkait dihapus di Supabase untuk menghemat kuota penyimpanan." }
      ],
      diagramNote: "Browser Upload Widget ➔ Direct POST to Cloudinary (Bypass Vercel 4.5MB) ➔ Cloudinary AI Processing (f_auto, q_auto, g_face) ➔ Return public_id to Client ➔ Server Action Persist public_id to Supabase ➔ Next.js 16 <CldImage> Renders with Responsive srcset & Zero CLS",
      deepDiveSections: [
        {
          title: "1. Arsitektur Media Serverless & CDN Edge Delivery (Cloudinary vs DB BLOB)",
          badge: "Pilar 1: Arsitektur Media Serverless",
          content: "Dalam rekayasa sistem terdistribusi modern, aset media (citra digital, video, dokumen PDF) memiliki karakteristik komputasi yang bertolak belakang dengan data transaksional relasional. Menyatukan keduanya dalam satu basis data monolitik adalah sumber utama kegagalan skalabilitas sistem (*system scalability failure*).\n\n" +
                   "Pada platform *Serverless* seperti Vercel dan Supabase, batasan komputasi semakin nyata: memori eksekusi fungsi FaaS dibatasi (1024–3008 MB), ukuran payload HTTP dibatasi maksimal 4.5 MB, dan durasi eksekusi dipatok maksimal 10–15 detik. Mengalirkan byte biner media melalui serverless backend memicu *memory leak*, kehabisan *bandwidth pool*, dan memblokir thread eksekusi I/O.\n\n" +
                   "Solusi baku industri adalah menerapkan **Dedicated AI Media CDN**: komputasi penyimpanan dan transformasi dialihkan sepenuhnya ke penyedia CDN terspesialisasi (Cloudinary), sementara basis data relasional (Supabase) hanya menyimpan pointer identitas string (`public_id`) yang berukuran beberapa puluh byte saja.",
          subpoints: [
            {
              label: "Mengapa BLOB Database & Penyimpanan Lokal Anti-Pattern pada Serverless FaaS?",
              text: "1. Bahaya Kolom BYTEA / BLOB di Database Relasional:\n" +
                    "Menyimpan file biner 3 MB langsung ke dalam kolom PostgreSQL memicu fenomena Database Bloat. Ukuran database yang awalnya 50 MB dapat melonjak menjadi 50 GB dalam beberapa minggu. Hal ini menyebabkan:\n" +
                    "- Operasi pencadangan data (`pg_dump`) menjadi sangat lambat (berjam-jam alih-alih detik).\n" +
                    "- Penurunan drastis performa buffer pool RAM database karena halaman memori dipenuhi byte gambar statis alih-alih indeks B-Tree yang sering diakses.\n" +
                    "- Melewati kuota tier gratis database secara prematur.\n\n" +
                    "2. Sifat Efemeral Serverless Filesystem (/tmp):\n" +
                    "Pada fungsi serverless (Vercel Functions), sistem file lokal bersifat *stateless* dan *ephemeral* (hanya bertahan selama container aktif). Menulis file ke disk lokal (`fs.writeFileSync`) akan hilang seketika saat container dimatikan (*cold shutdown*).",
              code: `// ❌ ANTI-PATTERN: Menyimpan Base64 / BLOB ke Database Supabase
// Membengkakkan ukuran database hingga puluhan Gigabyte!
const { data, error } = await supabase
  .from('tasks')
  .insert({
    title: 'Review Mockup Desain',
    image_blob: base64DataString // 3.5 MB text string!
  });

// ✅ BEST PRACTICE: Hanya simpan public_id (~30 byte string)
// Byte biner gambar didelegasikan ke Cloudinary CDN
const { data, error } = await supabase
  .from('tasks')
  .insert({
    title: 'Review Mockup Desain',
    image_public_id: 'tasks/mockup_v2_f89a' // Hanya 24 byte!
  });`,
              language: "typescript",
              caption: "Perbandingan skema data: BLOB biner raksasa vs public_id ramping pada PostgreSQL."
            },
            {
              label: "Arsitektur Multi-Tier & Global Edge Caching Cloudinary",
              text: "1. Tiga Lapisan Arsitektur Pengiriman Media:\n" +
                    "Cloudinary mengadopsi topologi pengiriman multi-tier:\n" +
                    "- **Tier 1: Global Edge POPs (Points of Presence)**: Jaringan server cache Akamai, Fastly, dan CloudFront di ratusan kota di seluruh dunia. Permintaan gambar disajikan dari lokasi fisik terdekat dengan pengguna (latensi < 25ms).\n" +
                    "- **Tier 2: Origin Shield**: Lapisan perantara yang melindungi datacenter utama dari lonjakan trafik serentak (*thundering herd problem*).\n" +
                    "- **Tier 3: Cloudinary AI Transformation Engine & Object Storage**: Klaster komputasi GPU/CPU yang mengeksekusi kompresi, cropping, dan konversi format saat terjadi Cache MISS.\n\n" +
                    "2. Mekanisme Cache HIT vs Cache MISS:\n" +
                    "Saat URL gambar diminta untuk pertama kali, terjadi Cache MISS (~280ms) di mana Cloudinary mentranskode gambar secara on-the-fly. Seluruh permintaan berikutnya dari peramban manapun akan langsung dijawab oleh Edge POP sebagai Cache HIT (~18ms) dengan biaya komputasi 0.",
              code: `// HTTP Response Headers dari Cloudinary Edge CDN
HTTP/2 200 OK
content-type: image/webp
content-length: 42180
cache-control: public, max-age=31536000, immutable
x-cld-cache: HIT
server-timing: cdn-cache; desc=HIT, edge; dur=14
access-control-allow-origin: *`,
              language: "http",
              caption: "Header HTTP respons CDN Cloudinary yang menunjukkan status Cache HIT dan waktu transfer 14ms."
            },
            {
              label: "Format Otomatis (f_auto) & Kompresi Cerdas (q_auto) Berbasis AI",
              text: "1. Negosiasi Konten Dinamis via `f_auto`:\n" +
                    "Parameter `f_auto` membaca header HTTP peramban `Accept: image/avif,image/webp,*/*`. Jika peramban mendukung format AVIF (Next-Gen), Cloudinary secara dinamis mengirimkan AVIF. Jika peramban versi lama (misal Safari lama), Cloudinary otomatis jatuh kembali ke WebP atau JPEG tanpa perlu perubahan kode di aplikasi!\n\n" +
                    "2. Kompresi Kualitas Perseptual `q_auto`:\n" +
                    "Alih-alih menggunakan angka statis (misal kompresi 80% yang sering merusak gradien halus atau over-compress teks), algoritma AI `q_auto` menganalisis frekuensi spasial gambar menggunakan metrik SSIM (Structural Similarity Index Measure):\n" +
                    "- Mengompres area datar/latar belakang secara agresif.\n" +
                    "- Menjaga ketajaman tepi teks dan kontur wajah manusia.\n" +
                    "- Menghasilkan penghematan bobot file rata-rata 60–85% tanpa perbedaan yang dapat dideteksi oleh mata manusia.",
              code: `// Contoh URL Transformasi Cloudinary: Otomatisasi Format & Kualitas
// Sintaks: https://res.cloudinary.com/<cloud_name>/image/upload/<transformasi>/<public_id>

// URL Asli JPEG Mentah: 1.85 MB
https://res.cloudinary.com/kampus/image/upload/sample.jpg

// URL Teroptimasi f_auto,q_auto: 195 KB (-89% bandwidth!)
https://res.cloudinary.com/kampus/image/upload/f_auto,q_auto/sample.jpg`,
              language: "text",
              caption: "Penambahan parameter f_auto,q_auto memangkas ukuran byte gambar hingga 89% seketika."
            }
          ],
          comparisonTable: {
            headers: ["Kriteria / Metrik", "Penyimpanan Database BLOB", "Server Proxy Upload (FaaS)", "Dedicated Media CDN (Cloudinary)"],
            rows: [
              ["Batas Ukuran File", "Terbatas RAM DB (< 5 MB)", "Maksimal 4.5 MB (Limit Vercel)", "Hingga 100 MB per file"],
              ["Beban RAM Serverless", "Tinggi (Buffer Base64)", "Kritis (Memory Pressure)", "0 MB (Direct Client Upload)"],
              ["Dampak Backup DB", "Sangat Lambat (Database Bloat)", "Normal", "Instan (< 1 detik, hanya string ID)"],
              ["Format File Dinamis", "Manual (Statis)", "Manual di Node.js (Sharp/Canvas)", "Otomatis via f_auto (AVIF/WebP)"],
              ["Distribusi Geografis", "Tergantung lokasi single DB", "Single Region", "Multi-Tier Global Edge POPs (< 30ms)"],
              ["Biaya Bandwidth", "Sangat Mahal (DB Egress)", "Terkena Kuota Vercel Bandwidth", "Hemat (Kompresi q_auto hingga -85%)"]
            ]
          },
          callout: {
            type: "warning",
            title: "Peringatan Arsitektur: Jangan Pernah Mengunggah Gambar Melalui Server Actions",
            text: "DILARANG KERAS membuat formulir yang mengirim file biner gambar mentah melalui Server Action Next.js (misal: formData.get('file')). Vercel Serverless Functions memiliki batasan ketat 'HTTP 413 Payload Too Large' pada ukuran 4.5 MB. Selalu gunakan Direct Client Upload (<CldUploadWidget>) agar browser mengirim langsung ke Cloudinary!"
          }
        },
        {
          title: "2. Pipeline Unggah Aset: Client-Side Direct Upload vs Signed Server Actions",
          badge: "Pilar 2: Pipeline Unggah & Otorisasi",
          content: "Tantangan terbesar dalam arsitektur media serverless adalah bagaimana mengunggah file berukuran besar secara aman tanpa mengekspos kredensial rahasia (*secret credentials*) ke peramban publik.\n\n" +
                   "Cloudinary menyediakan dua model arsitektur unggah: **Unsigned Upload Presets** dan **Signed Upload Presets**. Memahami trade-off keamanan antara keduanya sangat krusial bagi mahasiswa untuk membangun aplikasi yang aman dari serangan eksploitasi kuota (*denial-of-wallet / storage exhaustion*).\n\n" +
                   "Di pilar ini, kita mempelajari bagaimana memadukan pustaka resmi `next-cloudinary` dengan pola komposisi Next.js 16 Server Components dan Server Actions penandatangan signature kriptografis berbasis HMAC SHA-1.",
          subpoints: [
            {
              label: "Direct Client Upload via <CldUploadWidget>: Zero-Compute Serverless",
              text: "1. Mekanisme Zero-Compute:\n" +
                    "Dalam pola Direct Upload, peramban membuka koneksi HTTP multipart/form-data langsung ke endpoint API Cloudinary (`https://api.cloudinary.com/v1_1/<cloud_name>/image/upload`). Paket data biner mengalir langsung dari kartu jaringan klien ke penyimpanan cloud tanpa melewati server Vercel.\n\n" +
                    "2. Komponen `<CldUploadWidget>`:\n" +
                    "`next-cloudinary` membungkus widget interaktif resmi Cloudinary ke dalam komponen React deklaratif. Komponen ini menangani drag-and-drop file lokal, cropping visual sebelum upload, validasi format berkas (.jpg, .png, .webp), dan indikator progres unggah secara otomatis.\n\n" +
                    "3. Siklus Callback `onSuccess`:\n" +
                    "Setelah unggahan berhasil, Cloudinary mengembalikan objek JSON berisi metadata aset (`public_id`, `secure_url`, `width`, `height`, `format`). Callback `onSuccess` menerima payload ini di sisi klien untuk kemudian dikirimkan ke database Supabase.",
              code: `// src/components/media/media-upload-widget.tsx
'use client';

import { CldUploadWidget } from 'next-cloudinary';
import { Button } from '@/components/ui/button';
import { UploadCloud } from 'lucide-react';

interface MediaUploadWidgetProps {
  onUploadSuccess: (publicId: string, secureUrl: string) => void;
}

export function MediaUploadWidget({ onUploadSuccess }: MediaUploadWidgetProps) {
  return (
    <CldUploadWidget
      uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'tasks_preset'}
      options={{
        maxFiles: 1,
        maxFileSize: 10485760, // Batas 10 MB per file
        clientAllowedFormats: ['png', 'jpg', 'jpeg', 'webp'],
        sources: ['local', 'camera', 'url'],
      }}
      onSuccess={(result) => {
        if (
          result.info &&
          typeof result.info === 'object' &&
          'public_id' in result.info &&
          'secure_url' in result.info
        ) {
          onUploadSuccess(String(result.info.public_id), String(result.info.secure_url));
        }
      }}
    >
      {({ open }) => (
        <Button
          type="button"
          variant="outline"
          onClick={() => open()}
          className="gap-2 text-xs font-semibold"
        >
          <UploadCloud className="w-4 h-4 text-indigo-500" />
          Unggah Lampiran Gambar
        </Button>
      )}
    </CldUploadWidget>
  );
}`,
              language: "tsx",
              caption: "Implementasi komponen Client-Side CldUploadWidget dengan pembatasan format dan ukuran."
            },
            {
              label: "Unsigned Upload Presets vs Signed Upload Presets (HMAC SHA-1 Signature)",
              text: "1. Unsigned Upload Presets:\n" +
                    "- Tidak memerlukan tanda tangan server.\n" +
                    "- Cukup menyertakan string preset publik (misal: `tasks_preset`).\n" +
                    "- Kelebihan: implementasi sangat cepat dan mudah.\n" +
                    "- Kekurangan: siapa pun yang menginspeksi network tab dapat menyalin preset dan mengunggah gambar ke akun Cloudinary Anda hingga kuota habis.\n\n" +
                    "2. Signed Upload Presets (Standar Enterprise):\n" +
                    "- Klien wajib meminta tanda tangan digital (*cryptographic signature*) ke server sebelum mengunggah.\n" +
                    "- Server Action mengecek sesi autentikasi pengguna (`await createClient()`).\n" +
                    "- Server menghitung hash HMAC SHA-1 dari gabungan parameter unggah (timestamp, folder, tags) menggunakan `CLOUDINARY_API_SECRET` yang dirahasiakan di server.\n" +
                    "- Cloudinary memverifikasi signature ini; jika timestamp kedaluwarsa atau hash tidak cocok, unggahan langsung ditolak dengan `401 Unauthorized`.",
              code: `// src/actions/cloudinary.ts
'use server';

import { createClient } from '@/utils/supabase/server';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function generateUploadSignature(folder: string = 'tasks') {
  // 1. Verifikasi autentikasi pengguna via Supabase
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) throw new Error('Unauthorized');

  const timestamp = Math.round(new Date().getTime() / 1000);
  const paramsToSign = {
    folder,
    timestamp,
  };

  // 2. Generate HMAC SHA-1 signature menggunakan secret server
  const signature = cloudinary.utils.api_sign_request(
    paramsToSign,
    process.env.CLOUDINARY_API_SECRET!
  );

  return {
    signature,
    timestamp,
    apiKey: process.env.CLOUDINARY_API_KEY,
  };
}`,
              language: "typescript",
              caption: "Server Action penandatangan signature HMAC SHA-1 terproteksi autentikasi JWT Supabase."
            },
            {
              label: "Arsitektur Schema Supabase: Menyimpan public_id vs Hardcoded URL",
              text: "1. Anti-Pattern: Menyimpan URL Penuh di Database:\n" +
                    "Banyak developer pemula menyimpan string lengkap `https://res.cloudinary.com/kampus/image/upload/v171720/tasks/foto.jpg` ke kolom database. Ini adalah anti-pattern fatal:\n" +
                    "- Jika Anda mengubah Cloud Name atau mengaktifkan Custom Domain (misal `cdn.kampus.ac.id`), seluruh ribuan baris database menjadi *broken link* dan wajib dimigrasi dengan skrip SQL berbahaya.\n" +
                    "- Parameter transformasi terkunci permanen di database dan tidak dapat diubah secara dinamis di level komponen frontend.\n\n" +
                    "2. Best Practice: Simpan Hanya `public_id`:\n" +
                    "Cukup simpan string identifier relatif: `'tasks/foto_v1'`. Di sisi frontend, komponen `<CldImage src={task.image_public_id} />` secara otomatis mengkombinasikan cloud name dari environment variable dan parameter transformasi sesuai kebutuhan antarmuka layar peramban saat itu.",
              code: `-- supabase/migrations/05_tasks_media_schema.sql
-- Tambahkan kolom penyimpanan media terstruktur pada tabel tasks
ALTER TABLE public.tasks
ADD COLUMN IF NOT EXISTS image_public_id TEXT,
ADD COLUMN IF NOT EXISTS image_metadata JSONB DEFAULT '{}'::jsonb;

-- Indeks pencarian jika sistem perlu mencari tugas berdasarkan aset media
CREATE INDEX IF NOT EXISTS idx_tasks_image_public_id 
ON public.tasks(image_public_id) 
WHERE image_public_id IS NOT NULL;`,
              language: "sql",
              caption: "Skema DDL migrasi kolom image_public_id dan image_metadata JSONB di PostgreSQL."
            }
          ],
          comparisonTable: {
            headers: ["Karakteristik", "Unsigned Upload Preset", "Signed Upload Preset (HMAC SHA-1)"],
            rows: [
              ["Kebutuhan Komputasi Server", "0 (Murni di Browser Klien)", "Ringan (1 Server Action untuk hitung Hash)"],
              ["Kerahasiaan Kunci API", "API Secret tidak digunakan", "API Secret aman di lingkungan server Node.js"],
              ["Proteksi Spam / Abuse", "Rendah (Siapapun yang punya preset bisa upload)", "Tinggi (Wajib login & signature bertenggat waktu)"],
              ["Pemberian Tag & Folder Otomatis", "Terbatas pada konfigurasi preset statis", "Dinamis per pengguna (misal folder per user_id)"],
              ["Kasus Penggunaan Ideal", "Aplikasi prototipe, latihan praktek dasar", "Aplikasi skala produksi, portal enterprise"]
            ]
          },
          callout: {
            type: "tip",
            title: "Rekomendasi Pemilihan: Kapan Menggunakan Unsigned vs Signed?",
            text: "Untuk mempercepat eksplorasi di sesi praktek dan prototipe lokal, Anda dapat menggunakan Unsigned Preset. Namun untuk aplikasi produksi komersial dan penugasan akhir berstandar tinggi, selalu gunakan Signed Upload Presets yang diverifikasi melalui Server Action."
          }
        },
        {
          title: "3. Transformasi Gambar Dinamis Berbasis AI & Smart Cropping (<CldImage>)",
          badge: "Pilar 3: AI Transformations & Web Vitals",
          content: "Keunggulan utama Cloudinary dibanding penyimpanan objek mentah biasa (seperti AWS S3 atau Supabase Storage polos) terletak pada kemampuan **Programmable Media Engine** berbasis kecerdasan buatan (*AI-driven image processing*).\n\n" +
                   "Setiap manipulasi gambar—mulai dari deteksi wajah, penghapusan latar belakang, restorasi resolusi super, hingga pengubahan rasio aspek—dapat dieksekusi secara deklaratif melalui parameter URL tanpa perlu menulis script kompresi manual dengan pustaka seperti `Sharp` atau `ImageMagick` di backend.\n\n" +
                   "Pada ekosistem Next.js 16, komponen `<CldImage>` dari pustaka `next-cloudinary` bertindak sebagai pembungkus cerdas di atas komponen inti `next/image`, memberikan skor performa **Google Core Web Vitals** sempurna dengan Cumulative Layout Shift (CLS = 0.00).",
          subpoints: [
            {
              label: "Gravitasi Wajah Otomatis (c_fill, g_face / g_auto) & Rekayasa Aspek Rasio",
              text: "1. Masalah Klasik Headless Avatar:\n" +
                    "Saat foto vertikal (3:4) dipotong menjadi kotak (1:1) dengan cropping tengah biasa (`g_center`), kepala orang sering terpotong di tepi atas, hanya menyisakan bagian leher dan dada. Ini adalah cacat visual yang sering merusak profesionalitas aplikasi profil pengguna.\n\n" +
                    "2. Solusi AI Face Detection (`g_face`):\n" +
                    "Cloudinary menjalankan model Computer Vision pada tier Origin untuk mendeteksi koordinat mata dan wajah manusia di dalam foto. Parameter `c_fill, g_face` memerintahkan algoritma untuk memusatkan bingkai cropping tepat di sekitar wajah dengan margin padding yang seimbang.\n\n" +
                    "3. Gravitasi Salience (`g_auto`):\n" +
                    "Jika gambar tidak memuat wajah manusia (misal: foto produk sepatu, lanskap arsitektur, atau mobil), parameter `g_auto` secara cerdas mendeteksi objek dengan kontras dan detail tertinggi sebagai titik fokus pemotongan.",
              code: `// src/components/users/user-avatar.tsx
'use client';

import { CldImage } from 'next-cloudinary';

export function UserAvatar({ publicId, name }: { publicId?: string; name: string }) {
  if (!publicId) {
    return <div className="w-12 h-12 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold">{name[0]}</div>;
  }

  return (
    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-indigo-500/20 shadow-sm">
      <CldImage
        src={publicId}
        width={96}
        height={96}
        crop="fill"
        gravity="face" // AI Face Detection: Wajah selalu berada di tengah avatar!
        format="auto"
        quality="auto"
        alt={\`Avatar \${name}\`}
        className="object-cover w-full h-full"
      />
    </div>
  );
}`,
              language: "tsx",
              caption: "Implementasi avatar pengguna anti-terpotong memanfaatkan crop='fill' dan gravity='face'."
            },
            {
              label: "Generative AI Features: Generative Fill, Background Removal & Colorize",
              text: "1. Generative Fill (`b_gen_fill`):\n" +
                    "Terkadang pengguna mengunggah foto vertikal, namun desain aplikasi membutuhkan banner lanskap horizontal (16:9). Alih-alih menambahkan bar hitam jelek di kiri dan kanan (*pillarbox*), model difusi AI Cloudinary dapat melakukan *outpainting*—mengisi ruang kosong di samping foto dengan pemandangan latar belakang sintetis yang menyatu secara alami!\n\n" +
                    "2. AI Background Removal (`e_background_removal`):\n" +
                    "Menghilangkan latar belakang ruangan yang berantakan dari foto produk atau avatar secara instan, menghasilkan file PNG/WebP transparan murni dalam satu parameter URL.\n\n" +
                    "3. Generative Replace (`e_gen_replace`):\n" +
                    "Mengganti objek spesifik di dalam foto menggunakan instruksi prompt teks (misal: mengganti warna baju atau latar belakang cuaca).",
              code: `// Contoh Sintaks URL Cloudinary Generative AI
// 1. Generative Fill: Mengubah foto produk 1:1 menjadi banner 16:9 tanpa black bars
https://res.cloudinary.com/kampus/image/upload/c_pad,b_gen_fill,ar_16:9,w_1200/products/shoes.jpg

// 2. AI Background Removal: Menghapus latar belakang secara transparan
https://res.cloudinary.com/kampus/image/upload/e_background_removal/products/headphone.png`,
              language: "text",
              caption: "Transformasi Generative Fill dan Background Removal langsung via parameter URL Cloudinary."
            },
            {
              label: "Optimasi Next.js 16 <CldImage>: Remote Patterns, Responsive Srcset & Placeholder Blur",
              text: "1. Konfigurasi `next.config.ts` (remotePatterns):\n" +
                    "Next.js 16 mewajibkan deklarasi domain eksternal di file konfigurasi root untuk mencegah serangan SSRF (Server-Side Request Forgery). Kita wajib mendaftarkan host `res.cloudinary.com`.\n\n" +
                    "2. Otomatisasi Atribut `srcset` Responsif:\n" +
                    "Komponen `<CldImage>` membaca viewport layar peramban dan secara otomatis menghasilkan puluhan variasi lebar gambar (`w_390`, `w_768`, `w_1200`). Smartphone hanya mengunduh gambar 48 KB, sedangkan monitor 4K mengunduh gambar resolusi tinggi, menghemat bandwidth seluler pengguna secara masif.\n\n" +
                    "3. Low Quality Image Placeholder (LQIP) Blur-up (Zero CLS):\n" +
                    "Dengan menyertakan prop `placeholder=\"blur\"`, `<CldImage>` secara otomatis meminta siluet gambar berukuran sangat mini (~800 byte) dengan efek blur ekstrem. Kontainer gambar langsung mengunci dimensinya di DOM sejak frame pertama (CLS = 0.00), lalu bertransisi mulus (*fade-in*) saat gambar utama selesai diunduh.",
              code: `// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
};

export default nextConfig;`,
              language: "typescript",
              caption: "Konfigurasi remotePatterns di next.config.ts Next.js 16 untuk domain Cloudinary."
            }
          ],
          comparisonTable: {
            headers: ["Fitur Transformasi", "Pemrosesan Tradisional di Node.js", "AI Media Engine (next-cloudinary)"],
            rows: [
              ["Deteksi Titik Fokus", "Manual (Koordinat X/Y kaku)", "AI Face Detection (g_face) & Salience (g_auto)"],
              ["Kebutuhan CPU Server", "Berat (Sharp/Canvas memakan RAM FaaS)", "0% (Dikomputasi di GPU klaster Cloudinary)"],
              ["Generative AI Fill", "Harus integrasi API model terpisah", "Native 1 baris URL (b_gen_fill)"],
              ["Format & Kualitas", "Harus generate WebP dan JPEG terpisah", "Otomatisasi runtime (f_auto, q_auto)"],
              ["Respon Core Web Vitals", "Manual hitung srcset & blur placeholder", "Built-in otomatis via komponen <CldImage>"]
            ]
          },
          callout: {
            type: "info",
            title: "Kunci Core Web Vitals Hijau: Selalu Tentukan Width & Height",
            text: "Saat menggunakan <CldImage>, selalu sertakan prop 'width' dan 'height' numerik atau gunakan 'fill' dengan kontainer CSS berukuran tetap ('relative aspect-video'). Hal ini menjamin peramban mengalokasikan ruang layout sebelum gambar selesai diunduh, mengeliminasi Cumulative Layout Shift (CLS) secara total."
          }
        },
        {
          title: "4. Keamanan Aset Media, Manajemen Siklus Hidup, & Webhook Notification",
          badge: "Pilar 4: Keamanan & Siklus Hidup Aset",
          content: "Mengunggah aset media ke cloud hanyalah separuh dari siklus hidup rekayasa perangkat lunak. Separuh lainnya yang sering dilupakan pengembang adalah **tata kelola akses data pribadi (*data privacy*)** dan **pembersihan aset sampah (*lifecycle garbage collection*)**.\n\n" +
                   "Tidak semua gambar boleh diakses bebas oleh publik melalui internet terbuka. Dokumen pribadi seperti bukti pembayaran perbankan, kartu identitas, dan lampiran tugas rahasia wajib diproteksi menggunakan tautan bertanda tangan bertenggat waktu (*expiring signed URLs*).\n\n" +
                   "Selain itu, ketika seorang pengguna menghapus tugas atau akun di aplikasi, aset fisik di Cloudinary harus dihapus secara sinkron untuk mencegah akumulasi *Zombie Files* yang terus membebani kuota dan biaya penyimpanan bulanan.",
          subpoints: [
            {
              label: "Access Control: Public vs Authenticated vs Restricted Assets",
              text: "1. Tiga Mode Delivery Cloudinary:\n" +
                    "- **`upload` (Public)**: Aset dapat diakses oleh siapa saja yang memiliki URL publik. Cocok untuk logo aplikasi, avatar profil publik, dan cover postingan blog.\n" +
                    "- **`authenticated` (Expiring Signed URL)**: Aset disimpan di bucket privat. URL pengiriman wajib menyertakan token hash kriptografis dan parameter kedaluwarsa waktu UNIX (`t_1717204800`). Link hanya valid selama durasi tertentu (misal 10 menit).\n" +
                    "- **`private` (Restricted)**: Aset diblokir dari seluruh akses URL langsung; hanya dapat diunduh melalui API Admin atau IP Whitelist.\n\n" +
                    "2. Menghasilkan Tautan Privat Sementara di Server Component:\n" +
                    "Saat pengguna membuka detail dokumen rahasia, Server Component Next.js memverifikasi otorisasi RLS, lalu menggunakan SDK `cloudinary.url()` dengan opsi `sign_url: true` dan `expires_at` untuk menerbitkan link temporer.",
              code: `// src/actions/media-access.ts
'use server';

import { createClient } from '@/utils/supabase/server';
import { v2 as cloudinary } from 'cloudinary';

export async function getPrivateDocumentUrl(publicId: string): Promise<string> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');

  // URL sah hanya selama 15 menit (900 detik)
  const expiresAt = Math.floor(Date.now() / 1000) + 900;

  const signedUrl = cloudinary.url(publicId, {
    type: 'authenticated',
    sign_url: true,
    expires_at: expiresAt,
    secure: true,
  });

  return signedUrl;
}`,
              language: "typescript",
              caption: "Server Action penerbitan Expiring Signed URL untuk dokumen lampiran privat."
            },
            {
              label: "Lifecycle & Cleanup: Otomasi Penghapusan Aset Cloudinary saat Row Supabase Dihapus",
              text: "1. Masalah File Zombie (*Orphan Assets*):\n" +
                    "Jika kita hanya mengeksekusi `DELETE FROM tasks WHERE id = taskId` di database Supabase, baris database memang terhapus, tetapi file gambar seukuran 4 MB tetap tersimpan abadi di Cloudinary CDN. Setelah berbulan-bulan, ribuan file sampah tak bertuan (*zombie assets*) ini akan menghabiskan kuota kredit akun Anda.\n\n" +
                    "2. Strategi Two-Phase Cleanup di Server Action:\n" +
                    "Sebelum baris data dihapus dari Supabase, Server Action wajib mengambil `image_public_id` dari baris terkait, memanggil API penghapusan `cloudinary.uploader.destroy(public_id)`, lalu setelah Cloudinary mengonfirmasi `{ result: 'ok' }`, baris data di Supabase baru dihapus secara bersih.",
              code: `// src/actions/tasks-with-media.ts
'use server';

import { createClient } from '@/utils/supabase/server';
import { v2 as cloudinary } from 'cloudinary';
import { revalidatePath } from 'next/cache';

export async function deleteTaskWithMediaAction(taskId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: 'Unauthorized' };

  // 1. Ambil public_id gambar yang tersimpan sebelum row dihapus
  const { data: task } = await supabase
    .from('tasks')
    .select('image_public_id, user_id')
    .eq('id', taskId)
    .single();

  if (!task || task.user_id !== user.id) {
    return { success: false, error: 'Tugas tidak ditemukan atau akses ditolak' };
  }

  // 2. Hapus aset fisik di Cloudinary jika tugas memiliki gambar lampiran
  if (task.image_public_id) {
    try {
      await cloudinary.uploader.destroy(task.image_public_id);
    } catch (cldErr) {
      console.error('Peringatan: Gagal menghapus aset di Cloudinary:', cldErr);
    }
  }

  // 3. Hapus baris data dari PostgreSQL Supabase
  await supabase.from('tasks').delete().eq('id', taskId);

  revalidatePath('/tasks');
  return { success: true };
}`,
              language: "typescript",
              caption: "Server Action penghapusan dua fase untuk mencegah penumpukan file zombie di Cloudinary."
            },
            {
              label: "Audit Penggunaan Kuota, Rate Limiting & Webhook Asinkron Cloudinary",
              text: "1. Model Kuota Kredit Cloudinary:\n" +
                    "Akun gratis Cloudinary menyediakan 25 Kredit per bulan. 1 Kredit setara dengan salah satu dari:\n" +
                    "- 1.000 transformasi gambar biasa.\n" +
                    "- 1 GB penyimpanan data (storage).\n" +
                    "- 1 GB bandwidth pengiriman CDN (egress).\n\n" +
                    "2. Webhook Transformasi Asinkron:\n" +
                    "Untuk operasi berat seperti AI Generative Fill atau transkoding video panjang, Cloudinary tidak memprosesnya secara sinkron. Cloudinary menerima request dan mengembalikan status pending, lalu mengirimkan HTTP POST Webhook ke Route Handler aplikasi Anda (`/api/webhooks/cloudinary`) saat hasil render selesai.\n\n" +
                    "3. Verifikasi Keaslian Webhook Signature:\n" +
                    "Aplikasi wajib memverifikasi header `X-Cld-Signature` menggunakan SHA-1/SHA-256 untuk memastikan notifikasi benar-benar berasal dari server Cloudinary, bukan injeksi data palsu dari peretas.",
              code: `// src/app/api/webhooks/cloudinary/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

export async function POST(req: NextRequest) {
  const bodyText = await req.text();
  const timestamp = req.headers.get('x-cld-timestamp') || '';
  const signature = req.headers.get('x-cld-signature') || '';

  // Verifikasi keaslian signature webhook Cloudinary
  const isValid = cloudinary.utils.verifyNotificationSignature(
    bodyText,
    timestamp,
    signature,
    process.env.CLOUDINARY_API_SECRET!
  );

  if (!isValid) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const payload = JSON.parse(bodyText);
  // Tangani event pemrosesan media asinkron (misal: perbarui status database)
  console.log('Webhook Cloudinary terverifikasi:', payload.public_id);

  return NextResponse.json({ received: true });
}`,
              language: "typescript",
              caption: "Route Handler penerima Webhook Cloudinary dengan verifikasi tanda tangan kriptografis."
            }
          ],
          comparisonTable: {
            headers: ["Fitur Keamanan", "Public Delivery (/upload)", "Authenticated Delivery (/authenticated)"],
            rows: [
              ["Aksesibilitas Tautan", "Terbuka untuk seluruh internet", "Terkunci (Hanya pengguna dengan signed URL)"],
              ["Masa Berlaku URL", "Permanen tanpa batas", "Sementara (Dikonfigurasi via timestamp expires_at)"],
              ["Parameter Tanda Tangan", "Tidak ada parameter signature", "Memuat token kriptografis HMAC di URL"],
              ["Penyimpanan Fisik Cloud", "Folder bucket publik", "Folder bucket terproteksi akses privat"],
              ["Contoh Kasus Nyata", "Logo aplikasi, avatar sosial, hero banner", "KTP pengguna, slip gaji, riwayat rekam medis"]
            ]
          },
          callout: {
            type: "warning",
            title: "Peringatan Keamanan Privasi: Jangan Simpan Dokumen Sensitif di Folder Publik",
            text: "Secara default, <CldUploadWidget> menyimpan file dengan mode 'upload' (publik). Jika aplikasi Anda memproses data sensitif (KTP, bukti transfer finansial, dokumen nilai), pastikan mengonfigurasi delivery type menjadi 'authenticated' dan buat Server Action penerbitan Expiring Signed URL untuk membatasi akses."
          }
        }
      ]
    },
    references: [
      { title: "Next Cloudinary Official Documentation & Recipes", url: "https://next-cloudinary.spacejelly.dev/", source: "Cloudinary" },
      { title: "Cloudinary Programmable Media API Reference", url: "https://cloudinary.com/documentation/image_transformations", source: "Cloudinary" },
      { title: "Google Web Vitals: Optimizing Largest Contentful Paint (LCP) & CLS", url: "https://web.dev/explore/fast", source: "Google Chrome Developers" },
      { title: "Next.js 16 Image Optimization & Remote Patterns Guide", url: "https://nextjs.org/docs/app/building-your-application/optimizing/images", source: "Next.js Official" }
    ],
    lab: {
      prerequisites: [
        "Repositori Proyek Akhir aktif pasca-UTS (Modul 1 s.d. 9) dengan Next.js 16 App Router dan Supabase CRUD",
        "Akun Cloudinary aktif dengan Cloud Name, API Key, dan API Secret terkonfigurasi di console.cloudinary.com",
        "Unsigned Upload Preset (misal: 'tasks_preset') telah dibuat di Cloudinary Dashboard ➔ Settings ➔ Upload",
        "Pustaka Lucide React dan komponen Button / Card / Dialog Shadcn UI terkonfigurasi di proyek"
      ],
      warningZone: {
        title: "Peringatan Arsitektur: Cegah 413 Payload Too Large & Hindari Hardcoded URL di Database",
        desc: "DILARANG KERAS mengunggah file biner gambar mentah melalui Server Action Next.js (formData.get('file')) karena akan membentur batasan ketat Vercel 4.5MB Payload Too Large! Wajib gunakan Direct Client Upload via <CldUploadWidget>. Selain itu, di tabel database Supabase, simpan HANYA string 'image_public_id' (bukan URL lengkap) agar transformasi gambar di frontend dapat dimutasi secara dinamis tanpa migrasi database."
      },
      steps: [
        {
          stepNumber: 1,
          badge: "Instalasi & Konfigurasi Kredensial",
          instruction: "Pemasangan Paket next-cloudinary + cloudinary dan Pengaturan Environment Variables",
          code: `npm install next-cloudinary cloudinary

# Tambahkan kredensial di .env.local (lalu restart npm run dev):
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="tasks_preset"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"`,
          language: "bash",
          explanation: "next-cloudinary mengintegrasikan komponen CldUploadWidget dan CldImage yang dioptimalkan untuk Next.js App Router.",
          actionType: "manual",
          targetPromptStep: 1
        },
        {
          stepNumber: 2,
          badge: "Keamanan Domain Eksternal",
          instruction: "Konfigurasi remotePatterns di next.config.ts untuk Domain Cloudinary",
          code: `import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
};

export default nextConfig;`,
          language: "typescript",
          explanation: "Next.js 16 mewajibkan deklarasi domain remotePatterns untuk mencegah serangan SSRF dan mengizinkan rendering aset dari res.cloudinary.com.",
          actionType: "manual",
          targetPromptStep: 1
        },
        {
          stepNumber: 3,
          badge: "Migrasi Database Supabase",
          instruction: "Menambahkan Kolom image_public_id pada Tabel tasks di Supabase",
          code: `-- Eksekusi di Supabase SQL Editor:
ALTER TABLE public.tasks
ADD COLUMN IF NOT EXISTS image_public_id TEXT,
ADD COLUMN IF NOT EXISTS image_metadata JSONB DEFAULT '{}'::jsonb;

CREATE INDEX IF NOT EXISTS idx_tasks_image_public_id 
ON public.tasks(image_public_id) 
WHERE image_public_id IS NOT NULL;`,
          language: "sql",
          explanation: "Menyimpan public_id (~30 byte string) menjaga ukuran PostgreSQL tetap ramping dan memungkinkan mutasi parameter transformasi secara bebas di frontend.",
          actionType: "manual",
          targetPromptStep: 2
        },
        {
          stepNumber: 4,
          badge: "Komponen Unggah Klien",
          instruction: "Merakit Komponen Upload Widget Klien (src/components/media/media-upload-widget.tsx)",
          code: `'use client';

import { CldUploadWidget } from 'next-cloudinary';
import { Button } from '@/components/ui/button';
import { UploadCloud } from 'lucide-react';

interface MediaUploadWidgetProps {
  onUploadSuccess: (publicId: string, secureUrl: string) => void;
}

export function MediaUploadWidget({ onUploadSuccess }: MediaUploadWidgetProps) {
  return (
    <CldUploadWidget
      uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'tasks_preset'}
      options={{
        maxFiles: 1,
        maxFileSize: 10485760, // 10 MB limit
        clientAllowedFormats: ['png', 'jpg', 'jpeg', 'webp'],
        sources: ['local', 'camera', 'url'],
      }}
      onSuccess={(result) => {
        if (
          result.info &&
          typeof result.info === 'object' &&
          'public_id' in result.info &&
          'secure_url' in result.info
        ) {
          onUploadSuccess(String(result.info.public_id), String(result.info.secure_url));
        }
      }}
    >
      {({ open }) => (
        <Button
          type="button"
          variant="outline"
          onClick={() => open()}
          className="gap-2 text-xs font-semibold"
        >
          <UploadCloud className="w-4 h-4 text-indigo-500" />
          Pilih / Unggah Gambar
        </Button>
      )}
    </CldUploadWidget>
  );
}`,
          language: "tsx",
          explanation: "Komponen leaf yang membuka modal upload Cloudinary resmi dan mengembalikan public_id setelah gambar berhasil tersimpan di CDN.",
          actionType: "manual",
          targetPromptStep: 3
        },
        {
          stepNumber: 5,
          badge: "Komponen Tampilan Media & AI Crop",
          instruction: "Merakit Komponen Kartu Tugas dengan <CldImage> (src/components/tasks/task-card-media.tsx)",
          code: `'use client';

import { CldImage } from 'next-cloudinary';

const BLUR_DATA_URL =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjMzOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTRlNGU3Ii8+PC9zdmc+';

export function TaskCardMedia({ publicId, title }: { publicId?: string | null; title: string }) {
  if (!publicId) return null;

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 mt-2">
      <CldImage
        src={publicId}
        width={600}
        height={338}
        crop="fill"
        gravity="auto" // AI Smart Subject Detection!
        format="auto"  // f_auto: WebP/AVIF otomatis
        quality="auto" // q_auto: Kompresi perseptual SSIM
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL} // Wajib disuplai agar next/image tidak melempar error runtime!
        alt={\`Cover untuk \${title}\`}
        className="object-cover w-full h-full transition-transform hover:scale-105 duration-300"
      />
    </div>
  );
}`,
          language: "tsx",
          explanation: "CldImage mengotomasi responsive srcset, AI smart crop (gravity='auto'), dan blur-up placeholder untuk menjaga Google Core Web Vitals hijau.",
          actionType: "manual",
          targetPromptStep: 4
        },
        {
          stepNumber: 6,
          badge: "Server Action Dua Fase",
          instruction: "Merakit Server Actions Simpan & Pembersihan Dua Fase Cloudinary + Supabase (src/actions/tasks-media.ts)",
          code: `'use server';

import { createClient } from '@/utils/supabase/server';
import { v2 as cloudinary } from 'cloudinary';
import { revalidatePath } from 'next/cache';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function resolveTargetProjectId(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string
): Promise<string | null> {
  const byUser = await supabase.from('projects').select('id').eq('user_id', userId).limit(1).maybeSingle();
  if (byUser.data?.id) return byUser.data.id;

  const byProfile = await supabase.from('projects').select('id').eq('profile_id', userId).limit(1).maybeSingle();
  if (byProfile.data?.id) return byProfile.data.id;

  const anyProject = await supabase.from('projects').select('id').limit(1).maybeSingle();
  if (anyProject.data?.id) return anyProject.data.id;

  // Pastikan baris profiles ada sebelum membuat proyek fallback agar FK projects -> profiles aman
  await supabase.from('profiles').upsert({ id: userId, full_name: 'Explorer' }, { onConflict: 'id', ignoreDuplicates: true });
  const createdByUser = await supabase
    .from('projects')
    .insert({ title: 'Proyek Utama (General)', user_id: userId })
    .select('id')
    .maybeSingle();
  if (createdByUser.data?.id) return createdByUser.data.id;

  const createdByProfile = await supabase
    .from('projects')
    .insert({ title: 'Proyek Utama (General)', profile_id: userId })
    .select('id')
    .maybeSingle();
  return createdByProfile.data?.id ?? null;
}

export async function createTaskWithMediaAction(payload: {
  title: string;
  description?: string;
  imagePublicId?: string | null;
}) {
  const title = payload.title?.trim();
  if (!title || title.length < 3) {
    return { success: false, error: 'Judul tugas wajib diisi minimal 3 karakter.' };
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: 'Unauthorized: silakan login terlebih dahulu.' };

  const projectId = await resolveTargetProjectId(supabase, user.id);
  const insertData: Record<string, unknown> = {
    title,
    description: payload.description?.trim() || null,
    status: 'todo',
    user_id: user.id,
    image_public_id: payload.imagePublicId || null,
  };
  if (projectId) insertData.project_id = projectId;

  const { data, error } = await supabase
    .from('tasks')
    .insert(insertData)
    .select('id, image_public_id')
    .single();
  if (error || !data) {
    return { success: false, error: error?.message || 'Gagal menyimpan tugas ke database.' };
  }

  revalidatePath('/tasks');
  revalidatePath('/tasks/kanban');
  return { success: true, data };
}

export async function attachTaskMediaAction(
  taskId: string,
  imagePublicId: string,
  imageMetadata?: Record<string, unknown> | null
) {
  if (!imagePublicId?.trim()) {
    return { success: false, error: 'imagePublicId wajib diisi.' };
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: 'Unauthorized' };

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).maybeSingle();
  const isAdmin = profile?.role === 'admin';

  const { data: existingTask } = await supabase
    .from('tasks')
    .select('id, user_id')
    .eq('id', taskId)
    .maybeSingle();

  if (!existingTask || (!isAdmin && existingTask.user_id !== null && existingTask.user_id !== user.id)) {
    return { success: false, error: 'Tugas tidak ditemukan atau akses ditolak' };
  }

  const { data: updated, error } = await supabase
    .from('tasks')
    .update({
      image_public_id: imagePublicId.trim(),
      image_metadata: imageMetadata ?? {},
    })
    .eq('id', taskId)
    .select('id, image_public_id')
    .maybeSingle();

  if (error || !updated) {
    return { success: false, error: error?.message || 'Gagal menyimpan public_id ke tabel tasks.' };
  }

  revalidatePath('/tasks');
  revalidatePath('/tasks/kanban');
  return { success: true, data: updated };
}

export async function deleteTaskWithMediaAction(taskId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: 'Unauthorized' };

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).maybeSingle();
  const isAdmin = profile?.role === 'admin';

  // 1. Ambil public_id gambar sebelum baris dihapus
  const { data: task } = await supabase
    .from('tasks')
    .select('image_public_id, user_id')
    .eq('id', taskId)
    .single();

  if (!task || (!isAdmin && task.user_id !== null && task.user_id !== user.id)) {
    return { success: false, error: 'Tugas tidak ditemukan atau akses ditolak' };
  }

  // 2. Hapus aset fisik di Cloudinary (Cegah file zombie!)
  if (task.image_public_id && process.env.CLOUDINARY_API_SECRET) {
    try {
      await cloudinary.uploader.destroy(task.image_public_id);
    } catch (err) {
      console.error('Peringatan: Gagal hapus aset Cloudinary:', err);
    }
  }

  // 3. Hapus baris data dari PostgreSQL Supabase
  const { error: deleteError } = await supabase.from('tasks').delete().eq('id', taskId);
  if (deleteError) return { success: false, error: deleteError.message };

  revalidatePath('/tasks');
  revalidatePath('/tasks/kanban');
  return { success: true };
}`,
          language: "typescript",
          explanation: "Server Action menghapus file biner di Cloudinary sebelum menghapus baris di PostgreSQL, mencegah penumpukan file zombie dan lonjakan biaya storage.",
          actionType: "manual",
          targetPromptStep: 5
        }
      ],
      aiPromptTemplate: {
        role: "Senior Full-Stack Media Architect & Next.js 16 / Cloudinary Specialist",
        prompt: `Bertindaklah sebagai Senior Full-Stack Media Architect & Next.js 16 Specialist. Kita sedang mengimplementasikan pipeline manajemen media modern terintegrasi Cloudinary pada aplikasi "The Serverless Odyssey" pasca-UTS (Minggu 10).

PERIKSA & INSTALL DEPENDENCY + ENV TERLEBIH DAHULU:
1. Periksa apakah paket 'next-cloudinary' dan 'cloudinary' sudah terinstal di package.json. Jika belum, jalankan terminal:
   'npm install next-cloudinary cloudinary'
2. Periksa berkas '.env.local'. Pastikan 4 variabel berikut terdefinisi (isi placeholder bila belum ada dan ingatkan user mengisi nilai asli dari Cloudinary Console lalu restart 'npm run dev'):
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET.

PERINGATAN KRUSIAL: DETEKSI STRUKTUR PROYEK & INTEGRASI END-TO-END LANGSUNG (DILARANG MEMINTA KONFIRMASI):
1. DETEKSI RUTE & KOMPONEN EKSISTING: Periksa apakah halaman daftar tugas berada di 'src/app/(dashboard)/tasks/page.tsx' atau 'src/app/tasks/page.tsx', serta cek komponen form ('create-task-form.tsx' / 'task-form.tsx') dan list/grid ('animated-task-grid.tsx' atau kartu inline) yang sedang dipakai.
2. Dilarang keras hanya membuat berkas komponen di folder 'src/components/media/' lalu berhenti atau bertanya!
   Anda WAJIB LANGSUNG membuat/memperbarui next.config.ts (remotePatterns), migrasi SQL Supabase, komponen upload widget, komponen render gambar CldImage, Server Actions, DAN SEKALIGUS MENYAMBUNGKANNYA ke form & daftar tugas eksisting di halaman '/tasks', memperbarui tipe Task ('image_public_id?: string | null'), serta memperbarui Landing Page 'src/app/page.tsx' (tetap sediakan akses ke '/tasks' & '/tasks/kanban').
Eksekusi seluruh pembuatan dan perakitan berkas secara mandiri (autonomous) TANPA MEMINTA KONFIRMASI!

BATASAN ARSITEKTURAL & TEKNIS (NEXT.JS 16 & REACT 19):
1. Next.js 16 App Router: Dilarang keras menambahkan 'use client' di file src/app/page.tsx atau tasks/page.tsx. Pertahankan Server Components untuk fetching data langsung ke Supabase!
2. Zero-Compute Direct Upload: DILARANG mengunggah biner gambar melalui Server Action (formData.get('file')). Seluruh unggahan gambar wajib melewati browser direct client upload via <CldUploadWidget> (gunakan tombol type="button", folder "tasks", multiple: false, resourceType: "image", dan type-narrowing ketat pada callback onSuccess).
3. Database Best Practice & Integritas Skema Modul 4–9:
   - Simpan HANYA string 'image_public_id' di tabel 'tasks' Supabase (JANGAN URL penuh!).
   - Kolom 'tasks.project_id' bertipe NOT NULL dan 'tasks.status' ber-CHECK ('todo', 'in_progress', 'done')! Maka 'createTaskWithMediaAction' WAJIB me-resolve 'project_id' (cek 'projects.user_id' atau 'projects.profile_id', atau buat proyek default jika kosong), memakai 'status: "todo"', dan memeriksa error insert Supabase!
4. Remote Patterns: Pastikan domain 'res.cloudinary.com' terdaftar di images.remotePatterns pada 'next.config.ts'.
5. Optimasi Media Anti-Crash Next.js 16: <CldImage> WAJIB menyertakan 'blurDataURL' (string SVG shimmer base64 valid) bersama 'placeholder="blur"' agar Next.js 16 TIDAK melempar runtime error "missing blurDataURL property"! Sertakan juga 'format="auto"', 'quality="auto"', 'crop="fill"', dan 'gravity="auto"'.
6. Lifecycle Two-Phase Cleanup: Fungsi 'deleteTaskWithMediaAction' wajib mendukung RBAC ('admin' atau pemilik task), memanggil 'cloudinary.uploader.destroy(public_id)' jika ada 'image_public_id', lalu menghapus baris Supabase sambil mengecek error delete, serta memanggil 'revalidatePath("/tasks")' dan 'revalidatePath("/tasks/kanban")'.
7. Gunakan token semantik Tailwind CSS (bg-card, border-border, text-card-foreground) yang konsisten mendukung Dark Mode dan Light Mode.

TARGET STRUKTUR BERKAS YANG DIBANGUN & DIINTEGRASIKAN:
1. BERKAS 1: next.config.ts (UPDATE REMOTE PATTERNS)
   - Daftarkan domain 'res.cloudinary.com' pada images.remotePatterns agar komponen gambar dapat merender aset Cloudinary secara aman.
2. BERKAS 2: supabase/migrations/05_tasks_media_schema.sql
   - Tambahkan kolom 'image_public_id TEXT' dan 'image_metadata JSONB DEFAULT \\'{}\\'::jsonb' pada tabel 'public.tasks', serta buat indeks pencarian 'idx_tasks_image_public_id'.
3. BERKAS 3: src/components/media/media-upload-widget.tsx
   - Client Component ('use client') merender <CldUploadWidget> (uploadPreset dari NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'tasks_preset', batas 10MB, png/jpg/jpeg/webp, multiple: false, resourceType: 'image', folder: 'tasks'), gunakan useRef untuk menyimpan callback onSuccess agar tidak stale, narrowing type-safe di onSuccess, tombol type="button", serta preview gambar mini + badge public_id + tombol Hapus/Ganti jika sudah terunggah.
4. BERKAS 4: src/components/tasks/task-card-media.tsx
   - Client Component ('use client') merender <CldImage> dengan aspect-video, width={600}, height={338}, crop="fill", gravity="auto", format="auto", quality="auto", placeholder="blur", dan blurDataURL={SHIMMER_BLUR_DATA_URL} wajib agar 0 error runtime dan CLS = 0.00.
5. BERKAS 5: src/actions/tasks-media.ts
   - Server Actions ('use server'):
     * 'createTaskWithMediaAction' (validasi judul >= 3, auth.getUser(), auto-resolve project_id aman user_id/profile_id + upsert profiles fallback, status 'todo', simpan image_public_id, pakai .select('id, image_public_id').single() & cek DB error)
     * 'attachTaskMediaAction(taskId, imagePublicId)' (memungkinkan langsung melampirkan/mengganti foto pada tugas yang sudah ada dan menyimpan image_public_id ke Supabase seketika setelah upload Cloudinary selesai!)
     * 'deleteTaskWithMediaAction' (cek user/admin RBAC, destroy aset Cloudinary, hapus row DB, revalidate '/tasks' & '/tasks/kanban').
6. BERKAS 6: .../tasks/page.tsx & Komponen Form/Grid Eksisting (INTEGRASI WAJIB!)
   - Perbarui form pembuatan tugas agar memuat <MediaUploadWidget /> + pratinjau foto, wajib meneruskan 'imagePublicId' ke 'createTaskWithMediaAction' (JANGAN sampai tersaring/terbuang oleh skema Zod lama createTaskAction!), reset state setelah submit & panggil 'router.refresh()'.
   - Perluas interface Task agar mendukung 'image_public_id?: string | null', pasang <TaskCardMedia /> + tombol 'Lampirkan / Ganti Foto' (via attachTaskMediaAction) + tombol hapus dua-fase pada tiap kartu tugas.
7. BERKAS 7: src/app/page.tsx (ROOT NAVIGATION RULE)
   - Perbarui Landing Page root '/' dengan badge 'Minggu 10 · Cloudinary AI Media CDN' dan tombol Hero CTA menuju '/tasks' serta '/tasks/kanban'.`,
        tip: "Pastikan selalu menyertakan konfigurasi remotePatterns di next.config.ts dan simpan hanya public_id di database Supabase agar URL gambar dapat dimutasi secara dinamis tanpa migrasi database.",
        outcome: {
          hasUiImpact: true,
          summary: "Merakit sekaligus sistem manajemen media Cloudinary lengkap: instalasi paket, next.config.ts remotePatterns, migrasi SQL image_public_id, widget upload langsung, komponen <CldImage>, Server Actions two-phase cleanup, serta integrasi ke /tasks dan Landing Page /.",
          deliverables: [
            {
              item: "next.config.ts & supabase/migrations/05_tasks_media_schema.sql",
              description: "Whitelist domain res.cloudinary.com serta penambahan kolom image_public_id dan image_metadata JSONB di tabel tasks."
            },
            {
              item: "src/components/media/media-upload-widget.tsx & src/components/tasks/task-card-media.tsx",
              description: "Komponen client <CldUploadWidget> (preview & badge public_id) dan <CldImage> (f_auto, q_auto, gravity='auto', blurDataURL valid)."
            },
            {
              item: "src/actions/tasks-media.ts",
              description: "Server Actions createTaskWithMediaAction, attachTaskMediaAction (tugas eksisting), dan deleteTaskWithMediaAction (two-phase cleanup)."
            },
            {
              item: ".../tasks/page.tsx, Form/Grid eksisting & src/app/page.tsx",
              description: "Integrasi widget unggah di form, tombol 'Lampirkan / Ganti Foto' & cover gambar pada kartu tugas /tasks, serta Hero CTA Landing Page '/'."
            }
          ],
          whereToSee: "Buka http://localhost:3000/ (Hero CTA) dan http://localhost:3000/tasks (form tambah tugas dengan tombol upload Cloudinary & kartu tugas berfoto).",
          uiDescription: "Formulir /tasks memuat tombol upload widget Cloudinary (bypass limit 4.5MB Vercel). Setelah foto diunggah & tugas disimpan, kartu tugas menampilkan thumbnail 16:9 tajam bebas layout shift (CLS 0.00); ketika tugas dihapus, aset di Cloudinary juga ikut musnah."
        },
        steppedPrompts: [
          {
            stepNumber: 1,
            title: "Tahap 1: Instalasi Paket & Konfigurasi remotePatterns di next.config.ts",
            badge: "Tahap 1: CLI & Next.js Config",
            description: "Memasang paket next-cloudinary dan cloudinary, serta mendaftarkan domain res.cloudinary.com pada file konfigurasi next.config.ts.",
            targetFiles: ["package.json", "next.config.ts"],
            manualAction: {
              required: true,
              title: "Ambil Cloud Name & API Keys di Cloudinary Console (Settings ➔ API Keys)",
              location: "Cloudinary Console ➔ Settings ➔ API Keys",
              description: "Sebelum menjalankan aplikasi, Anda wajib mengambil Cloud Name, API Key, dan API Secret dari Console Cloudinary (Settings ➔ API Keys), lalu menempelkannya ke berkas .env.local proyek Next.js 16. Buka simulator interaktif di bawah untuk panduan visual menemukan pengaturan ini di dashboard Cloudinary versi terbaru.",
              simulatorKey: "cloudinary-console",
              note: "⚠️ PENTING: CLOUDINARY_API_SECRET adalah kredensial rahasia server (backend). DILARANG KERAS menambahkan prefix NEXT_PUBLIC_ agar kunci rahasia tidak bocor ke browser publik pengguna!"
            },
            prompt: `Bertindaklah sebagai Full-Stack Next.js Specialist.
Tugas Anda adalah memasang pustaka Cloudinary, menyiapkan variabel environment, dan mengonfigurasi remotePatterns:

1. PERIKSA & INSTAL DEPENDENSI:
   Periksa package.json. Jika belum ada, jalankan terminal CLI:
   npm install next-cloudinary cloudinary

2. VERIFIKASI '.env.local' & '.env.example':
   Pastikan 4 key berikut ada di '.env.local' (pertahankan nilai asli jika user sudah mengisinya, atau tambahkan placeholder bila belum ada) dan pastikan '.env.local' masuk di '.gitignore':
   - NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="..."
   - NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="tasks_preset"
   - CLOUDINARY_API_KEY="..."
   - CLOUDINARY_API_SECRET="..."

3. PERBARUI 'next.config.ts':
   Buka berkas 'next.config.ts' dan tambahkan remotePatterns untuk domain Cloudinary:
   images: {
     remotePatterns: [
       {
         protocol: 'https',
         hostname: 'res.cloudinary.com',
       },
     ],
   }

ATURAN EKSEKUSI TANPA KONFIRMASI:
Eksekusi instalasi, pemeriksaan env, dan pembaruan next.config.ts sekarang secara mandiri!`,
            checkpoint: "Paket next-cloudinary & cloudinary terdaftar di package.json, 4 env Cloudinary tersedia di .env.local, dan next.config.ts memiliki remotePatterns untuk res.cloudinary.com (restart npm run dev jika .env.local baru diubah).",
            tip: "Tanpa remotePatterns, Next.js akan melempar runtime error 'Invalid src prop on next/image' saat merender gambar dari domain eksternal.",
            outcome: {
              hasUiImpact: false,
              summary: "Memasang pustaka next-cloudinary & cloudinary di package.json serta mendaftarkan hostname res.cloudinary.com di next.config.ts.",
              deliverables: [
                {
                  item: "package.json",
                  description: "Menambahkan dependensi next-cloudinary dan cloudinary."
                },
                {
                  item: "next.config.ts",
                  description: "Mengonfigurasi images.remotePatterns dengan protocol 'https' dan hostname 'res.cloudinary.com'."
                }
              ],
              whereToSee: "Belum mengubah tampilan browser. Periksa berkas next.config.ts dan pastikan variabel .env.local Cloudinary sudah terisi.",
              uiDescription: "Berupa konfigurasi paket dan izin domain gambar Next.js. Mencegah crash Invalid src prop saat komponen <CldImage> mulai dirender di Tahap 6."
            }
          },
          {
            stepNumber: 2,
            title: "Tahap 2: Migrasi Skema Database Supabase untuk image_public_id",
            badge: "Tahap 2: Skema PostgreSQL",
            description: "Menyusun berkas migrasi SQL untuk menambahkan kolom image_public_id dan image_metadata pada tabel public.tasks.",
            targetFiles: ["supabase/migrations/05_tasks_media_schema.sql"],
            manualAction: {
              required: true,
              title: "Eksekusi DDL di Supabase SQL Editor",
              location: "Supabase Dashboard ➔ SQL Editor",
              description: "Buka dashboard Supabase ➔ SQL Editor ➔ Jalankan skrip DDL dari supabase/migrations/05_tasks_media_schema.sql untuk menambahkan kolom image_public_id dan indeks pencarian.",
              codeSnippet: {
                code: `ALTER TABLE public.tasks
ADD COLUMN IF NOT EXISTS image_public_id TEXT,
ADD COLUMN IF NOT EXISTS image_metadata JSONB DEFAULT '{}'::jsonb;

CREATE INDEX IF NOT EXISTS idx_tasks_image_public_id 
ON public.tasks(image_public_id) 
WHERE image_public_id IS NOT NULL;`,
                language: "sql"
              },
              simulatorKey: "supabase-sql-editor",
              note: "💡 Tips: Simpan hanya image_public_id (bukan URL penuh) agar transformasi gambar dapat diubah kapan saja di frontend tanpa migrasi database."
            },
            prompt: `Bertindaklah sebagai Database Engineer.
Tugas Anda adalah merancang migrasi skema database Supabase untuk mendukung penyimpanan metadata media:

BUAT BERKAS: 'supabase/migrations/05_tasks_media_schema.sql'
Tuliskan DDL SQL:
1. ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS image_public_id TEXT;
2. ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS image_metadata JSONB DEFAULT '{}'::jsonb;
3. CREATE INDEX IF NOT EXISTS idx_tasks_image_public_id ON public.tasks(image_public_id) WHERE image_public_id IS NOT NULL;

ATURAN EKSEKUSI TANPA KONFIRMASI:
Tulis berkas migrasi SQL ini sekarang secara mandiri tanpa meminta konfirmasi pengguna!`,
            checkpoint: "Tabel tasks memiliki kolom image_public_id bertipe TEXT dan image_metadata bertipe JSONB di Supabase.",
            tip: "Hanya simpan public_id (bukan URL penuh) agar aplikasi bebas memutasi transformasi gambar di frontend tanpa migrasi SQL berulang.",
            outcome: {
              hasUiImpact: false,
              summary: "Membuat skrip migrasi DDL PostgreSQL untuk menambahkan kolom pointer media (image_public_id) dan metadata pada tabel tasks.",
              deliverables: [
                {
                  item: "supabase/migrations/05_tasks_media_schema.sql",
                  description: "Penambahan kolom image_public_id (TEXT), image_metadata (JSONB), dan partial index idx_tasks_image_public_id."
                }
              ],
              whereToSee: "Belum mengubah tampilan browser. Setelah dijalankan di Supabase Dashboard ➔ SQL Editor, cek dua kolom baru di Table Editor (tabel tasks).",
              uiDescription: "Skrip migrasi skema database murni. Menyediakan tempat penyimpanan string public_id Cloudinary untuk tiap baris tugas."
            }
          },
          {
            stepNumber: 3,
            title: "Tahap 3: Merakit Komponen Klien CldUploadWidget (Direct Upload)",
            badge: "Tahap 3: Client Upload Widget",
            description: "Membangun komponen upload widget daun interaktif yang membuka dialog unggah Cloudinary dan mengembalikan public_id.",
            targetFiles: ["src/components/media/media-upload-widget.tsx"],
            manualAction: {
              required: true,
              title: "Pembuatan 'Unsigned Upload Preset' di Cloudinary Console (Settings ➔ Upload)",
              location: "Cloudinary Console ➔ Settings ➔ Upload ➔ Upload presets",
              description: "Komponen <CldUploadWidget> mengunggah file langsung dari browser pengguna ke CDN Cloudinary (bypass server Next.js). Fitur ini WAJIB menggunakan Upload Preset dengan Signing Mode 'Unsigned'. Buka simulator interaktif di bawah untuk mereplikasi langkah pembuatan preset 'tasks_preset' pada Cloudinary Console sebenarnya.",
              simulatorKey: "cloudinary-upload-preset",
              note: "⚠️ PERINGATAN: Jika Signing Mode dibiarkan 'Signed', unggahan dari browser akan gagal dengan error 400 'Upload preset must be specified or signature missing'!"
            },
            prompt: `Bertindaklah sebagai Senior Frontend UI Engineer.
Tugas Anda adalah membangun komponen upload media berbasis <CldUploadWidget>:

BUAT BERKAS: 'src/components/media/media-upload-widget.tsx' ('use client')
1. Impor CldUploadWidget dari 'next-cloudinary'.
2. Impor Button dari '@/components/ui/button' dan UploadCloud, CheckCircle2, Image as ImageIcon, Trash2 dari 'lucide-react'.
3. Menerima props:
   - onUploadSuccess: (publicId: string, secureUrl: string) => void
   - opsional currentPublicId?: string | null
   - opsional currentPreviewUrl?: string | null
   - opsional onRemove?: () => void
4. Konfigurasikan <CldUploadWidget>:
   - Simpan onUploadSuccess di 'const onSuccessRef = useRef(onUploadSuccess)' (sinkronkan tiap render) agar callback onSuccess tidak pernah stale saat modal Cloudinary terbuka!
   - uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'tasks_preset'}
   - options: { maxFiles: 1, multiple: false, resourceType: 'image', folder: 'tasks', maxFileSize: 10485760, clientAllowedFormats: ['png', 'jpg', 'jpeg', 'webp'], sources: ['local', 'camera', 'url'] }
   - onSuccess: Lakukan type narrowing aman (pastikan 'result.info && typeof result.info === "object" && "public_id" in result.info && "secure_url" in result.info'), lalu panggil 'onSuccessRef.current(String(result.info.public_id), String(result.info.secure_url))' (0 tipe any!).
5. Sediakan tombol pemicu WAJIB bertipe 'type="button"' (agar tidak memicu submit form secara tak sengaja!), serta tampilkan preview gambar mini + badge kode 'currentPublicId' + tombol hapus/ganti apabila gambar sudah terunggah.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Rakit komponen klien ini sekarang dengan penanganan error ramah pengguna!`,
            checkpoint: "Komponen MediaUploadWidget terkompilasi tanpa error TypeScript dan siap memicu modal unggah Cloudinary resmi (pastikan NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ada di .env.local & Signing Mode preset adalah Unsigned).",
            tip: "Direct Client Upload mem-bypass server Next.js sepenuhnya (batas hingga 10MB, bebas limit Vercel 4.5MB). Ingat untuk menaruh type=\"button\" pada tombol pemicu dan restart npm run dev jika baru mengedit .env.local.",
            outcome: {
              hasUiImpact: false,
              summary: "Merakit komponen Client Component <MediaUploadWidget /> memakai <CldUploadWidget> untuk unggahan browser langsung ke Cloudinary.",
              deliverables: [
                {
                  item: "src/components/media/media-upload-widget.tsx",
                  description: "Tombol pemicu dialog unggah Cloudinary (batas 10MB, format png/jpg/jpeg/webp) yang mengembalikan publicId & secureUrl."
                }
              ],
              whereToSee: "Belum tampil di halaman web manapun karena komponen belum disematkan ke formulir tugas (baru dipasang ke /tasks di Tahap 6).",
              uiDescription: "Komponen widget terisolasi siap pakai. Saat disambungkan ke TaskForm pada Tahap 6, mengklik tombol ini membuka modal Cloudinary untuk memilih atau menyeret foto."
            }
          },
          {
            stepNumber: 4,
            title: "Tahap 4: Merakit Komponen Tampilan Gambar Teroptimasi <CldImage>",
            badge: "Tahap 4: Responsive CldImage",
            description: "Membangun komponen tampilan gambar responsif dengan AI Smart Cropping, f_auto, q_auto, dan efek blur placeholder.",
            targetFiles: ["src/components/tasks/task-card-media.tsx"],
            manualAction: {
              required: true,
              title: "Inspeksi Media Library & Uji URL Dynamic Transformation di Cloudinary Console",
              location: "Cloudinary Console ➔ Media Library ➔ Asset Inspector",
              description: "Buka simulator Media Library di bawah untuk memahami bagaimana Cloudinary secara cerdas menyusun URL transformasi dinamis (f_auto, q_auto, g_face AI face detection) berdasarkan Public ID yang dirender oleh komponen <CldImage>.",
              simulatorKey: "cloudinary-media-library",
              note: "💡 Tips: Anda tidak perlu menyimpan file hasil crop di storage. Cloudinary melakukan transformasi secara on-the-fly di Edge CDN dan meng-cache hasilnya secara global."
            },
            prompt: `Bertindaklah sebagai Performance Frontend Specialist.
Tugas Anda adalah merakit komponen visualizer aset menggunakan <CldImage>:

BUAT BERKAS: 'src/components/tasks/task-card-media.tsx' ('use client')
1. Impor CldImage dari 'next-cloudinary'.
2. Menerima props 'publicId?: string | null' dan 'title: string'.
3. Jika publicId kosong/null, kembalikan null.
4. Definisikan konstanta base64 SVG placeholder agar Next.js 16 TIDAK melempar error runtime "missing blurDataURL property":
   const BLUR_DATA_URL = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjMzOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTRlNGU3Ii8+PC9zdmc+';
5. Bungkus di dalam div berukuran 'relative w-full aspect-video rounded-xl overflow-hidden border bg-muted'.
6. Render <CldImage>:
   - src={publicId}
   - width={600} height={338}
   - crop=\"fill\"
   - gravity=\"auto\" // AI smart salience / subject detection
   - format=\"auto\"  // f_auto
   - quality=\"auto\" // q_auto
   - placeholder=\"blur\"
   - blurDataURL={BLUR_DATA_URL}
   - alt={\`Cover untuk \${title}\`}
   - className=\"object-cover w-full h-full transition-transform hover:scale-105 duration-300\"

ATURAN EKSEKUSI TANPA KONFIRMASI:
Buat komponen ini dengan styling Tailwind semantik yang mendukung Dark Mode dan Light Mode!`,
            checkpoint: "Komponen TaskCardMedia merender gambar dengan aspek rasio terkunci 16:9, otomatisasi AVIF/WebP, blurDataURL valid (bebas runtime crash Next.js), dan tanpa layout shifting.",
            tip: "Di Next.js 16, penggunaan placeholder=\"blur\" pada gambar remote (termasuk <CldImage>) WAJIB didampingi prop blurDataURL valid agar tidak melempar error runtime.",
            outcome: {
              hasUiImpact: false,
              summary: "Merakit komponen Client Component <TaskCardMedia /> menggunakan <CldImage> untuk merender lampiran foto secara responsif dan teroptimasi CDN.",
              deliverables: [
                {
                  item: "src/components/tasks/task-card-media.tsx",
                  description: "Komponen <CldImage> berkontainer aspect-video (600x338), crop=\"fill\", gravity=\"auto\", format=\"auto\", quality=\"auto\", dan placeholder=\"blur\"."
                }
              ],
              whereToSee: "Belum tampil di browser karena komponen belum dipanggil oleh kartu tugas di /tasks (baru disambungkan pada Tahap 6).",
              uiDescription: "Komponen pratinjau gambar terisolasi tanpa layout shift. Ketika dipasang ke daftar tugas di Tahap 6, foto muncul dalam bingkai 16:9 dengan efek blur-up lalu tajam otomatis."
            }
          },
          {
            stepNumber: 5,
            title: "Tahap 5: Server Actions Pembersihan Dua Fase (Two-Phase Cleanup)",
            badge: "Tahap 5: Lifecycle Server Actions",
            description: "Membangun Server Actions untuk persistensi tugas berlampiran gambar dan penghapusan aset di Cloudinary saat tugas dihapus.",
            targetFiles: ["src/actions/tasks-media.ts"],
            manualAction: {
              required: false,
              title: "100% Diotomasi oleh AI Agent",
              description: "AI Agent akan merakit fungsi Server Action 'deleteTaskWithMediaAction' di src/actions/tasks-media.ts yang secara atomik memanggil cloudinary.uploader.destroy(publicId) untuk mencegah file sampah (zombie files) sebelum menghapus baris dari tabel PostgreSQL Supabase."
            },
            prompt: `Bertindaklah sebagai Backend Next.js Specialist.
Tugas Anda adalah merakit Server Actions untuk siklus hidup media yang kompatibel 100% dengan skema database Supabase (Modul 4–9):

BUAT BERKAS: 'src/actions/tasks-media.ts' ('use server')
1. Impor createClient dari '@/utils/supabase/server' dan revalidatePath dari 'next/cache'.
2. Impor v2 as cloudinary dari 'cloudinary' lalu konfigurasikan cloud_name (NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME), api_key (CLOUDINARY_API_KEY), dan api_secret (CLOUDINARY_API_SECRET).
3. Sediakan helper 'resolveTargetProjectId(supabase, userId)':
   - Cari proyek milik user via .from('projects').select('id').eq('user_id', userId).limit(1).maybeSingle() — jika error/kosong coba .eq('profile_id', userId).limit(1).maybeSingle(), lalu .select('id').limit(1).maybeSingle(). Jika tabel projects benar-benar kosong, lakukan upsert aman pada 'public.profiles' untuk userId dulu lalu sisipkan proyek default 'Proyek Utama (General)' dan pakai ID-nya (menghindari error 23502 NOT NULL pada tasks.project_id maupun FK profiles!).
4. Buat dan ekspor fungsi 'createTaskWithMediaAction(payload: { title: string; description?: string; imagePublicId?: string | null })':
   - Validasi judul minimal 3 karakter.
   - Cek sesi user via 'await supabase.auth.getUser()'. Jika null, return { success: false, error: 'Unauthorized' }.
   - Panggil 'resolveTargetProjectId', lalu insert ke 'public.tasks' menyertakan: title, description: payload.description?.trim() || null, status: 'todo' (kompatibel CHECK constraint Kanban Modul 9!), user_id: user.id, project_id (jika ada), dan image_public_id: payload.imagePublicId || null.
   - Gunakan '.select("id, image_public_id").single()' untuk memastikan baris & public_id benar-benar tersimpan di PostgreSQL! Jika error, return { success: false, error: error.message }.
   - Panggil revalidatePath('/tasks') dan revalidatePath('/tasks/kanban'), lalu return { success: true, data }.
5. Buat dan ekspor fungsi 'attachTaskMediaAction(taskId: string, imagePublicId: string)':
   - Cek sesi user & role profil ('admin' vs pemilik task.user_id / null).
   - Update kolom 'image_public_id' pada 'public.tasks' menggunakan '.eq("id", taskId).select("id, image_public_id").maybeSingle()' agar penolakan 0-row terdeteksi!
   - Panggil revalidatePath('/tasks') dan revalidatePath('/tasks/kanban'), lalu return { success: true, data }.
6. Buat dan ekspor fungsi 'deleteTaskWithMediaAction(taskId: string)':
   - Cek sesi user dan role profil dari 'public.profiles' ('admin' atau 'member').
   - Ambil 'image_public_id, user_id' dari tabel 'tasks' where id = taskId.
   - Izinkan hapus bila role === 'admin' atau task.user_id === user.id atau task.user_id === null; jika bukan, return { success: false, error: 'Akses ditolak' }.
   - Jika ada 'task.image_public_id' dan 'process.env.CLOUDINARY_API_SECRET', panggil 'await cloudinary.uploader.destroy(task.image_public_id)' dalam try/catch.
   - Hapus baris dari 'public.tasks' dan periksa error delete Supabase!
   - Panggil revalidatePath('/tasks') dan revalidatePath('/tasks/kanban'), lalu return { success: true }.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Rakit Server Actions ini secara mandiri dengan penanganan error komprehensif!`,
            checkpoint: "createTaskWithMediaAction (tugas baru) dan attachTaskMediaAction (tugas eksisting) keduanya memverifikasi public_id tersimpan di tabel tasks Supabase (.select('id, image_public_id')), serta deleteTaskWithMediaAction membersihkan Cloudinary & Supabase.",
            tip: "Pembersihan dua fase menjamin tidak ada aset zombie yang tertinggal di Cloudinary saat data dihapus oleh pengguna.",
            outcome: {
              hasUiImpact: false,
              summary: "Membangun Server Actions penyimpanan tugas baru (createTaskWithMediaAction), lampiran foto pada tugas eksisting (attachTaskMediaAction), serta penghapusan dua fase (Cloudinary destroy lalu hapus baris PostgreSQL).",
              deliverables: [
                {
                  item: "src/actions/tasks-media.ts",
                  description: "Fungsi createTaskWithMediaAction, attachTaskMediaAction (.select('id, image_public_id') verifikasi DB), dan deleteTaskWithMediaAction ('use server') yang memanggil cloudinary.uploader.destroy()."
                }
              ],
              whereToSee: "Belum mengubah tampilan browser. Akan terhubung dengan tombol simpan dan hapus tugas di halaman /tasks pada Tahap 6.",
              uiDescription: "Berjalan sebagai Server Actions backend Next.js. Menjamin ketika sebuah tugas dihapus, file gambarnya di Cloudinary juga otomatis terhapus sehingga kuota storage tetap bersih."
            }
          },
          {
            stepNumber: 6,
            title: "Tahap 6: Integrasi Penuh ke Dashboard Tugas & Landing Page Root Hero CTA",
            badge: "Tahap 6: UI Integration & Root Hero",
            description: "Menghubungkan Upload Widget dan Media Display ke halaman tugas /tasks dan memperbarui Landing Page root / sesuai Root Navigation Rule.",
            targetFiles: [
              "src/app/(dashboard)/tasks/page.tsx",
              "src/app/page.tsx"
            ],
            manualAction: {
              required: false,
              title: "100% Diotomasi oleh AI Agent",
              description: "AI Agent akan menghubungkan MediaUploadWidget ke formulir TaskForm dan TaskCardMedia ke daftar kartu tugas, serta memperbarui landing page src/app/page.tsx sesuai Root Navigation Rule."
            },
            prompt: `Bertindaklah sebagai Full-Stack Architect & Next.js 16 Specialist.
Tugas Anda adalah menuntaskan integrasi antarmuka upload & tampilan gambar secara end-to-end ke komponen proyek yang sudah ada (DILARANG mengedit file yang tidak terpakai oleh URL aktif!):

1. DETEKSI & PERBARUI HALAMAN '/tasks' + KOMPONEN FORM & DAFTAR TUGAS EKSISTING:
   - Periksa di repositori Anda apakah halaman daftar tugas berada di 'src/app/(dashboard)/tasks/page.tsx' atau 'src/app/tasks/page.tsx', serta telusuri komponen Form ('create-task-form.tsx' / 'task-form.tsx') dan Grid/List ('animated-task-grid.tsx' atau kartu inline) yang sedang dirender oleh halaman '/tasks'.
   - Pertahankan 'tasks/page.tsx' sebagai React Server Component (RSC) murni tanpa 'use client', pastikan query Supabase menyertakan kolom 'image_public_id' (misal .select('*')), dan perluas interface/type Task agar memiliki properti 'image_public_id?: string | null'.
   - Pada komponen Client Form tambah tugas ('create-task-form.tsx' / 'task-form.tsx'):
     * Pasang '<MediaUploadWidget />', simpan state 'imagePublicId' dan 'previewUrl', serta tampilkan preview gambar + badge public_id sebelum form disubmit.
     * KRUSIAL: Pastikan saat submit form, nilai 'imagePublicId' BENAR-BENAR dikirim ke Supabase lewat 'createTaskWithMediaAction({ title, description, imagePublicId })' (ATAU jika form masih memakai createTaskAction + hidden input, perbarui juga 'taskSchema' & 'createTaskAction' agar menyertakan 'image_public_id' sehingga TIDAK PERNAH tersaring/hilang oleh validasi Zod!).
     * Tampilkan error jika gagal, lalu reset state gambar + panggil 'router.refresh()' saat berhasil!
   - Pada komponen Client Grid/List kartu tugas:
     * Render '<TaskCardMedia publicId={task.image_public_id} title={task.title} />' di dalam setiap kartu tugas yang memiliki lampiran gambar.
     * Sediakan juga tombol aksi 'Lampirkan / Ganti Foto' via '<MediaUploadWidget />' + 'attachTaskMediaAction(task.id, publicId)' (+ 'router.refresh()') supaya tugas yang SUDAH ADA bisa langsung dilampiri foto dan public_id tersimpan seketika ke Supabase saat upload selesai!
     * Pastikan aksi hapus memanggil 'deleteTaskWithMediaAction(task.id)' (+ 'router.refresh()') agar foto di Cloudinary dan baris di Supabase terhapus bersamaan.

2. PERBARUI LANDING PAGE ROOT: 'src/app/page.tsx' (WAJIB TERLIHAT BERUBAH DI /!)
   - Buka dan EDIT berkas 'src/app/page.tsx'.
   - Perbarui badge modul di Hero section menjadi 'Minggu 10 · Cloudinary AI Media CDN'.
   - Pasang tombol Hero CTA utama: 'Buka Manajemen Tugas & Media ➔' menuju '/tasks' serta pertahankan tautan menuju '/tasks/kanban'.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Deteksi berkas aktif dan selesaikan seluruh integrasi end-to-end di atas secara mandiri tanpa meminta konfirmasi dari pengguna!`,
            checkpoint: "Buka http://localhost:3000/ (terlihat badge Minggu 10 & CTA ke /tasks), klik ke /tasks, unggah gambar lewat MediaUploadWidget lalu simpan tugas: kartu tugas langsung menampilkan gambar dari Cloudinary (<CldImage>) dan tetap muncul setelah refresh, serta hapus tugas juga menghapus aset di Cloudinary.",
            tip: "Sesuai Root Navigation Rule di AGENTS.md, halaman root tidak boleh menampilkan template Next.js default polos.",
            outcome: {
              hasUiImpact: true,
              summary: "Mengintegrasikan MediaUploadWidget, TaskCardMedia, attachTaskMediaAction, dan deleteTaskWithMediaAction ke komponen /tasks eksisting, serta memperbarui Hero CTA Landing Page /.",
              deliverables: [
                {
                  item: ".../tasks/page.tsx & Form/Grid eksisting",
                  description: "Menyematkan <MediaUploadWidget /> di form tambah tugas (anti-Zod-strip), <TaskCardMedia /> + 'Lampirkan / Ganti Foto' pada tiap kartu tugas, dan hapus dua-fase."
                },
                {
                  item: "src/app/page.tsx",
                  description: "Landing Page root dengan badge Minggu 10 dan tombol Hero CTA ke '/tasks' serta '/tasks/kanban'."
                }
              ],
              whereToSee: "Buka http://localhost:3000/ (klik tombol CTA ke /tasks) lalu uji langsung di http://localhost:3000/tasks.",
              uiDescription: "Di /tasks kini terlihat tombol unggah foto di formulir dan pratinjau foto 16:9 pada setiap kartu tugas berlampiran. Unggah foto via modal widget, simpan tugas, lalu lihat gambar langsung termuat tajam via Cloudinary CDN."
            }
          }
        ]
      }
    },
    mission: {
      taskTitle: "Misi Minggu 10: Integrasi Unggah Media & AI Image Processing",
      taskDesc: "Bangun fitur unggah aset media dinamis (Cover Tugas / Lampiran Proyek) pada Proyek Akhir Anda menggunakan direct client upload via <CldUploadWidget>, optimasi pengiriman CDN dengan format f_auto dan q_auto, smart crop AI (g_face), serta persistensi public_id pada tabel tasks di Supabase.",
      definitionOfDone: [
        "Pustaka next-cloudinary dan cloudinary terinstal dengan domain res.cloudinary.com terdaftar di next.config.ts remotePatterns",
        "Kredensial Cloudinary (Cloud Name, API Key, API Secret) dan Upload Preset terkonfigurasi di environment variables",
        "Skema tabel tasks di Supabase diperbarui dengan kolom image_public_id dan image_metadata JSONB",
        "Komponen <CldUploadWidget> terpasang pada formulir tambah tugas untuk mengunggah gambar langsung dari browser klien (zero-compute)",
        "Gambar tugas dirender menggunakan komponen <CldImage> dengan parameter format='auto', quality='auto', dan crop='fill'",
        "Komponen <CldImage> mengimplementasikan aspect-ratio locking dan placeholder='blur' sehingga skor Cumulative Layout Shift (CLS) bernilai 0.00",
        "Fungsi penghapusan tugas menerapkan siklus hidup dua fase (Two-Phase Cleanup) dengan memanggil cloudinary.uploader.destroy() untuk mencegah file zombie",
        "Landing page root (src/app/page.tsx) diperbarui dengan tombol Hero CTA yang menghubungkan pengguna langsung ke rute manajemen tugas (/tasks)"
      ],
      gitBranchTask: "git checkout -b feature/cloudinary-media-management"
    },
    quiz: {
      totalQuestions: 7,
      passingScore: 80,
      questions: [
        {
          id: 1,
          question: "Mengapa menyimpan file biner gambar mentah sebagai kolom BLOB (BYTEA) di database relasional PostgreSQL atau menyimpannya di sistem file lokal (/tmp) dinilai sebagai anti-pattern fatal dalam arsitektur Serverless? Jelaskan dampaknya terhadap performa backup database, memori RAM fungsi FaaS, dan batasan payload Vercel 4.5MB!",
          rubric: "Mahasiswa wajib menjelaskan: 1) Database Bloat: menyimpan byte biner raksasa membuat ukuran basis data melonjak drastis, membebani buffer pool RAM, dan memperlambat pencadangan data (pg_dump) dari hitungan detik menjadi berjam-jam. 2) Sifat Efemeral Serverless Filesystem: penulisan lokal ke /tmp akan lenyap saat container serverless dimatikan (cold shutdown). 3) Batasan Vercel 4.5MB: mem-proxy biner melalui Server Actions atau API Route akan memicu HTTP 413 Payload Too Large jika file > 4.5MB dan membuang kuota memori/waktu eksekusi FaaS.",
          keyConcepts: [
            "Database Bloat (BYTEA / BLOB Limits)",
            "Ephemeral Serverless Filesystem (/tmp)",
            "Vercel 4.5MB Payload Too Large (HTTP 413)",
            "pg_dump Backup Performance Degradation",
            "Dedicated Media CDN Separation"
          ],
          weight: 15,
          socraticHint: "Apa yang terjadi pada file yang Anda simpan di harddisk lokal laptop saat laptop dimatikan? Dan apa yang terjadi pada waktu backup database jika tabel Anda menyimpan ribuan foto masing-masing 5MB?"
        },
        {
          id: 2,
          question: "Jelaskan cara kerja topologi pengiriman Multi-Tier Global Edge Caching pada Cloudinary CDN! Bagaimana alur penanganan permintaan aset antara peramban klien, Edge POP, dan Origin Shield saat terjadi 'Cache MISS' pada permintaan pertama versus 'Cache HIT' pada permintaan-permintaan berikutnya?",
          rubric: "Mahasiswa wajib menjelaskan: 1) Tiga lapisan topologi: Global Edge POPs (lokasi terdekat dengan user), Origin Shield (pelindung dari lonjakan trafik thundering herd), dan Origin Transformation Engine (klaster komputasi GPU/CPU). 2) Siklus Cache MISS: pada permintaan perdana, Edge meneruskan request ke Origin Shield untuk kompresi dan transformasi on-the-fly (~280ms), lalu hasilnya disimpan di cache Edge POP terdekat. 3) Siklus Cache HIT: permintaan berikutnya dari pengguna di kawasan regional yang sama langsung disajikan dari SSD Edge POP dalam ~18ms tanpa melibatkan Origin compute, menghemat biaya dan latensi secara masif.",
          keyConcepts: [
            "Multi-Tier Edge CDN Topology",
            "Global Edge POPs Distribution",
            "Origin Shield Protection",
            "Cache MISS On-The-Fly Transcoding",
            "Cache HIT Zero-Compute Delivery (< 20ms)"
          ],
          weight: 15,
          socraticHint: "Bayangkan perbedaan antara 'koki memasak kue dari bahan mentah setiap kali ada pesanan' vs 'kue sudah matang dan dipajang di etalase toko cabang terdekat'. Bagaimana analogi ini menjelaskan Cache MISS vs Cache HIT?"
        },
        {
          id: 3,
          question: "Bagaimana parameter URL 'f_auto' dan 'q_auto' pada Cloudinary mengoptimasi aset media secara cerdas berbasis AI? Jelaskan mekanisme negosiasi konten format (Content Negotiation) pada header peramban serta peran metrik Structural Similarity Index Measure (SSIM) dalam menjaga kualitas visual tanpa membuang bandwidth!",
          rubric: "Mahasiswa wajib menjelaskan: 1) f_auto membaca header HTTP request 'Accept: image/avif,image/webp,*/*' dari peramban dan secara dinamis mengirimkan format tercanggih yang didukung klien (AVIF untuk browser modern, WebP untuk standar, JPEG untuk fallback). 2) q_auto memanfaatkan analisis AI berbasis SSIM (Structural Similarity Index Measure) untuk mengukur kemiripan persepsi mata manusia; algoritma mengompresi area datar secara agresif namun mempertahankan ketajaman kontur wajah dan teks, memangkas bobot file 60–85% tanpa degradasi yang terlihat oleh mata manusia.",
          keyConcepts: [
            "f_auto Dynamic Format Negotiation",
            "HTTP Accept Header Detection",
            "Next-Gen Formats (AVIF & WebP)",
            "q_auto Perceptual Quality Optimization",
            "SSIM (Structural Similarity Index Measure)"
          ],
          weight: 15,
          socraticHint: "Mengapa mengirim file format AVIF ke peramban modern lebih menguntungkan dibanding JPEG konvensional? Dan bagaimana AI tahu batas kompresi maksimal sebelum sebuah gambar mulai terlihat buram di mata pengguna?"
        },
        {
          id: 4,
          question: "Bandingkan tingkat keamanan dan alur arsitektur antara 'Unsigned Upload Presets' dengan 'Signed Upload Presets' (HMAC SHA-1 Signature)! Vektor serangan siber apa yang dapat terjadi jika aplikasi produksi skala besar hanya mengandalkan Unsigned Upload Presets publik?",
          rubric: "Mahasiswa wajib menjelaskan: 1) Unsigned Presets: klien langsung mengunggah dengan string preset publik tanpa verifikasi server; rentan terhadap serangan Denial-of-Wallet / Storage Exhaustion di mana penyerang menginspeksi network tab dan membombardir akun dengan file sampah hingga kuota kredit habis. 2) Signed Presets: mewajibkan Server Action memverifikasi sesi JWT pengguna (auth.getUser()), lalu menghasilkan signature digital HMAC SHA-1 dari gabungan timestamp + parameter unggah + CLOUDINARY_API_SECRET. Cloudinary memverifikasi signature ini sebelum menerima berkas, menjamin hanya pengguna sah yang dapat mengunggah aset ke folder tertentu dalam batas waktu yang ditentukan.",
          keyConcepts: [
            "Unsigned vs Signed Upload Presets",
            "HMAC SHA-1 Signature Generation",
            "Denial-of-Wallet & Storage Exhaustion Attack",
            "Server Actions Cryptographic Signing",
            "API Secret Server-Side Isolation"
          ],
          weight: 15,
          socraticHint: "Jika nama preset upload Anda tertulis terang-terangan di kode HTML/JS browser pengguna ('my_public_preset'), apa yang menghalangi pengguna jahat mengirim ribuan file film bajakan ke akun Cloudinary Anda?"
        },
        {
          id: 5,
          question: "Mengapa menyimpan string lengkap URL gambar (misal: 'https://res.cloudinary.com/kampus/image/upload/v1234/foto.jpg') di database relasional dinilai sebagai anti-pattern, dan mengapa menyimpan hanya 'image_public_id' jauh lebih fleksibel dan tahan masa depan (future-proof)?",
          rubric: "Mahasiswa wajib menjelaskan: 1) Bahaya Hardcoded URL: jika Cloud Name berganti, nama domain CDN beralih ke custom domain (cdn.perusahaan.com), atau struktur folder dimigrasi, seluruh URL di database akan menjadi tautan rusak (broken link) yang membutuhkan skrip update SQL berisiko tinggi. Selain itu, parameter transformasi terkunci mati di database. 2) Keunggulan public_id: database hanya menyimpan pointer string abstrak ('tasks/foto_v1'). Di level antarmuka frontend, komponen <CldImage src={public_id} /> dapat secara bebas mengubah ukuran, rasio aspek, gravitasi crop wajah (g_face), dan format tanpa pernah menyentuh atau memigrasi baris database.",
          keyConcepts: [
            "Hardcoded URL Anti-Pattern",
            "Database Schema Portability (public_id)",
            "Dynamic Parameter Mutation in Frontend",
            "Custom Domain / Cloud Name Migration Safety",
            "Separation of Identity vs Transformation Parameters"
          ],
          weight: 14,
          socraticHint: "Jika perusahaan Anda memutuskan mengganti nama akun Cloudinary bulan depan, apa yang terjadi pada 50.000 link gambar yang tersimpan mati di tabel database Anda jika Anda menyimpan URL lengkap vs jika Anda hanya menyimpan public_id?"
        },
        {
          id: 6,
          question: "Bagaimana fitur AI Smart Cropping dengan parameter 'c_fill, g_face' dan 'g_auto' menyelesaikan masalah klasik 'Headless Avatar' pada foto profil pengguna? Jelaskan pula bagaimana komponen <CldImage> dari next-cloudinary mengeliminasi Cumulative Layout Shift (CLS = 0.00) melalui otomatisasi 'srcset' responsif dan placeholder 'blur' (LQIP)!",
          rubric: "Mahasiswa wajib menjelaskan: 1) AI Face Detection: cropping standar (g_center) pada foto vertikal memotong bagian atas sehingga kepala hilang; g_face mendeteksi bounding box wajah manusia dan menempatkannya di tengah bingkai dengan proporsi pas; g_auto mendeteksi objek dengan salience/kontras tertinggi jika bukan manusia. 2) Eliminasi CLS: <CldImage> mengunci rasio aspek kontainer sebelum gambar selesai diunduh, menyajikan siluet gambar mini (~800 byte) dengan efek blur ekstrem (LQIP) sejak frame awal, serta menyusun atribut srcset responsif multi-resolusi (480w, 800w, 1200w) agar browser hanya mengunduh ukuran yang sesuai dengan lebar layar.",
          keyConcepts: [
            "AI Face Detection (c_fill, g_face)",
            "Salience / Subject Detection (g_auto)",
            "Headless Avatar Glitch Prevention",
            "Cumulative Layout Shift (CLS = 0.00) Elimination",
            "Responsive srcset & LQIP Blur-up Placeholder"
          ],
          weight: 13,
          socraticHint: "Apa yang terjadi pada tata letak halaman web saat gambar berukuran 1200x800 px dimuat tanpa deklarasi width/height? Dan bagaimana Cloudinary tahu letak mata dan hidung seseorang di dalam foto?"
        },
        {
          id: 7,
          question: "Jelaskan konsep 'Two-Phase Cleanup' dalam pengelolaan siklus hidup media! Mengapa menghapus baris data di PostgreSQL Supabase wajib diiringi pemanggilan 'cloudinary.uploader.destroy(public_id)', dan bagaimana tautan privat sementara ('Expiring Signed URLs') melindungi dokumen rahasia seperti bukti pembayaran atau dokumen identitas?",
          rubric: "Mahasiswa wajib menjelaskan: 1) Two-Phase Cleanup: menghapus baris database saja meninggalkan file biner di Cloudinary sebagai 'Zombie Asset' tak bertuan yang terus menghabiskan kuota kredit bulanan; Server Action wajib mengambil public_id, memanggil cloudinary.uploader.destroy() hingga sukses, lalu baru menghapus baris di PostgreSQL. 2) Expiring Signed URLs: dokumen privat disimpan dengan delivery type 'authenticated'; Server Component menerbitkan URL temporer yang memuat signature hash dan masa kedaluwarsa waktu UNIX (expires_at); setelah waktu habis (misal 15 menit), tautan otomatis mati dan mengembalikan 401 Unauthorized, melindungi data rahasia dari kebocoran.",
          keyConcepts: [
            "Two-Phase Cleanup Pattern",
            "Zombie / Orphan Asset Elimination",
            "cloudinary.uploader.destroy(public_id)",
            "Authenticated Delivery Type",
            "Expiring Signed URLs (Time-Bounded Access)"
          ],
          weight: 13,
          socraticHint: "Jika seorang pengguna menghapus akunnya dan Anda hanya mengeksekusi 'DELETE FROM users', ke mana larinya foto KTP dan avatar pengguna yang tersimpan di Cloudinary? Dan bagaimana cara mengirim link download slip nilai yang hanya boleh dibuka selama 10 menit?"
        }
      ]
    }
  },
  {
    id: 11,
    worldId: "world-2",
    worldTitle: "Dunia 2: Rich UI, Media & Real-time",
    weekNumber: 11,
    title: "Supabase Real-time: Kolaborasi Multi-Pengguna dengan WebSockets (Postgres Changes, Broadcast & Presence)",
    subtitle: "Membangun kolaborasi instan multi-pengguna di Next.js 16: arsitektur CDC (Change Data Capture) via PostgreSQL Replication, protokol WebSockets Phoenix Channels, sinkronisasi kehadiran (Presence), siaran kilat (Broadcast), serta pencegahan memory leak.",
    cpmk: "Mahasiswa mampu merancang sistem kolaborasi real-time multi-pengguna di Next.js 16 memanfaatkan protokol WebSocket Supabase Realtime, publikasi database CDC (Postgres Changes), pelacakan pengguna aktif (Presence), dan siaran kilat in-memory (Broadcast) dengan proteksi Row Level Security (RLS).",
    duration: "150 Menit Lab + 180 Menit Mandiri",
    xp: 500,
    cpmkPoints: [
      {
        code: "CPMK 11.1",
        badge: "Arsitektur CDC & WebSockets",
        title: "Menganalisis Arsitektur CDC dan Protokol WebSockets",
        desc: "Mampu membandingkan efisiensi protokol `HTTP Polling` vs `WebSockets` full-duplex, serta melacak alur mutasi dari PostgreSQL `WAL (Write-Ahead Logging)` melalui logical replication ke `Elixir Phoenix Channels`.",
        keywords: ["#WebSocket", "#CDC", "#WAL", "#PhoenixChannels", "#FullDuplex"]
      },
      {
        code: "CPMK 11.2",
        badge: "Postgres Changes & RLS Security",
        title: "Mengonfigurasi Langganan Database Real-Time & Penegakan RLS",
        desc: "Mampu mendaftarkan tabel ke publikasi `supabase_realtime`, menyaring aliran mutasi `INSERT`, `UPDATE`, `DELETE` via `postgres_changes`, serta menjamin evaluasi `Row Level Security (RLS)` pada tingkat serverless websocket.",
        keywords: ["#PostgresChanges", "#SupabaseRealtime", "#ServerFilter", "#RLSSecurity"]
      },
      {
        code: "CPMK 11.3",
        badge: "Presence & Ephemeral Broadcast",
        title: "Mengimplementasikan Protokol Ephemeral Presence & Broadcast",
        desc: "Mampu merancang sinkronisasi kehadiran pengguna aktif berbasis `CRDT State` (`channel.presenceState()`) dan siaran kilat berlatensi rendah (`broadcast`) untuk indikator mengetik dan kolaborasi cursor tanpa beban I/O database.",
        keywords: ["#PresenceCRDT", "#BroadcastChannel", "#TypingIndicator", "#ZeroDBLoad"]
      },
      {
        code: "CPMK 11.4",
        badge: "Siklus Hidup & Resiliensi",
        title: "Mengelola Lifecycle Channel, Pembersihan Memory Leak & Rekonsiliasi State",
        desc: "Mampu menyusun custom hook `useRealtimeTasks` dengan pembersihan `channel.unsubscribe()` & `supabase.removeChannel()`, rekonsiliasi state anti *double-render*, serta penanganan *reconnection heartbeat* saat jaringan terputus.",
        keywords: ["#SubscriptionLifecycle", "#MemoryLeakPrevention", "#StateReconciliation", "#AutoReconnect"]
      }
    ],
    concepts: {
      summary: "Supabase Realtime mentransformasi database PostgreSQL transaksional menjadi sistem kolaboratif multi-pengguna yang hidup melalui protokol WebSockets. Memanfaatkan arsitektur Change Data Capture (CDC) langsung dari PostgreSQL Write-Ahead Log (WAL), engine Elixir Phoenix Channels menyiarkan mutasi data (INSERT, UPDATE, DELETE) dengan latensi sub-50ms tanpa polling. Dilengkapi dengan pelacakan pengguna aktif (Presence) berbasis data CRDT dan siaran langsung kilat (Broadcast) tanpa beban disk, modul ini membimbing mahasiswa merancang papan Kanban kolaboratif Next.js 16 yang responsif, aman dengan Row Level Security (RLS), dan tahan bocor memori.",
      points: [
        { title: "Arsitektur CDC & WebSockets", desc: "Mendengarkan replikasi logikal PostgreSQL WAL via Phoenix Channels Elixir tanpa membebani CPU database dengan polling berulang." },
        { title: "Granularitas Postgres Changes", desc: "Menyaring aliran mutasi INSERT, UPDATE, dan DELETE pada tabel tasks yang diamankan oleh evaluasi kebijakan RLS PostgreSQL." },
        { title: "Presence & Ephemeral Broadcast", desc: "Melacak daftar rekan tim yang sedang online (CRDT State) dan menyiarkan sinyal mengetik atau live cursor dengan Zero Database I/O." },
        { title: "Siklus Hidup & Anti-Leak React", desc: "Menerapkan pembersihan channel.unsubscribe() & supabase.removeChannel(), serta deduplikasi ID untuk mencegah double-render saat Optimistic UI aktif." }
      ],
      diagramNote: "PostgreSQL Mutasi (WAL Commit) ➔ Logical Replication (pgoutput) ➔ Supabase Realtime Engine (Elixir Phoenix) ➔ RLS Evaluation ➔ WebSocket Push ➔ React useRealtimeTasks ➔ Instant Kanban UI State Update (< 50ms)",
      deepDiveSections: [
        {
          title: "1. Arsitektur Komunikasi Real-Time & Change Data Capture (CDC)",
          badge: "Pilar 1: CDC & WebSockets",
          content: "Dalam rekayasa sistem terdistribusi modern, menghadirkan pengalaman kolaborasi langsung menuntut protokol komunikasi yang efisien. Memaksa arsitektur REST request-response tradisional untuk bertindak secara real-time melalui polling berulang memicu lonjakan penggunaan CPU, pemborosan bandwidth, dan kejenuhan koneksi database.\n\n" +
                   "Supabase Realtime memecahkan tantangan ini dengan mengintegrasikan engine Elixir Phoenix Channels langsung di atas mekanisme replikasi internal PostgreSQL. Data mutasi ditransmisikan secara instan ke jutaan soket klien tanpa mengeksekusi query SELECT berulang.",
          subpoints: [
            {
              label: "Spektrum Komunikasi Real-Time: Polling vs SSE vs WebSockets",
              text: "1. Short Polling (Interval Berkala):\n" +
                    "Klien mengirim HTTP request berulang (misal tiap 2 detik). Sebanyak 95% request mengembalikan data kosong atau 304 Not Modified, namun tetap membebani server dengan ribuan TCP handshake dan header HTTP overhead (~800–1.200 bytes per request).\n\n" +
                    "2. Long Polling:\n" +
                    "Klien membuka koneksi HTTP dan server menahan koneksi terbuka (hung connection) hingga ada data baru. Begitu data terkirim, koneksi ditutup dan klien wajib membuka koneksi baru.\n\n" +
                    "3. Server-Sent Events (SSE):\n" +
                    "Aliran data searah (unidirectional) dari server ke klien melalui protokol HTTP standar. Ideal untuk live ticker saham atau streaming LLM AI, namun tidak mendukung transmisi data dua arah dari klien ke server di saluran yang sama.\n\n" +
                    "4. WebSockets (Full-Duplex Persisten):\n" +
                    "Protokol berbasis TCP yang diawali dengan HTTP Upgrade handshake (101 Switching Protocols), lalu membuka saluran dua arah permanen. Setelah tersambung, frame data hanya membutuhkan overhead sekecil 2–6 bytes, menghasilkan latensi sub-50ms dan pemakaian bandwidth minimal.",
              code: `// PERBANDINGAN FRAME OVERHEAD DI TINGKAT JARINGAN
// 1. Polling HTTP Request:
// GET /api/tasks HTTP/1.1
// Host: example.com
// Cookie: sb-access-token=... (~1.2 KB overhead)

// 2. WebSocket Frame (Supabase Realtime):
// FIN=1, RSV=0, Opcode=0x1 (Text), Mask=1, Len=48
// Payload: {"event":"INSERT","topic":"realtime:public:tasks"} (~6 bytes overhead)`,
              language: "typescript",
              caption: "Perbandingan efisiensi header HTTP Polling vs frame WebSocket murni"
            },
            {
              label: "Anatomi Realtime Engine Supabase: Dari PostgreSQL WAL ke Phoenix Channels",
              text: "Supabase tidak memerlukan polling berulang ke database berkat arsitektur Change Data Capture (CDC) yang terintegrasi di kernel PostgreSQL:\n\n" +
                    "1. Write-Ahead Logging (WAL):\n" +
                    "Setiap transaksi mutasi (INSERT, UPDATE, DELETE) di PostgreSQL dicatat terlebih dahulu ke dalam log biner WAL di disk sebelum di-commit secara permanen demi integritas data (ACID compliance).\n\n" +
                    "2. Logical Decoding (pgoutput / wal2json):\n" +
                    "Fitur replikasi logikal membaca stream WAL secara berurutan dan menerjemahkan byte biner mentah menjadi stream event JSON terstruktur.\n\n" +
                    "3. Realtime Server (Elixir Phoenix Channels):\n" +
                    "Supabase Realtime Engine dibangun di atas bahasa Elixir dan Erlang BEAM VM yang terkenal mampu menangani jutaan koneksi konkuren dengan konsumsi memori sangat rendah. Engine ini menerima event dari logical decoder, memverifikasi token JWT klien, mengevaluasi kebijakan RLS, lalu mem-broadcast event ke semua socket klien yang berhak.",
              code: `// ALUR DATA CHANGE DATA CAPTURE (CDC) SUPABASE:
// [1. SQL Mutation] ➔ [2. Postgres WAL Disk] 
// ➔ [3. Logical Replication pgoutput] 
// ➔ [4. Elixir Realtime Server (Phoenix Channels)] 
// ➔ [5. WebSocket Pusher] ➔ [6. React Client Component]`,
              language: "bash",
              caption: "Jalur transmisi data berlatensi rendah dari PostgreSQL kernel ke peramban klien"
            },
            {
              label: "Aktivasi Publikasi Replikasi: ALTER PUBLICATION supabase_realtime",
              text: "Demi alasan performa dan keamanan, PostgreSQL tidak menyiarkan seluruh tabel secara default. Agar mutasi pada tabel tertentu dapat didengar oleh klien real-time, tabel tersebut wajib didaftarkan ke dalam publikasi logikal bernama supabase_realtime:\n\n" +
                    "1. Sintaks DDL SQL: Menambahkan tabel ke publikasi dieksekusi dengan perintah 'ALTER PUBLICATION supabase_realtime ADD TABLE public.tasks;'.\n\n" +
                    "2. Inspeksi Status Publikasi: Mahasiswa dapat memverifikasi daftar tabel yang aktif melalui query 'SELECT * FROM pg_publication_tables WHERE pubname = 'supabase_realtime';'.\n\n" +
                    "3. Dampak Jika Lupa Diaktifkan: Klien WebSocket dapat tersambung dengan status SUBSCRIBED tanpa error, namun tidak akan pernah menerima event mutasi data apa pun. Ini adalah jebakan nomor satu bagi pengembang pemula.",
              code: `-- AKTIVASI REPLIKASI TABEL DI SUPABASE SQL EDITOR:
ALTER PUBLICATION supabase_realtime ADD TABLE public.tasks;

-- VERIFIKASI TABEL YANG AKTIF DI PUBLIKASI REALTIME:
SELECT tablename 
FROM pg_publication_tables 
WHERE pubname = 'supabase_realtime';`,
              language: "sql",
              caption: "Perintah DDL SQL untuk mendaftarkan tabel ke slot replikasi logikal Supabase"
            }
          ]
        },
        {
          title: "2. Mendengarkan Mutasi Data (Postgres Changes Subscriptions)",
          badge: "Pilar 2: Postgres Changes",
          content: "Setelah replikasi diaktifkan, komponen klien Next.js dapat berlangganan ke mutasi baris data secara langsung. Supabase menyediakan antarmuka deklaratif yang fleksibel untuk memfilter jenis event dan kolom yang relevan.",
          subpoints: [
            {
              label: "Granularitas Event Listener: INSERT, UPDATE, DELETE",
              text: "Supabase Realtime menyediakan listener granular postgres_changes yang memungkinkan komponen React mendengarkan jenis mutasi tertentu atau semua mutasi secara sekaligus:\n\n" +
                    "1. Event INSERT: Dipicu saat ada baris baru. Payload menyediakan payload.new yang berisi seluruh kolom dari baris yang baru disisipkan. Komponen React dapat langsung menambahkan objek ini ke array state lokal.\n\n" +
                    "2. Event UPDATE: Dipicu saat baris diubah. Payload menyediakan payload.new (data terbaru) dan payload.old (identitas baris lama). Komponen React memperbarui elemen yang cocok.\n\n" +
                    "3. Event DELETE: Dipicu saat baris dihapus. Payload hanya menyediakan payload.old yang secara default hanya memuat kolom Primary Key (id). Komponen React memfilter keluar baris tersebut.",
              code: `// CONTOH SUBSCRIPTION LENGKAP PADA NEXT.JS 16 CLIENT COMPONENT
const channel = supabase
  .channel('kanban-sync')
  .on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'tasks' },
    (payload) => {
      if (payload.eventType === 'INSERT') {
        setTasks((prev) => [payload.new as Task, ...prev]);
      } else if (payload.eventType === 'UPDATE') {
        setTasks((prev) => prev.map((t) => t.id === payload.new.id ? payload.new as Task : t));
      } else if (payload.eventType === 'DELETE') {
        setTasks((prev) => prev.filter((t) => t.id !== payload.old.id));
      }
    }
  )
  .subscribe();`,
              language: "typescript",
              caption: "Menangani mutasi multi-event pada satu channel subscription"
            },
            {
              label: "Optimasi Bandwidth dengan Server-Side Filtering",
              text: "Jika aplikasi memiliki ribuan pengguna aktif, mendengarkan seluruh event tabel tasks tanpa filter akan membanjiri browser pengguna dengan data tugas milik pengguna lain yang tidak relevan. Supabase Realtime mendukung Server-Side Filtering menggunakan parameter filter:\n\n" +
                    "1. Filter Berbasis Kolom: Sintaks filter: 'column=eq.value' memerintahkan Realtime Server di cloud untuk hanya mem-forward event jika nilai kolom cocok persis.\n\n" +
                    "2. Contoh Isolasi Tenant: Menyaring tugas berdasarkan user_id menjamin browser hanya menerima notifikasi saat ada tugas baru milik dirinya sendiri.\n\n" +
                    "3. Efisiensi Jaringan: Mengurangi beban CPU browser klien dan menghemat kuota transmisi data hingga lebih dari 90% pada sistem multi-pengguna.",
              code: `// FILTER SERVER-SIDE: HANYA MENERIMA UPDATE STATUS DARI PROYEK TERTENTU
const channel = supabase
  .channel('project-123-changes')
  .on(
    'postgres_changes',
    {
      event: 'UPDATE',
      schema: 'public',
      table: 'tasks',
      filter: 'project_id=eq.proj-123' // Filter dievaluasi di cloud server
    },
    (payload) => {
      console.log('Update khusus proyek 123:', payload.new);
    }
  )
  .subscribe();`,
              language: "typescript",
              caption: "Sintaks server-side filtering untuk menghemat bandwidth jaringan"
            },
            {
              label: "Keamanan Aliran WebSocket: Penegakan Row Level Security (RLS)",
              text: "Salah satu kekhawatiran terbesar dalam arsitektur real-time adalah kebocoran data rahasia ke klien yang tidak berhak. Supabase Realtime secara native mengintegrasikan Row Level Security (RLS) ke dalam jalur replikasi:\n\n" +
                    "1. Evaluasi Token JWT Klien: Saat browser membuka koneksi WebSocket, klien menyertakan token JWT Supabase Auth. Server Realtime memverifikasi klaim auth.uid() pada token tersebut.\n\n" +
                    "2. Evaluasi Policy PostgreSQL: Sebelum payload event disiarkan ke socket pengguna, Realtime Server mengevaluasi apakah token pengguna tersebut memenuhi syarat SELECT pada baris data tersebut berdasarkan policy RLS yang berlaku di PostgreSQL.\n\n" +
                    "3. Penyensoran Otomatis (Silent Drop): Jika pengguna B tidak memiliki izin SELECT terhadap tugas rahasia milik pengguna A, Realtime Server secara otomatis menahan paket tersebut sehingga pengguna B tidak pernah tahu adanya perubahan data.",
              code: `-- KEBIJAKAN RLS POSTGRESQL UNTUK REALTIME SUBSCRIPTIONS
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can subscribe to their own tasks"
ON public.tasks FOR SELECT
TO authenticated
USING (
  auth.uid() = user_id 
  OR EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND role = 'admin'
  )
);`,
              language: "sql",
              caption: "Kebijakan RLS yang dievaluasi Realtime Server sebelum menyiarkan event"
            }
          ]
        },
        {
          title: "3. Komunikasi Ephemeral: Presence & Broadcast (Zero-DB Load)",
          badge: "Pilar 3: Presence & Broadcast",
          content: "Tidak semua pertukaran data memerlukan persistensi di hard drive basis data. Supabase menghadirkan protokol in-memory berlatensi rendah untuk fitur interaksi langsung yang tidak membutuhkan pencatatan jangka panjang.",
          subpoints: [
            {
              label: "Pelacakan Pengguna Aktif (Presence): Model Data CRDT",
              text: "Fitur kolaboratif modern membutuhkan informasi siapa saja rekan tim yang sedang membuka halaman yang sama. Menyimpan status online ke database dengan menulis timestamp last_seen setiap beberapa detik adalah anti-pattern yang akan melumpuhkan database.\n\n" +
                    "Supabase memecahkan masalah ini dengan Supabase Presence:\n" +
                    "1. Conflict-Free Replicated Data Types (CRDT): Presence dikelola sepenuhnya di dalam memori kluster Elixir BEAM menggunakan struktur data CRDT yang menjamin konsistensi state terdistribusi tanpa kunci (lock-free).\n\n" +
                    "2. Siklus Hidup Presence: Klien memanggil channel.track({ user_id, online_at }). Server secara otomatis menyiarkan event sync, join, dan leave.\n\n" +
                    "3. Deteksi Disconnect Otomatis: Jika pengguna menutup tab browser atau kehilangan koneksi internet, server Elixir mendeteksi matinya socket TCP dan otomatis memicu event leave ke seluruh pengguna lain tanpa memerlukan cron job pembersih.",
              code: `// IMPLEMENTASI PRESENCE DI NEXT.JS 16
const channel = supabase.channel('online-collaborators', {
  config: { presence: { key: user.id } }
});

channel
  .on('presence', { event: 'sync' }, () => {
    const state = channel.presenceState();
    setCollaborators(Object.values(state).flat());
  })
  .on('presence', { event: 'join' }, ({ newPresences }) => {
    console.log('User bergabung:', newPresences);
  })
  .on('presence', { event: 'leave' }, ({ leftPresences }) => {
    console.log('User keluar:', leftPresences);
  })
  .subscribe(async (status) => {
    if (status === 'SUBSCRIBED') {
      await channel.track({ name: user.name, avatar: user.avatar });
    }
  });`,
              language: "typescript",
              caption: "Melacak daftar pengguna online secara instan tanpa menulis ke database"
            },
            {
              label: "Siaran Langsung Instan (Broadcast): Zero-DB I/O",
              text: "Tidak semua pesan antar-pengguna perlu disimpan permanen. Fitur seperti Indikator Mengetik (Typing Indicator), Live Mouse Cursor, atau Pemberitahuan UI Sementara bersifat ephemeral (sementara) dan berfrekuensi tinggi (bisa 10–60 event per detik per pengguna).\n\n" +
                    "1. Mekanisme Broadcast: Klien mengirim payload langsung ke channel dengan channel.send({ type: 'broadcast', event: 'typing', payload: { userId } }).\n\n" +
                    "2. In-Memory Routing: Server Realtime langsung memantulkan payload tersebut ke semua klien lain yang tersambung ke channel yang sama tanpa menyentuh disk database PostgreSQL sama sekali (Zero Disk I/O).\n\n" +
                    "3. Latensi Sangat Rendah: Transmisi pesan selesai dalam waktu 10–25 milidetik, ideal untuk pengalaman kolaboratif interaktif layaknya Google Docs atau Figma.",
              code: `// MENGIRIM & MENERIMA SINYAL BROADCAST INDIKATOR MENGETIK
// Klien A: Mengirim sinyal mengetik saat pengguna mengetik di input
const notifyTyping = () => {
  channel.send({
    type: 'broadcast',
    event: 'typing',
    payload: { user: 'Budi Santoso', isTyping: true }
  });
};

// Klien B: Menerima sinyal dan menampilkan teks 'Budi sedang mengetik...'
channel.on('broadcast', { event: 'typing' }, ({ payload }) => {
  setActiveTypingUser(payload.isTyping ? payload.user : null);
});`,
              language: "typescript",
              caption: "Mengirimkan sinyal interaksi antar-pengguna via saluran ephemeral broadcast"
            },
            {
              label: "Matriks Keputusan: Kapan Postgres Changes vs Broadcast vs Presence",
              text: "Sebagai arsitek serverless, memilih fitur Realtime yang tepat mencegah pembengkakan biaya dan kelebihan beban database:\n\n" +
                    "1. Gunakan Postgres Changes: Jika data bersifat persisten, penting untuk audit, dan wajib bertahan saat browser di-refresh (contoh: pemindahan status kartu Kanban, perubahan judul tugas, penambahan komentar).\n\n" +
                    "2. Gunakan Broadcast: Jika data bersifat sementara (ephemeral), berfrekuensi tinggi, dan tidak masalah jika hilang saat pengguna baru masuk (contoh: indikator mengetik, live cursor, notifikasi kartu bergetar).\n\n" +
                    "3. Gunakan Presence: Khusus untuk mengetahui siapa yang sedang online / aktif di halaman dan membagikan state identitas pengguna tanpa polling tabel database.",
              code: `// ATURAN PENGAMBILAN KEPUTUSAN ARSITEKTURAL:
// 1. Apakah data harus tetap ada besok pagi? ➔ Postgres Changes
// 2. Apakah data berupa koordinat kursor mouse atau sedang ngetik? ➔ Broadcast
// 3. Apakah data berupa daftar siapa yang sedang login di tab ini? ➔ Presence`,
              language: "bash",
              caption: "Panduan praktis memilih fitur Realtime Supabase yang tepat"
            }
          ]
        },
        {
          title: "4. Ketahanan, Siklus Hidup & Harmonisasi State di Next.js 16",
          badge: "Pilar 4: Lifecycle & Resilience",
          content: "Menggabungkan arsitektur real-time dengan React Client Components di Next.js 16 menuntut penanganan siklus hidup yang higienis guna mencegah memory leak, konflik duplikasi state lokal, serta pemulihan cerdas pasca-reconnection.",
          subpoints: [
            {
              label: "Siklus Hidup React: channel.unsubscribe() & Pencegahan Memory Leak",
              text: "Di lingkungan React dan Next.js App Router, komponen sering kali mengalami mount dan unmount saat pengguna berpindah halaman atau saat terjadi re-render:\n\n" +
                    "1. Bahaya Subscription Tanpa Pembersihan:\n" +
                    "Jika subscription channel dibuat di dalam useEffect tanpa fungsi cleanup, setiap kali komponen di-mount akan tercipta koneksi baru ke WebSocket. Klien akan memiliki 2, 5, bahkan 10 listener aktif yang sama!\n\n" +
                    "2. Dampak Duplicate Execution:\n" +
                    "Saat satu event INSERT tiba dari server, fungsi callback akan dipanggil sebanyak jumlah koneksi yang bocor, menyebabkan state React berkedip dan memori browser membengkak (memory leak).\n\n" +
                    "3. Standar Cleanup yang Benar:\n" +
                    "Wajib mengembalikan fungsi cleanup di useEffect: return () => { supabase.removeChannel(channel); } untuk memutus listener dan membebaskan resource memori.",
              code: `// STANDAR CLEANUP SUBSCRIPTION WAJIB DI REACT USEEFFECT
useEffect(() => {
  const channel = supabase
    .channel('realtime-tasks')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks' }, (payload) => {
      handleRealtimeUpdate(payload);
    })
    .subscribe();

  // FUNGSI CLEANUP MUTLAK: Dipanggil saat unmount atau dependency berubah
  return () => {
    supabase.removeChannel(channel);
  };
}, [supabase]);`,
              language: "typescript",
              caption: "Pembersihan subscription untuk mencegah duplikasi listener dan memory leak"
            },
            {
              label: "Harmonisasi Optimistic UI & Real-Time Sync: Anti Double-Render",
              text: "Ketika aplikasi menggabungkan Optimistic UI (pembaruan antarmuka instan 0ms sebelum Server Action selesai) dengan Real-time Listener, muncul risiko Double-Rendering:\n\n" +
                    "1. Skenario Masalah: Pengguna A membuat tugas baru. Komponen lokal langsung menambahkan tugas ke antarmuka dengan ID sementara (temp-123). 200ms kemudian, Server Action berhasil dan PostgreSQL menyiarkan event INSERT via WebSocket. Jika listener naif langsung melakukan append, pengguna A akan melihat dua kartu kembar dengan judul yang sama!\n\n" +
                    "2. Solusi Deduplikasi ID: Listener real-time wajib memeriksa apakah item dengan ID tersebut sudah ada, atau menggunakan struktur Map berbasis key unik.\n\n" +
                    "3. Pola ID Reconciliation: Gantikan ID sementara dengan ID resmi dari database secara transparan tanpa menambahkan elemen baru ke dalam array state.",
              code: `// STRATEGI DEDUPLIKASI PADA LISTENER REAL-TIME
const handleInsert = (newTask: Task) => {
  setTasks((prev) => {
    // 1. Cek apakah tugas sudah ada di state (misal dari optimistic update)
    const exists = prev.some((t) => t.id === newTask.id || t.title === newTask.title);
    if (exists) {
      // 2. Perbarui data sementara dengan data resmi dari database
      return prev.map((t) => (t.id === newTask.id ? newTask : t));
    }
    // 3. Jika benar-benar baru dari klien lain, sisipkan ke daftar
    return [newTask, ...prev];
  });
};`,
              language: "typescript",
              caption: "Strategi rekonsiliasi state untuk mencegah duplikasi data pada Optimistic UI"
            },
            {
              label: "Ketahanan Jaringan: Heartbeat Ping/Pong & Reconnection Catch-Up",
              text: "Koneksi jaringan mobile atau Wi-Fi pengguna sering mengalami gangguan sementara (packet loss, laptop sleep, atau perpindahan jaringan):\n\n" +
                    "1. Heartbeat Protocol (Ping/Pong): Supabase Realtime secara otomatis mengirimkan frame ping/pong berkala tiap 30 detik untuk mendeteksi apakah soket TCP masih responsif.\n\n" +
                    "2. Auto-Reconnect dengan Exponential Backoff: Jika koneksi terputus, SDK secara otomatis mencoba menyambung kembali dengan jeda waktu eksponensial (1s, 2s, 4s, 8s).\n\n" +
                    "3. Kelemahan Buffer WebSocket: Selama masa offline, event mutasi yang terjadi di PostgreSQL tidak di-buffer tanpa batas oleh server. Begitu koneksi pulih (status === 'SUBSCRIBED'), klien wajib menjalankan Catch-up Re-fetch (memanggil query database terbaru atau router.refresh()) untuk mengambil data yang terlewat saat offline.",
              code: `// PENANGANAN STATUS KONEKSI DAN CATCH-UP RE-FETCH
const channel = supabase.channel('tasks-resilient');

channel.subscribe((status) => {
  if (status === 'SUBSCRIBED') {
    console.log('✅ Terhubung ke Realtime!');
  } else if (status === 'CLOSED') {
    console.warn('⚠️ Koneksi terputus! Menunggu auto-reconnect...');
  } else if (status === 'CHANNEL_ERROR') {
    console.error('❌ Terjadi kesalahan pada channel!');
  }
});

// Pemicu Catch-up query saat peramban kembali online
useEffect(() => {
  const handleOnline = () => {
    console.log('🌐 Peramban kembali online: Eksekusi catch-up re-fetch');
    reFetchFreshTasks(); // Ambil data terbaru dari Supabase
  };
  window.addEventListener('online', handleOnline);
  return () => window.removeEventListener('online', handleOnline);
}, []);`,
              language: "typescript",
              caption: "Menangani status koneksi dan pemulihan data yang terlewat pasca-reconnection"
            }
          ]
        }
      ]
    },
    references: [
      { title: "Supabase Realtime Official Guide", url: "https://supabase.com/docs/guides/realtime", source: "Supabase" },
      { title: "Subscribing to Postgres Changes", url: "https://supabase.com/docs/guides/realtime/subscribing-to-database-changes", source: "Supabase" },
      { title: "Supabase Presence (CRDT State Sync)", url: "https://supabase.com/docs/guides/realtime/presence", source: "Supabase" },
      { title: "Supabase Broadcast (Ephemeral Messaging)", url: "https://supabase.com/docs/guides/realtime/broadcast", source: "Supabase" }
    ],
    lab: {
      prerequisites: [
        "Sudah menyelesaikan Modul 9 (Kanban Board Drag & Drop) dan Modul 10 (Media CDN)",
        "Tabel public.tasks sudah memiliki kolom id, title, status, position, dan image_public_id",
        "Kredensial Supabase (NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY / NEXT_PUBLIC_SUPABASE_ANON_KEY) sudah terpasang di .env.local",
        "Akses ke Supabase Studio (Database ➔ Publications / SQL Editor) untuk mengaktifkan replikasi tabel"
      ],
      warningZone: {
        title: "Peringatan Wajib: Publikasi Idempoten, REPLICA IDENTITY, & Kebijakan RLS SELECT",
        desc: "1) Jika tabel belum didaftarkan ke publikasi 'supabase_realtime', subscription akan berstatus SUBSCRIBED namun menerima 0 event. 2) Jika Anda mengaktifkan RLS pada public.tasks sebelum Modul 12, WAJIB sertakan policy SELECT/INSERT/UPDATE/DELETE agar CRUD /tasks & /tasks/kanban tidak terblokir!"
      },
      steps: [
        {
          stepNumber: 1,
          badge: "Aktivasi Publikasi CDC (Idempoten)",
          instruction: "Daftarkan public.tasks ke publikasi supabase_realtime & aktifkan REPLICA IDENTITY FULL",
          code: `-- EKSEKUSI DI SUPABASE DASHBOARD > SQL EDITOR (IDEMPOTEN & AMAN DIULANG):
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime'
      AND schemaname = 'public'
      AND tablename = 'tasks'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.tasks;
  END IF;
END $$;

-- Kirim seluruh kolom lama saat UPDATE/DELETE agar payload.old lengkap
ALTER TABLE public.tasks REPLICA IDENTITY FULL;

-- VERIFIKASI STATUS PUBLIKASI:
SELECT tablename FROM pg_publication_tables WHERE pubname = 'supabase_realtime';`,
          language: "sql",
          explanation: "Menggunakan blok DO $$ IF NOT EXISTS mencegah error 42710 apabila tabel tasks sudah pernah ditambahkan ke publikasi supabase_realtime sebelumnya.",
          actionType: "manual",
          targetPromptStep: 1
        },
        {
          stepNumber: 2,
          badge: "Custom Hook CDC Anti-Leak",
          instruction: "Buat custom hook useRealtimeTasks dengan useRef callbacks, status tracking, & removeChannel",
          code: `"use client";

import { useEffect, useRef } from "react";
import { createClient } from "@/utils/supabase/client";
import type { KanbanTask } from "@/types/kanban";

export type RealtimeStatus = "CONNECTING" | "SUBSCRIBED" | "CLOSED" | "CHANNEL_ERROR";

export function useRealtimeTasks({
  onInsert,
  onUpdate,
  onDelete,
  onStatusChange,
}: {
  onInsert: (task: KanbanTask) => void;
  onUpdate: (task: KanbanTask) => void;
  onDelete: (id: string) => void;
  onStatusChange?: (status: RealtimeStatus) => void;
}) {
  const onInsertRef = useRef(onInsert);
  const onUpdateRef = useRef(onUpdate);
  const onDeleteRef = useRef(onDelete);
  const onStatusRef = useRef(onStatusChange);

  useEffect(() => {
    onInsertRef.current = onInsert;
    onUpdateRef.current = onUpdate;
    onDeleteRef.current = onDelete;
    onStatusRef.current = onStatusChange;
  });

  useEffect(() => {
    const supabase = createClient();

    const channel = supabase
      .channel("tasks-cdc-sync")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "tasks" },
        (payload) => onInsertRef.current(payload.new as KanbanTask)
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "tasks" },
        (payload) => onUpdateRef.current(payload.new as KanbanTask)
      )
      .on(
        "postgres_changes",
        { event: "DELETE", schema: "public", table: "tasks" },
        (payload) => {
          const oldRow = payload.old as { id?: string } | null;
          if (oldRow?.id) onDeleteRef.current(oldRow.id);
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") onStatusRef.current?.("SUBSCRIBED");
        else if (status === "CLOSED") onStatusRef.current?.("CLOSED");
        else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          onStatusRef.current?.("CHANNEL_ERROR");
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);
}`,
          language: "typescript",
          explanation: "Menyimpan callback di useRef dan memakai dependency array [] mencegah unmount-remount WebSocket tiap kali KanbanBoard re-render, serta memakai tipe KanbanTask dari @/types/kanban.",
          actionType: "manual",
          targetPromptStep: 2
        },
        {
          stepNumber: 3,
          badge: "Sinkronisasi State Kanban",
          instruction: "Hubungkan useRealtimeTasks ke KanbanBoard memakai commitLocalTasks & guard isDraggingRef",
          code: `// Di dalam src/components/kanban/kanban-board.tsx:
useRealtimeTasks({
  onInsert: (incoming) => {
    if (isDraggingRef.current) return;
    const normalized = normalizeIncomingTask(incoming);
    const prev = tasksRef.current;
    const next = prev.some((t) => t.id === normalized.id)
      ? prev.map((t) => (t.id === normalized.id ? normalized : t))
      : [...prev, normalized];
    commitLocalTasks(next);
  },
  onUpdate: (incoming) => {
    if (isDraggingRef.current) return;
    const normalized = normalizeIncomingTask(incoming);
    commitLocalTasks(
      tasksRef.current.map((t) => (t.id === normalized.id ? normalized : t))
    );
  },
  onDelete: (deletedId) => {
    if (isDraggingRef.current) return;
    commitLocalTasks(tasksRef.current.filter((t) => t.id !== deletedId));
  },
  onStatusChange: (status) => setRealtimeStatus(status),
});`,
          language: "typescript",
          explanation: "Selalu perbarui lewat commitLocalTasks (tasksRef + setTasks) dan lewati mutasi masuk selama pengguna sedang men-drag kartu (isDraggingRef) agar drag aktif tidak rusak.",
          actionType: "manual",
          targetPromptStep: 3
        },
        {
          stepNumber: 4,
          badge: "Presence CRDT & Cleanup",
          instruction: "Implementasikan pelacakan rekan tim aktif menggunakan Supabase Presence",
          code: `// Di dalam src/hooks/use-realtime-presence.ts:
const channel = supabase.channel(roomName, {
  config: { presence: { key: currentUser.id } },
});

channel
  .on('presence', { event: 'sync' }, () => {
    const state = channel.presenceState<PresenceUser>();
    setOnlineUsers(Object.values(state).flat());
  })
  .subscribe(async (status) => {
    if (status === 'SUBSCRIBED') {
      await channel.track({
        id: currentUser.id,
        name: currentUser.name,
        avatar: currentUser.avatar,
        onlineAt: new Date().toISOString(),
      });
    }
  });

// Wajib cleanup:
return () => {
  supabase.removeChannel(channel);
};`,
          language: "typescript",
          explanation: "Presence disimpan murni di memori server Elixir dan otomatis memicu leave saat tab browser ditutup.",
          actionType: "manual",
          targetPromptStep: 4
        },
        {
          stepNumber: 5,
          badge: "Ephemeral Broadcast (self: false)",
          instruction: "Implementasikan indikator mengetik & dragging ephemeral pada channel 'kanban-activity'",
          code: `// Gunakan nama channel & event seragam di /tasks maupun /tasks/kanban ('kanban-activity')
const broadcastChannel = supabase.channel('kanban-activity', {
  config: { broadcast: { self: false } },
});

const notifyActivity = (message: string) => {
  broadcastChannel.send({
    type: 'broadcast',
    event: 'activity',
    payload: { user: currentUser.name, message },
  });
};`,
          language: "typescript",
          explanation: "Mengatur broadcast: { self: false } mencegah pesan pantulan muncul di layar pengirim sendiri. Channel 'kanban-activity' dapat dipanggil baik dari Quick-Add/Drag di /tasks/kanban maupun dari Form Tambah Tugas utama di /tasks.",
          actionType: "manual",
          targetPromptStep: 5
        },
        {
          stepNumber: 6,
          badge: "Uji Multi-Window Real-Time",
          instruction: "Buka dua jendela browser berdampingan (Normal vs Incognito) untuk menguji sinkronisasi < 50ms",
          code: `# Buka jendela peramban utama:
http://localhost:3000/tasks/kanban

# Buka jendela incognito / peramban kedua (login dengan akun/sesi kedua bila ada):
http://localhost:3000/tasks/kanban

# 1. Cek badge 'Realtime Sync: Connected ⚡' & avatar Presence di header
# 2. Ketik di form Tambah Cepat Jendela A -> indikator muncul di Jendela B
# 3. Geser kartu di Jendela A -> kartu di Jendela B langsung berpindah!`,
          language: "bash",
          explanation: "Pengujian berdampingan memvalidasi seluruh pipeline Postgres Changes (persisten), Presence (CRDT online), dan Broadcast (ephemeral) secara end-to-end.",
          actionType: "manual",
          targetPromptStep: 6
        }
      ],
      aiPromptTemplate: {
        role: "Senior Real-Time Systems Specialist & Next.js 16 Architect",
        prompt: `Bertindaklah sebagai Senior Real-Time Systems Specialist & Next.js 16 Architect.
Tugas Anda adalah mengintegrasikan sistem kolaborasi multi-pengguna real-time menggunakan Supabase Realtime (WebSockets, Postgres Changes, Presence, dan Broadcast) pada papan Kanban tugas di proyek "The Serverless Odyssey".

LANGKAH PRE-KONDISI & VALIDASI DEPENDENSI:
1. Pastikan '@supabase/ssr' dan '@supabase/supabase-js' sudah terpasang di package.json.
2. Buat berkas migrasi SQL IDEMPOTEN 'supabase/migrations/06_realtime_publications.sql' (aman dijalankan ulang tanpa error 42710):
   - Blok DO $$ IF NOT EXISTS (...) THEN ALTER PUBLICATION supabase_realtime ADD TABLE public.tasks; END IF; END $$;
   - ALTER TABLE public.tasks REPLICA IDENTITY FULL;
   - Jika RLS diaktifkan (ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY), WAJIB sertakan policy lengkap (SELECT, INSERT, UPDATE, DELETE untuk authenticated owner / user_id IS NULL / role admin) agar fitur CRUD /tasks, Kanban, dan Upload Cloudinary tidak terblokir sebelum Modul 12!

PERINGATAN KRUSIAL: DETEKSI STRUKTUR PROYEK & INTEGRASI END-TO-END LANGSUNG:
- Perbarui LANGSUNG komponen 'src/components/kanban/kanban-board.tsx' eksisting dari Modul 9 (JANGAN membuat berkas board duplikat tak terpakai dan JANGAN menghapus perbaikan Modul 9 seperti KanbanCardPreview, MeasuringStrategy.Always, tasksRef, isDraggingRef, commitLocalTasks, dan useOptimistic!).
- Deteksi lokasi rute aktif '.../tasks/kanban/page.tsx' ('src/app/(dashboard)/tasks/kanban/page.tsx' atau 'src/app/tasks/kanban/page.tsx') untuk memasok prop 'currentUser' ({ id, name, avatar }) dari sesi auth + profiles.

BATASAN ARSITEKTUR KETAT:
1. Client Component Boundary: Seluruh channel subscription WAJIB berada di komponen/hook daun 'use client' ('src/hooks/*'). DILARANG memanggil supabase.channel di Server Components.
2. Anti-Memory-Leak & Anti-Re-subscribe: Gunakan 'useRef' untuk callback di custom hook + dependency array minimal serta WAJIB memanggil 'return () => { supabase.removeChannel(channel); };' di useEffect.
3. Deduplikasi & Catch-Up Re-fetch: Skip/tahan event masuk saat 'isDraggingRef.current === true', perbarui via 'commitLocalTasks' + ID deduplication, normalisasi status fallback ('pending'->'todo', 'completed'->'done'), tampilkan status real koneksi WebSocket ('Realtime Sync: Connected ⚡' saat SUBSCRIBED), dan panggil 'router.refresh()' saat reconnect / event window 'online'.
4. Fitur Ephemeral Zero-DB:
   - Presence: Tampilkan avatar anggota tim yang aktif via '<KanbanPresenceBar />' langsung di header papan Kanban.
   - Broadcast: Gunakan SATU channel Broadcast bernama 'kanban-activity' berkonfigurasi '{ config: { broadcast: { self: false } } }' (agar pengirim tidak memicu indikator ke layarnya sendiri!). Pada 'KanbanBoard' (yang sebelumnya belum punya input form!), WAJIB tambahkan JSX bar '+ Tambah Tugas Cepat' (<input> + tombol 'Tambah') + sinyal 'onDragStart' untuk menyiarkan event 'activity' ke '<KanbanTypingIndicator />' di atas kolom Todo, SEKALIGUS sambungkan form Tambah Tugas utama di '/tasks' ('create-task-form.tsx' / 'task-form.tsx') agar ikut memancarkan event ke channel 'kanban-activity' saat pengguna mengetik di '/tasks'!
5. Root Navigation Rule: EDIT 'src/app/page.tsx' — perbarui badge hero menjadi 'WebSockets Real-Time Active ⚡' dan tombol Hero CTA utama 'Buka Papan Kolaborasi Real-Time ➔' menuju '/tasks/kanban' (pertahankan link ke '/tasks').
6. Zero TypeScript 'any' types (gunakan KanbanTask dari '@/types/kanban').

STRUKTUR BERKAS YANG WAJIB DIBUAT/DIPERBARUI:
1. 'supabase/migrations/06_realtime_publications.sql': DDL idempoten publikasi supabase_realtime, REPLICA IDENTITY FULL, dan policy aman CRUD authenticated.
2. 'src/hooks/use-realtime-tasks.ts': Custom hook CDC (INSERT, UPDATE, DELETE) berbasis useRef callbacks, status tracking, & removeChannel cleanup.
3. 'src/hooks/use-realtime-presence.ts': Custom hook tracker Presence CRDT (sync/join/leave) + track & removeChannel cleanup.
4. 'src/components/kanban/kanban-presence-bar.tsx': Komponen avatar bar bertumpuk penampil rekan tim online.
5. 'src/components/kanban/kanban-typing-indicator.tsx': Banner indikator aktivitas mengetik / memindahkan kartu dengan auto-timeout 3 detik.
6. 'src/components/kanban/kanban-board.tsx', '.../tasks/kanban/page.tsx', & form '/tasks' eksisting: Integrasi penuh CDC < 50ms, status real WebSocket, PresenceBar, JSX form '+ Tambah Tugas Cepat' + Broadcast ('self: false'), wiring Broadcast dari form '/tasks', serta prop 'currentUser'.
7. 'src/app/page.tsx': Memperbarui Landing Page root dengan badge real-time & tombol Hero CTA menuju '/tasks/kanban'.`,
        tip: "Pastikan return () => { supabase.removeChannel(channel) } selalu ada, simpan callback listener di useRef agar WebSocket tidak reconnect tiap render, serta pakai self: false pada Broadcast agar notifikasi hanya tampil di layar rekan tim.",
        outcome: {
          hasUiImpact: true,
          summary: "Merakit sekaligus sistem kolaborasi multi-pengguna real-time berbasis WebSockets Supabase pada papan Kanban (publikasi CDC idempoten, Presence online users, Quick-Add + Broadcast 'self: false', status WebSocket live, dan Hero CTA root).",
          deliverables: [
            {
              item: "supabase/migrations/06_realtime_publications.sql",
              description: "Pendaftaran idempoten tabel public.tasks ke supabase_realtime, REPLICA IDENTITY FULL, serta policy aman CRUD agar /tasks tetap berjalan."
            },
            {
              item: "src/hooks/use-realtime-tasks.ts & use-realtime-presence.ts",
              description: "Custom hook CDC anti-reconnect (useRef callbacks + KanbanTask) dan tracker Presence CRDT lengkap dengan cleanup removeChannel."
            },
            {
              item: "src/components/kanban/kanban-presence-bar.tsx & kanban-typing-indicator.tsx",
              description: "Komponen UI barisan avatar rekan tim online (Presence) dan banner indikator mengetik/drag (Broadcast auto-reset 3 detik)."
            },
            {
              item: "src/components/kanban/kanban-board.tsx & .../tasks/kanban/page.tsx",
              description: "Integrasi CDC < 50ms dengan commitLocalTasks, status real WebSocket, form Tambah Cepat, PresenceBar, Broadcast self:false, dan props currentUser."
            },
            {
              item: "src/app/page.tsx",
              description: "Memperbarui Hero badge 'WebSockets Real-Time Active ⚡' dan CTA 'Buka Papan Kolaborasi Real-Time ➔' menuju '/tasks/kanban'."
            }
          ],
          whereToSee: "Buka dua jendela browser berdampingan (Normal & Incognito) lewat http://localhost:3000/ menuju http://localhost:3000/tasks/kanban.",
          uiDescription: "Header /tasks/kanban menampilkan badge 'Realtime Sync: Connected ⚡' dan avatar rekan yang online. Memindahkan kartu atau mengetik tugas di Jendela A langsung memperbarui Jendela B dalam milidetik tanpa refresh halaman."
        },
        steppedPrompts: [
          {
            stepNumber: 1,
            title: "Tahap 1: Pendaftaran Tabel ke Publikasi Database supabase_realtime",
            badge: "Tahap 1: PostgreSQL DDL",
            description: "Menyusun skrip DDL migrasi SQL untuk menambahkan tabel public.tasks ke dalam publikasi logikal supabase_realtime di database Supabase.",
            targetFiles: ["supabase/migrations/06_realtime_publications.sql"],
            manualAction: {
              required: true,
              title: "Eksekusi DDL & Pendaftaran Publikasi di Supabase Studio",
              location: "Supabase Studio ➔ Database ➔ Publications",
              description: "Buka dashboard Supabase Studio ➔ Database ➔ Publications ➔ Pastikan tabel tasks tercentang di publikasi supabase_realtime, atau jalankan skrip DDL di SQL Editor. Buka simulator interaktif di bawah untuk panduan visual langkah demi langkah.",
              simulatorKey: "supabase-realtime-studio",
              codeSnippet: {
                code: `-- 1. DAFTARKAN TABEL TASKS KE PUBLIKASI REALTIME SECARA IDEMPOTEN (CEGAH ERROR 42710)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime'
      AND schemaname = 'public'
      AND tablename = 'tasks'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.tasks;
  END IF;
END $$;

-- 2. KIRIM SELURUH KOLOM LAMA SAAT UPDATE/DELETE
ALTER TABLE public.tasks REPLICA IDENTITY FULL;

-- 3. AKTIFKAN RLS DISERTAI POLICY AMAN SEMENTARA AGAR /tasks, KANBAN, & CLOUDINARY TIDAK TERBLOKIR
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Realtime tasks authenticated access" ON public.tasks;
CREATE POLICY "Realtime tasks authenticated access"
ON public.tasks
FOR ALL
TO authenticated
USING (
  auth.uid() = user_id
  OR user_id IS NULL
  OR EXISTS (
    SELECT 1 FROM public.profiles pr
    WHERE pr.id = auth.uid() AND pr.role = 'admin'
  )
)
WITH CHECK (
  auth.uid() = user_id
  OR user_id IS NULL
  OR EXISTS (
    SELECT 1 FROM public.profiles pr
    WHERE pr.id = auth.uid() AND pr.role = 'admin'
  )
);

-- 4. VERIFIKASI STATUS PUBLIKASI
SELECT tablename FROM pg_publication_tables WHERE pubname = 'supabase_realtime';`,
                language: "sql"
              },
              note: "⚠️ PERINGATAN: Tanpa mendaftarkan tabel ke publikasi supabase_realtime, klien React tidak akan menerima event mutasi data apa pun! Blok RLS di atas sengaja menyertakan policy SELECT/INSERT/UPDATE/DELETE agar fitur CRUD, Kanban, dan Cloudinary dari Modul 6–10 tetap lancar sebelum diperketat per operasi di Modul 12."
            },
            prompt: `Bertindaklah sebagai Database Engineer.
Tugas Anda adalah merakit skrip migrasi SQL idempoten untuk mengaktifkan Realtime Change Data Capture (CDC) pada tabel public.tasks tanpa memutus fitur CRUD yang sudah ada:

BUAT BERKAS: 'supabase/migrations/06_realtime_publications.sql'
Tuliskan DDL SQL yang mencakup:
1. Blok idempoten DO $$ IF NOT EXISTS (...) THEN ALTER PUBLICATION supabase_realtime ADD TABLE public.tasks; END IF; END $$; (mencegah error 42710 jika dijalankan ulang!).
2. ALTER TABLE public.tasks REPLICA IDENTITY FULL; (agar event UPDATE/DELETE menyertakan data payload.old lengkap).
3. Aktifkan RLS beserta kebijakan sementara yang mengizinkan authenticated user (pemilik user_id, baris legacy user_id IS NULL, atau role admin di profiles) melakukan SELECT, INSERT, UPDATE, dan DELETE sehingga fitur /tasks, /tasks/kanban, dan upload media tetap berjalan mulus sebelum Modul 12!
4. Sertakan komentar SQL tentang CDC & query verifikasi pg_publication_tables.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Buat berkas migrasi SQL ini sekarang secara mandiri!`,
            checkpoint: "Skrip 06_realtime_publications.sql sukses dieksekusi di Supabase SQL Editor tanpa error 42710: public.tasks tercantum di pg_publication_tables, REPLICA IDENTITY FULL aktif, dan CRUD /tasks serta /tasks/kanban tetap berfungsi normal.",
            tip: "Di Supabase Studio, Anda juga dapat memeriksa statusnya lewat Database ➔ Publications ➔ supabase_realtime, atau langsung Table Editor ➔ Edit Table ➔ 'Enable Realtime'.",
            outcome: {
              hasUiImpact: false,
              summary: "Membuat skrip migrasi SQL idempoten untuk mendaftarkan public.tasks ke supabase_realtime, mengaktifkan REPLICA IDENTITY FULL, dan menjamin policy RLS aman untuk CRUD.",
              deliverables: [
                {
                  item: "supabase/migrations/06_realtime_publications.sql",
                  description: "Pendaftaran idempoten publikasi supabase_realtime, REPLICA IDENTITY FULL, dan policy RLS aman agar fitur Modul 6–10 tetap lancar."
                }
              ],
              whereToSee: "Belum mengubah tampilan browser. Setelah dieksekusi di SQL Editor, cek Supabase Studio ➔ Database ➔ Publications (supabase_realtime).",
              uiDescription: "Konfigurasi backend database Change Data Capture (CDC). Tanpa pendaftaran publikasi ini, WebSocket klien tidak menerima event perubahan tabel tasks."
            }
          },
          {
            stepNumber: 2,
            title: "Tahap 2: Custom Hook useRealtimeTasks dengan Auto-Cleanup",
            badge: "Tahap 2: Client Hook CDC",
            description: "Membangun custom hook React di Next.js 16 untuk mendengarkan event INSERT, UPDATE, dan DELETE pada tabel tasks dengan pembersihan memori otomatis.",
            targetFiles: ["src/hooks/use-realtime-tasks.ts"],
            manualAction: {
              required: false,
              title: "100% Diotomasi oleh AI Agent",
              description: "AI Agent akan merakit berkas 'src/hooks/use-realtime-tasks.ts' yang menginisialisasi createClient() browser, membuka channel 'tasks-realtime', dan mengembalikan fungsi pembersihan supabase.removeChannel(channel)."
            },
            prompt: `Bertindaklah sebagai Senior Frontend React Specialist.
Tugas Anda adalah membangun custom hook 'useRealtimeTasks':

BUAT BERKAS: 'src/hooks/use-realtime-tasks.ts' ('use client')
1. Impor useEffect, useRef dari 'react'.
2. Impor createClient dari '@/utils/supabase/client' dan tipe 'KanbanTask' dari '@/types/kanban' (WAJIB pakai KanbanTask yang sudah ada sejak Modul 9!).
3. Ekspor tipe 'RealtimeStatus = "CONNECTING" | "SUBSCRIBED" | "CLOSED" | "CHANNEL_ERROR"' dan interface parameter '{ onInsert, onUpdate, onDelete, onStatusChange? }'.
4. Simpan ke-4 callback ke dalam 'useRef' yang disinkronkan tiap render agar channel WebSocket TIDAK unmount-remount saat state parent berubah!
5. Di dalam 'useEffect(..., [])' (dependency array kosong):
   - Inisialisasi 'const supabase = createClient()'.
   - Buat 'const channel = supabase.channel("tasks-cdc-sync")'.
   - Pasang listener INSERT ('onInsertRef.current(payload.new as KanbanTask)'), UPDATE ('onUpdateRef.current(payload.new as KanbanTask)'), dan DELETE (lakukan guard aman: 'const oldRow = payload.old as { id?: string } | null; if (oldRow?.id) onDeleteRef.current(oldRow.id);').
   - Panggil '.subscribe((status) => { ... })' untuk meneruskan status ke 'onStatusRef.current?.(...)'.
   - KEMBALIKAN FUNGSI CLEANUP MUTLAK: 'return () => { supabase.removeChannel(channel); };'.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Rakit custom hook ini sekarang dengan tipe TypeScript yang ketat tanpa tipe 'any'!`,
            checkpoint: "Hook useRealtimeTasks terkompilasi 0 error menggunakan KanbanTask dari '@/types/kanban', memakai useRef anti re-subscribe, dan membersihkan channel via removeChannel().",
            tip: "Menyimpan callback di useRef dan mengosongkan dependency array useEffect adalah praktik baku mencegah WebSocket putus-nyambung tiap kartu Kanban berubah.",
            outcome: {
              hasUiImpact: false,
              summary: "Merakit custom hook useRealtimeTasks (memakai @/types/kanban) untuk event postgres_changes (INSERT, UPDATE, DELETE), status WebSocket, useRef anti-reconnect, & cleanup removeChannel.",
              deliverables: [
                {
                  item: "src/hooks/use-realtime-tasks.ts",
                  description: "Hook klien untuk channel 'tasks-cdc-sync' dengan useRef callbacks, guard payload.old.id, status tracking, dan cleanup removeChannel."
                }
              ],
              whereToSee: "Belum terlihat di halaman web karena hook belum dipasang ke komponen KanbanBoard (disambungkan pada Tahap 3).",
              uiDescription: "Utilitas logika klien real-time terisolasi tanpa markup JSX. Baru memengaruhi pergerakan kartu di layar setelah dihubungkan pada Tahap 3."
            }
          },
          {
            stepNumber: 3,
            title: "Tahap 3: Integrasi Sinkronisasi Real-Time pada Papan Kanban",
            badge: "Tahap 3: Kanban CDC Sync",
            description: "Menyambungkan hook useRealtimeTasks ke state Papan Kanban dengan deduplikasi ID untuk mencegah bug double-render saat Optimistic UI aktif.",
            targetFiles: ["src/components/kanban/kanban-board.tsx"],
            manualAction: {
              required: false,
              title: "100% Diotomasi oleh AI Agent",
              description: "AI Agent akan memperbarui komponen 'src/components/kanban/kanban-board.tsx' agar mendengarkan mutasi real-time dan memperbarui urutan kartu tugas secara mulus."
            },
            prompt: `Bertindaklah sebagai Senior UI Engineer & React 19 Specialist.
Tugas Anda adalah mengintegrasikan 'useRealtimeTasks' ke dalam komponen Papan Kanban eksisting dari Modul 9:

BUKA & PERBARUI: 'src/components/kanban/kanban-board.tsx' ('use client')
1. PERTAHANKAN SELURUH ARSITEKTUR MODUL 9: Jangan hapus KanbanCardPreview di DragOverlay, MeasuringStrategy.Always, tasksRef, isDraggingRef, commitLocalTasks, reindexTasksByColumn, snapshotRef rollback, dan React 19 useOptimistic!
2. Impor 'useRealtimeTasks' dan tipe 'RealtimeStatus' dari '@/hooks/use-realtime-tasks' serta 'useRouter' dari 'next/navigation'.
3. Buat helper normalisasi status 'normalizeIncomingStatus' ('pending'->'todo', 'completed'->'done') agar payload DB selalu cocok dengan kolom KanbanTask.
4. Sambungkan 'useRealtimeTasks' menggunakan 'tasksRef.current' dan 'commitLocalTasks' (agar tidak pernah out-of-sync dengan drag berikutnya!):
   - Jika 'isDraggingRef.current === true', abaikan event masuk agar drag aktif tidak terganggu.
   - onInsert: Jika ID sudah ada di tasksRef.current (misal dari update lokal), perbarui; jika belum ada, tambahkan tanpa duplikat.
   - onUpdate: Perbarui task yang cocok berdasarkan ID lewat 'commitLocalTasks(tasksRef.current.map(...))'.
   - onDelete: Filter keluar kartu terhapus lewat 'commitLocalTasks(tasksRef.current.filter(...))'.
   - onStatusChange: Simpan ke state 'realtimeStatus' ('CONNECTING' | 'SUBSCRIBED' | 'CLOSED' | 'CHANNEL_ERROR').
5. CATCH-UP RE-FETCH SAAT ONLINE KEMBALI: Daftarkan 'window.addEventListener("online", () => router.refresh())' beserta cleanup-nya agar mutasi selama perangkat offline langsung tersinkronisasi kembali.
6. Tampilkan badge status KONEKSI ASLI di header papan Kanban: hijau 'Realtime Sync: Connected ⚡' saat SUBSCRIBED, atau 'Connecting...' / 'Reconnecting...' saat belum SUBSCRIBED!

ATURAN EKSEKUSI TANPA KONFIRMASI:
Sempurnakan 'src/components/kanban/kanban-board.tsx' sekarang agar bereaksi seketika terhadap perubahan dari klien lain!`,
            checkpoint: "Buka http://localhost:3000/tasks/kanban: badge menunjukkan 'Realtime Sync: Connected ⚡'. Buat/geser/hapus task di tab kedua atau Supabase Table Editor, dan kartu langsung tersinkronisasi < 50ms tanpa reload serta drag berikutnya tetap berfungsi normal!",
            tip: "Selalu perbarui state real-time lewat commitLocalTasks (yang menyinkronkan tasksRef + state tasks) dan lewati mutasi saat isDraggingRef aktif agar sinkronisasi real-time tidak merusak fitur drag-and-drop Modul 9.",
            outcome: {
              hasUiImpact: true,
              summary: "Menyambungkan hook useRealtimeTasks ke <KanbanBoard /> memakai commitLocalTasks + guard isDraggingRef + catch-up router.refresh(), dan menampilkan status WebSocket langsung.",
              deliverables: [
                {
                  item: "src/components/kanban/kanban-board.tsx",
                  description: "Integrasi listener INSERT/UPDATE/DELETE dengan ID deduplication, sinkronisasi tasksRef, catch-up online refresh, dan badge live 'Realtime Sync: Connected ⚡'."
                }
              ],
              whereToSee: "Buka http://localhost:3000/tasks/kanban di dua jendela browser (atau sambil mengubah status tugas di Supabase Table Editor).",
              uiDescription: "Di header Papan Kanban muncul indikator 'Realtime Sync: Connected ⚡'. Setiap penambahan, pergeseran, atau penghapusan tugas di tab lain langsung memperbarui kartu di layar tanpa refresh."
            }
          },
          {
            stepNumber: 4,
            title: "Tahap 4: Pelacakan Rekan Tim Aktif (Supabase Presence) & Pasang ke Papan Kanban",
            badge: "Tahap 4: Presence & Mount",
            description: "Membangun hook useRealtimePresence, komponen KanbanPresenceBar, dan langsung memasangnya ke header KanbanBoard dengan prop currentUser dari /tasks/kanban.",
            targetFiles: [
              "src/hooks/use-realtime-presence.ts",
              "src/components/kanban/kanban-presence-bar.tsx",
              "src/components/kanban/kanban-board.tsx",
              "src/app/(dashboard)/tasks/kanban/page.tsx"
            ],
            manualAction: {
              required: false,
              title: "100% Diotomasi oleh AI Agent",
              description: "AI Agent akan merakit hook Presence CRDT, komponen avatar bar KanbanPresenceBar, serta langsung memasangnya ke header KanbanBoard dan memasok currentUser dari rute /tasks/kanban."
            },
            prompt: `Bertindaklah sebagai Real-Time UI Specialist.
Tugas Anda adalah mengimplementasikan Supabase Presence AND langsung memasangnya ke header Papan Kanban agar seketika terlihat di browser:

1. BUAT BERKAS: 'src/hooks/use-realtime-presence.ts' ('use client')
   - Ekspor interface 'PresenceUser { id: string; name: string; avatar?: string | null; onlineAt?: string }'.
   - Hook 'useRealtimePresence(roomName: string, currentUser: PresenceUser | null)':
     * Jika currentUser null, jangan berlangganan dulu dan kembalikan [].
     * Konfigurasi channel: 'supabase.channel(roomName, { config: { presence: { key: currentUser.id } } })'.
     * Dengarkan event 'presence': 'sync', 'join', dan 'leave'; ekstrak & deduplikasi daftar pengguna unik berdasarkan 'id' dari 'channel.presenceState<PresenceUser>()'.
     * Eksekusi 'channel.track({ ...currentUser, onlineAt: new Date().toISOString() })' saat status === 'SUBSCRIBED'.
     * Kembalikan fungsi cleanup 'return () => { supabase.removeChannel(channel); };' dan gunakan ref / primitif stabil (id, name, avatar) di dependency array agar tidak reconnect tiap render.

2. BUAT BERKAS: 'src/components/kanban/kanban-presence-bar.tsx' ('use client')
   - Menerima prop 'users: PresenceUser[]'.
   - Render deretan avatar inisial/foto pengguna online bertumpuk (*stacked avatars*), indikator titik hijau 'Online' berdenyut (*pulse*), jumlah pengguna aktif, dan tooltip nama saat hover.

3. PASANG LANGSUNG KE 'kanban-board.tsx' & '.../tasks/kanban/page.tsx' (WAJIB!):
   - Tambahkan prop opsional 'currentUser?: PresenceUser' pada '<KanbanBoard />' (jika tidak dipasok, lakukan fallback read 'supabase.auth.getUser()' di useEffect agar tetap muncul!).
   - Panggil 'useRealtimePresence("kanban-room", resolvedUser)' dan render '<KanbanPresenceBar users={onlineUsers} />' di header KanbanBoard sejajar dengan badge 'Realtime Sync'.
   - Buka '.../tasks/kanban/page.tsx' aktif (cek folder '(dashboard)/tasks/kanban' atau 'tasks/kanban'), ambil profil user dari 'public.profiles', dan kirim 'currentUser={{ id: user.id, name: profile?.full_name || user.email || "Explorer", avatar: profile?.avatar_url }}' ke '<KanbanBoard />'.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Rakit hook, komponen bar, DAN pasang langsung ke papan Kanban sekarang tanpa meminta konfirmasi pengguna!`,
            checkpoint: "Buka http://localhost:3000/tasks/kanban pada 2 tab/jendela browser (Normal & Incognito): header papan Kanban langsung menampilkan deretan avatar pengguna online beserta titik hijau berdenyut!",
            tip: "Presence bekerja 100% di memori server Elixir BEAM tanpa menulis baris apa pun ke tabel PostgreSQL, menjamin zero database overhead.",
            outcome: {
              hasUiImpact: true,
              summary: "Merakit useRealtimePresence + <KanbanPresenceBar /> SEKALIGUS memasangnya ke header KanbanBoard dan mengirimkan currentUser dari rute /tasks/kanban.",
              deliverables: [
                {
                  item: "src/hooks/use-realtime-presence.ts & kanban-presence-bar.tsx",
                  description: "Hook Presence CRDT dengan deduplikasi user & cleanup removeChannel, plus komponen stacked avatars berdenyut."
                },
                {
                  item: "src/components/kanban/kanban-board.tsx & .../tasks/kanban/page.tsx",
                  description: "Pemasangan <KanbanPresenceBar /> di header papan Kanban dan pasokan prop currentUser dari Server Component."
                }
              ],
              whereToSee: "Buka http://localhost:3000/tasks/kanban di browser (uji dengan 2 tab atau 2 akun di Normal & Incognito).",
              uiDescription: "Di header kanan Papan Kanban muncul barisan avatar melingkar bertumpuk dengan titik hijau berdenyut dan tooltip nama rekan tim yang sedang membuka papan secara bersamaan."
            }
          },
          {
            stepNumber: 5,
            title: "Tahap 5: Siaran Kilat Ephemeral Broadcast + Bar Tambah Cepat (/tasks/kanban & /tasks)",
            badge: "Tahap 5: Ephemeral Broadcast",
            description: "Membangun KanbanTypingIndicator, menambahkan JSX form Tambah Tugas Cepat di KanbanBoard (/tasks/kanban), menyiarkan event drag, serta menyambungkan form Tambah Tugas utama di /tasks ke channel Broadcast yang sama.",
            targetFiles: [
              "src/components/kanban/kanban-typing-indicator.tsx",
              "src/components/kanban/kanban-board.tsx",
              "src/components/tasks/create-task-form.tsx"
            ],
            manualAction: {
              required: false,
              title: "100% Diotomasi oleh AI Agent",
              description: "AI Agent akan membuat KanbanTypingIndicator, menambahkan UI input '+ Tambah Tugas Cepat' langsung di atas papan Kanban (/tasks/kanban), menyiarkan aktivitas drag kartu, serta menghubungkan form Tambah Tugas di /tasks ke channel 'kanban-activity'."
            },
            prompt: `Bertindaklah sebagai Performance Frontend Specialist & Next.js 16 Engineer.
Tugas Anda adalah mengimplementasikan Supabase Ephemeral Broadcast ('self: false') di channel 'kanban-activity', menambahkan kotak Tambah Tugas Cepat di /tasks/kanban, DAN menyambungkan form Tambah Tugas eksisting di /tasks:

1. BUAT BERKAS: 'src/components/kanban/kanban-typing-indicator.tsx' ('use client')
   - Menerima prop 'activity: { user: string; message: string } | null'.
   - Jika 'activity' tidak null, render banner animasi halus (pulse indicator): '{activity.user} {activity.message}' (misal: 'Budi Santoso sedang mengetik tugas baru...' atau 'sedang memindahkan kartu...').

2. PERBARUI 'src/components/kanban/kanban-board.tsx' (TAMBAHKAN UI INPUT + BROADCAST!):
   - CATATAN PENTING: File 'kanban-board.tsx' dari Modul 9 sebelumnya BELUM memiliki kotak input tambah tugas! Anda WAJIB menambahkan elemen JSX '<form>' berisi '<input type="text" placeholder="+ Tambah tugas cepat ke Belum Dikerjakan..." />' dan tombol '<button type="submit">Tambah</button>' secara visual tepat di atas kolom Kanban!
   - Inisialisasi SATU channel Broadcast bernama 'kanban-activity' di dalam useEffect dengan 'config: { broadcast: { self: false } }' (KRUSIAL: agar pengirim TIDAK melihat notifikasinya sendiri, hanya jendela lain yang melihatnya!).
   - Dengarkan '.on("broadcast", { event: "activity" }, ({ payload }) => ...)' lalu simpan ke state 'remoteActivity' dengan 'setTimeout' 3000ms (bersihkan timer tiap event baru masuk & saat unmount) serta cleanup 'supabase.removeChannel(broadcastChannel)'.
   - Pada JSX '<form>' Tambah Tugas Cepat di KanbanBoard:
     * Pada 'onChange' / 'onFocus' input: kirim broadcast throttled: 'broadcastChannel.send({ type: "broadcast", event: "activity", payload: { user: resolvedUser?.name || "Rekan Tim", message: "sedang mengetik tugas baru..." } })'.
     * Pada 'onSubmit': simpan tugas baru ke Supabase (memakai 'createTaskWithMediaAction' dari '@/actions/tasks-media' jika tersedia, atau Server Action tugas ber-status 'todo' & auto-resolve project_id) lalu kosongkan input sehingga semua tab/jendela lain langsung menerima event INSERT!
   - Pada 'handleDragStart', kirim juga broadcast '{ user: resolvedUser?.name || "Rekan Tim", message: "sedang memindahkan kartu..." }'.
   - Posisikan '<KanbanTypingIndicator activity={remoteActivity} />' tepat di atas grid 3 kolom Kanban.

3. SAMBUNGKAN JUGA FORM UTAMA DI '/tasks' (DETEKSI 'create-task-form.tsx' atau 'task-form.tsx'):
   - Cari komponen Client Form yang merender kotak "Tambah Tugas" di rute '/tasks'.
   - Buka channel 'kanban-activity' (config '{ broadcast: { self: false } }') beserta cleanup 'supabase.removeChannel(channel)', dan saat input judul tugas di '/tasks' diketik, ikut kirim broadcast '{ user: userName, message: "sedang mengetik tugas baru di /tasks..." }' sehingga penguji yang mengetik di '/tasks' juga langsung terlihat di '/tasks/kanban'!

ATURAN EKSEKUSI TANPA KONFIRMASI:
Tambahkan JSX bar Tambah Tugas Cepat di KanbanBoard, pasang sinyal drag, dan sambungkan form /tasks sekarang secara mandiri tanpa melibatkan penyimpanan database untuk sinyal mengetik!`,
            checkpoint: "Buka http://localhost:3000/tasks/kanban di 2 jendela (Normal & Incognito): (A) ketik pada bar '+ Tambah tugas cepat...' di atas kolom Kanban atau seret kartu di Jendela 1 ➔ Jendela 2 memunculkan banner aktivitas (< 20ms, hilang setelah 3 detik); (B) buka /tasks di Jendela 1 dan ketik di form utama ➔ Jendela 2 di /tasks/kanban juga memunculkan indikator mengetik!",
            tip: "Menyatukan channel 'kanban-activity' antara form /tasks dan bar Tambah Cepat + Drag di /tasks/kanban membuat indikator real-time langsung berfungsi dari halaman mana pun Anda mengetik.",
            outcome: {
              hasUiImpact: true,
              summary: "Membuat <KanbanTypingIndicator />, menambahkan form '+ Tambah Tugas Cepat' langsung di KanbanBoard (/tasks/kanban) + sinyal drag, serta menyambungkan form Tambah Tugas utama di /tasks ke channel Broadcast 'kanban-activity'.",
              deliverables: [
                {
                  item: "src/components/kanban/kanban-typing-indicator.tsx",
                  description: "Banner indikator animasi untuk pesan ephemeral 'sedang mengetik...' atau 'sedang memindahkan kartu...'."
                },
                {
                  item: "src/components/kanban/kanban-board.tsx",
                  description: "Menambahkan JSX input '+ Tambah tugas cepat...' + tombol Tambah di atas papan, listener/sender Broadcast 'kanban-activity' (self: false), dan sinyal drag."
                },
                {
                  item: "src/components/tasks/create-task-form.tsx (atau task-form.tsx)",
                  description: "Menyambungkan input kotak Tambah Tugas utama di rute /tasks agar ikut memancarkan event Broadcast ke /tasks/kanban."
                }
              ],
              whereToSee: "Uji di http://localhost:3000/tasks/kanban memakai 2 jendela (Normal & Incognito) lewat kotak '+ Tambah tugas cepat...' baru di atas kolom Kanban atau seret kartu — atau buka http://localhost:3000/tasks di Jendela A sambil memantau http://localhost:3000/tasks/kanban di Jendela B.",
              uiDescription: "Papan Kanban (/tasks/kanban) kini memiliki kotak '+ Tambah tugas cepat...' di atas kolom. Saat diketik (baik dari /tasks/kanban maupun dari form utama di /tasks) atau saat kartu diseret di Jendela A, Jendela B memunculkan banner aktivitas animasi yang hilang otomatis setelah 3 detik."
            }
          },
          {
            stepNumber: 6,
            title: "Tahap 6: Verifikasi End-to-End Multi-Window & Root Landing Page CTA",
            badge: "Tahap 6: Multi-Window E2E",
            description: "Melakukan pengujian kolaborasi real-time pada dua jendela browser berdampingan dan memperbarui Landing Page root / sesuai Root Navigation Rule.",
            targetFiles: [
              "src/app/page.tsx",
              "src/app/(dashboard)/tasks/kanban/page.tsx"
            ],
            manualAction: {
              required: false,
              title: "100% Diotomasi oleh AI Agent",
              description: "AI Agent akan memperbarui halaman landing page root src/app/page.tsx sesuai Root Navigation Rule dan memastikan rute /tasks/kanban siap diuji multi-jendela."
            },
            prompt: `Bertindaklah sebagai Full-Stack QA & Lead Architect (Next.js 16).
Tugas Anda adalah menuntaskan integrasi halaman Kanban real-time dan memperbarui Landing Page root '/' agar langsung terlihat berubah di browser:

1. PERBARUI LANDING PAGE ROOT: 'src/app/page.tsx' (WAJIB TERLIHAT BERUBAH DI /!)
   - Buka dan EDIT berkas 'src/app/page.tsx'.
   - Perbarui badge tahap pada Hero section menjadi 'Minggu 11 · WebSockets Real-Time Active ⚡'.
   - Pasang tombol Hero CTA utama: 'Buka Papan Kolaborasi Real-Time ➔' menuju '/tasks/kanban' serta pertahankan tombol sekunder menuju '/tasks'.

2. DETEKSI & SEMPURNAKAN HALAMAN KANBAN: '.../tasks/kanban/page.tsx' (cek '(dashboard)/tasks/kanban' atau 'tasks/kanban')
   - Pertahankan sebagai React Server Component (RSC) murni tanpa 'use client'.
   - Pastikan mengambil profil user aktif dari 'public.profiles' lalu meneruskan prop 'currentUser' ke '<KanbanBoard initialTasks={tasks} columns={KANBAN_COLUMNS} currentUser={...} />' sehingga Realtime Sync, PresenceBar, dan Broadcast Typing/Drag tampil menyatu.
   - Tambahkan banner/info singkat ramah di atas papan: '💡 Tips Uji Kolaborasi: Buka halaman ini di 2 jendela berdampingan (Normal & Incognito) untuk melihat sinkronisasi < 50ms secara langsung.'
   - Verifikasi pula Navbar dashboard masih memuat tautan 'Kanban Board' (/tasks/kanban).

ATURAN EKSEKUSI TANPA KONFIRMASI:
Eksekusi pembaruan kedua berkas di atas sekarang secara mandiri tanpa meminta konfirmasi dari pengguna!`,
            checkpoint: "Buka http://localhost:3000/ di peramban, klik tombol CTA ke /tasks/kanban, lalu buka jendela Incognito berdampingan: mutasi di jendela satu langsung tersinkronisasi di jendela dua dalam hitungan milidetik!",
            tip: "Sesuai Root Navigation Rule di AGENTS.md, halaman root tidak boleh dibiarkan menampilkan starter template Next.js default polos.",
            outcome: {
              hasUiImpact: true,
              summary: "Merangkai <KanbanBoard />, <KanbanPresenceBar />, dan <KanbanTypingIndicator /> secara utuh di /tasks/kanban serta memperbarui Hero CTA Landing Page /.",
              deliverables: [
                {
                  item: "src/app/(dashboard)/tasks/kanban/page.tsx",
                  description: "Merender papan Kanban bersama bar kehadiran online (Presence), indikator mengetik (Broadcast), dan instruksi uji multi-jendela."
                },
                {
                  item: "src/app/page.tsx",
                  description: "Hero CTA 'Buka Papan Kolaborasi Real-Time ➔' menuju '/tasks/kanban' dengan badge 'WebSockets Real-Time Active ⚡'."
                }
              ],
              whereToSee: "Buka http://localhost:3000/ (klik tombol CTA ke /tasks/kanban) dan buka http://localhost:3000/tasks/kanban di Normal + Incognito.",
              uiDescription: "Landing page `/` menautkan langsung ke papan kolaborasi; di `/tasks/kanban` pengguna melihat avatar rekan yang online, status mengetik real-time, dan perpindahan kartu lintas jendela < 50ms."
            }
          }
        ]
      }
    },
    mission: {
      taskTitle: "Misi Minggu 11: Sistem Kolaborasi Multi-Pengguna Real-Time (WebSockets & CDC)",
      taskDesc: "Bangun fitur kolaborasi multi-pengguna instan pada papan Kanban Proyek Akhir Anda menggunakan Supabase Realtime: dengarkan mutasi database (Postgres Changes) untuk sinkronisasi kartu tugas < 50ms, tampilkan avatar rekan tim yang online dengan Presence (CRDT), dan siarkan indikator aktivitas mengetik dengan Ephemeral Broadcast.",
      definitionOfDone: [
        "Tabel public.tasks terdaftar di publikasi supabase_realtime di database PostgreSQL Supabase",
        "Custom hook useRealtimeTasks terpasang dengan pembersihan channel.unsubscribe() & supabase.removeChannel() untuk mencegah memory leak",
        "Event INSERT dari klien lain seketika menambahkan kartu tugas baru ke kolom Kanban tanpa reload halaman",
        "Event UPDATE dari klien lain memperbarui posisi atau status kartu tugas secara halus di antarmuka",
        "Event DELETE dari klien lain menghapus kartu dari antarmuka secara instan",
        "Komponen KanbanPresenceBar menampilkan avatar pengguna yang sedang membuka halaman yang sama berbasis CRDT Presence",
        "Komponen KanbanTypingIndicator menampilkan notifikasi saat pengguna lain sedang mengetik via Ephemeral Broadcast",
        "Landing page root (src/app/page.tsx) diperbarui dengan tombol Hero CTA yang menghubungkan pengguna langsung ke rute kolaborasi (/tasks/kanban)"
      ],
      gitBranchTask: "git checkout -b feature/realtime-collaboration"
    },
    quiz: {
      totalQuestions: 7,
      passingScore: 80,
      questions: [
        {
          id: 1,
          question: "Jelaskan secara mendalam perbedaan arsitektur antara HTTP Short Polling dan WebSockets Full-Duplex dalam konteks aplikasi kolaboratif. Mengapa Short Polling dianggap tidak efisien untuk fitur real-time berfrekuensi tinggi, dan bagaimana WebSockets mengeliminasi overhead HTTP header?",
          rubric: "Mahasiswa wajib menjelaskan: 1) Short Polling: klien mengirim HTTP request berulang pada interval tertentu (misal tiap 2 detik); sebagian besar request mengembalikan data kosong atau 304 Not Modified, namun tetap memakan TCP handshake dan header HTTP overhead (~800–1.200 bytes per request) yang membebani server dan bandwidth. 2) WebSockets: diawali dengan HTTP Upgrade handshake (101 Switching Protocols), lalu membuka koneksi TCP persisten dua arah (full-duplex). Setelah tersambung, frame data hanya membutuhkan overhead sekecil 2–6 bytes per pesan, memangkas latensi menjadi sub-50ms dan menghemat bandwidth hingga 95% pada frekuensi tinggi.",
          keyConcepts: [
            "HTTP Short Polling vs WebSockets Full-Duplex",
            "HTTP Request-Response Overhead (~1 KB) vs WS Frame (2-6 Bytes)",
            "TCP Upgrade Handshake (101 Switching Protocols)",
            "Persistent Bi-directional Connection",
            "Latensi Sub-50ms & Efisiensi Bandwidth"
          ],
          weight: 15,
          socraticHint: "Bandingkan analogi seseorang yang menelpon resepsionis setiap 2 detik untuk bertanya 'ada paket buat saya?' dengan sambungan telepon yang tetap terhubung di mana kurir langsung berbisik saat paket tiba. Berapa banyak byte header HTTP yang terbuang sia-sia jika tidak ada mutasi data?"
        },
        {
          id: 2,
          question: "Bagaimana cara kerja Change Data Capture (CDC) pada Supabase Realtime? Uraikan alur data mulai dari penulisan mutasi SQL di PostgreSQL, peran Write-Ahead Log (WAL), logical replication decoding, hingga pengiriman frame WebSocket oleh Realtime Server (Elixir Phoenix Channels).",
          rubric: "Mahasiswa wajib menguraikan 5 tahapan: 1) Mutasi SQL dieksekusi di PostgreSQL. 2) Kernel Postgres mencatat mutasi ke Write-Ahead Log (WAL) biner di disk untuk integritas transaksi (ACID). 3) Logical decoding (pgoutput) membaca stream WAL dari publikasi supabase_realtime dan menerjemahkannya ke event JSON terstruktur. 4) Realtime Server (Elixir Phoenix Channels) menerima stream event dari decoder, memverifikasi JWT klien, dan mengevaluasi Row Level Security (RLS). 5) Server mem-broadcast payload WebSocket ke seluruh klien yang me-subscribe channel tersebut.",
          keyConcepts: [
            "Change Data Capture (CDC)",
            "Write-Ahead Log (WAL) biner",
            "Logical Replication & pgoutput Decoder",
            "Elixir Phoenix Channels Engine",
            "Row Level Security (RLS) Evaluation on CDC"
          ],
          weight: 15,
          socraticHint: "Apakah Supabase menjalankan query 'SELECT *' berkala ke PostgreSQL untuk mengetahui adanya perubahan data? Jika tidak, berkas log biner apa di level database yang dibaca oleh logical replication slot?"
        },
        {
          id: 3,
          question: "Mengapa sebuah tabel yang ingin disinkronkan secara real-time WAJIB didaftarkan ke publikasi 'supabase_realtime' via SQL 'ALTER PUBLICATION'? Apa yang terjadi pada sisi klien jika langkah ini terlewatkan, dan mengapa Row Level Security (RLS) SELECT policy mutlak diperlukan pada aliran ini?",
          rubric: "Mahasiswa wajib menjelaskan: 1) Alasan publikasi: PostgreSQL secara default mematikan replikasi logikal pada tabel demi performa CPU dan ruang disk WAL; mendaftarkan tabel ke 'supabase_realtime' memberi instruksi kepada kernel Postgres untuk mengekspor mutasi tabel tersebut ke replication slot. 2) Gejala jika terlewat: Klien WebSocket akan tersambung dengan status SUBSCRIBED tanpa melempar error, namun tidak akan pernah menerima event mutasi data apa pun. 3) Kebutuhan RLS SELECT: Sebelum menyiarkan payload ke klien, Realtime Server mengevaluasi apakah token JWT klien berhak membaca baris tersebut melalui RLS SELECT policy; tanpa policy SELECT, server akan menahan (*silent drop*) seluruh event demi keamanan.",
          keyConcepts: [
            "ALTER PUBLICATION supabase_realtime ADD TABLE",
            "Logical Replication Slot Resource Control",
            "SUBSCRIBED status without events symptom",
            "Row Level Security (RLS) SELECT Policy Requirement",
            "Silent Drop Protection Against Data Leaks"
          ],
          weight: 15,
          socraticHint: "Bayangkan stasiun radio yang sudah menyala (SUBSCRIBED), tetapi mikrofon di studio rekaman belum dicolokkan ke pemancar (ALTER PUBLICATION). Dan bagaimana sistem memastikan orang asing tidak bisa mendengarkan bisikan rahasia pengguna lain?"
        },
        {
          id: 4,
          question: "Jelaskan perbedaan struktur payload antara event INSERT, UPDATE, dan DELETE pada listener 'postgres_changes'. Mengapa pada event DELETE nilai 'payload.new' bernilai kosong, dan bagaimana kode klien React harus memperbarui state lokal untuk masing-masing event?",
          rubric: "Mahasiswa wajib menjelaskan: 1) INSERT: payload.new memuat seluruh data baris baru yang disisipkan, payload.old kosong; strategi state: setTasks(prev => [payload.new, ...prev]). 2) UPDATE: payload.new memuat data kolom terbaru, payload.old memuat primary key; strategi state: setTasks(prev => prev.map(t => t.id === payload.new.id ? payload.new : t)). 3) DELETE: payload.new kosong karena baris fisik sudah dihapus dari disk database; payload.old memuat primary key { id: '...' }; strategi state: setTasks(prev => prev.filter(t => t.id !== payload.old.id)).",
          keyConcepts: [
            "payload.new vs payload.old",
            "INSERT payload anatomy & array prepend",
            "UPDATE payload anatomy & array map replacement",
            "DELETE payload anatomy (empty new, old PK) & array filter",
            "REPLICA IDENTITY in PostgreSQL"
          ],
          weight: 15,
          socraticHint: "Jika sebuah baris sudah musnah dari database karena perintah DELETE, data baru apa yang bisa dikirimkan oleh server? Mengapa hanya 'payload.old' (khususnya ID) yang tersisa untuk memfilter array state di React?"
        },
        {
          id: 5,
          question: "Bandingkan kegunaan arsitektur antara 'Postgres Changes' dengan fitur ephemeral 'Broadcast' dan 'Presence'. Mengapa fitur seperti 'Indikator Mengetik' dan 'Live Cursor' DILARANG disimpan ke tabel PostgreSQL, dan bagaimana Presence mengelola status online tanpa cron job pembersih?",
          rubric: "Mahasiswa wajib menjelaskan: 1) Postgres Changes: untuk data persisten yang wajib bertahan di disk SSD (status tugas, komentar); memiliki latensi ~50-100ms karena menunggu commit WAL. 2) Broadcast: untuk data ephemeral berfrekuensi tinggi (10-60 fps seperti live cursor dan typing indicator); dilarang disimpan ke database karena ribuan mutasi per detik akan membanjiri I/O disk PostgreSQL dan menghabiskan kuota write; Broadcast dipantulkan 100% di RAM server Elixir dengan latensi ~15ms. 3) Presence: menggunakan Conflict-free Replicated Data Types (CRDT) di memori; saat tab peramban ditutup atau socket TCP putus, server Elixir langsung memicu event 'leave' secara otomatis tanpa memerlukan query berkala atau cron job 'last_seen'.",
          keyConcepts: [
            "Postgres Changes (Persistent) vs Broadcast (Ephemeral)",
            "Zero Database I/O on Broadcast",
            "High-Frequency UI Interactions (Typing, Live Cursor)",
            "Presence CRDT State Synchronization",
            "Automatic Disconnect & Leave Detection via TCP Drop"
          ],
          weight: 14,
          socraticHint: "Jika ada 100 mahasiswa mengetik tugas bersamaan dan setiap ketukan keyboard memicu 'INSERT INTO typing_events', apa yang akan terjadi pada kecepatan baca-tulis database PostgreSQL Anda? Mengapa RAM server lebih cocok untuk data sementara ini?"
        },
        {
          id: 6,
          question: "Mengapa pembersihan channel subscription melalui 'supabase.removeChannel(channel)' di dalam return function 'useEffect' mutlak diperlukan di Next.js Client Components? Apa konsekuensi teknis jika pengembang lupa menyertakan fungsi cleanup saat komponen mengalami re-render atau navigasi halaman?",
          rubric: "Mahasiswa wajib menjelaskan: 1) Mekanisme React Lifecycle: saat navigasi atau re-render, komponen unmount dan mount ulang; tanpa cleanup, koneksi WebSocket lama tetap terbuka di memori latar belakang browser dan server. 2) Duplicate Listeners: setiap kali remount, subscription baru dibuat sehingga satu event dari server akan diterima dan dieksekusi 2x, 3x, atau berkali-kali oleh listener hantu (ghost listeners). 3) Dampak Teknis: Memory leak di RAM peramban, error React 'Can't perform state update on unmounted component', lonjakan kuota koneksi concurrent di dashboard Supabase, dan antarmuka berkedip ganda.",
          keyConcepts: [
            "React useEffect Cleanup Function",
            "supabase.removeChannel(channel) / channel.unsubscribe()",
            "Ghost Listeners & Duplicate Event Processing",
            "Browser Memory Leak & React Unmounted State Warning",
            "Concurrent Connection Exhaustion"
          ],
          weight: 13,
          socraticHint: "Apa yang terjadi pada panggilan telepon Anda jika setiap kali Anda berpindah ruangan, Anda membiarkan telepon lama tetap menyala dan membuka sambungan telepon baru di ruangan lain? Berapa banyak suara yang akan Anda dengar saat ada panggilan masuk?"
        },
        {
          id: 7,
          question: "Jelaskan bagaimana mengintegrasikan antarmuka Optimistic UI dengan listener Real-time WebSocket agar tidak terjadi 'Double-Rendering' (kemunculan dua kartu kembar). Selain itu, uraikan mengapa klien wajib melakukan 'Catch-Up Re-fetch' ketika koneksi WebSocket pulih setelah offline sementara.",
          rubric: "Mahasiswa wajib menjelaskan: 1) Anti Double-Render: saat user lokal membuat task, Optimistic UI langsung merender item dengan ID sementara; saat Server Action sukses, WebSocket menyiarkan event INSERT baris yang sama. Solusi: listener real-time harus memeriksa duplikasi (berdasarkan ID atau judul/tempId), lalu menggantikan item optimistik dengan data resmi dari database alih-alih melakukan append naif. 2) Catch-Up Re-fetch: selama perangkat offline, koneksi terputus dan buffer WebSocket di server terbatas; mutasi yang terjadi saat offline tidak akan diterima secara retroaktif; oleh karena itu, saat status koneksi pulih (SUBSCRIBED pasca-reconnect) atau event window 'online' terpicu, aplikasi wajib memanggil query fresh atau router.refresh() untuk menyelaraskan state lokal dengan database.",
          keyConcepts: [
            "Optimistic UI & Real-Time Conflict",
            "ID Deduplication Strategy (Map / Filter)",
            "Double-Render Prevention (Replacing Temporary ID)",
            "Ephemeral WebSocket Buffer Limits during Offline",
            "Catch-Up Re-fetch on Reconnect Pattern"
          ],
          weight: 13,
          socraticHint: "Jika Anda langsung menampilkan kartu tugas saat tombol diklik (optimistic), lalu 200ms kemudian server mengirimkan notifikasi 'ada tugas baru masuk', bagaimana cara memastikan Anda tidak merender dua kartu yang sama? Dan jika internet Anda mati selama 5 menit saat rekan kerja menambahkan 10 tugas, bagaimana cara mendapatkan 10 tugas tersebut saat internet nyala kembali?"
        }
      ]
    }
  },
  {
    id: 12,
    worldId: "world-2",
    worldTitle: "Dunia 2: Rich UI, Media & Real-time",
    weekNumber: 12,
    title: "Keamanan Database: Row Level Security (RLS) PostgreSQL & Pragmatic RBAC",
    subtitle: "Membangun benteng pertahanan data tingkat kernel: arsitektur Row Level Security (RLS), klausa USING vs WITH CHECK, Pragmatic RBAC (Admin vs Member), mitigasi infinite recursion, optimasi indeks B-Tree, serta pertahanan berlapis (Defense-in-Depth).",
    cpmk: "Mahasiswa mampu merancang, mengimplementasikan, dan menguji kebijakan Row Level Security (RLS) PostgreSQL pada Supabase untuk mengisolasi data multi-tenant, menerapkan Pragmatic RBAC (Admin vs Member), mencegah eskalasi hak akses, serta mengoptimalkan performa kueri berkeamanan tinggi di Next.js 16.",
    duration: "150 Menit Lab + 180 Menit Mandiri",
    xp: 500,
    cpmkPoints: [
      {
        code: "CPMK 12.1",
        badge: "Fondasi RLS & Zero-Trust Client",
        title: "Menganalisis Fondasi RLS & Mitigasi Risiko Publishable Key",
        desc: "Mampu membedakan izin tabel (`Table-Level Grants`) vs filter baris kernel (`Row Level Security`), serta mengevaluasi risiko kebocoran data jika `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (`sb_publishable_...`) terekspos tanpa proteksi `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`.",
        keywords: ["#RowLevelSecurity", "#PublishableKey", "#ZeroTrust", "#KernelRewrite", "#MultiTenantLeak"]
      },
      {
        code: "CPMK 12.2",
        badge: "Granularitas USING vs WITH CHECK",
        title: "Mengonfigurasi Kebijakan CRUD Granular (SELECT, INSERT, UPDATE, DELETE)",
        desc: "Mampu mengimplementasikan pemisahan evaluasi kondisi baris eksisting di disk (`USING`) dan data baru yang akan ditulis (`WITH CHECK`), mencegah *Identity Spoofing* saat `INSERT`, serta memblokir *Row Takeover* pada `UPDATE` dan `DELETE`.",
        keywords: ["#USINGClause", "#WITHCHECK", "#IdentitySpoofing", "#RowTakeover", "#SilentDefense"]
      },
      {
        code: "CPMK 12.3",
        badge: "Pragmatic RBAC & Anti-Recursion",
        title: "Menerapkan Pragmatic RBAC (Admin vs Member) & Pencegahan Infinite Recursion",
        desc: "Mampu merancang skema otorisasi satu kolom `role` pada `public.profiles`, menyusun kueri subquery lintas-tabel `EXISTS (...)`, serta mengatasi error PostgreSQL `42P17 (infinite recursion)` menggunakan fungsi helper `SECURITY DEFINER`.",
        keywords: ["#PragmaticRBAC", "#AdminVsMember", "#SubqueryEXISTS", "#Error42P17", "#SecurityDefiner"]
      },
      {
        code: "CPMK 12.4",
        badge: "Performa B-Tree & Defense-in-Depth",
        title: "Mengoptimalkan Performa Indeks B-Tree & Arsitektur Pertahanan Berlapis",
        desc: "Mampu menganalisis `EXPLAIN ANALYZE` kueri RLS untuk mengeliminasi Sequential Scan $O(N)$ melalui indeks B-Tree pada foreign key `user_id`, serta merancang pertahanan 2-layer harmonis antara validasi Next.js 16 Server Actions / Zod (Layer 1) dan PostgreSQL RLS Kernel (Layer 2).",
        keywords: ["#BTreeIndex", "#ExplainAnalyze", "#SeqScanElimination", "#DefenseInDepth", "#LayeredSecurity"]
      }
    ],
    concepts: {
      summary: "Row Level Security (RLS) adalah benteng pertahanan tertinggi dan mutlak dalam arsitektur serverless modern. Tanpa RLS, kunci publik 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY' (sb_publishable_...) memungkinkan siapa pun melakukan dump seluruh isi database melalui PostgREST API langsung dari konsol peramban. RLS beroperasi langsung di dalam C-kernel PostgreSQL dengan memodifikasi Abstract Syntax Tree (AST) query secara transparan, menyuntikkan predikat keamanan tanpa membebani lapisan aplikasi. Dipadukan dengan arsitektur Pragmatic RBAC (Admin vs Member), mitigasi infinite recursion via SECURITY DEFINER, dan indeksasi B-Tree pada kolom foreign key, modul ini membimbing mahasiswa mengamankan data multi-tenant secara matematis dan berkinerja tinggi.",
      points: [
        { title: "Fondasi RLS & Zero-Trust Client", desc: "Mengunci akses tabel publik dan mengalihkan otorisasi ke tingkat baris data individual berdasarkan token JWT pengguna (auth.uid())." },
        { title: "Granularitas USING vs WITH CHECK", desc: "Membedakan filter pembacaan/penghapusan baris eksisting di disk dengan validasi data payload baru sebelum di-commit." },
        { title: "Pragmatic RBAC (Admin vs Member)", desc: "Menerapkan kontrol akses berbasis peran tunggal pada tabel profil dan fungsi SECURITY DEFINER untuk mencegah loop rekursi 42P17." },
        { title: "Performa B-Tree & Defense-in-Depth", desc: "Menjamin kueri RLS berskala O(log N) melalui indeks B-Tree serta memadukan validasi Server Actions Zod dengan kernel RLS." }
      ],
      diagramNote: "HTTP Client (Publishable Key) ➔ Supabase PostgREST Gateway ➔ PostgreSQL Engine (Query Rewriter) ➔ AST Modification: WHERE (auth.uid() = user_id OR is_admin()) ➔ B-Tree Index Scan (user_id) ➔ Filtered Tuples / 0 Rows Deleted (< 2ms)",
      deepDiveSections: [
        {
          title: "1. Fondasi Row Level Security (RLS) & Ancaman Publishable Key Expose",
          badge: "Pilar 1: Zero-Trust Database",
          content: "Dalam arsitektur serverless tradisional, backend bertindak sebagai gerbang tunggal (gatekeeper). Namun dalam arsitektur modern BaaS (Backend-as-a-Service), klien peramban berkomunikasi langsung dengan PostgREST API menggunakan 'Publishable Key' (format modern `sb_publishable_...` pengganti legacy `anon` key). Jika tabel tidak diproteksi oleh Row Level Security, kunci publik ini dapat disalahgunakan untuk mengunduh seluruh baris data multi-tenant.",
          subpoints: [
            {
              label: "Anatomi RLS: Dari Table-Level Permissions ke Row-Level Filters",
              text: "1. Table-Level Grants Tradisional:\n" +
                    "Dalam sistem database klasik, izin diberikan pada tingkat tabel utuh melalui perintah 'GRANT SELECT, INSERT ON tasks TO web_role;'. Pendekatan biner ini bersifat 'all-or-nothing': pengguna yang memiliki izin SELECT dapat melihat seluruh baris di dalam tabel tanpa kecuali.\n\n" +
                    "2. Paradigma Row-Level Security:\n" +
                    "RLS menambahkan dimensi filter individual di setiap baris. Meskipun peran 'authenticated' memiliki izin SELECT pada tabel 'tasks', PostgreSQL mengevaluasi ekspresi boolean pada setiap baris data. Baris yang menghasilkan FALSE otomatis dipangkas dari hasil kueri.\n\n" +
                    "3. Aktivasi Wajib ALTER TABLE:\n" +
                    "Secara default, PostgreSQL mematikan RLS pada tabel baru demi kompatibilitas lama. Perintah 'ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;' wajib dieksekusi sebelum kebijakan (policies) dapat ditegakkan.",
              code: `-- 1. AKTIVASI RLS PADA TABEL TASKS
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

-- 2. VERIFIKASI STATUS RLS DI PG_TABLES
SELECT relname, relrowsecurity 
FROM pg_class 
WHERE relname = 'tasks'; -- relrowsecurity = true`,
              language: "sql",
              caption: "Mengaktifkan Row Level Security pada tabel PostgreSQL"
            },
            {
              label: "Ancaman Keamanan Serverless: Publishable Key Publik vs Bahaya Full Table Dump",
              text: "1. Hakikat NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (`sb_publishable_...`):\n" +
                    "Sesuai dokumentasi terbaru Supabase, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (format `sb_publishable_...`) resmi menggantikan legacy `anon` key. Karena membawa prefix `NEXT_PUBLIC_`, Publishable Key disematkan langsung ke dalam bundle JavaScript peramban dan dapat diinspeksi siapa pun lewat DevTools (F12 ➔ Network/Console). Kunci ini berfungsi sebagai identitas gerbang API publik (dipetakan ke peran Postgres `anon` saat belum login, atau `authenticated` saat membawa JWT), BUKAN rahasia keamanan.\n\n" +
                    "2. Eksploitasi Tanpa RLS:\n" +
                    "Publishable Key TIDAK mem-bypass RLS. Jika tabel `tasks` lupa diaktifkan RLS-nya, peretas cukup menyalin `sb_publishable_...` dari bundle browser lalu mengeksekusi `fetch('https://xyz.supabase.co/rest/v1/tasks', { headers: { apikey: publishableKey } })`. PostgREST akan mengembalikan seluruh baris milik semua user (Data Breach total).\n\n" +
                    "3. Postur Zero-Trust Client:\n" +
                    "Prinsip 'Never Trust the Client': Anggap seluruh kode frontend dapat dimanipulasi peretas. Keamanan data harus ditegakkan di kernel database melalui RLS, bukan hanya melalui filter `where user_id = ...` di sisi klien.",
              code: `// SIMULASI SERANGAN DEVTOOLS CONSOLE (HACKER DUMP):
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const res = await fetch("https://xyz.supabase.co/rest/v1/tasks?select=*", {
  headers: { "apikey": publishableKey! }
});
const leak = await res.json(); 
// JIKA RLS MATI: leak berisi data seluruh pengguna!
// JIKA RLS AKTIF: leak berisi [] (0 baris, aman!)`,
              language: "typescript",
              caption: "Perbedaan respon API memakai Publishable Key saat RLS aktif vs tidak aktif"
            },
            {
              label: "Mekanisme Kernel PostgreSQL: Injeksi Predikat WHERE Otomatis oleh Query Planner",
              text: "1. Abstract Syntax Tree (AST) Rewrite:\n" +
                    "Ketika kueri 'SELECT * FROM tasks;' diterima oleh parser PostgreSQL, engine Query Rewriter memeriksa tabel 'pg_policy'. Jika tabel memiliki RLS aktif, engine menyuntikkan ekspresi policy ke dalam klausa WHERE dari AST kueri.\n\n" +
                    "2. Transparansi Penuh Sisi Klien:\n" +
                    "Kueri asli yang dikirim oleh pengembang tetap bersih tanpa modifikasi manual, namun rencana fisik eksekusi (physical execution plan) berubah menjadi 'SELECT * FROM tasks WHERE (auth.uid() = user_id);'.\n\n" +
                    "3. Pemangkasan di Tingkat Engine:\n" +
                    "Baris milik pengguna lain dipangkas secara langsung di engine penyimpanan disk sebelum sempat dimasukkan ke buffer memori atau dikirim melalui soket jaringan, menjamin efisiensi latensi dan pencegahan kebocoran memori.",
              code: `// PERUBAHAN QUERY PLAN OLEH POSTGRESQL QUERY REWRITER:
// Kueri yang dikirim aplikasi:
SELECT id, title, status FROM tasks;

// Kueri yang sebenarnya dieksekusi di Kernel C-Engine:
SELECT id, title, status FROM tasks 
WHERE (auth.uid() = user_id); -- [INJECTED BY RLS ENGINE]`,
              language: "sql",
              caption: "Transformasi kueri otomatis oleh Query Rewriter kernel PostgreSQL"
            }
          ]
        },
        {
          title: "2. Sintaksis & Granularitas Kebijakan RLS (SELECT, INSERT, UPDATE, DELETE)",
          badge: "Pilar 2: CRUD Policy Mastery",
          content: "PostgreSQL menyediakan granularitas penuh dalam merancang kebijakan keamanan. Pengembang dapat menerapkan aturan yang berbeda untuk setiap operasi SQL (SELECT, INSERT, UPDATE, DELETE) dengan memisahkan evaluasi data eksisting di disk dengan payload data baru yang masuk.",
          subpoints: [
            {
              label: "Klausa USING vs WITH CHECK: Membedakan Data Eksisting vs Data Masuk",
              text: "1. Klausa USING (Evaluasi Data Eksisting):\n" +
                    "Digunakan pada operasi SELECT, UPDATE, dan DELETE. Klausa ini mengevaluasi baris yang SUDAH ADA di disk database. Jika ekspresi USING bernilai FALSE, baris tersebut tidak akan dibaca, diubah, maupun dihapus.\n\n" +
                    "2. Klausa WITH CHECK (Evaluasi Data Masuk):\n" +
                    "Digunakan pada operasi INSERT dan UPDATE. Klausa ini mengevaluasi baris BARU yang akan disisipkan atau hasil baru pasca-update. Jika ekspresi WITH CHECK bernilai FALSE, PostgreSQL membatalkan transaksi dan melempar error 42501.\n\n" +
                    "3. Sinergi Keduanya pada UPDATE:\n" +
                    "Operasi UPDATE dapat memanfaatkan KEDUA klausa sekaligus: USING memastikan pengguna hanya boleh mengubah baris miliknya, sedangkan WITH CHECK memastikan pengguna tidak dapat mengubah kepemilikan baris tersebut ke pengguna lain.",
              code: `-- KEBIJAKAN UPDATE LENGKAP DENGAN DUA GERBANG EVALUASI:
CREATE POLICY "Users can update own tasks"
ON public.tasks
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)        -- Gerbang 1: Hanya boleh menargetkan task miliknya
WITH CHECK (auth.uid() = user_id);  -- Gerbang 2: Tidak boleh mengubah user_id ke orang lain`,
              language: "sql",
              caption: "Penggunaan simultan klausa USING dan WITH CHECK pada operasi UPDATE"
            },
            {
              label: "Mengamankan Pembacaan dan Pembuatan Data: auth.uid() = user_id pada SELECT & INSERT",
              text: "1. Fungsi Bawaan auth.uid():\n" +
                    "Supabase menyediakan fungsi SQL helper 'auth.uid()' yang secara otomatis mengekstrak klaim sub (subject UUID) dari token JWT yang dikirimkan klien pada header Authorization Bearer.\n\n" +
                    "2. Kebijakan SELECT Bersih:\n" +
                    "Dengan 'USING (auth.uid() = user_id)', query 'supabase.from(\'tasks\').select(\'*\')' otomatis hanya menghasilkan daftar tugas milik akun aktif.\n\n" +
                    "3. Pencegahan Identity Spoofing saat INSERT:\n" +
                    "Peretas dapat mencoba mengirimkan payload '{ title: \'Tugas Palsu\', user_id: \'id_korban\' }'. Dengan 'WITH CHECK (auth.uid() = user_id)', PostgreSQL memverifikasi bahwa payload user_id mutlak sama dengan identitas login JWT. Jika berbeda, transaksi langsung digagalkan.",
              code: `-- KEBIJAKAN ISOLASI BACA (SELECT) & TULIS (INSERT)
CREATE POLICY "Users can view own tasks"
ON public.tasks FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own tasks"
ON public.tasks FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);`,
              language: "sql",
              caption: "Kebijakan RLS dasar untuk isolasi pembacaan dan pencegahan pemalsuan identitas"
            },
            {
              label: "Menjaga Integritas Modifikasi dan Penghapusan: Mencegah Row Takeover pada UPDATE & DELETE",
              text: "1. Risiko ID Enumeration Attacks:\n" +
                    "Jika sistem melempar error '403 Forbidden: You do not own this task', peretas mengetahui bahwa task dengan ID tersebut eksis di database (Information Disclosure).\n\n" +
                    "2. Pertahanan Senyap (Silent Defense 0 Rows):\n" +
                    "Dengan RLS USING (auth.uid() = user_id), saat User A mencoba mengeksekusi 'DELETE FROM tasks WHERE id = \'milik_budi\'', PostgreSQL tidak melempar error, melainkan mengembalikan 'DELETE 0' (0 baris terpengaruh). Peretas tidak mendapat petunjuk apa pun.\n\n" +
                    "3. Proteksi Imutabilitas ID Kepemilikan:\n" +
                    "Mencegah serangan pembajakan data (Row Takeover) di mana peretas mengubah kolom foreign key relasional penting seperti user_id, project_id, atau team_id.",
              code: `-- KEBIJAKAN PENGHAPUSAN AMAN (ANTI-ENUMERATION)
CREATE POLICY "Users can delete own tasks"
ON public.tasks FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

-- Eksekusi peretas: DELETE FROM tasks WHERE id = 'task-milik-budi';
-- Hasil PostgreSQL: DELETE 0 (Aman, zero information leak)`,
              language: "sql",
              caption: "Pertahanan senyap penghapusan data dengan isolasi 0 baris terdampak"
            }
          ]
        },
        {
          title: "3. Pragmatic Role-Based Access Control (RBAC): Admin vs Member",
          badge: "Pilar 3: Pragmatic RBAC",
          content: "Aplikasi tingkat industri membutuhkan pembedaan peran pengguna. Alih-alih membuat skema junction table yang rumit (over-engineered), pendekatan Pragmatic RBAC menyematkan kolom role pada public.profiles, didukung fungsi SECURITY DEFINER untuk mencegah loop rekursif.",
          subpoints: [
            {
              label: "Arsitektur Pragmatic RBAC: Kolom role pada public.profiles & Unified Single-Door Login",
              text: "1. Prinsip Anti-Overengineering:\n" +
                    "Hindari skema 5 tabel perusahaan (roles, permissions, role_permissions, user_roles). Cukup tambahkan satu kolom 'role TEXT NOT NULL DEFAULT \'member\' CHECK (role IN (\'admin\', \'member\'))' pada tabel 'public.profiles'.\n\n" +
                    "2. Arsitektur Unified Single-Door Login:\n" +
                    "Admin dan Member masuk melalui formulir login tunggal yang sama di '/login'. Hak akses ditentukan secara dinamis setelah token JWT diverifikasi.\n\n" +
                    "3. Anti-Privilege Escalation:\n" +
                    "Kolom 'role' DILARANG diekspos pada form edit profil publik. Mutasi role hanya boleh dilakukan melalui SQL langsung Dosen/DBA atau migrasi database.",
              code: `-- 1. TAMBAH KOLOM ROLE PADA TABEL PROFILES
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'member'
CHECK (role IN ('admin', 'member'));

-- 2. KUNCI RLS PADA PROFILES AGAR USER TIDAK BISA EDIT ROLE-NYA SENDIRI
CREATE POLICY "Users cannot elevate own role"
ON public.profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (role = (SELECT role FROM public.profiles WHERE id = auth.uid()));`,
              language: "sql",
              caption: "Skema Pragmatic RBAC dengan proteksi anti-eskalasi hak akses"
            },
            {
              label: "Subquery Policy & Cross-Table RBAC: EXISTS (SELECT 1 FROM profiles ...)",
              text: "1. Logika Wewenang Global Admin:\n" +
                    "Seorang Admin berhak melihat dan memoderasi seluruh tugas di dalam sistem (Team-wide / Global Scope), terlepas dari siapa pemilik awalnya.\n\n" +
                    "2. Konstruksi Subquery EXISTS:\n" +
                    "Klausul disyaratkan dengan logika OR: 'auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = \'admin\')'.\n\n" +
                    "3. Evaluasi Sirkuit Pendek (Short-Circuit):\n" +
                    "Jika baris tersebut adalah milik pengguna sendiri (kondisi pertama TRUE), PostgreSQL tidak perlu mengeksekusi subquery ke tabel profiles, menghemat siklus CPU.",
              code: `-- KEBIJAKAN BACA DENGAN DUKUNGAN ADMIN RBAC:
CREATE POLICY "Users can view own tasks or admin can view all"
ON public.tasks FOR SELECT
TO authenticated
USING (
  auth.uid() = user_id 
  OR EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND role = 'admin'
  )
);`,
              language: "sql",
              caption: "Sintaks subquery EXISTS untuk memberikan akses penuh kepada Admin"
            },
            {
              label: "Menghindari Infinite Recursion (Loop 42P17) dan Penggunaan Fungsi SECURITY DEFINER",
              text: "1. Jebakan Infinite Recursion 42P17:\n" +
                    "Jika policy pada tabel 'profiles' mengeksekusi 'SELECT ... FROM profiles', kueri subquery tersebut akan kembali memicu evaluasi policy profiles yang sama secara tak hingga hingga stack overflow meledak.\n\n" +
                    "2. Solusi SECURITY DEFINER:\n" +
                    "Fungsi SQL dengan deklarasi 'SECURITY DEFINER' dieksekusi dengan hak akses pemilik fungsi (database superuser), sehingga otomatis mem-bypass evaluasi RLS pada kueri internal fungsi.\n\n" +
                    "3. Pengamanan search_path:\n" +
                    "Wajib menyertakan 'SET search_path = public' pada deklarasi fungsi untuk mencegah serangan pembajakan skema (Schema Hijacking).",
              code: `-- FUNGSI HELPER AMAN ANTI-REKURSI DENGAN SECURITY DEFINER:
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- KEBIJAKAN BERSIH MENGGUNAKAN HELPER FUNCTION:
CREATE POLICY "Admin full access"
ON public.tasks FOR ALL
TO authenticated
USING (auth.uid() = user_id OR public.is_admin());`,
              language: "sql",
              caption: "Implementasi fungsi helper SECURITY DEFINER untuk mencegah loop rekursif 42P17"
            }
          ]
        },
        {
          title: "4. Optimasi Performa RLS, Indeksasi & Audit Keamanan Berlapis",
          badge: "Pilar 4: Performance & Defense-in-Depth",
          content: "Keamanan tidak boleh mengorbankan performa sistem. Evaluasi RLS yang tidak dioptimalkan dapat melipatgandakan latensi kueri ribuan kali lipat. Diperlukan indeksasi B-Tree terarah dan harmonisasi arsitektur pertahanan berlapis (Defense-in-Depth).",
          subpoints: [
            {
              label: "Performa RLS & Indexing: Mengapa Kolom user_id Wajib Diindeks B-Tree",
              text: "1. Bahaya Sequential Scan O(N):\n" +
                    "Karena RLS menyuntikkan predikat 'WHERE user_id = auth.uid()' ke setiap query, ketiadaan indeks akan memaksa PostgreSQL membaca seluruh blok data di disk fisik satu per satu (Seq Scan) setiap kali query dipanggil.\n\n" +
                    "2. Akselerasi B-Tree O(log N):\n" +
                    "Dengan membuat indeks B-Tree 'CREATE INDEX idx_tasks_user_id ON tasks(user_id);', pointer baris langsung ditemukan dalam hitungan fraksi milidetik (< 2ms) bahkan pada tabel berisi ratusan ribu baris.\n\n" +
                    "3. Verifikasi EXPLAIN ANALYZE:\n" +
                    "Gunakan perintah 'EXPLAIN ANALYZE SELECT * FROM tasks;' di Supabase SQL Editor untuk memverifikasi bahwa query plan menggunakan 'Bitmap Index Scan' atau 'Index Scan', bukan 'Seq Scan'.",
              code: `-- 1. BUAT INDEKS B-TREE PADA FOREIGN KEY USER_ID
CREATE INDEX IF NOT EXISTS idx_tasks_user_id 
ON public.tasks(user_id);

-- 2. UJI PERFORMA DENGAN EXPLAIN ANALYZE
EXPLAIN ANALYZE 
SELECT * FROM public.tasks;
-- Output yang diharapkan: Index Scan on idx_tasks_user_id (cost=0.15..8.20 rows=4 width=120)`,
              language: "sql",
              caption: "Pemasangan indeks B-Tree untuk mencegah bottleneck Sequential Scan"
            },
            {
              label: "Defense-in-Depth: Harmonisasi Validasi Zod + Server Actions & RLS Kernel",
              text: "1. Pertahanan Berlapis (Defense-in-Depth):\n" +
                    "Tidak boleh ada single point of failure. Validasi data dan otorisasi ditegakkan secara harmonis di dua gerbang kritis.\n\n" +
                    "2. Layer 1 (Application Boundary - Next.js 16):\n" +
                    "Server Actions dan Route Handlers memvalidasi skema data via Zod, memverifikasi sesi login via createServerClient(), dan menolak input berbahaya sebelum menyentuh koneksi database.\n\n" +
                    "3. Layer 2 (Database Kernel - PostgreSQL RLS):\n" +
                    "Bertindak sebagai jaring pengaman pamungkas. Bahkan jika ada endpoint API publik yang lupa diproteksi di Next.js, kernel PostgreSQL tetap menolak mutasi data yang tidak sah.",
              code: `// LAYER 1: VALIDASI SERVER ACTION (APPLICATION LOGIC)
export async function deleteTaskAction(taskId: string) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  // LAYER 2: DIKIRIM KE SUPABASE POSTGRESQL (RLS SECURED)
  const { error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", taskId); // RLS otomatis memverifikasi kepemilikan!
    
  if (error) throw new Error(error.message);
  revalidatePath("/tasks");
}`,
              language: "typescript",
              caption: "Arsitektur pertahanan berlapis antara Server Actions dan RLS Kernel"
            },
            {
              label: "Pengujian Keamanan & Impersonasi Sesi: Simulasi Audit Akses Antar-Akun",
              text: "1. Audit Impersonasi Multi-Akun:\n" +
                    "Pengembang wajib menguji kebijakan RLS menggunakan minimal dua akun berbeda (Andi dan Budi) untuk memverifikasi bahwa User A tidak dapat membaca atau memanipulasi data User B.\n\n" +
                    "2. Pengujian via SQL Editor SET LOCAL:\n" +
                    "Gunakan 'SET LOCAL ROLE authenticated;' dan 'SET LOCAL request.jwt.claim.sub = \'user-uuid-here\';' di SQL Editor untuk menyimulasikan sesi pengguna tertentu tanpa perlu bolak-balik login di browser.\n\n" +
                    "3. Isolasi Secret Key (`SUPABASE_SECRET_KEY` / `sb_secret_...`):\n" +
                    "Sesuai dokumentasi terbaru Supabase, Secret Key (`sb_secret_...`, pengganti legacy `service_role` key) mem-bypass seluruh kebijakan RLS (`BYPASSRLS`). Kunci ini HANYA boleh disimpan tanpa prefix `NEXT_PUBLIC_` dan dieksekusi di backend tepercaya (misal: Vercel Cron Jobs atau Webhook Worker). Bahkan Supabase secara otomatis menolak dengan HTTP 401 jika `sb_secret_...` terdeteksi dipakai langsung dari browser.",
              code: `-- SIMULASI IMPERSONASI PENGGUNA DI SQL EDITOR:
BEGIN;
  -- Set sesi sebagai User A (Andi)
  SET LOCAL ROLE authenticated;
  SET LOCAL request.jwt.claim.sub = '00000000-0000-0000-0000-000000000001';
  
  -- Uji coba: kueri hanya boleh mengembalikan baris milik User A
  SELECT * FROM public.tasks;
ROLLBACK;`,
              language: "sql",
              caption: "Audit impersonasi token JWT langsung di SQL Editor Supabase"
            }
          ]
        }
      ]
    },
    references: [
      { title: "Supabase Row Level Security Guide", url: "https://supabase.com/docs/guides/database/postgres/row-level-security", source: "Supabase" },
      { title: "PostgreSQL Documentation: Row Security Policies", url: "https://www.postgresql.org/docs/current/ddl-rowsecurity.html", source: "PostgreSQL" },
      { title: "Supabase Database Linter & Performance Indexing", url: "https://supabase.com/docs/guides/database/database-linter", source: "Supabase" }
    ],
    lab: {
      prerequisites: [
        "Proyek Supabase aktif dengan tabel public.tasks dan public.profiles",
        "Minimal 2 akun pengguna terdaftar di Supabase Auth (Andi dan Budi)",
        "Kunci NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (sb_publishable_...) terkonfigurasi di file .env.local"
      ],
      steps: [
        {
          stepNumber: 1,
          instruction: "Pemeriksaan Kolom user_id, Pembersihan Policy Lama & Aktivasi Row Level Security (<NN>_rls_and_rbac.sql)",
          code: `-- File: supabase/migrations/<NN>_rls_and_rbac.sql
-- Gunakan nomor urut berikutnya setelah migrasi terakhir di repo (misal 07_ atau 09_)
-- 1. Pastikan tabel tasks memiliki kolom foreign key user_id bertipe UUID
ALTER TABLE public.tasks 
ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- 2. Aktifkan Row Level Security pada tabel tasks dan profiles
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 3. Bersihkan policy sementara/longgar dari migrasi sebelumnya (misal realtime_publications)
DROP POLICY IF EXISTS "Realtime tasks authenticated access" ON public.tasks;`,
          language: "sql",
          explanation: "Migrasi Modul 12 wajib diberi nomor urut berikutnya setelah migrasi terakhir di supabase/migrations/ (misal 07_rls_and_rbac.sql atau 09_rls_and_rbac.sql) agar selalu dieksekusi SETELAH migrasi Realtime. Pembersihan policy sementara memastikan aturan longgar (seperti user_id IS NULL) tidak tertinggal.",
          badge: "Langkah 1: Kunci RLS",
          actionType: "manual"
        },
        {
          stepNumber: 2,
          instruction: "Menerapkan Kebijakan Granular CRUD Dasar (SELECT, INSERT + Validasi Relasi, UPDATE, DELETE)",
          code: `-- Policy 1: Pengguna hanya boleh membaca tugas miliknya sendiri
CREATE POLICY "tasks_select_own"
ON public.tasks FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Policy 2: Pengguna hanya boleh membuat tugas miliknya & pada proyek miliknya
CREATE POLICY "tasks_insert_own"
ON public.tasks FOR INSERT
TO authenticated
WITH CHECK (
  auth.uid() = user_id
  AND (
    project_id IS NULL
    OR EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_id AND p.user_id = auth.uid()
    )
  )
);

-- Policy 3: Pengguna hanya boleh mengubah tugas miliknya (tanpa alih kepemilikan)
CREATE POLICY "tasks_update_own"
ON public.tasks FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Policy 4: Pengguna hanya boleh menghapus tugas miliknya
CREATE POLICY "tasks_delete_own"
ON public.tasks FOR DELETE
TO authenticated
USING (auth.uid() = user_id);`,
          language: "sql",
          explanation: "Empat kebijakan CRUD terpisah menjamin isolasi penuh data tenant. Klausa WITH CHECK pada INSERT juga memverifikasi kepemilikan project_id agar user tidak bisa menyelipkan tugas ke proyek milik pengguna lain.",
          badge: "Langkah 2: CRUD Policy",
          actionType: "manual"
        },
        {
          stepNumber: 3,
          instruction: "Menambahkan Kolom role & Proteksi Anti-Privilege Escalation pada public.profiles",
          code: `-- 1. Tambah kolom role dengan default 'member'
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'member'
CHECK (role IN ('admin', 'member'));

-- 2. Policy profiles: hanya pemilik yang bisa mengedit profil tanpa mengubah role
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "profiles_update_own_safe"
ON public.profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (
  auth.uid() = id
  AND role = (SELECT p.role FROM public.profiles p WHERE p.id = auth.uid())
);

-- 3. Tetapkan akun pengembang utama sebagai admin
UPDATE public.profiles 
SET role = 'admin' 
WHERE id = (SELECT id FROM auth.users ORDER BY created_at ASC LIMIT 1);`,
          language: "sql",
          explanation: "Pola Pragmatic RBAC menambahkan 1 kolom role ber-constraint ketat pada tabel profil. Klausa WITH CHECK (ditambah trigger guard_profile_role() bila sudah ada dari migrasi sebelumnya) mencegah member menaikkan role-nya sendiri menjadi admin.",
          badge: "Langkah 3: Skema RBAC",
          actionType: "manual"
        },
        {
          stepNumber: 4,
          instruction: "Membangun Fungsi Helper is_admin() dengan Atribut SECURITY DEFINER",
          code: `-- Fungsi helper untuk mengecek status admin tanpa memicu loop rekursi 42P17
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- Perbarui kebijakan SELECT, UPDATE, DELETE pada tasks agar mendukung Admin Global Scope
DROP POLICY IF EXISTS "tasks_select_own" ON public.tasks;
CREATE POLICY "tasks_select_policy"
ON public.tasks FOR SELECT
TO authenticated
USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "tasks_update_own" ON public.tasks;
CREATE POLICY "tasks_update_policy"
ON public.tasks FOR UPDATE
TO authenticated
USING (auth.uid() = user_id OR public.is_admin())
WITH CHECK (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "tasks_delete_own" ON public.tasks;
CREATE POLICY "tasks_delete_policy"
ON public.tasks FOR DELETE
TO authenticated
USING (auth.uid() = user_id OR public.is_admin());`,
          language: "sql",
          explanation: "Fungsi SECURITY DEFINER mengeksekusi subquery dengan hak akses superuser, mengeliminasi error infinite recursion 42P17 yang sering melumpuhkan database.",
          badge: "Langkah 4: Anti-Recursion",
          actionType: "manual"
        },
        {
          stepNumber: 5,
          instruction: "Membuat Indeks B-Tree pada Foreign Key user_id untuk Mencegah Sequential Scan",
          code: `-- Buat indeks B-Tree teroptimasi pada kolom user_id
CREATE INDEX IF NOT EXISTS idx_tasks_user_id 
ON public.tasks(user_id);

-- Buat indeks pada kolom role di profiles untuk akselerasi subquery admin
CREATE INDEX IF NOT EXISTS idx_profiles_role 
ON public.profiles(role);`,
          language: "sql",
          explanation: "Indeks B-Tree memangkas kompleksitas pencarian dari O(N) Sequential Scan menjadi O(log N) Index Scan, menjaga latensi kueri tetap di bawah 2ms.",
          badge: "Langkah 5: B-Tree Index",
          actionType: "manual"
        },
        {
          stepNumber: 6,
          instruction: "Audit Keamanan Berlapis & Deteksi 0-Row RLS pada Server Actions Next.js 16",
          code: `// src/actions/tasks.ts - Contoh Server Action yang terlindungi berlapis
"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function deleteTaskSecurelyAction(taskId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return { success: false, error: "Unauthorized: Silakan login terlebih dahulu" };
  }

  // Eksekusi mutasi ke Supabase (RLS Kernel mengembalikan 0 baris jika bukan pemilik/admin)
  const { data, error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", taskId)
    .select("id")
    .maybeSingle();

  if (error) {
    return { success: false, error: error.message };
  }
  if (!data) {
    return { success: false, error: "Tugas tidak ditemukan atau Anda tidak memiliki akses." };
  }

  revalidatePath("/tasks");
  revalidatePath("/tasks/kanban");
  return { success: true };
}`,
          language: "typescript",
          explanation: "Server Actions bekerja harmonis dengan RLS. Menggunakan .select('id').maybeSingle() memungkinkan Layer 1 mendeteksi penolakan senyap 0-baris dari RLS tanpa membocorkan eksistensi ID milik pengguna lain.",
          badge: "Langkah 6: Defense-in-Depth",
          actionType: "manual"
        }
      ],
      aiPromptTemplate: {
        role: "Principal Database Security Architect & PostgreSQL Specialist",
        prompt: `Bertindaklah sebagai Principal Database Security Architect & PostgreSQL Specialist.
Tugas Anda adalah mengaudit dan mengamankan seluruh akses database pada proyek Next.js 16 'The Serverless Odyssey' (melanjutkan seluruh migrasi sebelumnya di repo):

1. INSPEKSI PRE-KONDISI REPOSITORY (WAJIB!):
   - Periksa seluruh berkas di 'supabase/migrations/', catat nomor awalan terbesar yang sudah ada (misal 06_realtime_publications.sql atau 08_realtime_publications.sql), periksa nama policy sementara/longgar yang pernah dibuat, trigger yang sudah ada (misal guard_profile_role()), serta struktur kolom tabel 'public.tasks', 'public.profiles', dan 'public.projects'.
   - JANGAN me-rename file migrasi lama yang sudah ada (karena berisiko memutus riwayat 'supabase db push' pada DB yang sudah ter-migrasi); cukup buat file migrasi baru dengan nomor urut berikutnya!
   - Periksa rute aktif '/tasks' ('src/app/(dashboard)/tasks' atau 'src/app/tasks') dan 'src/proxy.ts'.

2. SPESIFIKASI KEBIJAKAN SQL (BUAT BERKAS BARU: 'supabase/migrations/<NN>_rls_and_rbac.sql'):
   - Ganti '<NN>' dengan nomor urut berikutnya setelah migrasi terbesar di 'supabase/migrations/' (misal '07_rls_and_rbac.sql' jika terakhir '06_*', atau '09_rls_and_rbac.sql' jika terakhir '08_*') agar selalu dieksekusi PALING AKHIR setelah migrasi Realtime!
   - Aktifkan RLS pada tabel 'tasks' dan 'profiles' (serta 'projects' bila ada) via 'ALTER TABLE ... ENABLE ROW LEVEL SECURITY;'.
   - Hapus ('DROP POLICY IF EXISTS') seluruh policy sementara/longgar sebelumnya termasuk '"Realtime tasks authenticated access"' (dari migrasi Realtime) dan policy longgar dari migrasi legacy/claim bila ada (yang masih meloloskan user_id IS NULL).
   - Tambahkan kolom 'role TEXT NOT NULL DEFAULT '\''member'\'' CHECK (role IN ('\''admin'\'', '\''member'\''))' pada 'public.profiles' jika belum ada, dan PERTAHANKAN trigger anti-eskalasi yang sudah ada (seperti guard_profile_role()) ditambah policy UPDATE 'profiles' yang mencegah member mengubah kolom role-nya sendiri.
   - Buat fungsi helper 'public.is_admin()' dengan atribut 'SECURITY DEFINER' dan 'SET search_path = public' STABLE untuk mencegah error infinite recursion 42P17.
   - Buat kebijakan granular SELECT, INSERT, UPDATE, DELETE pada 'tasks':
     * SELECT: 'USING (auth.uid() = user_id OR public.is_admin())'
     * INSERT: 'WITH CHECK (auth.uid() = user_id)' dan validasi kepemilikan 'project_id' (sesuai kolom pemilik pada 'public.projects' di repo, atau 'project_id IS NULL')
     * UPDATE: 'USING (auth.uid() = user_id OR public.is_admin()) WITH CHECK (auth.uid() = user_id OR public.is_admin())'
     * DELETE: 'USING (auth.uid() = user_id OR public.is_admin())'
   - Buat indeks B-Tree pada 'tasks(user_id)' dan 'profiles(role)'.

3. PEMBARUAN BERKAS SERVER ACTIONS, PROXY & UI RBAC:
   - Perkuat semua Server Actions tugas eksisting ('src/actions/tasks.ts', dan bila ada 'tasks-media.ts' / 'kanban.ts') dengan pertahanan berlapis (Layer 1 validasi sesi 'auth.getUser()', hapus fallback proyek milik user lain & hapus izin 'user_id IS NULL' bagi member biasa, plus deteksi 0-baris RLS dengan '.select("id").maybeSingle()').
   - Pastikan 'src/proxy.ts' melindungi '/tasks', '/tasks/kanban', dan '/tasks/admin' agar pengunjung tanpa login diarahkan ke '/login'.
   - Buat komponen 'src/components/auth/user-role-badge.tsx' ('use client') dan pasang langsung di header dashboard/tasks aktif.
   - Buat halaman Admin Panel '...(tasks)/admin/page.tsx' (RSC) yang mengambil tugas & profil secara aman (Map lookup tanpa bergantung relasi FK PostgREST) serta hanya bisa dibuka oleh role 'admin'.
   - Perbarui Root Landing Page 'src/app/page.tsx' sesuai Root Navigation Rule.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Rakit migrasi SQL berurutan <NN>_rls_and_rbac.sql dan perbarui seluruh berkas aplikasi sekarang secara menyeluruh dan aman!`,
        tip: "Setelah AI Agent membuat <NN>_rls_and_rbac.sql (misal 07_ atau 09_), jangan lupa mengeksekusi skrip SQL tersebut di Supabase Dashboard ➔ SQL Editor (atau supabase db push), lalu uji dengan 2 akun berbeda (member vs admin)!",
        outcome: {
          hasUiImpact: true,
          summary: "Merakit migrasi berurutan <NN>_rls_and_rbac.sql (nomor urut setelah migrasi terakhir di repo; menghapus policy longgar lama, RLS ketat, anti-eskalasi role, is_admin SECURITY DEFINER, validasi project_id, B-Tree index), memperkuat Server Actions & proxy, memasang <UserRoleBadge />, membuat Admin Panel /tasks/admin, dan memperbarui Landing Page /.",
          deliverables: [
            {
              item: "supabase/migrations/<NN>_rls_and_rbac.sql (misal 07_ atau 09_)",
              description: "Aktivasi RLS di urutan terakhir, pembersihan policy longgar lama, fungsi anti-rekursi public.is_admin(), 4 policy granular CRUD + validasi relasi project_id, proteksi role profiles, dan B-Tree index."
            },
            {
              item: "src/actions/tasks.ts & src/proxy.ts",
              description: "Pertahanan berlapis (validasi sesi Layer 1, deteksi 0-baris RLS Layer 2, perbaikan resolveTargetProjectId, dan proteksi rute /tasks & /tasks/admin)."
            },
            {
              item: "src/components/auth/user-role-badge.tsx & Header Dashboard",
              description: "Komponen client badge 'Admin 👑' / 'Member 👤' yang langsung terpasang di header dashboard."
            },
            {
              item: ".../tasks/admin/page.tsx & src/app/page.tsx",
              description: "Halaman moderasi Admin Panel (/tasks/admin) dan pembaruan Landing Page root '/' sesuai Root Navigation Rule."
            }
          ],
          whereToSee: "Buka http://localhost:3000/ (Landing Page), masuk ke /tasks dan /tasks/admin setelah menjalankan berkas migrasi <NN>_rls_and_rbac.sql di Supabase SQL Editor.",
          uiDescription: "Header dashboard menampilkan badge 'Admin 👑' atau 'Member 👤'; pengunjung tanpa login dialihkan ke /login; member hanya melihat tugas miliknya; admin dapat memoderasi seluruh tugas di /tasks/admin."
        },
        steppedPrompts: [
          {
            stepNumber: 1,
            title: "Tahap 1: Migrasi DDL <NN>_rls_and_rbac.sql & Granular CRUD Policies",
            badge: "Tahap 1: SQL RLS",
            description: "Mendeteksi nomor migrasi terakhir di repo lalu menulis migrasi SQL berurutan (misal 07_ atau 09_), membersihkan policy longgar lama, mengaktifkan RLS penuh, serta menjaga keamanan relasi project_id dan profiles.role.",
            targetFiles: ["supabase/migrations/<NN>_rls_and_rbac.sql"],
            manualAction: {
              required: true,
              title: "Eksekusi <NN>_rls_and_rbac.sql di Supabase SQL Editor",
              location: "Supabase Dashboard ➔ SQL Editor",
              description: "Setelah AI Agent membuat berkas migrasi 'supabase/migrations/<NN>_rls_and_rbac.sql' (dengan nomor urut setelah migrasi terakhir Anda, misal 07_ atau 09_), salin isinya dan jalankan di Supabase Dashboard ➔ SQL Editor (atau jalankan 'supabase db push' bila memakai CLI).",
              note: "⚠️ Catatan penting: Karena di Modul 12 akses SELECT mewajibkan sesi 'authenticated', rute /tasks tanpa login tidak lagi menampilkan data dan baris legacy 'user_id IS NULL' otomatis tersembunyi dari member (perilaku keamanan normal). Tahap 2 akan menambahkan akses Admin."
            },
            prompt: `Bertindaklah sebagai Database Security Architect.
Tugas Anda adalah merancang migrasi database untuk mengaktifkan Row Level Security secara aman tanpa menabrak nomor migrasi yang sudah ada di repo:

1. INSPEKSI TERLEBIH DAHULU (WAJIB!):
   - Periksa seluruh berkas di 'supabase/migrations/', tentukan nomor urut terbesar yang sudah ada (misal '06_*' atau '08_*'), ketahui nama-nama policy lama, trigger keamanan yang sudah ada (misal guard_profile_role()), dan kolom pemilik pada tabel 'public.projects' (apakah 'user_id' atau 'profile_id').
   - JANGAN me-rename file migrasi lama yang sudah ada agar riwayat CLI/database tetap aman.

2. BUAT BERKAS BARU: 'supabase/migrations/<NN>_rls_and_rbac.sql'
   (Ganti '<NN>' dengan nomor urut berikutnya setelah migrasi terbesar di repo, misal '07_rls_and_rbac.sql' atau '09_rls_and_rbac.sql', agar selalu dijalankan PALING AKHIR!)
   - Aktifkan RLS:
     ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
     ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
     (Jika tabel 'public.projects' ada, aktifkan RLS dan pastikan pemiliknya punya policy SELECT/INSERT/UPDATE/DELETE).
   - Bersihkan seluruh policy sementara/longgar dari migrasi sebelumnya agar tidak menimpa aturan ketat:
     DROP POLICY IF EXISTS "Realtime tasks authenticated access" ON public.tasks;
     (Serta DROP POLICY IF EXISTS pada policy tasks/profiles lama lain yang ditemukan di repo—termasuk policy legacy/claim bila ada—sebelum membuat policy baru).
   - Buat 4 kebijakan CRUD terpisah pada 'public.tasks' untuk 'TO authenticated':
     * tasks_select_own: FOR SELECT USING (auth.uid() = user_id);
     * tasks_insert_own: FOR INSERT WITH CHECK (auth.uid() = user_id AND (project_id IS NULL OR EXISTS (SELECT 1 FROM public.projects p WHERE p.id = project_id AND p.<kolom_pemilik_projects> = auth.uid())));
     * tasks_update_own: FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
     * tasks_delete_own: FOR DELETE USING (auth.uid() = user_id);
   - Kebijakan pada 'public.profiles':
     * SELECT untuk 'TO authenticated' (agar nama/avatar dan status role terbaca aplikasi).
     * UPDATE hanya oleh pemilik ('auth.uid() = id') disertai perlindungan agar member TIDAK BISA mengubah kolom 'role'-nya sendiri (pertahankan trigger guard_profile_role() jika sudah ada di repo).

ATURAN EKSEKUSI TANPA KONFIRMASI:
Tulis berkas migrasi 'supabase/migrations/<NN>_rls_and_rbac.sql' secara lengkap, idempoten, dan bebas konflik!`,
            checkpoint: "Berkas supabase/migrations/<NN>_rls_and_rbac.sql tersimpan di urutan paling akhir (setelah migrasi Realtime/media sebelumnya) dan sukses dijalankan di Supabase SQL Editor tanpa error.",
            tip: "Memilih nomor urut berikutnya secara adaptif memastikan saat database di-reset dari nol, RLS ketat Modul 12 tidak tertimpa kembali oleh policy sementara dari migrasi sebelumnya.",
            outcome: {
              hasUiImpact: false,
              summary: "Membuat migrasi berurutan <NN>_rls_and_rbac.sql (di nomor urut paling akhir setelah migrasi eksisting), menghapus policy longgar lama, mengaktifkan RLS pada tasks & profiles, serta memvalidasi kepemilikan project_id dan anti-eskalasi role.",
              deliverables: [
                {
                  item: "supabase/migrations/<NN>_rls_and_rbac.sql",
                  description: "DROP POLICY IF EXISTS policy lama (termasuk 'Realtime tasks authenticated access'), ENABLE ROW LEVEL SECURITY, 4 policy CRUD ber-auth.uid() + validasi project_id, serta proteksi kolom role di profiles."
                }
              ],
              whereToSee: "Belum mengubah antarmuka UI secara langsung. Periksa di Supabase Dashboard ➔ Authentication ➔ Policies setelah skrip dijalankan di SQL Editor.",
              uiDescription: "Setelah dieksekusi, /tasks mewajibkan sesi authenticated dan baris legacy user_id IS NULL otomatis tersembunyi dari member biasa."
            }
          },
          {
            stepNumber: 2,
            title: "Tahap 2: Implementasi Pragmatic RBAC & Helper Function is_admin()",
            badge: "Tahap 2: RBAC Function",
            description: "Menambahkan kolom role pada public.profiles, menyusun fungsi is_admin() SECURITY DEFINER anti-rekursi 42P17, memperbarui policy CRUD tasks untuk Admin, dan memasang indeks B-Tree pada berkas migrasi Modul 12.",
            targetFiles: ["supabase/migrations/<NN>_rls_and_rbac.sql"],
            manualAction: {
              required: true,
              title: "Jalankan Pembaruan <NN>_rls_and_rbac.sql di Supabase SQL Editor",
              location: "Supabase Dashboard ➔ SQL Editor",
              description: "Jalankan ulang skrip 'supabase/migrations/<NN>_rls_and_rbac.sql' yang sudah diperbarui oleh AI Agent di Supabase SQL Editor, lalu pastikan minimal 1 akun uji di 'public.profiles' diset ke role = 'admin' untuk pengujian."
            },
            prompt: `Bertindaklah sebagai PostgreSQL Specialist.
Tugas Anda adalah mengintegrasikan sistem Pragmatic RBAC ke dalam berkas migrasi Modul 12 yang dibuat di Tahap 1:

BUKA & PERBARUI berkas '*_rls_and_rbac.sql' di 'supabase/migrations/' (dari Tahap 1):
1. Pastikan kolom role tersedia di tabel profiles (idempoten):
   ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('admin', 'member'));
2. Buat fungsi helper anti-rekursi:
   CREATE OR REPLACE FUNCTION public.is_admin()
   RETURNS boolean LANGUAGE sql SECURITY DEFINER SET search_path = public STABLE AS $$
     SELECT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin');
   $$;
3. Perbarui kebijakan SELECT, INSERT, UPDATE, dan DELETE pada 'public.tasks' (gunakan DROP POLICY IF EXISTS terlebih dahulu agar idempoten):
   - SELECT, UPDATE, DELETE: sertakan 'OR public.is_admin()' pada klausa USING (dan WITH CHECK pada UPDATE).
   - INSERT: pertahankan validasi 'auth.uid() = user_id' + validasi kepemilikan 'project_id' (atau 'public.is_admin()').
4. Tambahkan indeks B-Tree untuk performa kueri RLS O(log N):
   CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON public.tasks(user_id);
   CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
5. Tambahkan komentar SQL contoh cara mempromosikan 1 akun menjadi 'admin' serta cara opsional mengklaim baris legacy 'user_id IS NULL' jika masih ada data uji lama.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Sempurnakan berkas migrasi '*_rls_and_rbac.sql' tersebut sekarang agar tetap idempoten!`,
            checkpoint: "Fungsi is_admin() dan indeks B-Tree terpasang di Supabase tanpa error 42P17, dan akun ber-role 'admin' dapat melihat/mengelola seluruh tugas sementara akun 'member' terisolasi.",
            tip: "Atribut SECURITY DEFINER mengeksekusi subquery dengan hak pembuat fungsi sehingga tidak memicu evaluasi policy profiles berulang (error 42P17).",
            outcome: {
              hasUiImpact: false,
              summary: "Menambahkan sistem Pragmatic RBAC (kolom profiles.role), fungsi anti-rekursi public.is_admin() SECURITY DEFINER, pembaruan 4 policy CRUD Admin pada tasks, dan indeks B-Tree.",
              deliverables: [
                {
                  item: "supabase/migrations/<NN>_rls_and_rbac.sql",
                  description: "Kolom profiles.role ('admin' | 'member'), fungsi is_admin() SECURITY DEFINER, policy SELECT/INSERT/UPDATE/DELETE admin, dan index B-Tree user_id & role."
                }
              ],
              whereToSee: "Belum mengubah UI web secara langsung. Verifikasi fungsi is_admin() dan indeks idx_tasks_user_id / idx_profiles_role di Supabase Studio setelah dijalankan.",
              uiDescription: "Fondasi otorisasi database tanpa error 42P17 (infinite recursion). Akun dengan role 'admin' mendapat akses lintas pengguna secara aman."
            }
          },
          {
            stepNumber: 3,
            title: "Tahap 3: Server Actions Pertahanan Berlapis & Proteksi Proxy Rute",
            badge: "Tahap 3: Defense-in-Depth",
            description: "Memperkuat seluruh Server Actions tugas (validasi sesi, kepemilikan project_id, deteksi 0-baris RLS) dan memastikan src/proxy.ts mengarahkan user tanpa login dari /tasks ke /login.",
            targetFiles: ["src/actions/tasks.ts", "src/proxy.ts"],
            manualAction: {
              required: false,
              title: "100% Diotomasi oleh AI Agent",
              description: "AI Agent akan mengaudit dan memperbarui Server Actions tugas eksisting serta proteksi rute di src/proxy.ts."
            },
            prompt: `Bertindaklah sebagai Next.js Backend Engineer.
Tugas Anda adalah menegakkan pertahanan berlapis (Defense-in-Depth) pada aplikasi Next.js 16:

1. INSPEKSI & PERBARUI SERVER ACTIONS TUGAS:
   - Periksa seluruh Server Actions tugas yang ada di 'src/actions/' (misal 'src/actions/tasks.ts', dan bila ada 'src/actions/tasks-media.ts' atau 'src/actions/kanban.ts').
   - Pada setiap fungsi mutasi (create, update, delete):
     * Layer 1: Wajib cek sesi dengan 'const { data: { user } } = await supabase.auth.getUser();'. Jika null, tolak seketika dengan pesan 'Unauthorized'.
     * Pada helper 'resolveTargetProjectId' (bila ada): JANGAN pernah melakukan fallback ke proyek milik user lain (.select('id').limit(1) tanpa filter pemilik); hanya cari/buatkan proyek milik 'user.id' sendiri!
     * Pada mutasi UPDATE & DELETE: hapus pengecualian lama 'user_id IS NULL' bagi member biasa (hanya boleh pemilik 'user_id === user.id' atau 'role === "admin"'), lalu gunakan '.select("id").maybeSingle()' (atau hitung rows affected) agar penolakan senyap 0-baris oleh RLS terdeteksi dan mengembalikan pesan aman: 'Tugas tidak ditemukan atau Anda tidak memiliki akses.'.
     * Bila menghapus media di Cloudinary ('tasks-media.ts'), pastikan baris DB benar-benar berhak & sukses dihapus sebelum/sesudah menghapus aset agar member tidak bisa menghapus aset milik user lain.
   - Panggil 'revalidatePath("/tasks")' dan 'revalidatePath("/tasks/kanban")' setelah mutasi berhasil.

2. PASTIKAN PROTEKSI RUTE DI 'src/proxy.ts':
   - Periksa 'src/proxy.ts' (atau helper session updater yang dipanggilnya).
   - Pastikan rute '/tasks', '/tasks/kanban', dan '/tasks/admin' mewajibkan sesi login dan otomatis redirect ke '/login' jika pengunjung belum login (mencegah pengguna tanpa login melihat tabel kosong akibat RLS).

ATURAN EKSEKUSI TANPA KONFIRMASI:
Perbarui logika Server Actions dan proteksi rute ini sekarang dengan clean code dan tanpa tipe 'any'!`,
            checkpoint: "Mengakses /tasks tanpa login langsung redirect ke /login; mutasi terhadap ID tugas milik user lain ditolak bersih tanpa membocorkan eksistensi data.",
            tip: "Pola defense-in-depth memastikan Layer 1 (Server Actions & Proxy) dan Layer 2 (PostgreSQL RLS) saling melindungi tanpa celah.",
            outcome: {
              hasUiImpact: false,
              summary: "Memperkuat Server Actions tugas (validasi sesi, resolusi project_id milik user sendiri, deteksi 0-baris RLS, hapus pengecualian user_id IS NULL bagi member) serta proteksi /tasks & /tasks/admin di src/proxy.ts.",
              deliverables: [
                {
                  item: "src/actions/tasks.ts (serta tasks-media.ts / kanban.ts bila ada) & src/proxy.ts",
                  description: "Layer 1 auth.getUser(), deteksi 0-baris RLS via maybeSingle(), aman dari fallback proyek user lain, dan redirect otomatis ke /login saat unauthenticated."
                }
              ],
              whereToSee: "Uji langsung dengan membuka /tasks sebelum login (otomatis pindah ke /login) dan menguji mutasi lewat dashboard /tasks.",
              uiDescription: "Pengunjung tanpa sesi tidak lagi terdampar di halaman tugas kosong; percobaan mutasi ilegal ditolak ramah tanpa membocorkan metadata data."
            }
          },
          {
            stepNumber: 4,
            title: "Tahap 4: Komponen UserRoleBadge & Integrasi ke Header Dashboard",
            badge: "Tahap 4: UI Role Badge",
            description: "Membangun komponen badge peran pengguna (Admin vs Member) dan memasangnya langsung ke header halaman /tasks serta navigasi dashboard aktif.",
            targetFiles: ["src/components/auth/user-role-badge.tsx", "src/app/(dashboard)/tasks/page.tsx"],
            manualAction: {
              required: false,
              title: "100% Diotomasi oleh AI Agent",
              description: "AI Agent akan membuat komponen UserRoleBadge dan langsung menyematkannya ke header dashboard/tasks aktif."
            },
            prompt: `Bertindaklah sebagai Senior UI/UX Engineer.
Tugas Anda adalah membuat dan memasang komponen penanda peran pengguna (RBAC) di UI:

1. BUAT BERKAS: 'src/components/auth/user-role-badge.tsx' ('use client')
   - Komponen menerima prop 'role: "admin" | "member"'.
   - Jika role === 'admin': render badge bernuansa amber/emas 'Admin 👑' dengan tooltip 'Akses Penuh: Berhak melihat dan memoderasi seluruh tugas tim'.
   - Jika role === 'member': render badge bernuansa indigo/zinc 'Member 👤' dengan tooltip 'Akses Terisolasi: Hanya dapat mengelola tugas pribadi'.
   - Sertakan animasi hover halus dan dukungan penuh Dark/Light Mode.

2. PASANG LANGSUNG KE HEADER/DASHBOARD AKTIF:
   - Deteksi lokasi halaman tasks/layout dashboard aktif di repo ('src/app/(dashboard)/layout.tsx', 'src/app/(dashboard)/tasks/page.tsx', atau 'src/app/tasks/page.tsx').
   - Di Server Component tersebut, ambil 'role' pengguna aktif dari 'public.profiles' (fallback 'member').
   - Render '<UserRoleBadge role={userRole} />' secara elegan di bilah header/navbar.
   - Jika 'userRole === "admin"', tampilkan juga tombol/tautan pintasan 'Portal Admin 👑' menuju '/tasks/admin'.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Rakit komponen badge dan integrasikan langsung ke header UI sekarang!`,
            checkpoint: "Buka /tasks setelah login: header langsung menampilkan badge 'Admin 👑' (untuk admin) atau 'Member 👤' (untuk member).",
            tip: "Badge peran yang langsung terlihat memudahkan penguji dan mahasiswa membedakan sesi akun yang sedang dipakai saat menguji isolasi RLS.",
            outcome: {
              hasUiImpact: true,
              summary: "Membuat komponen <UserRoleBadge /> dan langsung menyematkannya di header dashboard/tasks aktif beserta tautan pintasan Portal Admin untuk role 'admin'.",
              deliverables: [
                {
                  item: "src/components/auth/user-role-badge.tsx & Header Dashboard/Tasks",
                  description: "Komponen client badge 'Admin 👑' / 'Member 👤' bertema Dark/Light Mode yang langsung tampil di bilah header /tasks."
                }
              ],
              whereToSee: "Buka http://localhost:3000/tasks setelah login.",
              uiDescription: "Di header halaman /tasks langsung terlihat badge peran aktif ('Admin 👑' atau 'Member 👤') dan tombol pintasan ke /tasks/admin khusus bagi akun Admin."
            }
          },
          {
            stepNumber: 5,
            title: "Tahap 5: Halaman Admin Panel Moderasi Tugas (/tasks/admin)",
            badge: "Tahap 5: Admin Panel",
            description: "Membangun rute khusus admin di /tasks/admin untuk memantau dan memoderasi seluruh tugas tim dengan lookup profil yang aman dari error relasi PostgREST.",
            targetFiles: ["src/app/(dashboard)/tasks/admin/page.tsx"],
            manualAction: {
              required: false,
              title: "100% Diotomasi oleh AI Agent",
              description: "AI Agent akan mendeteksi rute folder /tasks yang aktif dan membangun halaman Admin Panel moderasi tugas sebagai Server Component."
            },
            prompt: `Bertindaklah sebagai Full-Stack Specialist.
Tugas Anda adalah merancang halaman Admin Panel moderasi tugas:

1. DETEKSI STRUKTUR RUTE AKTIF:
   - Periksa apakah proyek menggunakan 'src/app/(dashboard)/tasks/' atau 'src/app/tasks/', lalu buat berkas 'admin/page.tsx' (React Server Component murni tanpa 'use client') pada direktori yang sesuai agar dapat diakses di URL '/tasks/admin'.

2. LOGIKA SERVER COMPONENT:
   - Cek sesi login menggunakan 'createClient()' dari '@/utils/supabase/server'. Jika belum login, redirect ke '/login'.
   - Query 'role' pengguna dari 'public.profiles' where id = user.id.
   - Jika 'profile?.role !== "admin"': alihkan via 'redirect("/tasks")' (atau tampilkan kartu peringatan '403 Forbidden: Halaman ini khusus Administrator').
   - Jika ADMIN:
     * Ambil seluruh tugas via 'supabase.from("tasks").select("*").order("created_at", { ascending: false })'.
     * Ambil daftar profil via 'supabase.from("profiles").select("id, full_name, role")' lalu gabungkan di server menggunakan 'Map' (PENTING: hindari join '.select("*, profiles(...)")' langsung bila FK 'tasks.user_id' merujuk ke 'auth.users(id)', agar bebas dari error PGRST200!).
     * Tampilkan tabel moderasi lintas-tenant (kolom: Judul Tugas, Status, Pemilik/Role termasuk tanda bila baris legacy 'user_id IS NULL', dan tombol aksi Hapus yang memanggil Server Action terproteksi RLS) lengkap dengan tombol kembali ke '/tasks'.

ATURAN EKSEKUSI TANPA KONFIRMASI:
Selesaikan perakitan halaman /tasks/admin ini sekarang secara modular dan bebas tipe 'any'!`,
            checkpoint: "Buka /tasks/admin: akun role 'admin' melihat daftar seluruh tugas tim dan bisa melakukan moderasi; akun role 'member' otomatis ditolak/dialihkan ke /tasks.",
            tip: "Menggabungkan data tasks dan profiles via Map di Server Component menghindari error schema-cache PostgREST ketika foreign key user_id mengarah ke auth.users(id).",
            outcome: {
              hasUiImpact: true,
              summary: "Membangun halaman khusus Administrator di rute /tasks/admin (RSC) yang mengambil seluruh tugas & profil secara aman via Map lookup tanpa error relasi PGRST200.",
              deliverables: [
                {
                  item: ".../tasks/admin/page.tsx",
                  description: "Server Component yang mengecek profile.role === 'admin', menampilkan tabel moderasi seluruh tugas tim (termasuk penanda baris legacy), atau redirect ke /tasks bagi Member."
                }
              ],
              whereToSee: "Buka http://localhost:3000/tasks/admin di browser menggunakan akun 'admin' maupun akun 'member'.",
              uiDescription: "Akun Admin melihat daftar tugas seluruh pengguna beserta pemilik, peran, dan aksi moderasi; akun Member otomatis ditolak/dialihkan ke /tasks."
            }
          },
          {
            stepNumber: 6,
            title: "Tahap 6: Pembaruan Root Landing Page & Verifikasi Audit Keamanan E2E",
            badge: "Tahap 6: Root CTA & Audit",
            description: "Memperbarui landing page root src/app/page.tsx sesuai Root Navigation Rule dan menguji isolasi RLS + Publishable Key secara menyeluruh.",
            targetFiles: ["src/app/page.tsx"],
            manualAction: {
              required: false,
              title: "100% Diotomasi oleh AI Agent",
              description: "AI Agent akan memperbarui landing page root src/app/page.tsx dengan badge keamanan RLS/RBAC serta CTA ke /tasks dan /tasks/admin."
            },
            prompt: `Bertindaklah sebagai Lead Architect & Security Auditor.
Tugas Anda adalah menyempurnakan landing page utama proyek sekaligus menyiapkan verifikasi keamanan menyeluruh:

BUKA & PERBARUI: 'src/app/page.tsx' (ROOT NAVIGATION RULE)
1. Pastikan halaman root '/' tidak menampilkan starter template Next.js default dan tetap berupa React Server Component yang rapi.
2. Pertahankan navigasi ke fitur yang sudah ada dari modul sebelumnya ('/tasks', '/tasks/kanban') sambil memperbarui status keamanan:
   - Tombol Hero CTA primer: 'Buka Manajemen Tugas Terproteksi RLS ➔' (menautkan ke '/tasks').
   - Tautan sekunder ke '/tasks/kanban', serta tombol kondisional 'Buka Portal Moderasi Admin 👑' menuju '/tasks/admin' (tampilkan saat user login ber-role 'admin').
3. Sertakan badge status keamanan: 'Row Level Security Active 🛡️' dan 'Pragmatic RBAC Enabled 🔐'.
4. Pastikan komponen build bersih tanpa error TypeScript ('npx tsc --noEmit').

ATURAN EKSEKUSI TANPA KONFIRMASI:
Perbarui berkas landing page dan verifikasi tipe TypeScript proyek sekarang!`,
            checkpoint: "1) Akses /tasks tanpa login otomatis redirect ke /login; 2) Query fetch ke /rest/v1/tasks hanya dengan Publishable Key (sb_publishable_...) di DevTools mengembalikan []; 3) Member A dan Member B hanya melihat & mengubah tugas miliknya masing-masing; 4) Admin dapat melihat semua tugas & membuka /tasks/admin.",
            tip: "Empat poin uji di checkpoint adalah bukti empiris bahwa benteng keamanan RLS dan RBAC di proyek akhir Anda benar-benar bekerja di level kernel PostgreSQL.",
            outcome: {
              hasUiImpact: true,
              summary: "Memperbarui Landing Page root src/app/page.tsx dengan badge keamanan RLS & RBAC serta CTA ke /tasks, /tasks/kanban, dan /tasks/admin (kondisional untuk admin).",
              deliverables: [
                {
                  item: "src/app/page.tsx",
                  description: "Hero CTA primer 'Buka Manajemen Tugas Terproteksi RLS ➔' (/tasks), tautan /tasks/kanban, CTA Admin (/tasks/admin), dan badge keamanan RLS + RBAC."
                }
              ],
              whereToSee: "Buka halaman utama aplikasi di http://localhost:3000/ lalu uji keempat skenario audit keamanan.",
              uiDescription: "Landing page root menampilkan badge 'Row Level Security Active 🛡️' dan 'Pragmatic RBAC Enabled 🔐' beserta navigasi cepat ke seluruh rute tugas yang terproteksi."
            }
          }
        ]
      }
    },
    mission: {
      taskTitle: "Misi Minggu 12: Benteng Pertahanan Penuh Row Level Security (RLS) & Pragmatic RBAC",
      taskDesc: "Bangun benteng keamanan database tingkat kernel pada Proyek Akhir Anda: aktifkan Row Level Security (RLS) pada seluruh tabel publik di Supabase, terapkan kebijakan granular (SELECT, INSERT, UPDATE, DELETE) dengan klausa USING dan WITH CHECK, integrasikan sistem Pragmatic RBAC (Admin vs Member) menggunakan helper function SECURITY DEFINER anti-rekursi, dan pasang indeks B-Tree pada kolom foreign key user_id untuk mengeliminasi Sequential Scan.",
      definitionOfDone: [
        "Seluruh tabel di dashboard Supabase (tasks, profiles) berstatus 'RLS Enabled' (Ikon gembok hijau aktif)",
        "Kebijakan SELECT dan INSERT terpasang: pengguna hanya dapat melihat dan membuat data miliknya sendiri (anti-spoofing)",
        "Kebijakan UPDATE dan DELETE terpasang: mutasi terhadap baris milik pengguna lain menghasilkan 0 baris terdampak (silent defense)",
        "Kolom role bertipe TEXT dengan constraint ('admin', 'member') terpasang di tabel public.profiles",
        "Fungsi helper public.is_admin() berbasis SECURITY DEFINER terpasang tanpa memicu error infinite recursion 42P17",
        "Indeks B-Tree terpasang pada kolom tasks(user_id) dan terverifikasi cepat melalui EXPLAIN ANALYZE (< 2ms)",
        "Landing page root (src/app/page.tsx) diperbarui dengan tombol Hero CTA menuju /tasks dan badge indikator keamanan RLS"
      ],
      gitBranchTask: "git checkout -b feature/database-rls-security"
    },
    quiz: {
      totalQuestions: 7,
      passingScore: 80,
      questions: [
        {
          id: 1,
          question: "Jelaskan perbedaan mendasar antara izin berbasis tabel (Table-Level Grants) dan Row Level Security (RLS) pada PostgreSQL. Mengapa dalam arsitektur BaaS/Serverless modern, mengekspos 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY' (sb_publishable_...) tanpa mengaktifkan RLS dianggap sebagai kerentanan data breach yang fatal?",
          rubric: "Mahasiswa wajib menjelaskan: 1) Table-Level Grants: izin klasik (GRANT SELECT, INSERT) yang bersifat all-or-nothing pada seluruh tabel; siapa pun yang memiliki peran tersebut dapat membaca seluruh baris data. 2) Row Level Security (RLS): evaluasi filter kondisi boolean pada setiap baris data individual di dalam kernel database; hanya baris yang menghasilkan TRUE yang dikembalikan ke pemanggil. 3) Ancaman Publishable Key: Publishable Key (sb_publishable_..., pengganti modern legacy anon key) bersifat publik di bundle JavaScript browser dan tidak mem-bypass RLS; jika RLS mati, siapa pun dapat menyalin publishable key lalu menembak endpoint PostgREST API (misal /rest/v1/tasks) dari DevTools untuk men-dump seluruh data multi-tenant milik semua pengguna.",
          keyConcepts: [
            "Table-Level Grants vs Row Level Security",
            "All-or-Nothing Access vs Per-Row Boolean Evaluation",
            "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY Public Exposure",
            "PostgREST Direct API Data Dumping",
            "Zero Trust Client Architecture"
          ],
          weight: 15,
          socraticHint: "Bandingkan izin masuk ke gedung kantor (Table-Level) dengan kunci brankas masing-masing laci karyawan (Row-Level). Jika semua karyawan boleh masuk gedung, apakah mereka otomatis boleh membaca isi laci kerja rekan lainnya?"
        },
        {
          id: 2,
          question: "Bagaimana cara kerja PostgreSQL Query Rewriter dalam menegakkan kebijakan RLS? Uraikan transformasi yang terjadi pada pohon sintaks (Abstract Syntax Tree / AST) ketika pengembang mengirimkan kueri 'SELECT * FROM tasks;', dan mengapa pendekatan ini jauh lebih aman daripada mengandalkan klausa 'where user_id = ...' di lapisan aplikasi?",
          rubric: "Mahasiswa wajib menjelaskan: 1) Query Rewriter: tahap di dalam kernel C-engine PostgreSQL setelah parsing di mana query AST diinspeksi. 2) Injeksi Predikat AST: Engine membaca 'pg_policy' dan secara transparan menyuntikkan predikat keamanan (misal: 'AND (auth.uid() = user_id)') langsung ke dalam klausa WHERE dari kueri internal. 3) Keunggulan Keamanan: Karena injeksi dilakukan di kernel database sebelum eksekusi fisik, pengembang tidak mungkin lupa memfilter data; bahkan jika ada bug fatal atau SQL injection di kode Next.js/Node.js, kernel PostgreSQL tetap membatasi hasil kueri hanya pada baris yang sah.",
          keyConcepts: [
            "PostgreSQL Query Rewriter Engine",
            "Abstract Syntax Tree (AST) Modification",
            "Transparent WHERE Clause Predicate Injection",
            "Elimination of Human Application-Level Errors",
            "Kernel-Level Security Guarantee"
          ],
          weight: 15,
          socraticHint: "Apakah filter RLS dijalankan oleh server Node.js di Next.js atau oleh proses kernel database PostgreSQL? Apa yang terjadi jika seorang hacker memodifikasi kode frontend untuk menghapus filter user_id dari URL API?"
        },
        {
          id: 3,
          question: "Bandingkan secara mendalam fungsi dan perilaku dari klausa 'USING' dan 'WITH CHECK' pada sintaksis CREATE POLICY. Pada operasi SQL apa saja masing-masing klausa dievaluasi, dan mengapa operasi UPDATE memerlukan kedua klausa tersebut secara bersamaan?",
          rubric: "Mahasiswa wajib menjelaskan: 1) Klausa USING: mengevaluasi baris EKSISTING yang sudah ada di disk; digunakan pada SELECT, UPDATE, dan DELETE; jika bernilai false, baris diabaikan (tidak dibaca/diubah/dihapus). 2) Klausa WITH CHECK: mengevaluasi baris BARU yang masuk (payload); digunakan pada INSERT dan UPDATE; jika bernilai false, transaksi dibatalkan dengan error 42501. 3) Sinergi pada UPDATE: USING menjamin pengguna hanya berhak menargetkan baris miliknya (data lama di disk), sedangkan WITH CHECK menjamin payload baru yang dikirim tidak memindahkan kepemilikan baris tersebut ke user lain (mencegah user_id diubah menjadi ID peretas).",
          keyConcepts: [
            "USING for Existing Rows on Disk",
            "WITH CHECK for Incoming Row Payload",
            "SELECT/DELETE (USING only) vs INSERT (WITH CHECK only)",
            "UPDATE Dual Evaluation (USING + WITH CHECK)",
            "Prevention of Row Ownership Hijacking"
          ],
          weight: 15,
          socraticHint: "Pikirkan dua pintu: pintu masuk memeriksa barang yang Anda bawa ke dalam toko (WITH CHECK), sedangkan pintu keluar memeriksa barang milik toko yang ada di tangan Anda (USING). Mengapa saat menukar barang (UPDATE) Anda harus melewati kedua pintu tersebut?"
        },
        {
          id: 4,
          question: "Mengapa kebijakan RLS pada operasi DELETE dan UPDATE dirancang untuk menghasilkan respon senyap (0 Rows Affected) alih-alih melempar pesan kesalahan '403 Forbidden'? Jelaskan bagaimana mekanisme 'Silent Defense' ini melindungi sistem dari serangan penelusuran ID (ID Enumeration Attacks).",
          rubric: "Mahasiswa wajib menjelaskan: 1) Silent Defense: saat User A mengeksekusi DELETE/UPDATE pada ID milik User B, kueri berhasil secara teknis (HTTP 200) namun mengembalikan 'DELETE 0' atau 'UPDATE 0' baris. 2) Pencegahan ID Enumeration: jika sistem mengembalikan error 403 Forbidden, penyerang mendapat konfirmasi bahwa ID tersebut valid dan ada di database; dengan mengembalikan 0 baris (seperti halnya ID yang memang tidak pernah ada), peretas tidak dapat membedakan antara ID milik orang lain atau ID acak yang tidak valid. 3) Anti-Information Leakage: menyembunyikan metadata eksistensi record demi menjaga privasi dan keamanan multi-tenant.",
          keyConcepts: [
            "Silent Defense (0 Rows Affected)",
            "ID Enumeration Attack Mitigation",
            "Information Disclosure Prevention",
            "Indistinguishable Response (Non-existent vs Forbidden ID)",
            "Side-Channel Timing & Error Suppression"
          ],
          weight: 14,
          socraticHint: "Jika seorang pencuri mengetuk 100 pintu rumah, apa bedanya jika penghuni rumah berteriak 'Jangan masuk, ini bukan rumahmu!' (403) dibandingkan tidak ada suara sama sekali seolah rumah itu kosong (0 rows)?"
        },
        {
          id: 5,
          question: "Uraikan arsitektur 'Pragmatic RBAC' (Admin vs Member) yang disepakati pada platform ini. Mengapa model ini mengadopsi 'Unified Single-Door Login' dan dilarang mengekspos kolom 'role' pada formulir publik pengguna?",
          rubric: "Mahasiswa wajib menjelaskan: 1) Pragmatic RBAC: menggunakan satu kolom 'role' pada tabel 'public.profiles' dengan constraint ('admin', 'member') alih-alih skema multi-tabel korporat yang rumit. 2) Unified Single-Door Login: seluruh pengguna masuk lewat satu pintu login (/login); hak akses ditentukan dinamis pasca-autentikasi berdasarkan kolom role di profiles. 3) Wewenang: Member terisolasi pada baris kepemilikan pribadi (user_id = auth.uid()), Admin memiliki super-access global untuk memoderasi seluruh data tim. 4) Anti-Privilege Escalation: kolom role dilarang diekspos di formulir edit profil publik agar pengguna biasa tidak dapat mempromosikan dirinya sendiri menjadi admin secara sepihak.",
          keyConcepts: [
            "Pragmatic RBAC (Single Column Role)",
            "Unified Single-Door Login Architecture",
            "Row-Ownership (Member) vs Global Scope (Admin)",
            "Anti-Privilege Escalation Defense",
            "Server/DB-Only Role Promotion"
          ],
          weight: 14,
          socraticHint: "Mengapa aplikasi seperti GitHub atau Vercel tidak membuat dua halaman login terpisah ('/login-member' dan '/login-admin')? Dan apa bahayanya jika pengguna diizinkan mengirimkan payload '{ role: \'admin\' }' saat memperbarui nama profilnya?"
        },
        {
          id: 6,
          question: "Jelaskan mengapa penulisan subquery langsung ke tabel 'profiles' di dalam policy RLS tabel 'profiles' itu sendiri dapat memicu error PostgreSQL '42P17 (infinite recursion detected)'. Bagaimana fungsi helper dengan atribut 'SECURITY DEFINER' dan 'SET search_path = public' menyelesaikan masalah ini secara elegan?",
          rubric: "Mahasiswa wajib menjelaskan: 1) Pemicu Loop 42P17: saat policy pada 'profiles' mengeksekusi 'SELECT role FROM profiles WHERE id = auth.uid()', kueri subquery internal tersebut kembali memicu evaluasi policy RLS tabel 'profiles' yang sama secara rekursif tanpa henti hingga stack overflow. 2) Peran SECURITY DEFINER: fungsi yang dideklarasikan dengan 'SECURITY DEFINER' dieksekusi dengan hak akses pemilik fungsi (database superuser), sehingga kueri di dalam fungsi otomatis mengabaikan RLS dan tidak memicu rekursi. 3) Perlindungan search_path: klausa 'SET search_path = public' wajib disertakan untuk mencegah eksploitasi Schema Hijacking di mana fungsi memanggil objek berbahaya dari skema yang disusupkan penyerang.",
          keyConcepts: [
            "PostgreSQL Error 42P17 (Infinite Recursion)",
            "Self-Referencing Policy Loop on Profiles",
            "SECURITY DEFINER Execution Privilege Bypass",
            "STABLE Language SQL Helper Function",
            "SET search_path = public Schema Hijacking Mitigation"
          ],
          weight: 14,
          socraticHint: "Bayangkan satpam gedung yang memiliki SOP: 'Sebelum mengizinkan seseorang masuk, periksa buku tamu'. Namun untuk membaca buku tamu, ia harus menerapkan SOP yang sama lagi! Bagaimana peran kunci master (SECURITY DEFINER) memutus lingkaran setan ini?"
        },
        {
          id: 7,
          question: "Mengapa pembuatan indeks B-Tree pada kolom foreign key 'user_id' mutlak diperlukan pada tabel yang dilindungi oleh RLS? Jelaskan dampak performa jika indeks ini tidak dibuat saat data bertumbuh, dan bagaimana konsep 'Defense-in-Depth' memadukan validasi Server Actions (Layer 1) dengan RLS Kernel (Layer 2).",
          rubric: "Mahasiswa wajib menjelaskan: 1) Dampak Ketiadaan Indeks: RLS menyuntikkan klausa WHERE user_id = auth.uid() pada setiap kueri; tanpa indeks B-Tree, PostgreSQL dipaksa melakukan Sequential Scan O(N) dengan membaca seluruh blok disk dari baris pertama hingga terakhir, menyebabkan lonjakan CPU 100% dan latensi ratusan milidetik saat data mencapai puluhan ribu baris. 2) Solusi B-Tree: 'CREATE INDEX idx_tasks_user_id ON tasks(user_id)' memangkas pencarian menjadi O(log N) Index Scan berlatensi < 2ms. 3) Defense-in-Depth: Layer 1 (Server Actions + Zod) menolak input rusak dan request tidak sah sebelum membebani database; Layer 2 (RLS Kernel) menjadi jaring pengaman pamungkas yang menjamin data tetap aman meski Layer 1 dilewati atau dieksploitasi.",
          keyConcepts: [
            "B-Tree Index Scan O(log N) vs Sequential Scan O(N)",
            "CPU Saturation & Disk I/O Bottleneck in RLS",
            "EXPLAIN ANALYZE Cost Verification",
            "Defense-in-Depth Multi-Layered Architecture",
            "Harmonization of Next.js 16 Layer 1 & Database Kernel Layer 2"
          ],
          weight: 13,
          socraticHint: "Jika Anda mencari nama seseorang di buku telepon 100.000 halaman yang tidak diurutkan abjad (tanpa indeks), berapa lama waktu yang Anda butuhkan? Dan mengapa kita tetap membutuhkan pintu gerbang pagar rumah (Server Actions) meskipun brankas di dalam kamar (RLS) sudah terkunci rapat?"
        }
      ]
    }
  },
  {
    id: 13,
    worldId: "world-2",
    worldTitle: "Dunia 2: Rich UI, Media & Real-time",
    weekNumber: 13,
    title: "Deployment ke Vercel, CI/CD Pipeline & Observability",
    subtitle: "Otomatisasi build produksi dari GitHub ke Vercel, konfigurasi Preview Deployments, dan penanganan crash dengan Error Boundaries.",
    cpmk: "Mahasiswa mampu mengonfigurasi pipeline CI/CD otomatis dari GitHub ke platform Vercel, mengisolasi fitur via Preview Branches, serta menangani runtime error dengan Error Boundaries.",
    duration: "150 Menit Lab + 180 Menit Mandiri",
    xp: 450,
    concepts: {
      summary: "Vercel menyediakan pipeline CI/CD otomatis untuk setiap push ke GitHub. Digabungkan dengan Error Boundaries (error.tsx, not-found.tsx) dan Vercel Runtime Logs, aplikasi memiliki ketahanan tinggi terhadap error tak terduga di lingkungan produksi.",
      points: [
        { title: "Production Build & Environment Sync", desc: "Next.js melakukan optimasi kompilasi dan type-check saat build, disinkronkan dengan Environment Variables aman di Vercel." },
        { title: "Branching & Preview Deployments", desc: "Setiap push ke branch fitur menghasilkan URL pratinjau terisolasi untuk peninjauan sebelum digabungkan ke branch main." },
        { title: "Error Boundaries (error.tsx & not-found.tsx)", desc: "Menangkap runtime crash secara elegan pada tingkat layout tanpa menyebabkan layar putih kosong (blank screen) bagi pengguna." },
        { title: "Vercel Runtime Logs & Reverse-Prompting", desc: "Membaca stack trace error serverless di cloud secara real-time dan mendiagnosis solusinya dengan bantuan AI Prompt." }
      ]
    },
    references: [
      { title: "Vercel Next.js Deployment Docs", url: "https://vercel.com/docs/frameworks/nextjs", source: "Vercel" },
      { title: "Next.js Error Handling Guide", url: "https://nextjs.org/docs/app/building-your-application/routing/error-handling", source: "Next.js" },
      { title: "Vercel Runtime Logs Docs", url: "https://vercel.com/docs/observability/runtime-logs", source: "Vercel" }
    ],
    lab: {
      prerequisites: ["Akun Vercel terhubung ke GitHub", "Proyek lokal bebas error lint dan build"],
      steps: [
        {
          stepNumber: 1,
          instruction: "Uji coba build lokal terlebih dahulu untuk menangkap error sebelum deploy",
          code: "npm run build",
          language: "bash",
          explanation: "Jika perintah ini sukses menghasilkan folder .next tanpa error typecheck, aplikasi Anda siap di-deploy ke Vercel."
        },
        {
          stepNumber: 2,
          instruction: "Buat komponen Error Boundary di src/app/error.tsx",
          code: `'use client'

import { useEffect } from 'react'
import { AlertCircle, RefreshCw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log error ke sistem analitik / monitoring
    console.error('Runtime error caught by boundary:', error)
  }, [error])

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center p-6 text-center space-y-4">
      <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-950/50 flex items-center justify-center text-red-600 dark:text-red-400">
        <AlertCircle className="w-6 h-6" />
      </div>
      <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Terjadi Kesalahan Sistem!</h2>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
        {error.message || 'Terjadi gangguan saat memproses data. Tim teknis telah menerima log insiden ini.'}
      </p>
      {error.digest && (
        <span className="text-xs font-mono px-2.5 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
          Digest: {error.digest}
        </span>
      )}
      <button
        onClick={() => reset()}
        className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
      >
        <RefreshCw className="w-4 h-4" />
        Coba Muat Ulang
      </button>
    </div>
  )
}`,
          language: "typescript",
          explanation: "File error.tsx wajib berupa Client Component dan menyediakan fungsi reset() untuk mencoba me-render ulang rute yang gagal."
        },
        {
          stepNumber: 3,
          instruction: "Buat halaman 404 Kustom di src/app/not-found.tsx",
          code: `import Link from 'next/link'
import { FileQuestion, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center p-6 text-center space-y-4">
      <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-950/50 flex items-center justify-center text-amber-600 dark:text-amber-400">
        <FileQuestion className="w-6 h-6" />
      </div>
      <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Halaman Tidak Ditemukan (404)</h2>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
        Data atau rute yang Anda cari tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-900 text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Beranda
      </Link>
    </div>
  )
}`,
          language: "typescript",
          explanation: "File not-found.tsx menangani status HTTP 404 ketika pemanggilan fungsi notFound() dieksekusi di Server Component."
        }
      ],
      aiPromptTemplate: {
        role: "DevOps & Reliability Engineer",
        prompt: "Aplikasi Next.js saya mengalami error saat build/runtime di Vercel: [PASTE PESAN ERROR / LOG]. Tolong bantu analisis penyebab kegagalan dari stack trace tersebut dan berikan solusi perbaikannya pada kode terkait.",
        tip: "Periksa selalu apakah variabel lingkungan rahasia seperti NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY sudah dimasukkan di tab Settings -> Environment Variables Vercel.",
        outcome: {
          hasUiImpact: false,
          summary: "Menganalisis stack trace error build atau runtime Vercel yang Anda tempelkan dan menghasilkan solusi perbaikan kode/konfigurasi environment.",
          deliverables: [
            {
              item: "Diagnosis Akar Masalah Stack Trace",
              description: "Penjelasan penyebab kegagalan build/runtime di Vercel (misal env var kosong, error TypeScript, atau kesalahan Server/Client)."
            },
            {
              item: "Usulan Perbaikan Kode / Config",
              description: "Potongan kode perbaikan untuk berkas terkait agar deployment *.vercel.app kembali hijau."
            }
          ],
          whereToSee: "Tidak membuat halaman web baru; hasil analisis muncul di respons chat AI, lalu dampaknya diverifikasi pada log Build/Runtime di Vercel Dashboard.",
          uiDescription: "Prompt konsultatif/debugging pasca-deploy. Ganti bagian [PASTE PESAN ERROR / LOG] dengan log log error Vercel asli Anda sebelum mengirim prompt."
        }
      }
    },
    mission: {
      taskTitle: "Misi Minggu 13: Live Deployment & Observability",
      taskDesc: "Hubungkan repository GitHub ke Vercel, terapkan Environment Variables, uji Preview Deployment dari Pull Request, serta pasang error boundary pencegah crash.",
      definitionOfDone: [
        "Project berhasil di-deploy ke Vercel dengan domain publik *.vercel.app aktif",
        "Environment variables Supabase & Cloudinary terpasang sempurna di dashboard Vercel",
        "Komponen error.tsx dan not-found.tsx terpasang dan teruji menangkal crash tak terduga",
        "Terdapat minimal 1 Preview Deployment sukses yang dihasilkan dari Pull Request branch fitur"
      ],
      gitBranchTask: "git checkout -b feature/vercel-deployment-observability"
    }
  },
  {
    id: 14,
    worldId: "world-2",
    worldTitle: "Dunia 2: Rich UI, Media & Real-time",
    weekNumber: 14,
    title: "Otomasi Serverless, Vercel Cron Jobs & Arsitektur Webhooks",
    subtitle: "Mengatasi limitasi timeout serverless dengan tugas terjadwal (Vercel Cron) dan integrasi event eksternal asinkron yang aman (Webhooks).",
    cpmk: "Mahasiswa mampu merancang sistem otomatisasi terjadwal (Vercel Cron Jobs) dan endpoint Webhook receiver aman berbasis verifikasi kriptografis HMAC SHA-256.",
    duration: "150 Menit Lab + 180 Menit Mandiri",
    xp: 450,
    concepts: {
      summary: "Fungsi Serverless bersifat stateless dan memiliki batas waktu eksekusi ketat (Execution Timeout 10–60s). Vercel Cron Jobs dan Webhook Signature Verification adalah dua fondasi wajib untuk menjalankan otomatisasi periodik dan memproses event eksternal secara asinkron tanpa risiko pemalsuan data.",
      points: [
        { title: "Serverless Timeout & Asynchronous Pattern", desc: "Mengapa fungsi serverless tidak boleh menjalankan loop daemon dan bagaimana pola pemicu asinkron bekerja." },
        { title: "Vercel Cron Jobs (vercel.json)", desc: "Mendefinisikan jadwal eksekusi ekspresi cron (5-field) yang secara otomatis memicu Route Handler Next.js di cloud." },
        { title: "Pengamanan Endpoint via CRON_SECRET", desc: "Memvalidasi header Authorization: Bearer agar endpoint otomatisasi tidak dapat ditembak atau dieksploitasi publik." },
        { title: "Webhook Architecture: Push vs Poll", desc: "Menerima notifikasi instan saat terjadi event di layanan pihak ketiga (Stripe, GitHub, Supabase) tanpa polling berkala." },
        { title: "Verifikasi Kriptografis HMAC SHA-256", desc: "Membandingkan hash signature payload menggunakan kunci rahasia (node:crypto) untuk memastikan payload asli dan belum dimanipulasi." },
        { title: "Idempotensi Transaksi", desc: "Menjamin mutasi database aman dari eksekusi ganda jika webhook dikirim ulang oleh sistem pengirim." }
      ]
    },
    references: [
      { title: "Vercel Cron Jobs Documentation", url: "https://vercel.com/docs/cron-jobs", source: "Vercel" },
      { title: "Securing Webhooks with HMAC SHA-256", url: "https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries", source: "GitHub Docs" },
      { title: "Next.js Route Handlers Guide", url: "https://nextjs.org/docs/app/building-your-application/routing/route-handlers", source: "Next.js" }
    ],
    lab: {
      prerequisites: ["Aplikasi Next.js 16 aktif", "Akun Vercel terhubung ke GitHub", "Tools HTTP Client (cURL, Thunder Client, atau Postman)"],
      steps: [
        {
          stepNumber: 1,
          instruction: "Buat berkas konfigurasi vercel.json untuk jadwal Cron Job",
          code: `{
  "crons": [
    {
      "path": "/api/cron/cleanup-tasks",
      "schedule": "0 0 * * *"
    }
  ]
}`,
          language: "json",
          explanation: "Ekspresi cron '0 0 * * *' menjadwalkan Vercel untuk memanggil rute /api/cron/cleanup-tasks setiap tengah malam (00:00 UTC)."
        },
        {
          stepNumber: 2,
          instruction: "Bangun Route Handler Cron Terproteksi di src/app/api/cron/cleanup-tasks/route.ts",
          code: `import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET(request: NextRequest) {
  // 1. Verifikasi token rahasia CRON_SECRET dari Vercel Scheduler
  const authHeader = request.headers.get('authorization')
  if (authHeader !== \`Bearer \${process.env.CRON_SECRET}\`) {
    return NextResponse.json(
      { error: 'Unauthorized: Invalid or missing CRON_SECRET token' },
      { status: 401 }
    )
  }

  // 2. Eksekusi tugas otomatis (misal: arsipkan tugas berstatus done yang lebih dari 30 hari)
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  const { data, error } = await supabase
    .from('tasks')
    .update({ is_archived: true })
    .eq('status', 'done')
    .lt('updated_at', thirtyDaysAgo)
    .select('id')

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }

  return NextResponse.json({
    success: true,
    message: 'Cron job executed successfully',
    archivedCount: data?.length ?? 0,
    timestamp: new Date().toISOString(),
  })
}`,
          language: "typescript",
          explanation: "Vercel secara otomatis mengirimkan header 'Authorization: Bearer <CRON_SECRET>' saat memicu cron. Endpoint wajib memvalidasi token ini."
        },
        {
          stepNumber: 3,
          instruction: "Bangun Webhook Receiver Aman dengan HMAC SHA-256 di src/app/api/webhooks/external/route.ts",
          code: `import { NextRequest, NextResponse } from 'next/server'
import crypto from 'node:crypto'

export async function POST(request: NextRequest) {
  try {
    // 1. Baca raw body sebagai teks untuk validasi kriptografis
    const rawBody = await request.text()
    const signature = request.headers.get('x-webhook-signature')
    const secret = process.env.WEBHOOK_SIGNING_SECRET

    if (!signature || !secret) {
      return NextResponse.json({ error: 'Missing signature or webhook secret' }, { status: 400 })
    }

    // 2. Hitung digest HMAC SHA-256 dari raw body
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(rawBody)
      .digest('hex')

    // 3. Bandingkan signature secara aman dari timing attack
    const isSignatureValid = crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    )

    if (!isSignatureValid) {
      return NextResponse.json({ error: 'Invalid cryptographic signature' }, { status: 401 })
    }

    // 4. Parse payload JSON setelah tanda tangan terbukti sah
    const payload = JSON.parse(rawBody)
    console.log('Valid webhook payload received:', payload.event)

    // 5. Kembalikan 200 OK sesegera mungkin (< 5 detik)
    return NextResponse.json({ received: true, event: payload.event }, { status: 200 })
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: 'Webhook processing failed', details: errorMsg }, { status: 500 })
  }
}`,
          language: "typescript",
          explanation: "Verifikasi webhook wajib membaca raw body murni (bukan request.json()) sebelum di-hash dan diverifikasi dengan timingSafeEqual."
        }
      ],
      aiPromptTemplate: {
        role: "Serverless Systems Architect & Security Engineer",
        prompt: "Buatkan Next.js 16 Route Handler untuk Webhook Receiver di /api/webhooks/[nama-layanan] yang membaca raw body, memvalidasi tanda tangan kriptografis HMAC SHA-256 dari header x-signature menggunakan secret key dari process.env, dan memproses data secara idempoten ke Supabase.",
        tip: "Gunakan crypto.timingSafeEqual saat membandingkan hash signature untuk mencegah serangan timing attack.",
        outcome: {
          hasUiImpact: false,
          summary: "Membangun Route Handler backend /api/webhooks/[nama-layanan] dengan verifikasi tanda tangan kriptografis HMAC SHA-256 dan pemrosesan idempoten ke Supabase.",
          deliverables: [
            {
              item: "src/app/api/webhooks/[nama-layanan]/route.ts",
              description: "Handler POST pembaca raw body, pembanding signature header x-signature memakai crypto.timingSafeEqual, dan penyimpanan idempoten ke Supabase."
            }
          ],
          whereToSee: "Tidak menghasilkan tampilan halaman UI di browser; endpoint diuji lewat HTTP POST ke http://localhost:3000/api/webhooks/<nama-layanan> memakai cURL, Postman, atau Thunder Client.",
          uiDescription: "Berjalan sebagai webhook receiver serverless murni. Pengiriman payload tanpa x-signature valid mengembalikan status ditolak (401/403), sedangkan payload bertanda tangan valid mengembalikan HTTP 200 OK."
        }
      }
    },
    mission: {
      taskTitle: "Misi Minggu 14: Otomasi Terjadwal & Integrasi Webhook Aman",
      taskDesc: "Pasang konfigurasi vercel.json untuk tugas otomatis berkala, bangun endpoint cron terproteksi, serta sediakan webhook receiver dengan verifikasi tanda tangan kriptografis.",
      definitionOfDone: [
        "File vercel.json terkonfigurasi dengan jadwal cron yang valid",
        "Endpoint cron /api/cron/... menolak request tanpa token CRON_SECRET yang valid (401 Unauthorized)",
        "Endpoint webhook /api/webhooks/... memverifikasi keaslian signature HMAC SHA-256 sebelum memproses payload",
        "Pengujian simulasi payload webhook berhasil mengembalikan status 200 OK via cURL atau Thunder Client"
      ],
      gitBranchTask: "git checkout -b feature/cron-and-webhooks"
    }
  },
  {
    id: 15,
    worldId: "world-2",
    worldTitle: "Dunia 2: Rich UI, Media & Real-time",
    weekNumber: 15,
    title: "Finalisasi Proyek, Code Review & SEO",
    subtitle: "Refactoring kode, audit performa Google Lighthouse, optimasi OpenGraph metadata, dan merge Pull Request ke main.",
    cpmk: "Mahasiswa mampu melakukan audit kualitas kode (clean code), optimasi performa (Lighthouse Score), serta menyiapkan dokumentasi README.",
    duration: "150 Menit Lab + 180 Menit Mandiri",
    xp: 450,
    concepts: {
      summary: "Tahap akhir sebelum peluncuran besar: Memastikan skor performa di atas 90, metadata OpenGraph untuk pratinjau media sosial, dan penulisan dokumentasi README.",
      points: [
        { title: "Lighthouse Performance Audit", desc: "Mengoptimasi Largest Contentful Paint (LCP) dan Cumulative Layout Shift (CLS) pada antarmuka Next.js." },
        { title: "Dynamic OpenGraph Metadata", desc: "Membuat thumbnail pratinjau media sosial yang menarik saat link website dibagikan." }
      ]
    },
    references: [
      { title: "Next.js Metadata and SEO Guide", url: "https://nextjs.org/docs/app/building-your-application/optimizing/metadata", source: "Next.js" },
      { title: "Google Lighthouse Performance Guide", url: "https://developer.chrome.com/docs/lighthouse/overview/", source: "Google Chrome" }
    ],
    lab: {
      prerequisites: ["Proyek mendekati sempurna"],
      steps: [
        {
          stepNumber: 1,
          instruction: "Tambahkan metadata SEO di src/app/layout.tsx",
          code: `export const metadata = {
  title: 'Nama Proyek Akhir Saya - Serverless App',
  description: 'Aplikasi web modern skala produksi dibangun dengan Next.js, Supabase, dan Cloudinary.',
  openGraph: {
    title: 'Nama Proyek Akhir Saya',
    description: 'Aplikasi web modern skala produksi.',
    url: 'https://proyek-saya.vercel.app',
  },
}`,
          language: "typescript"
        }
      ],
      aiPromptTemplate: {
        role: "Technical Writer & Senior Architect",
        prompt: "Buatkan template dokumentasi README.md profesional untuk repositori GitHub proyek akhir saya yang mencakup: Deskripsi Proyek, Tech Stack Badges, Panduan Instalasi Lokal (.env.local), Fitur Utama, dan Skema Database.",
        tip: "README yang rapi dan profesional akan meningkatkan nilai portofolio Anda di mata penguji dan recruiter.",
        outcome: {
          hasUiImpact: false,
          summary: "Menghasilkan templat dokumentasi README.md berstandar portofolio industri untuk repositori GitHub proyek akhir Anda.",
          deliverables: [
            {
              item: "README.md",
              description: "Dokumen Markdown memuat Deskripsi Proyek, Tech Stack Badges, Panduan Instalasi Lokal (.env.local), Fitur Utama, dan Skema Database."
            }
          ],
          whereToSee: "Tidak mengubah tampilan aplikasi web Next.js; lihat pratinjaunya di VS Code Markdown Preview atau halaman depan repositori GitHub Anda setelah push.",
          uiDescription: "Dokumentasi repositori siap-pakai untuk penilaian proyek akhir dan portofolio publik."
        }
      }
    },
    mission: {
      taskTitle: "Misi Minggu 15: Merge Final PR & Final Polish",
      taskDesc: "Lakukan merge seluruh branch fitur ke branch main, pastikan README.md lengkap, dan jalankan audit Lighthouse.",
      definitionOfDone: [
        "Seluruh kode ter-merge rapi di branch main GitHub",
        "README.md memuat dokumentasi proyek yang lengkap dan jelas",
        "Skor Lighthouse performa minimal 85+"
      ],
      gitBranchTask: "git checkout main && git merge feature/final-polish"
    }
  },

  // ==================== FINAL BOSS: UAS (M16) ====================
  {
    id: 16,
    worldId: "boss-2",
    worldTitle: "Final Boss: UAS Live Demo",
    weekNumber: 16,
    title: "FINAL BOSS: UAS – Production Live Demo & Portofolio Showcase",
    subtitle: "Ujian Akhir Semester: Peluncuran publik dan demonstrasi langsung aplikasi skala produksi di hadapan penguji.",
    cpmk: "Mahasiswa mampu mendemonstrasikan aplikasi Full-Stack Serverless skala produksi di Vercel publik, membuktikan keamanan RLS, dan mempertanggungjawabkan arsitektur sistem.",
    duration: "Sesi Sidang / Live Demo Final UAS",
    xp: 1000,
    concepts: {
      summary: "Puncak dari petualangan 'The Serverless Odyssey'. Anda kini adalah seorang Full-Stack Serverless Engineer yang kompeten.",
      points: [
        { title: "Kriteria Kelulusan UAS", desc: "Aplikasi berjalan di domain Vercel publik, memenuhi 6 kriteria teknis (Auth, DB 3 Tabel, Cloudinary, DND/Realtime, RLS, Deploy)." },
        { title: "Public GitHub Showcase", desc: "Repository publik yang siap dijadikan portofolio unggulan di LinkedIn atau CV industri." }
      ]
    },
    references: [
      { title: "The 12-Factor App Methodology", url: "https://12factor.net/", source: "Cloud Architecture" }
    ],
    lab: {
      prerequisites: ["Semua misi Minggu 1-15 tuntas"],
      steps: [
        {
          stepNumber: 1,
          instruction: "Buat Git Tag rilis final v1.0.0-production",
          code: "git tag -a v1.0.0-production -m \"Release Final Production UAS Submission\"\ngit push origin v1.0.0-production",
          language: "bash"
        }
      ],
      aiPromptTemplate: {
        role: "Startup Founder & Pitch Coach",
        prompt: "Buatkan panduan presentasi pitching 5 menit untuk mendemokan aplikasi web Full-Stack Serverless saya di hadapan dosen penguji, menonjolkan fitur unik, keamanan RLS, dan arsitektur Next.js + Supabase.",
        tip: "Fokuskan demo pada problem yang diselesaikan dan keandalan sistem saat diuji coba secara live.",
        outcome: {
          hasUiImpact: false,
          summary: "Menghasilkan panduan naskah pitching presentasi 5 menit untuk mendemokan aplikasi Full-Stack Serverless saat sidang UAS.",
          deliverables: [
            {
              item: "Panduan & Alur Pitching Demo 5 Menit",
              description: "Susunan skenario live demo yang menonjolkan fitur unggulan, keamanan Row Level Security (RLS), dan arsitektur Next.js + Supabase."
            }
          ],
          whereToSee: "Tidak mengubah kode aplikasi atau tampilan web; keluaran tampil sebagai panduan teks terstruktur di panel chat AI.",
          uiDescription: "Berperan sebagai skrip latihan presentasi UAS sebelum Anda mendemokan URL produksi *.vercel.app secara langsung di hadapan penguji."
        }
      }
    },
    mission: {
      taskTitle: "Misi Minggu 16: Live Showcase UAS & Publikasi",
      taskDesc: "Lakukan live demo aplikasi di depan kelas/penguji dan publikasikan link website Vercel serta link GitHub ke publik.",
      definitionOfDone: [
        "Aplikasi aktif dan berfungsi normal di URL Vercel produksi publik",
        "Penguji berhasil menguji coba fitur autentikasi, upload gambar, dan manipulasi data",
        "Keamanan Row Level Security terbukti berfungsi dengan baik",
        "Tag rilis v1.0.0-production tersemat di repository GitHub"
      ],
      gitBranchTask: "git tag -a v1.0.0-production -m \"UAS Live Demo\""
    }
  }
];
