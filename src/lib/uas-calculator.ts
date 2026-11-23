/**
 * Rumus Resmi Perhitungan Nilai Akhir UAS (Milestone 2 - Final Boss Live Demo):
 * - Arsitektur & Kompleksitas Serverless (3+ Tabel, Server Actions, TypeScript): 25%
 * - Keamanan Database & RLS RBAC (Defense-in-Depth, Zod Validation): 20%
 * - Fitur Interaktif, Realtime & Media (DND Kanban, Realtime Broadcast, Cloudinary): 20%
 * - Kualitas Estetika UI/UX & Responsive Design (Glassmorphism, Tokens, Dark/Light): 15%
 * - Deployment Vercel Produksi & Git Tag (v1.0.0-production, zero error): 20%
 */
export function calculateUasFinalScore(scores: {
  architecture: number;
  security_rls: number;
  features_realtime: number;
  ui_ux: number;
  deployment: number;
}): number {
  const a = Math.max(0, Math.min(100, Number(scores.architecture) || 0));
  const s = Math.max(0, Math.min(100, Number(scores.security_rls) || 0));
  const f = Math.max(0, Math.min(100, Number(scores.features_realtime) || 0));
  const u = Math.max(0, Math.min(100, Number(scores.ui_ux) || 0));
  const d = Math.max(0, Math.min(100, Number(scores.deployment) || 0));

  const total = (a * 0.25) + (s * 0.20) + (f * 0.20) + (u * 0.15) + (d * 0.20);
  return Math.round(total * 100) / 100;
}
