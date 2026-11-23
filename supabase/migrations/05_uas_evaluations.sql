-- ====================================================================
-- MIGRATION: 05_uas_evaluations.sql
-- TABEL EVALUASI PRESENTASI PROYEK FINAL UAS (MILESTONE 2: LIVE DEMO)
-- Platform Pembelajaran: "The Serverless Odyssey"
-- ====================================================================

CREATE TABLE IF NOT EXISTS public.project_uas_evaluations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_nim TEXT NOT NULL UNIQUE REFERENCES public.students(nim) ON DELETE CASCADE,
    project_title TEXT DEFAULT '',
    github_url TEXT DEFAULT '',
    demo_url TEXT DEFAULT '',
    
    -- 5 Kriteria Penilaian Berbobot Resmi RPS UAS (Milestone 2 - Final Boss Live Demo):
    score_architecture NUMERIC(5,2) DEFAULT 0 CHECK (score_architecture >= 0 AND score_architecture <= 100),       -- 1. Arsitektur & Kompleksitas Serverless (25%)
    score_security_rls NUMERIC(5,2) DEFAULT 0 CHECK (score_security_rls >= 0 AND score_security_rls <= 100),       -- 2. Keamanan Database & RLS RBAC (20%)
    score_features_realtime NUMERIC(5,2) DEFAULT 0 CHECK (score_features_realtime >= 0 AND score_features_realtime <= 100), -- 3. Fitur Interaktif, Realtime & Media (20%)
    score_ui_ux NUMERIC(5,2) DEFAULT 0 CHECK (score_ui_ux >= 0 AND score_ui_ux <= 100),                           -- 4. Kualitas Estetika UI/UX & Responsive (15%)
    score_deployment NUMERIC(5,2) DEFAULT 0 CHECK (score_deployment >= 0 AND score_deployment <= 100),             -- 5. Deployment Vercel & Git Tag Production (20%)
    
    -- Nilai Akhir Tertimbang (0 - 100)
    final_score NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (final_score >= 0 AND final_score <= 100),
    
    -- Feedback & Catatan Evaluasi Penguji / Dosen
    feedback_notes TEXT DEFAULT '',
    
    -- Status Penilaian
    status TEXT NOT NULL DEFAULT 'graded' CHECK (status IN ('draft', 'graded', 'revision_required')),
    
    -- Metadata Dosen & Timestamp
    evaluated_by TEXT, -- NIDN Dosen
    evaluated_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indeks untuk pencarian cepat
CREATE INDEX IF NOT EXISTS idx_uas_eval_student_nim ON public.project_uas_evaluations(student_nim);
CREATE INDEX IF NOT EXISTS idx_uas_eval_final_score ON public.project_uas_evaluations(final_score);

-- Aktifkan Row Level Security (RLS)
ALTER TABLE public.project_uas_evaluations ENABLE ROW LEVEL SECURITY;

-- Kebijakan Akses RLS
DROP POLICY IF EXISTS "Allow read project_uas_evaluations for all" ON public.project_uas_evaluations;
CREATE POLICY "Allow read project_uas_evaluations for all"
ON public.project_uas_evaluations
FOR SELECT
USING (true);

DROP POLICY IF EXISTS "Allow all for authenticated/service role" ON public.project_uas_evaluations;
CREATE POLICY "Allow all for authenticated/service role"
ON public.project_uas_evaluations
FOR ALL
USING (true)
WITH CHECK (true);
