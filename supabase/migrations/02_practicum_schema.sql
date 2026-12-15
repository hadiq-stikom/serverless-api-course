-- ====================================================================
-- MIGRASI SKEMA MODUL PRAKTIKUM — THE SERVERLESS ODYSSEY
-- Jalankan di SQL Editor Dashboard Supabase:
-- https://supabase.com/dashboard/project/_/sql/new
-- ====================================================================

-- ---------------------------------------------------------------
-- TABEL 1: Definisi Modul-Modul Praktikum (7 modul)
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS practicum_modules (
  id              INT PRIMARY KEY,
  title           TEXT NOT NULL,
  lecture_module  INT NOT NULL,       -- Modul kuliah referensi (1,2,3,4,5,6,12)
  capaian         TEXT NOT NULL,
  dasar_teori     TEXT NOT NULL,
  -- Array langkah uji coba: [{step: 1, instruksi: "...", contoh_output: "..."}]
  steps           JSONB NOT NULL DEFAULT '[]',
  created_at      TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- ---------------------------------------------------------------
-- TABEL 2: Laporan Praktikum per Mahasiswa
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS practicum_submissions (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_nim         TEXT NOT NULL REFERENCES students(nim) ON DELETE CASCADE,
  practicum_id        INT NOT NULL REFERENCES practicum_modules(id) ON DELETE CASCADE,
  status              TEXT NOT NULL DEFAULT 'draft'
                        CHECK (status IN ('draft', 'submitted', 'approved', 'revision')),
  -- Tanda tangan mahasiswa — base64 PNG (disimpan saat submit)
  student_signature   TEXT,
  -- Tanda tangan dosen — base64 PNG (disalin dari lecturers.signature saat approve)
  lecturer_signature  TEXT,
  -- Nama dosen yang menyetujui
  approved_by_name    TEXT,
  -- Path file PDF di Supabase Storage (bucket: practicum-reports)
  pdf_path            TEXT,
  submitted_at        TIMESTAMPTZ,
  approved_at         TIMESTAMPTZ,
  created_at          TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at          TIMESTAMPTZ DEFAULT now() NOT NULL,
  UNIQUE (student_nim, practicum_id)
);

-- ---------------------------------------------------------------
-- TABEL 3: Jawaban Tabel Pengamatan (per baris/langkah)
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS practicum_observations (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id   UUID NOT NULL REFERENCES practicum_submissions(id) ON DELETE CASCADE,
  step_number     INT NOT NULL,
  observation     TEXT NOT NULL DEFAULT '',
  created_at      TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at      TIMESTAMPTZ DEFAULT now() NOT NULL,
  UNIQUE (submission_id, step_number)
);

-- ---------------------------------------------------------------
-- TABEL 4: Esai Analisis & Kesimpulan + Evaluasi AI
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS practicum_essays (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id   UUID NOT NULL REFERENCES practicum_submissions(id) ON DELETE CASCADE,
  -- 'analysis' atau 'conclusion'
  essay_type      TEXT NOT NULL CHECK (essay_type IN ('analysis', 'conclusion')),
  student_text    TEXT NOT NULL DEFAULT '',
  ai_score        INT CHECK (ai_score >= 0 AND ai_score <= 100),
  ai_feedback     TEXT,
  ai_provider     TEXT,
  attempt_count   INT NOT NULL DEFAULT 0,
  -- Lulus jika skor >= 70
  is_passed       BOOLEAN NOT NULL DEFAULT false,
  created_at      TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at      TIMESTAMPTZ DEFAULT now() NOT NULL,
  UNIQUE (submission_id, essay_type)
);

-- ---------------------------------------------------------------
-- KOLOM BARU: Tanda Tangan Digital Dosen (pada tabel lecturers)
-- ---------------------------------------------------------------
ALTER TABLE lecturers
  ADD COLUMN IF NOT EXISTS signature_base64 TEXT,
  ADD COLUMN IF NOT EXISTS signature_updated_at TIMESTAMPTZ;

-- ---------------------------------------------------------------
-- INDEKS PERFORMA B-TREE
-- ---------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_practicum_submissions_nim
  ON practicum_submissions(student_nim);
CREATE INDEX IF NOT EXISTS idx_practicum_submissions_practicum
  ON practicum_submissions(practicum_id);
CREATE INDEX IF NOT EXISTS idx_practicum_submissions_status
  ON practicum_submissions(status);
CREATE INDEX IF NOT EXISTS idx_practicum_observations_submission
  ON practicum_observations(submission_id);
CREATE INDEX IF NOT EXISTS idx_practicum_essays_submission
  ON practicum_essays(submission_id);

-- ---------------------------------------------------------------
-- SEED DATA: 7 Modul Praktikum
-- ---------------------------------------------------------------
INSERT INTO practicum_modules (id, title, lecture_module, capaian, dasar_teori, steps)
VALUES
-- PRAKTIKUM 1: Next.js App Router: RSC vs Client
(1,
 'Next.js 16 App Router: Server vs Client Component & Hydration',
 2,
 'Mahasiswa mampu membedakan perilaku Server Component dan Client Component di Next.js App Router melalui pengujian langsung, mengamati perbedaan output streaming HTML, inspeksi ukuran JavaScript bundle di DevTools, serta menerapkan pola komposisi Interleaving.',
 'Next.js App Router menggunakan React Server Components (RSC) secara default (0 kB client JS bundle). Server Components dirender sepenuhnya di server — memungkinkan akses langsung ke database dan environment variables rahasia, namun tidak dapat menggunakan hooks (useState, useEffect) atau event handler. Client Components ditandai dengan direktif ''use client'' di baris pertama file — komponen ini dikirimkan sebagai JavaScript bundle ke browser untuk proses hydration interaktif. Pemisahan yang tepat antara RSC dan Client Component adalah kunci utama performa dan skalabilitas aplikasi Next.js modern.',
 '[
   {"step": 1, "instruksi": "Buat file app/test-rsc/page.tsx sebagai Server Component (tanpa ''use client''). Tambahkan kode: console.log(''[SERVER] Rendered at:'', new Date().toISOString()). Akses halaman di browser dan cek: apakah log muncul di browser console atau terminal server?", "contoh_output": "Log muncul di terminal server (bukan browser console)"},
   {"step": 2, "instruksi": "Buat file app/test-client/page.tsx dengan direktif ''use client'' di baris pertama. Tambahkan useState dan console.log(''[CLIENT] Mounted''). Akses di browser. Di mana log muncul sekarang?", "contoh_output": "Log muncul di browser DevTools console"},
   {"step": 3, "instruksi": "Buka browser DevTools > Network > Filter ''JS''. Bandingkan ukuran JavaScript yang diunduh saat mengakses /test-rsc vs /test-client. Catat perbandingan ukurannya.", "contoh_output": "test-rsc: ~85 KB | test-client: ~120 KB (lebih besar karena bundle React interaktif)"},
   {"step": 4, "instruksi": "Coba tambahkan useState di dalam Server Component (test-rsc/page.tsx). Jalankan npm run dev. Apa error yang muncul di terminal atau browser?", "contoh_output": "Error: useState only works in Client Components. Add the ''use client'' directive..."},
   {"step": 5, "instruksi": "Implementasikan pola Interleaving: buat ServerWrapper (RSC) yang membungkus ClientCounter (Client). Import dan render ServerWrapper di page.tsx. Verifikasi bahwa kedua komponen berjalan bersamaan.", "contoh_output": "ServerWrapper render di server, ClientCounter dengan tombol increment berjalan di browser"}
 ]'::jsonb
),

-- PRAKTIKUM 2: Server Actions & Validasi Zod
(2,
 'Server Actions & Validasi Skema Data dengan Zod',
 3,
 'Mahasiswa mampu membuat Server Action di Next.js untuk memproses mutasi data secara aman, mengimplementasikan validasi schema menggunakan Zod, menangani error validasi fieldErrors, serta mengelola siklus feedback form menggunakan React 19 form hooks.',
 'Server Actions adalah fungsi asinkron yang berjalan eksklusif di server, ditandai dengan direktif ''use server''. Fungsi ini dipanggil langsung dari Client Component seperti RPC (Remote Procedure Call), namun eksekusinya terjadi di server — membuat operasi mutasi database aman tanpa membuat API route manual. Zod adalah library TypeScript-first untuk deklarasi dan validasi schema data. Metode safeParse() mengembalikan objek {success: boolean, data?, error?} yang memungkinkan penanganan error validasi tanpa melempar exception — sangat ideal untuk validasi form yang mengharapkan input pengguna yang mungkin tidak valid.',
 '[
   {"step": 1, "instruksi": "Buat file src/actions/test-action.ts dengan direktif ''use server''. Buat fungsi createTaskAction yang menerima formData: FormData. Log isi formData ke console server. Panggil dari form HTML biasa di page.tsx.", "contoh_output": "[Server] FormData: { title: ''test'', priority: ''high'' }"},
   {"step": 2, "instruksi": "Install Zod: npm install zod. Buat schema validasi TaskSchema dengan field: title (string, min 3 karakter), priority (enum: ''low'', ''medium'', ''high''), deadline (optional date). Test dengan data valid.", "contoh_output": "{ success: true, data: { title: ''Belajar Zod'', priority: ''high'' } }"},
   {"step": 3, "instruksi": "Test schema yang sama dengan data TIDAK VALID: title '' '' (spasi saja), priority ''urgent'' (bukan enum). Catat output ZodError dan struktur fieldErrors yang dihasilkan.", "contoh_output": "{ success: false, error: { fieldErrors: { title: [''String must contain at least 3 characters''], priority: [''Invalid enum value''] } } }"},
   {"step": 4, "instruksi": "Integrasikan Zod ke dalam createTaskAction. Gunakan safeParse(), kemudian return { success: false, errors: result.error.flatten().fieldErrors } jika invalid. Tampilkan pesan error di bawah setiap field form.", "contoh_output": "Form menampilkan pesan merah di bawah field yang error tanpa reload halaman"},
   {"step": 5, "instruksi": "Gunakan useActionState untuk menangkap return value dari Server Action. Verifikasi: saat form valid, tampilkan pesan sukses. Saat invalid, tampilkan error per field. Uji kedua skenario.", "contoh_output": "State ''idle'' → ''pending'' → ''success''/''error'' berjalan dengan benar"}
 ]'::jsonb
),

-- PRAKTIKUM 3: Database Relasional Supabase
(3,
 'Database Relasional PostgreSQL & Integrasi Supabase',
 4,
 'Mahasiswa mampu merancang skema database relasional di PostgreSQL menggunakan Supabase, membuat tabel dengan foreign key constraint dan UUID v4, menjalankan query CRUD dasar, serta mengintegrasikan Supabase client di Next.js 16 menggunakan paket @supabase/ssr dan otomatisasi TypeScript typegen.',
 'PostgreSQL adalah sistem manajemen database relasional (RDBMS) yang kuat dan open-source. Supabase menyediakan PostgreSQL sebagai layanan BaaS (Backend-as-a-Service) dengan API RESTful dan client library untuk berbagai bahasa. Relasi antar tabel diimplementasikan melalui Foreign Key Constraint — kolom di tabel anak yang merujuk ke Primary Key tabel induk. UUID (Universally Unique Identifier) dipilih sebagai Primary Key karena aman, tidak prediktif, dan bisa di-generate di sisi client maupun server tanpa koordinasi dengan database.',
 '[
   {"step": 1, "instruksi": "Buka Supabase Dashboard > SQL Editor. Jalankan DDL untuk membuat tabel categories (id UUID PK, name TEXT NOT NULL) dan tasks (id UUID PK, category_id UUID FK REFERENCES categories). Periksa tabel di Table Editor.", "contoh_output": "Tabel categories dan tasks muncul di sidebar Supabase Table Editor"},
   {"step": 2, "instruksi": "Insert 3 baris ke tabel categories dan 5 baris ke tabel tasks yang merujuk ke categories tersebut. Jalankan query JOIN: SELECT t.*, c.name as category_name FROM tasks t JOIN categories c ON t.category_id = c.id. Catat hasilnya.", "contoh_output": "5 baris tasks dengan kolom category_name terisi dari tabel categories"},
   {"step": 3, "instruksi": "Coba hapus sebuah baris di tabel categories yang masih dirujuk oleh tasks. Apa error yang muncul? Kemudian ubah FK menjadi ON DELETE CASCADE dan ulangi penghapusan. Apa yang terjadi?", "contoh_output": "Tanpa CASCADE: ERROR violates foreign key constraint. Dengan CASCADE: baris categories + tasks terkait terhapus bersamaan"},
   {"step": 4, "instruksi": "Install @supabase/ssr dan @supabase/supabase-js. Buat utility src/utils/supabase/server.ts. Panggil dari Server Component untuk fetch semua tasks. Tampilkan di UI sebagai list.", "contoh_output": "Daftar tasks muncul di halaman, diambil langsung dari Supabase di server"},
   {"step": 5, "instruksi": "Jalankan npx supabase gen types typescript --project-id <id> > src/types/database.types.ts. Verifikasi tipe yang dihasilkan mencerminkan schema tabel. Gunakan tipe tersebut di query Supabase client.", "contoh_output": "File database.types.ts berisi interface Tables<''tasks''> dengan field id, category_id, dll."}
 ]'::jsonb
),

-- PRAKTIKUM 4: Autentikasi Email/Password & Next.js 16 Proxy Protection
(4,
 'Autentikasi Email/Password & Proteksi Rute Next.js 16 Proxy',
 5,
 'Mahasiswa mampu mengimplementasikan sistem autentikasi Email dan Password menggunakan Supabase Auth (signUp, signInWithPassword, signOut), mengotomatiskan penyimpanan username dan profil ke tabel public.profiles via PostgreSQL Trigger, mengamankan rute privat menggunakan Next.js 16 Proxy (src/proxy.ts), serta memvalidasi sesi secara aman di Server Components.',
 'Autentikasi memverifikasi identitas pengguna, sementara otorisasi menentukan hak akses setelah identitas terverifikasi. Supabase Auth mengisolasi kredensial akun di skema auth.users (hashed dengan salted bcrypt) dan mengelola sesi lewat JWT serta HTTP cookies agar aman dari serangan XSS. Agar sesi praktikum berjalan lancar tanpa terkendala kuota email (rate limit SMTP/OTP), Confirm Email dapat dinonaktifkan sementara untuk pengembangan sehingga mahasiswa langsung mempraktikkan daftar dan masuk memakai Email dan Password plus penyimpanan username otomatis ke tabel public.profiles lewat trigger database. Pada Next.js 16, konvensi middleware.ts resmi didepresiasi dan digantikan oleh src/proxy.ts (export async function proxy(request: NextRequest)) yang berjalan di Node.js runtime pada Network Boundary.',
 '[
   {"step": 1, "instruksi": "Buka Supabase Dashboard > Authentication > Providers > Email. Pastikan provider Email aktif dan MATIKAN toggle ''Confirm email'' (supaya akun baru langsung aktif tanpa verifikasi OTP/rate limit email). Kemudian buat tabel public.profiles (kolom id, email, username) beserta PostgreSQL Trigger on_auth_user_created di SQL Editor.", "contoh_output": "Toggle Confirm email berstatus OFF; tabel public.profiles dan trigger on_auth_user_created aktif di database"},
   {"step": 2, "instruksi": "Bangun halaman /login berisi form Register (signUp dengan email, password, dan options.data.username) serta Login (signInWithPassword) melalui Server Actions. Daftarkan 1 akun baru lalu login; cek tabel auth.users (hash bcrypt) dan public.profiles (kolom username terisi otomatis).", "contoh_output": "Registrasi dan login langsung berhasil masuk ke /dashboard; data ter-hash di auth.users dan username tersinkron ke public.profiles"},
   {"step": 3, "instruksi": "Buat helper session refresher updateSession() di src/utils/supabase/proxy.ts, lalu buat berkas Next.js 16 Proxy di src/proxy.ts (pengganti resmi middleware.ts yang didepresiasi) dengan export async function proxy(request: NextRequest) dan config.matcher untuk ''/dashboard/:path*''. Uji akses /dashboard tanpa login.", "contoh_output": "Browser otomatis di-redirect oleh src/proxy.ts ke /login tanpa peringatan depresiasi middleware di terminal"},
   {"step": 4, "instruksi": "Setelah login memakai Email & Password, buka Browser DevTools > Application > Cookies (lalu bandingkan dengan Local Storage). Verifikasi keberadaan cookie sesi Supabase SSR (@supabase/ssr) dan uji bahwa me-refresh halaman menjaga sesi tetap aktif melalui updateSession().", "contoh_output": "Cookie sb-<ref>-auth-token tersimpan di Cookies (bukan localStorage) dan sesi tetap aktif saat halaman di-refresh"},
   {"step": 5, "instruksi": "Baca sesi pengguna di Server Component (NavbarUser) menggunakan createClient() dari @supabase/ssr dan supabase.auth.getUser() (dilarang getSession()). Ambil username dari public.profiles, tampilkan sapaan pengguna di Navbar, dan uji tombol Logout (signOut()).", "contoh_output": "Navbar menampilkan username dari server hanya saat user valid via getUser(), dan kembali ke tombol Masuk setelah Logout"}
 ]'::jsonb
),

-- PRAKTIKUM 5: CRUD & Universal REST API Route Handlers
(5,
 'Integrasi CRUD & Universal REST API Route Handlers',
 6,
 'Mahasiswa mampu mengimplementasikan arsitektur ganda (Server Actions untuk web UI internal dan Universal REST API Route Handlers untuk klien eksternal), menerapkan otentikasi Bearer JWT token, menangani dynamic async params Next.js 16, serta mengelola URL as State manager.',
 'Dalam arsitektur web modern, pendekatan Dual Architecture memadukan Server Actions sebagai Backend-for-Frontend (BFF) untuk mutasi form internal, dan Universal REST API Route Handlers (/api/v1/...) untuk konsumsi klien pihak ketiga atau aplikasi mobile. Route Handlers di Next.js 16 mendukung otentikasi stateless berbasis Bearer Token JWT di header Authorization, standarisasi respons error RFC 7807, serta penanganan parameter dinamis asinkron (await params). URL Search Parameters berfungsi sebagai state manager global yang dapat dibagikan dan tidak hilang saat halaman di-refresh.',
 '[
   {"step": 1, "instruksi": "Implementasikan Create: buat Server Action createTaskAction yang menerima data task baru dan memanggil supabase.from(''tasks'').insert(). Setelah berhasil, panggil revalidatePath(''/tasks''). Uji membuat 3 task baru dan verifikasi muncul di UI.", "contoh_output": "Task baru muncul di daftar tanpa reload halaman manual (revalidatePath bekerja)"},
   {"step": 2, "instruksi": "Bangun Universal Route Handler GET di src/app/api/v1/tasks/route.ts yang membaca searchParams (limit, page), menjalankan kueri range pagination ke Supabase, dan mengembalikan format respons terstandarisasi { success: true, data: [...], pagination: {...} }.", "contoh_output": "Response HTTP 200 OK dengan JSON payload koleksi tugas dan pagination metadata"},
   {"step": 3, "instruksi": "Bangun Universal Route Handler POST di rute yang sama untuk menerima JSON body, memverifikasi header Authorization: Bearer <token> menggunakan helper apiAuth, dan mengembalikan HTTP 201 Created atau HTTP 401 Unauthorized.", "contoh_output": "HTTP 201 Created saat token valid; HTTP 401 Unauthorized saat token tidak disertakan"},
   {"step": 4, "instruksi": "Bangun Dynamic Route Handler di src/app/api/v1/tasks/[id]/route.ts dengan async params (const { id } = await params) untuk menangani method GET dan DELETE spesifik ID. Uji pemanggilan endpoint via cURL atau Thunder Client.", "contoh_output": "HTTP 200 OK saat ID ditemukan; HTTP 404 Not Found saat ID acak tidak ada di database"},
   {"step": 5, "instruksi": "Pindahkan state filter dan pencarian di halaman web ke URL menggunakan useRouter().push(''/tasks?status=done&search=...''). Di Server Component, baca searchParams untuk memfilter data. Verifikasi bahwa URL dapat dibagikan dan menghasilkan tampilan yang identik di tab baru.", "contoh_output": "URL /tasks?status=done dapat dibagikan dan menghasilkan tampilan yang identik di tab/browser berbeda"}
 ]'::jsonb
),

-- PRAKTIKUM 6: Supabase Realtime WebSocket & Presence
(6,
 'Supabase Real-time: Kolaborasi WebSocket & Presence',
 11,
 'Mahasiswa mampu mengimplementasikan sinkronisasi data real-time menggunakan Supabase Realtime (WebSocket), mengonfigurasi listener ''postgres_changes'' untuk event INSERT/UPDATE/DELETE, mendeteksi pengguna online dengan Presence API, serta mengelola lifecycle koneksi channel tanpa memory leak.',
 'Supabase Realtime memanfaatkan protokol WebSocket untuk menyediakan koneksi persisten dua arah antara browser dan server database. Fitur ''postgres_changes'' mendengarkan Write-Ahead Log (WAL) PostgreSQL melalui replication slot dan mem-broadcast setiap perubahan baris data ke channel yang tersubscribe seketika tanpa perlu polling HTTP. Presence API memungkinkan pelacakan state pengguna yang sedang aktif secara terdistribusi. Pengelolaan lifecycle channel (subscribe dan removeChannel pada fungsi cleanup useEffect) sangat krusial untuk mencegah kebocoran memori (memory leak) di sisi browser klien.',
 '[
   {"step": 1, "instruksi": "Buka Supabase Dashboard > Database > Publications. Aktifkan replikasi real-time pada tabel tasks. Verifikasi tabel tasks terdaftar di publikasi supabase_realtime.", "contoh_output": "Tabel tasks berstatus Realtime Enabled di dashboard Supabase"},
   {"step": 2, "instruksi": "Buat hook useRealtimeTasks di client: buat channel supabase.channel(''tasks-live'') dan pasang listener on(''postgres_changes'', { event: ''*'', schema: ''public'', table: ''tasks'' }, (payload) => ...). Tampilkan status koneksi channel di console.", "contoh_output": "Log browser: Channel status: SUBSCRIBED, siap mendengarkan event database"},
   {"step": 3, "instruksi": "Buka Supabase Table Editor di tab browser lain, lakukan INSERT data baru secara manual ke tabel tasks. Amati jendela browser aplikasi. Apakah data baru langsung tertangkap di console tanpa refresh?", "contoh_output": "Log browser: Postgres change received: { eventType: ''INSERT'', new: { title: ''Tugas Realtime'' } }"},
   {"step": 4, "instruksi": "Implementasikan sinkronisasi state lokal: saat event INSERT diterima, masukkan payload baru ke state array tugas. Buka dua jendela browser berdampingan (Tab A dan Tab B). Tambahkan tugas melalui form di Tab A. Amati apakah Tab B menampilkan tugas baru tersebut dalam waktu < 1 detik.", "contoh_output": "Tugas baru muncul otomatis di Tab B seketika (< 1s) setelah form disubmit di Tab A tanpa reload halaman"},
   {"step": 5, "instruksi": "Implementasikan Presence tracking: panggil channel.track({ user: user.email, online_at: new Date().toISOString() }) dan dengarkan event ''sync''. Tampilkan badge ''X Pengguna Sedang Online'' di header aplikasi. Uji dengan membuka dan menutup tab kedua.", "contoh_output": "Badge menampilkan ''2 Online'', otomatis berkurang menjadi ''1 Online'' saat tab kedua ditutup"}
 ]'::jsonb
),

-- PRAKTIKUM 7: Row Level Security
(7,
 'Keamanan Database: Row Level Security (RLS) PostgreSQL',
 12,
 'Mahasiswa mampu mengaktifkan dan mengonfigurasi Row Level Security di PostgreSQL Supabase, menulis RLS Policies untuk operasi SELECT, INSERT, UPDATE, dan DELETE berdasarkan identitas pengguna yang terautentikasi (auth.uid()), serta memverifikasi keamanan isolasi data antar pengguna multi-tenant.',
 'Row Level Security (RLS) adalah fitur keamanan PostgreSQL yang memungkinkan kontrol akses pada level baris individual dalam sebuah tabel. Ketika RLS diaktifkan pada sebuah tabel (ALTER TABLE tasks ENABLE ROW LEVEL SECURITY), seluruh akses ke tabel tersebut diblokir secara default — bahkan untuk anon key. Policy kemudian dibuat untuk mendefinisikan kondisi akses: CREATE POLICY "users_own_tasks" ON tasks FOR SELECT USING (auth.uid() = user_id). Fungsi auth.uid() mengembalikan UUID pengguna yang sedang terautentikasi dari JWT token, memungkinkan Supabase memfilter baris secara otomatis di level database.',
 '[
   {"step": 1, "instruksi": "Aktifkan RLS pada tabel tasks: ALTER TABLE tasks ENABLE ROW LEVEL SECURITY. Kemudian coba akses tabel dari aplikasi tanpa menambahkan policy. Apa yang terjadi? Catat response Supabase client.", "contoh_output": "Query mengembalikan [] (array kosong) — RLS memblokir semua akses karena belum ada policy"},
   {"step": 2, "instruksi": "Buat SELECT Policy: CREATE POLICY \"select_own\" ON tasks FOR SELECT USING (auth.uid() = user_id). Login sebagai User A, buat 2 task. Login sebagai User B, buat 1 task. Verifikasi masing-masing hanya bisa melihat task miliknya.", "contoh_output": "User A melihat 2 task miliknya, User B melihat 1 task miliknya — data terisolasi sempurna"},
   {"step": 3, "instruksi": "Buat INSERT Policy: WITH CHECK (auth.uid() = user_id). Coba insert task sebagai User A dengan user_id milik User B secara manual. Apa response yang diterima?", "contoh_output": "Error: new row violates row-level security policy — tidak bisa menyamar sebagai user lain"},
   {"step": 4, "instruksi": "Buat UPDATE dan DELETE Policy dengan kondisi yang sama. Coba update/delete task User B saat login sebagai User A melalui Supabase client di browser console. Catat hasilnya.", "contoh_output": "0 rows affected — RLS diam-diam memblokir operasi tanpa error (security by obscurity)"},
   {"step": 5, "instruksi": "Buat policy Admin Override: USING (auth.jwt() ->> ''role'' = ''admin'' OR auth.uid() = user_id). Set role ''admin'' ke salah satu user via Supabase Dashboard > Auth > Users > Custom Claims. Verifikasi admin bisa melihat semua task.", "contoh_output": "User admin melihat semua task dari semua pengguna, sementara user biasa tetap hanya melihat miliknya"}
 ]'::jsonb
)
ON CONFLICT (id) DO UPDATE
  SET title = EXCLUDED.title,
      lecture_module = EXCLUDED.lecture_module,
      capaian = EXCLUDED.capaian,
      dasar_teori = EXCLUDED.dasar_teori,
      steps = EXCLUDED.steps;

-- ---------------------------------------------------------------
-- STORAGE BUCKET: practicum-reports
-- ---------------------------------------------------------------
-- Otomatis buat bucket privat 'practicum-reports' jika belum ada
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'practicum-reports',
  'practicum-reports',
  false, -- private bucket (akses aman via signed URL)
  10485760, -- 10 MB per file PDF
  ARRAY['application/pdf']
)
ON CONFLICT (id) DO NOTHING;

-- Kebijakan Akses (RLS) Storage Bucket:
-- 1. Izinkan insert/upload dokumen PDF laporan
CREATE POLICY "Allow uploads to practicum-reports"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id = 'practicum-reports');

-- 2. Izinkan update/overwrite dokumen saat dosen menyetujui laporan
CREATE POLICY "Allow updates to practicum-reports"
ON storage.objects FOR UPDATE
TO public
USING (bucket_id = 'practicum-reports');

-- 3. Izinkan pembacaan file untuk download & preview PDF
CREATE POLICY "Allow reads from practicum-reports"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'practicum-reports');

