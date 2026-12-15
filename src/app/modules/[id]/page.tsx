"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MODULES, ModuleData, PromptOutcome } from "@/data/curriculum";
import { ThemeToggle } from "@/components/theme-toggle";
import { CopyButton } from "@/components/copy-button";
import { InteractiveTerm } from "@/components/interactive-term";
import { ServerClientAnimator } from "@/components/visualizers/server-client-animator";
import { ClientHydrationAnimator } from "@/components/visualizers/client-hydration-animator";
import { InterleavingCompositionAnimator } from "@/components/visualizers/interleaving-composition-animator";
import { SpecialFilesHierarchyAnimator } from "@/components/visualizers/special-files-hierarchy-animator";
import { DynamicRoutingAnimator } from "@/components/visualizers/dynamic-routing-animator";
import { CatchAllRoutingAnimator } from "@/components/visualizers/catch-all-routing-animator";
import { RouteGroupsAnimator } from "@/components/visualizers/route-groups-animator";
import { NavigationStrategiesAnimator } from "@/components/visualizers/navigation-strategies-animator";
import { RadixPrimitivesAnimator } from "@/components/visualizers/radix-primitives-animator";
import { SemanticTokensAnimator } from "@/components/visualizers/semantic-tokens-animator";
import { CvaMergeAnimator } from "@/components/visualizers/cva-merge-animator";
import { ShadcnArchitectureAnimator } from "@/components/visualizers/shadcn-architecture-animator";
import { ContainerWidgetAnimator } from "@/components/visualizers/container-widget-animator";
import { ResponsiveTokensAnimator } from "@/components/visualizers/responsive-tokens-animator";
import { ServerActionsRpcAnimator } from "@/components/visualizers/server-actions-rpc-animator";
import { ActionPlacementAnimator } from "@/components/visualizers/action-placement-animator";
import { RevalidationCacheAnimator } from "@/components/visualizers/revalidation-cache-animator";
import { ZodSafeParseAnimator } from "@/components/visualizers/zod-safe-parse-animator";
import { ZodCoercionAnimator } from "@/components/visualizers/zod-coercion-animator";
import { ZodErrorFormatterAnimator } from "@/components/visualizers/zod-error-formatter-animator";
import { UseActionStateAnimator } from "@/components/visualizers/use-action-state-animator";
import { UseFormStatusAnimator } from "@/components/visualizers/use-form-status-animator";
import { UseOptimisticAnimator } from "@/components/visualizers/use-optimistic-animator";
import { ActionStateContractAnimator } from "@/components/visualizers/action-state-contract-animator";
import { ShadcnFormFeedbackAnimator } from "@/components/visualizers/shadcn-form-feedback-animator";
import { FaasComputeAnimator } from "@/components/visualizers/faas-compute-animator";
import { BaasArchitectureAnimator } from "@/components/visualizers/baas-architecture-animator";
import { FourPillarsAnimator } from "@/components/visualizers/four-pillars-animator";
import { GitThreeTreesAnimator } from "@/components/visualizers/git-three-trees-animator";
import { GitIdentityAnimator } from "@/components/visualizers/git-identity-animator";
import { GitBranchLifecycleAnimator } from "@/components/visualizers/git-branch-lifecycle-animator";
import { GitignoreProtectionAnimator } from "@/components/visualizers/gitignore-protection-animator";
import { GitSecretsLeakAnimator } from "@/components/visualizers/git-secrets-leak-animator";
import { CretContextRoleAnimator } from "@/components/visualizers/cret-context-role-animator";
import { CretConstraintsAnimator } from "@/components/visualizers/cret-constraints-animator";
import { CretOutputReviewAnimator } from "@/components/visualizers/cret-output-review-animator";
import { UuidVsSerialAnimator } from "@/components/visualizers/uuid-vs-serial-animator";
import { OneToManyRelAnimator } from "@/components/visualizers/one-to-many-rel-animator";
import { ManyToManyRelAnimator } from "@/components/visualizers/many-to-many-rel-animator";
import { SqlConstraintsAnimator } from "@/components/visualizers/sql-constraints-animator";
import { BtreeIndexAnimator } from "@/components/visualizers/btree-index-animator";
import { PostgresTriggersAnimator } from "@/components/visualizers/postgres-triggers-animator";
import { SupabaseSsrArchAnimator } from "@/components/visualizers/supabase-ssr-arch-animator";
import { AsyncCookiesAnimator } from "@/components/visualizers/async-cookies-animator";
import { ClientVsServerSupabaseAnimator } from "@/components/visualizers/client-vs-server-supabase-animator";
import { ThreeTierSchemaAnimator } from "@/components/visualizers/three-tier-schema-animator";
import { SupabaseTypegenAnimator } from "@/components/visualizers/supabase-typegen-animator";
import { JwtLifecycleAnimator } from "@/components/visualizers/jwt-lifecycle-animator";
import { OauthFlowAnimator } from "@/components/visualizers/oauth-flow-animator";
import { MagicLinkAnimator } from "@/components/visualizers/magic-link-animator";
import { MiddlewareInterceptionAnimator } from "@/components/visualizers/middleware-interception-animator";
import { SessionRefresherAnimator } from "@/components/visualizers/session-refresher-animator";
import { RouteProtectionMatrixAnimator } from "@/components/visualizers/route-protection-matrix-animator";
import { ServerSessionReaderAnimator } from "@/components/visualizers/server-session-reader-animator";
import { AuthActionsFlowAnimator } from "@/components/visualizers/auth-actions-flow-animator";
import { AuthCallbackRouteAnimator } from "@/components/visualizers/auth-callback-route-animator";
import { AuthUsersVsProfilesAnimator } from "@/components/visualizers/auth-users-vs-profiles-animator";
import { AutoProfileTriggerAnimator } from "@/components/visualizers/auto-profile-trigger-animator";
import { GithubOauthSetupSimulator } from "@/components/visualizers/github-oauth-setup-simulator";
import { SupabaseAuthConfigSimulator } from "@/components/visualizers/supabase-auth-config-simulator";
import { SupabaseSqlEditorSimulator } from "@/components/visualizers/supabase-sql-editor-simulator";
import { SupabaseApiKeysSimulator } from "@/components/visualizers/supabase-api-keys-simulator";
import { MagicLinkInboxSimulator } from "@/components/visualizers/magic-link-inbox-simulator";
import { NimAuthArchitectureSimulator } from "@/components/visualizers/nim-auth-architecture-simulator";
import { CloudinaryDashboardSimulator } from "@/components/visualizers/cloudinary-dashboard-simulator";
import { DualArchAnimator } from "@/components/visualizers/dual-arch-animator";
import { SharedZodSchemaAnimator } from "@/components/visualizers/shared-zod-schema-animator";
import { RestResponseContractAnimator } from "@/components/visualizers/rest-response-contract-animator";
import { BearerAuthFlowAnimator } from "@/components/visualizers/bearer-auth-flow-animator";
import { CorsPreflightAnimator } from "@/components/visualizers/cors-preflight-animator";
import { RlsVsServiceRoleAnimator } from "@/components/visualizers/rls-vs-service-role-animator";
import { MultiRoleRbacAnimator } from "@/components/visualizers/multi-role-rbac-animator";
import { CollectionRouteAnimator } from "@/components/visualizers/collection-route-animator";
import { ItemRouteAnimator } from "@/components/visualizers/item-route-animator";
import { UrlStateSyncAnimator } from "@/components/visualizers/url-state-sync-animator";
import { PaginationRangeAnimator } from "@/components/visualizers/pagination-range-animator";
import { MotionPrimitivesAnimator } from "@/components/visualizers/motion-primitives-animator";
import { SpringVsLinearAnimator } from "@/components/visualizers/spring-vs-linear-animator";
import { RscAnimationBoundaryAnimator } from "@/components/visualizers/rsc-animation-boundary-animator";
import { VariantsOrchestratorAnimator } from "@/components/visualizers/variants-orchestrator-animator";
import { StaggerChildrenAnimator } from "@/components/visualizers/stagger-children-animator";
import { DynamicVariantsAnimator } from "@/components/visualizers/dynamic-variants-animator";
import { AnimatePresenceAnimator } from "@/components/visualizers/animate-presence-animator";
import { FlipLayoutAnimator } from "@/components/visualizers/flip-layout-animator";
import { LayoutIdAnimator } from "@/components/visualizers/layout-id-animator";
import { GestureMicroInteractionsAnimator } from "@/components/visualizers/gesture-micro-interactions-animator";
import { GpuCompositingAnimator } from "@/components/visualizers/gpu-compositing-animator";
import { ReducedMotionAnimator } from "@/components/visualizers/reduced-motion-animator";
import { DndContextLifecycleAnimator } from "@/components/visualizers/dnd-context-lifecycle-animator";
import { DndSensorsAnimator } from "@/components/visualizers/dnd-sensors-animator";
import { DragOverlayPortalAnimator } from "@/components/visualizers/drag-overlay-portal-animator";
import { CssTranslateVsTransformAnimator } from "@/components/visualizers/css-translate-vs-transform-animator";
import { SortableArrayMoveAnimator } from "@/components/visualizers/sortable-array-move-animator";
import { MultiContainerKanbanAnimator } from "@/components/visualizers/multi-container-kanban-animator";
import { UseOptimisticKanbanAnimator } from "@/components/visualizers/use-optimistic-kanban-animator";
import { SpeculativeCacheHarmonyAnimator } from "@/components/visualizers/speculative-cache-harmony-animator";
import { DndRollbackRecoveryAnimator } from "@/components/visualizers/dnd-rollback-recovery-animator";
import { IntegerVsLexorankAnimator } from "@/components/visualizers/integer-vs-lexorank-animator";
import { BatchRpcReorderAnimator } from "@/components/visualizers/batch-rpc-reorder-animator";
import { DndServerActionSyncAnimator } from "@/components/visualizers/dnd-server-action-sync-animator";
import { BlobVsCdnAnimator } from "@/components/visualizers/blob-vs-cdn-animator";
import { MultiTierCdnAnimator } from "@/components/visualizers/multi-tier-cdn-animator";
import { AutoFormatQualityAnimator } from "@/components/visualizers/auto-format-quality-animator";
import { DirectUploadPipelineAnimator } from "@/components/visualizers/direct-upload-pipeline-animator";
import { SignedVsUnsignedPresetAnimator } from "@/components/visualizers/signed-vs-unsigned-preset-animator";
import { PublicIdSchemaAnimator } from "@/components/visualizers/public-id-schema-animator";
import { SmartCropFaceAnimator } from "@/components/visualizers/smart-crop-face-animator";
import { GenerativeAiTransformAnimator } from "@/components/visualizers/generative-ai-transform-animator";
import { CldImageSrcsetAnimator } from "@/components/visualizers/cld-image-srcset-animator";
import { SignedUrlAccessAnimator } from "@/components/visualizers/signed-url-access-animator";
import { MediaCleanupCascadeAnimator } from "@/components/visualizers/media-cleanup-cascade-animator";
import { CloudinaryWebhookAuditAnimator } from "@/components/visualizers/cloudinary-webhook-audit-animator";
import { PollingVsWebsocketAnimator } from "@/components/visualizers/polling-vs-websocket-animator";
import { WalCdcPipelineAnimator } from "@/components/visualizers/wal-cdc-pipeline-animator";
import { PublicationToggleAnimator } from "@/components/visualizers/publication-toggle-animator";
import { PostgresChangesEventAnimator } from "@/components/visualizers/postgres-changes-event-animator";
import { ServerFilterStreamAnimator } from "@/components/visualizers/server-filter-stream-animator";
import { RlsRealtimeFilterAnimator } from "@/components/visualizers/rls-realtime-filter-animator";
import { PresenceCrdtSyncAnimator } from "@/components/visualizers/presence-crdt-sync-animator";
import { EphemeralBroadcastAnimator } from "@/components/visualizers/ephemeral-broadcast-animator";
import { CdcVsBroadcastMatrixAnimator } from "@/components/visualizers/cdc-vs-broadcast-matrix-animator";
import { ChannelCleanupLeakAnimator } from "@/components/visualizers/channel-cleanup-leak-animator";
import { OptimisticVsRealtimeSyncAnimator } from "@/components/visualizers/optimistic-vs-realtime-sync-animator";
import { HeartbeatReconnectAnimator } from "@/components/visualizers/heartbeat-reconnect-animator";
import { SupabaseRealtimeStudioSimulator } from "@/components/visualizers/supabase-realtime-studio-simulator";
import { RlsTableDefenseAnimator } from "@/components/visualizers/rls-table-defense-animator";
import { PublishableKeyRiskAnimator } from "@/components/visualizers/publishable-key-risk-animator";
import { KernelWhereInjectionAnimator } from "@/components/visualizers/kernel-where-injection-animator";
import { UsingVsWithCheckAnimator } from "@/components/visualizers/using-vs-with-check-animator";
import { RlsReadInsertAnimator } from "@/components/visualizers/rls-read-insert-animator";
import { RlsUpdateDeleteAnimator } from "@/components/visualizers/rls-update-delete-animator";
import { PragmaticRbacFlowAnimator } from "@/components/visualizers/pragmatic-rbac-flow-animator";
import { SubqueryExistsPolicyAnimator } from "@/components/visualizers/subquery-exists-policy-animator";
import { InfiniteRecursionAnimator } from "@/components/visualizers/infinite-recursion-animator";
import { RlsPerformanceIndexAnimator } from "@/components/visualizers/rls-performance-index-animator";
import { DefenseInDepthAnimator } from "@/components/visualizers/defense-in-depth-animator";
import { RlsAuditImpersonationAnimator } from "@/components/visualizers/rls-audit-impersonation-animator";
import { VercelCicdPipelineAnimator } from "@/components/visualizers/vercel-cicd-pipeline-animator";
import { PreviewVsProductionAnimator } from "@/components/visualizers/preview-vs-production-animator";
import { VercelEnvScopesAnimator } from "@/components/visualizers/vercel-env-scopes-animator";
import { StaticVsDynamicRenderAnimator } from "@/components/visualizers/static-vs-dynamic-render-animator";
import { NextjsRevalidationSwrAnimator } from "@/components/visualizers/nextjs-revalidation-swr-animator";
import { ColdStartRegionAnimator } from "@/components/visualizers/cold-start-region-animator";
import { ErrorBoundaryBlastAnimator } from "@/components/visualizers/error-boundary-blast-animator";
import { ErrorHierarchyTreeAnimator } from "@/components/visualizers/error-hierarchy-tree-animator";
import { ExpectedVsUncaughtErrorAnimator } from "@/components/visualizers/expected-vs-uncaught-error-animator";
import { PredeployGateAnimator } from "@/components/visualizers/predeploy-gate-animator";
import { VercelLogsInspectorAnimator } from "@/components/visualizers/vercel-logs-inspector-animator";
import { ReversePromptDebuggerAnimator } from "@/components/visualizers/reverse-prompt-debugger-animator";
import { Module13PillarDiagrams } from "@/components/visualizers/module13-pillar-diagrams";
import { VercelDashboardSimulator, type VercelSimTab } from "@/components/visualizers/vercel-dashboard-simulator";
import { ServerlessTimeoutAnimator } from "@/components/visualizers/serverless-timeout-animator";
import { CronExpressionHobbyAnimator } from "@/components/visualizers/cron-expression-hobby-animator";
import { VercelJsonCronMergeAnimator } from "@/components/visualizers/vercel-json-cron-merge-animator";
import { CronSecretBearerAnimator } from "@/components/visualizers/cron-secret-bearer-animator";
import { SecretKeyRlsBypassAnimator } from "@/components/visualizers/secret-key-rls-bypass-animator";
import { CronDynamicExecutionAnimator } from "@/components/visualizers/cron-dynamic-execution-animator";
import { PushWebhookVsPollingAnimator } from "@/components/visualizers/push-webhook-vs-polling-animator";
import { RawBodyHmacIntegrityAnimator } from "@/components/visualizers/raw-body-hmac-integrity-animator";
import { TimingSafeReplayDefenseAnimator } from "@/components/visualizers/timing-safe-replay-defense-animator";
import { AtLeastOnceRetryAnimator } from "@/components/visualizers/at-least-once-retry-animator";
import { IdempotencyUniqueLockAnimator } from "@/components/visualizers/idempotency-unique-lock-animator";
import { WebhookPlaygroundTesterAnimator } from "@/components/visualizers/webhook-playground-tester-animator";
import { ModuleQuizPanel } from "@/components/quiz/module-quiz-panel";
import { VsCodeSnippet } from "@/components/vscode-snippet";
import { VsCodePrompt } from "@/components/vscode-prompt";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, ChevronDown, BookOpen, Terminal, Target,
  ExternalLink, Sparkles, AlertTriangle, CheckCircle2, ShieldCheck,
  Rocket, Layers, Award, Clock, Zap, Map, MapPin, GitBranch, GitMerge, GitPullRequest, Trash2,
  Info, Lightbulb, ShieldAlert, Code, Brain, GraduationCap, FileCode, Radio, Eye, EyeOff
} from "lucide-react";

// Mapping Konfigurasi Visualizer Interaktif untuk Seluruh 14 Subpoin Konsep Pertemuan 2
const MODULE_2_VISUALIZERS: Record<string, { key: string; title: string; subtitle: string; component: React.ReactNode }> = {
  // Pilar 1: Paradigma Komputasi Next.js 16 (Server vs Client)
  "0-0": {
    key: "server-client",
    title: "Simulasi Arsitektur: RSC vs Client Components",
    subtitle: "Buka visualisasi alur cloud server, database query, secrets isolation & 0 kB JS bundle",
    component: <ServerClientAnimator />,
  },
  "0-1": {
    key: "client-hydration",
    title: "Simulasi Siklus Rehidrasi: Client Component ('use client')",
    subtitle: "Lihat transisi HTML statis ➔ Unduh JS Bundle ➔ Binding Event Listener ➔ Full Interaktif",
    component: <ClientHydrationAnimator />,
  },
  "0-2": {
    key: "interleaving",
    title: "Simulasi Pola Komposisi: Interleaving Pattern & Children Props",
    subtitle: "Bandingkan Anti-Pattern (Direct Import) vs Best Practice (Children Props)",
    component: <InterleavingCompositionAnimator />,
  },

  // Pilar 2: Anatomi Sistem Routing Next.js 16 App Router
  "1-0": {
    key: "special-files",
    title: "Simulasi Hierarki Berkas Khusus: layout, loading, error & not-found",
    subtitle: "Uji respons Next.js saat navigasi normal, loading Suspense, runtime error crash, dan 404",
    component: <SpecialFilesHierarchyAnimator />,
  },
  "1-1": {
    key: "dynamic-routing",
    title: "Simulasi Routing: Dynamic Routes [id] & Async Params",
    subtitle: "Uji coba perubahan parameter URL, resolusi Promise await params, dan respon notFound()",
    component: <DynamicRoutingAnimator />,
  },
  "1-2": {
    key: "catch-all",
    title: "Simulasi Segmen Catch-all [...slug] & [[...slug]]",
    subtitle: "Eksplorasi parsing URL segmen bersarang tak terbatas menjadi array parameter string",
    component: <CatchAllRoutingAnimator />,
  },
  "1-3": {
    key: "route-groups",
    title: "Simulasi Route Groups '(folder)' & Private Folders '_folder'",
    subtitle: "Pahami perbedaan organisasi struktur folder internal vs URL publik browser",
    component: <RouteGroupsAnimator />,
  },
  "1-4": {
    key: "nav-strategies",
    title: "Simulasi 3 Strategi Navigasi & Pengiriman Params/Query: <Link> vs useRouter() vs redirect()",
    subtitle: "Uji transmisi parameter dinamis, query strings URLSearchParams, dan panduan matriks use case",
    component: <NavigationStrategiesAnimator />,
  },

  // Pilar 3: Revolusi Shadcn UI
  "2-0": {
    key: "radix-primitives",
    title: "Simulasi Headless Accessibility: Radix UI Primitives",
    subtitle: "Uji navigasi keyboard, focus trap, dan atribut WAI-ARIA standar industri",
    component: <RadixPrimitivesAnimator />,
  },
  "2-1": {
    key: "semantic-tokens",
    title: "Simulasi Semantic CSS Variables & Tailwind Tokens",
    subtitle: "Lihat adaptabilitas warna HSL pada Dark Mode & Light Mode tanpa duplikasi CSS",
    component: <SemanticTokensAnimator />,
  },
  "2-2": {
    key: "cva-merge",
    title: "Simulasi CVA & Utilitas cn() (tailwind-merge + clsx)",
    subtitle: "Uji resolusi otomatis konflik class CSS Tailwind dan seleksi varian type-safe",
    component: <CvaMergeAnimator />,
  },
  "2-3": {
    key: "shadcn-arch",
    title: "Simulasi Arsitektur: Shadcn Open Scaffolding vs NPM Blackbox",
    subtitle: "Bandingkan kepemilikan kode langsung di src/components/ui/ vs node_modules tertutup",
    component: <ShadcnArchitectureAnimator />,
  },

  // Pilar 4: Clean Component Scaffolding
  "3-0": {
    key: "container-widget",
    title: "Simulasi Pemisahan: Server Container (RSC) vs Client Widget",
    subtitle: "Alur fetch data 1x di server ➔ filtering instan di memori browser pengguna",
    component: <ContainerWidgetAnimator />,
  },
  "3-1": {
    key: "responsive-tokens",
    title: "Simulasi Desain Responsif & Semantic Token Hierarchy",
    subtitle: "Uji kartu Shadcn pada ukuran Mobile (320px), Tablet (500px), dan Desktop dengan token semantic",
    component: <ResponsiveTokensAnimator />,
  },
};

// Mapping Konfigurasi Visualizer Interaktif untuk Seluruh 11 Subpoin Konsep Pertemuan 3
const MODULE_3_VISUALIZERS: Record<string, { key: string; title: string; subtitle: string; component: React.ReactNode }> = {
  // Pilar 1: Arsitektur RPC Serverless & Server Actions
  "0-0": {
    key: "server-actions-rpc",
    title: "Simulasi Alur RPC Server Actions ('use server')",
    subtitle: "Lihat dispatch POST terenkripsi tanpa endpoint /api/* manual",
    component: <ServerActionsRpcAnimator />,
  },
  "0-1": {
    key: "action-placement",
    title: "Simulasi Pola Penempatan Server Actions",
    subtitle: "Perbedaan berkas terpisah (src/actions/*) vs inline di Server Component",
    component: <ActionPlacementAnimator />,
  },
  "0-2": {
    key: "revalidation-cache",
    title: "Simulasi Revalidasi Cache Server (revalidatePath)",
    subtitle: "Uji purge cache data server seketika untuk pembaruan UI instan",
    component: <RevalidationCacheAnimator />,
  },

  // Pilar 2: Validasi Skema & Pertahanan Input Ketat dengan Zod
  "1-0": {
    key: "zod-safeparse",
    title: "Simulator Zod safeParse() & Pertahanan Input",
    subtitle: "Uji validasi skema tanpa melempar unhandled crash exception",
    component: <ZodSafeParseAnimator />,
  },
  "1-1": {
    key: "zod-coercion",
    title: "Simulator Zod Type Coercion (z.coerce) & Refinement",
    subtitle: "Konversi string FormData mentah ke typed JavaScript object",
    component: <ZodCoercionAnimator />,
  },
  "1-2": {
    key: "zod-error-format",
    title: "Simulator Pemformatan ZodError (error.flatten)",
    subtitle: "Transformasi Zod issues ke dictionary fieldErrors ramah UI",
    component: <ZodErrorFormatterAnimator />,
  },

  // Pilar 3: Ekosistem Hook Form React 19
  "2-0": {
    key: "use-action-state",
    title: "Simulator Siklus React 19 useActionState Hook",
    subtitle: "Transisi state [state, formAction, isPending] native React 19",
    component: <UseActionStateAnimator />,
  },
  "2-1": {
    key: "use-form-status",
    title: "Simulator useFormStatus (Tombol Daun Sadar Status)",
    subtitle: "Deteksi pending state form induk tanpa prop drilling",
    component: <UseFormStatusAnimator />,
  },
  "2-2": {
    key: "use-optimistic",
    title: "Simulator UI Optimistik: useOptimistic Hook (React 19)",
    subtitle: "Bandingkan respons instan 0ms vs menunggu server 1500ms",
    component: <UseOptimisticAnimator />,
  },

  // Pilar 4: Arsitektur Produksi & Shadcn Form
  "3-0": {
    key: "action-state-contract",
    title: "Simulator Standar Kontrak Tipe ActionState<T>",
    subtitle: "Konsistensi kontrak respons enterprise untuk seluruh Server Actions",
    component: <ActionStateContractAnimator />,
  },
  "3-1": {
    key: "shadcn-form-feedback",
    title: "Simulator Integrasi Form Shadcn UI & Error Feedback",
    subtitle: "Uji interaksi Input, Label, inline error alerts, dan status loading",
    component: <ShadcnFormFeedbackAnimator />,
  },
};

// Mapping Konfigurasi Visualizer Interaktif untuk Seluruh 11 Subpoin Konsep Pertemuan 1
const MODULE_1_VISUALIZERS: Record<string, { key: string; title: string; subtitle: string; component: React.ReactNode }> = {
  // Pilar 1: Paradigma Komputasi Cloud Serverless
  "0-0": {
    key: "faas-compute",
    title: "Simulasi Siklus Eksekusi FaaS vs VPS Monolith",
    subtitle: "Uji coba scale-to-zero, lonjakan request, dan perbandingan biaya $0 saat idle",
    component: <FaasComputeAnimator />,
  },
  "0-1": {
    key: "baas-architecture",
    title: "Simulasi Ekosistem BaaS: 4 Layanan Backend Siap Pakai",
    subtitle: "Uji request SDK PostgreSQL RLS, Supabase Auth, WebSocket Realtime, dan Storage CDN",
    component: <BaasArchitectureAnimator />,
  },
  "0-2": {
    key: "four-pillars",
    title: "Simulasi Alur Transaksi Data Melintasi 4 Pilar Komputasi",
    subtitle: "Lihat alur sinergi Next.js 16 ➔ Vercel Edge ➔ Supabase DB ➔ Cloudinary Media",
    component: <FourPillarsAnimator />,
  },

  // Pilar 2: Sistem Kontrol Versi Terdistribusi & Siklus Kerja Git
  "1-0": {
    key: "git-three-trees",
    title: "Simulasi 3 Wilayah Kerja Git & Transmisi ke Remote GitHub",
    subtitle: "Alur pergerakan file: Working Tree ➔ git add (Staging) ➔ git commit ➔ git push",
    component: <GitThreeTreesAnimator />,
  },
  "1-1": {
    key: "git-identity",
    title: "Simulasi Multi-Akun: Resolusi Identitas Author (Global vs Local)",
    subtitle: "Pahami cara memisahkan akun kampus dan pribadi menggunakan git config lokal",
    component: <GitIdentityAnimator />,
  },
  "1-2": {
    key: "git-branch-lifecycle",
    title: "Simulasi Siklus 4 Langkah Git: Branching, Commit, Merge & Cleanup",
    subtitle: "Visualisasi graf percabangan feature branch terisolasi hingga kembali ke main",
    component: <GitBranchLifecycleAnimator />,
  },

  // Pilar 3: Keamanan Repositori & Higienitas Kredensial Rahasia
  "2-0": {
    key: "gitignore-protection",
    title: "Simulasi Mekanisme Proteksi .gitignore Terhadap File .env.local",
    subtitle: "Bandingkan status keamanan git status dengan .gitignore aktif vs tanpa proteksi",
    component: <GitignoreProtectionAnimator />,
  },
  "2-1": {
    key: "git-secrets-leak",
    title: "Simulasi Kebocoran Secrets & Bahaya Git History Permanence",
    subtitle: "Pahami kecepatan bot scraper GitHub dan mengapa hapus commit biasa tidak cukup",
    component: <GitSecretsLeakAnimator />,
  },

  // Pilar 4: Metodologi Rekayasa AI Berkonteks Tinggi (Framework C-R-E-T)
  "3-0": {
    key: "cret-context-role",
    title: "Simulasi Pengaruh C (Context) & R (Role) Terhadap Kualitas Output AI",
    subtitle: "Bandingkan hasil prompt asal-asalan vs prompt dengan persona pakar & arsitektur jelas",
    component: <CretContextRoleAnimator />,
  },
  "3-1": {
    key: "cret-constraints",
    title: "Simulasi Penguncian Batasan Teknis (Explicit Constraints) Menangkal Kode Usang",
    subtitle: "Uji pengaruh batasan Next.js 16, React 19, dan zero-any terhadap respons AI",
    component: <CretConstraintsAnimator />,
  },
  "3-2": {
    key: "cret-output-review",
    title: "Simulasi Target Output Modular & Checklist Review Mandiri Kode AI",
    subtitle: "Inspeksi struktur berkas modular dan verifikasi checklist sebelum commit",
    component: <CretOutputReviewAnimator />,
  },
};

// Mapping Konfigurasi Visualizer Interaktif untuk Seluruh 11 Subpoin Konsep Pertemuan 4
const MODULE_4_VISUALIZERS: Record<string, { key: string; title: string; subtitle: string; component: React.ReactNode }> = {
  // Pilar 1: Arsitektur Relasional Database PostgreSQL Modern
  "0-0": {
    key: "uuid-vs-serial",
    title: "Simulasi Identitas Entitas: UUID v4 vs Auto-Increment Serial",
    subtitle: "Uji coba keamanan enumerasi ID, konkurensi skala terdistribusi, dan dampak storage",
    component: <UuidVsSerialAnimator />,
  },
  "0-1": {
    key: "one-to-many-rel",
    title: "Simulasi Relasi 1:N & Integritas Kernel (INSERT, UPDATE, DELETE)",
    subtitle: "Uji penolakan FK hantu saat INSERT/UPDATE, serta pembersihan CASCADE vs RESTRICT saat DELETE",
    component: <OneToManyRelAnimator />,
  },
  "0-2": {
    key: "many-to-many-rel",
    title: "Simulasi Relasi M:N & Junction Table (task_tags)",
    subtitle: "Lihat dekonstruksi relasi banyak-ke-banyak dengan Composite Primary Key",
    component: <ManyToManyRelAnimator />,
  },

  // Pilar 2: Integritas Data, Indeksasi, & Otomasi Triggers di PostgreSQL
  "1-0": {
    key: "sql-constraints",
    title: "Simulasi Integritas Skema: NOT NULL, UNIQUE, & CHECK Constraint",
    subtitle: "Uji pertahanan validasi lapis database terhadap serangan data anomali & bypass API",
    component: <SqlConstraintsAnimator />,
  },
  "1-1": {
    key: "btree-index",
    title: "Simulasi Performa Indeksasi: B-Tree Index Scan vs Sequential Scan",
    subtitle: "Bandingkan kecepatan pencarian O(log N) 0.8ms vs full table scan O(N) 240ms pada 100.000 row",
    component: <BtreeIndexAnimator />,
  },
  "1-2": {
    key: "postgres-triggers",
    title: "Simulasi Otomasi PostgreSQL Triggers: updated_at Timestamp",
    subtitle: "Lihat eksekusi otomatis BEFORE UPDATE trigger function tanpa intervensi manual server",
    component: <PostgresTriggersAnimator />,
  },

  // Pilar 3: Arsitektur Klien Supabase SSR & Keamanan Kredensial
  "2-0": {
    key: "supabase-ssr-arch",
    title: "Simulasi Arsitektur Adapter: @supabase/ssr vs Legacy auth-helpers",
    subtitle: "Pahami pemisahan CookieAdapter dan mengapa auth-helpers resmi didepresiasi",
    component: <SupabaseSsrArchAnimator />,
  },
  "2-1": {
    key: "async-cookies",
    title: "Simulasi Next.js 16 Async Cookies & Siklus get/set Cookie",
    subtitle: "Uji coba breaking change await cookies(), getAll() di RSC dan setAll() di Server Actions/Proxy",
    component: <AsyncCookiesAnimator />,
  },
  "2-2": {
    key: "client-vs-server-supabase",
    title: "Simulasi Supabase Client: Browser Singleton vs Server Per-Request",
    subtitle: "Bandingkan client browser untuk Realtime vs client server aman bebas kebocoran sesi antar-user",
    component: <ClientVsServerSupabaseAnimator />,
  },

  // Pilar 4: Blueprint Skema Proyek Akhir & Supabase Typegen
  "3-0": {
    key: "three-tier-schema",
    title: "Simulasi Blueprint Skema 3 Tingkat: profiles ➔ projects ➔ tasks",
    subtitle: "Inspeksi keterkaitan ERD enterprise, foreign keys, cascade rules, dan isolasi multi-tenant",
    component: <ThreeTierSchemaAnimator />,
  },
  "3-1": {
    key: "supabase-typegen",
    title: "Simulasi Supabase CLI Typegen: Otomasi Type-Safe Database ke TS",
    subtitle: "Saksikan migrasi skema SQL langsung di-generate menjadi file database.types.ts yang akurat",
    component: <SupabaseTypegenAnimator />,
  },
};

// Mapping Konfigurasi Visualizer Interaktif untuk Seluruh 11 Subpoin Konsep Pertemuan 5
const MODULE_5_VISUALIZERS: Record<string, { key: string; title: string; subtitle: string; component: React.ReactNode }> = {
  // Pilar 1: Arsitektur Autentikasi Serverless & Supabase Auth Engine
  "0-0": {
    key: "jwt-lifecycle",
    title: "Simulasi Siklus Hidup Stateless JWT: Header, Payload & Rotasi Kriptografis",
    subtitle: "Uji coba integritas tanda tangan HMAC-SHA256, deteksi manipulasi payload, dan silent token rotation",
    component: <JwtLifecycleAnimator />,
  },
  "0-1": {
    key: "oauth-flow",
    title: "Simulasi 6 Langkah Alur Pertukaran Token GitHub OAuth 2.0",
    subtitle: "Lihat pergerakan kode otorisasi sementara, pertukaran backend-to-backend, dan penanaman kuki sesi",
    component: <OauthFlowAnimator />,
  },
  "0-2": {
    key: "magic-link",
    title: "Simulasi Otentikasi Passwordless: Magic Link & One-Time Token (OTP)",
    subtitle: "Bandingkan kerentanan kata sandi tradisional vs token kriptografis berumur 15 menit",
    component: <MagicLinkAnimator />,
  },

  // Pilar 2: Proteksi Rute di Next.js 16 (Proxy Session Refresher)
  "1-0": {
    key: "middleware-interception",
    title: "Simulasi Next.js 16 Proxy: Network Boundary Interception & Matcher Filtering",
    subtitle: "Uji matcher regex untuk rute privat vs bypass aset statis demi performa zero-latency",
    component: <MiddlewareInterceptionAnimator />,
  },
  "1-1": {
    key: "session-refresher",
    title: "Simulasi Keamanan Sesi di Proxy: Mengapa getSession() Dilarang Keras",
    subtitle: "Bandingkan auth.getUser() server-validated vs getSession() client-only yang buta status akun",
    component: <SessionRefresherAnimator />,
  },
  "1-2": {
    key: "route-protection-matrix",
    title: "Simulator Matriks Hak Akses Rute: Tamu vs User Terotentikasi",
    subtitle: "Uji coba respon 200 OK vs 307 Redirect pada rute publik, rute auth, dan dashboard privat",
    component: <RouteProtectionMatrixAnimator />,
  },

  // Pilar 3: Session Management di Server Components & Server Actions
  "2-0": {
    key: "server-session-reader",
    title: "Simulasi Pembacaan Sesi di Server Component: Zero Bundle & Secrets Isolation",
    subtitle: "Alur autentikasi aman di RSC dengan async cookies tanpa mengirim SDK token ke browser",
    component: <ServerSessionReaderAnimator />,
  },
  "2-1": {
    key: "auth-actions-flow",
    title: "Simulator Alur Auth Server Actions ('use server'): Login, Signup & Logout",
    subtitle: "Uji siklus validasi Zod, panggilan API Supabase, mutasi cookie Set-Cookie, dan error handling",
    component: <AuthActionsFlowAnimator />,
  },
  "2-2": {
    key: "auth-callback-route",
    title: "Simulasi Route Handler OAuth Callback: Pertukaran Kode ke Sesi Kuki",
    subtitle: "Inspeksi parameter URL callback, eksekusi exchangeCodeForSession, dan proteksi fallback error",
    component: <AuthCallbackRouteAnimator />,
  },

  // Pilar 4: Sinkronisasi Profil Pengguna (User Profiles & DB Triggers)
  "3-0": {
    key: "auth-users-vs-profiles",
    title: "Simulasi Arsitektur Skema: auth.users (Sistem) vs public.profiles (Aplikasi)",
    subtitle: "Pahami pemisahan skema PostgreSQL terisolasi dan relasi FK dengan ON DELETE CASCADE",
    component: <AuthUsersVsProfilesAnimator />,
  },
  "3-1": {
    key: "auto-profile-trigger",
    title: "Simulasi Trigger PostgreSQL: Otomasi Pembuatan Profil Pengguna",
    subtitle: "Saksikan eksekusi otomatis fungsi handle_new_user() saat event AFTER INSERT auth.users",
    component: <AutoProfileTriggerAnimator />,
  },
};

// Mapping Konfigurasi Visualizer Interaktif untuk Seluruh 10 Subpoin Konsep Pertemuan 6
const MODULE_6_VISUALIZERS: Record<string, { key: string; title: string; subtitle: string; component: React.ReactNode }> = {
  // Pilar 1: Arsitektur Komputasi Ganda (BFF vs REST)
  "0-0": {
    key: "dual-arch",
    title: "Simulasi Arsitektur Ganda: Server Actions (Web) vs Route Handlers (Mobile)",
    subtitle: "Bandingkan transmisi payload Flight RPC untuk internal web vs standard JSON REST untuk Flutter",
    component: <DualArchAnimator />,
  },
  "0-1": {
    key: "shared-zod-schema",
    title: "Simulasi Skema Validasi Terbagi (Shared Schema) Web & REST API",
    subtitle: "Uji coba validasi Zod tunggal yang memproteksi form web sekaligus payload JSON endpoint",
    component: <SharedZodSchemaAnimator />,
  },
  "0-2": {
    key: "rest-response-contract",
    title: "Simulator Standarisasi Respons RESTful & Semantika HTTP Status Code",
    subtitle: "Inspeksi struktur respons RFC 7807 dan semantika status 200, 201, 400, 401, 404, 422, 500",
    component: <RestResponseContractAnimator />,
  },

  // Pilar 2: Standar Keamanan Optimal Serverless REST API (Bearer JWT, CORS & RLS)
  "1-0": {
    key: "bearer-auth-flow",
    title: "Simulasi Otentikasi Stateless Bearer Token: Mobile Client ➔ Route Handler",
    subtitle: "Uji alur validasi header Authorization Bearer token dan penolakan 401 Unauthorized",
    component: <BearerAuthFlowAnimator />,
  },
  "1-1": {
    key: "cors-preflight",
    title: "Simulasi Mekanisme CORS Preflight: Mengapa Browser Mengirim HTTP OPTIONS?",
    subtitle: "Lihat pertukaran preflight handshake dan header Access-Control-Allow-* lintas origin",
    component: <CorsPreflightAnimator />,
  },
  "1-2": {
    key: "rls-vs-service-role",
    title: "Simulasi Kebocoran Data: RLS Enforcement vs Bahaya Service Role Key di REST API",
    subtitle: "Bandingkan proteksi isolasi data User Client vs kebocoran fatal akibat bypass Service Role Key",
    component: <RlsVsServiceRoleAnimator />,
  },
  "1-3": {
    key: "multi-role-rbac",
    title: "Simulasi Otorisasi Multi-Role: Evaluasi Hak Akses CRUD (Admin vs Member)",
    subtitle: "Uji coba evaluasi hak akses mutasi Server Action dan PostgreSQL RLS antara Admin dan Member",
    component: <MultiRoleRbacAnimator />,
  },

  // Pilar 3: Endpoint REST API CRUD Lengkap & Penanganan Async Params Next.js 16
  "2-0": {
    key: "collection-route",
    title: "Simulasi Route Handler Koleksi: GET (Filter/Pagination) & POST (Mutasi)",
    subtitle: "Uji pemanggilan endpoint koleksi dengan query string dan validasi payload pembuatan data",
    component: <CollectionRouteAnimator />,
  },
  "2-1": {
    key: "item-route",
    title: "Simulasi Operasi Item Spesifik: GET by ID, PUT & DELETE (Async Params Next.js 16)",
    subtitle: "Pelajari penanganan asinkron context.params dan proteksi token pada operasi item spesifik",
    component: <ItemRouteAnimator />,
  },

  // Pilar 4: URL as State & Server-Side Filtering & Pagination
  "3-0": {
    key: "url-state-sync",
    title: "Simulasi URL as State: Debounced Input ➔ URL Synchronization ➔ Server Refetch",
    subtitle: "Saksikan sinkronisasi kata kunci pencarian ke URL dan pengambilan data otomatis di server",
    component: <UrlStateSyncAnimator />,
  },
  "3-1": {
    key: "pagination-range",
    title: "Simulasi Rumus Matematika Pagination: Supabase Range Query vs Offset/Limit",
    subtitle: "Pahami perhitungan indeks from/to matematika PostgreSQL untuk pemuatan data per halaman",
    component: <PaginationRangeAnimator />,
  },
};

// Mapping Konfigurasi Visualizer Interaktif untuk Seluruh 12 Subpoin Konsep Pertemuan 7
const MODULE_7_VISUALIZERS: Record<string, { key: string; title: string; subtitle: string; component: React.ReactNode }> = {
  // Pilar 1: Paradigma Animasi Modern: Fisika Pegas vs Durasi Linier & Batasan RSC Next.js 16
  "0-0": {
    key: "motion-primitives",
    title: "Simulasi Anatomi Deklaratif: initial ➔ animate ➔ transition",
    subtitle: "Eksperimen kontrol interaktif properti dasar motion.div dan amati perubahan transisi secara visual",
    component: <MotionPrimitivesAnimator />,
  },
  "0-1": {
    key: "spring-vs-linear",
    title: "Simulasi Interupsi Fisika: Spring Physics (Elastis) vs CSS Tween (Linier Kaku)",
    subtitle: "Uji coba menginterupsi animasi di tengah jalan dan rasakan kelenturan momentum pegas alami",
    component: <SpringVsLinearAnimator />,
  },
  "0-2": {
    key: "rsc-animation-boundary",
    title: "Simulasi Arsitektur Server Components: Pushing 'use client' to the Leaves",
    subtitle: "Bandingkan bahaya 'use client' di root page vs pola isolasi daun terluar (0 kB RSC bundle)",
    component: <RscAnimationBoundaryAnimator />,
  },

  // Pilar 2: Orkestrasi Visual Tingkat Lanjut: Variants, Stagger Children & Dynamic Injections
  "1-0": {
    key: "variants-orchestrator",
    title: "Simulasi Orkestrasi Variants: Propagasi State Otomatis Parent-to-Child",
    subtitle: "Saksikan bagaimana perubahan state pada kontainer induk mengalir otomatis ke seluruh elemen anak",
    component: <VariantsOrchestratorAnimator />,
  },
  "1-1": {
    key: "stagger-children",
    title: "Simulasi Stagger Cascade: Efek Air Terjun Bertingkat pada Elemen Grid",
    subtitle: "Atur interval jeda stagger dan arah kemunculan untuk mencegah cognitive sensory overload pengguna",
    component: <StaggerChildrenAnimator />,
  },
  "1-2": {
    key: "dynamic-variants",
    title: "Simulasi Dynamic Variants: Injeksi Prop custom={index} Berbasis Rumus",
    subtitle: "Eksplorasi kalkulasi matematika per elemen (pola gelombang, rotasi bergantian, dan jeda dinamis)",
    component: <DynamicVariantsAnimator />,
  },

  // Pilar 3: Siklus Hidup Unmounting (AnimatePresence) & Transisi Layout (FLIP & layoutId)
  "2-0": {
    key: "animate-presence",
    title: "Simulasi Siklus Hidup Unmount: AnimatePresence & Mode popLayout / wait / sync",
    subtitle: "Amati bagaimana React dicegah mencabut DOM instan sebelum animasi exit selesai diputar",
    component: <AnimatePresenceAnimator />,
  },
  "2-1": {
    key: "flip-layout",
    title: "Simulasi Algoritma FLIP: First ➔ Last ➔ Invert ➔ Play pada Transisi Layout",
    subtitle: "Pelajari dekonstruksi 4 fase FLIP saat elemen reorder atau filter tanpa memicu reflow berat",
    component: <FlipLayoutAnimator />,
  },
  "2-2": {
    key: "layout-id",
    title: "Simulasi Shared Element Transitions: Sliding Pill & Card-to-Modal dengan layoutId",
    subtitle: "Saksikan ilusi optik transformatif elemen yang meluncur mulus antar kontainer DOM terpisah",
    component: <LayoutIdAnimator />,
  },

  // Pilar 4: Mikro-Interaksi Gestur Taktil & Rekayasa Performa GPU 60 FPS
  "3-0": {
    key: "gesture-micro-interactions",
    title: "Simulasi Gestur Taktil: whileHover, whileTap & Haptic Feedback Visual",
    subtitle: "Uji respons mikro-interaksi gestur elastis yang hidup tanpa memicu re-render state React",
    component: <GestureMicroInteractionsAnimator />,
  },
  "3-1": {
    key: "gpu-compositing",
    title: "Simulasi Kompositor GPU: 60 FPS Transform/Opacity vs 18 FPS CPU Layout Reflow",
    subtitle: "Bandingkan konsumsi CPU dan frame rate antara animasi komposit GPU vs animasi geometri layout",
    component: <GpuCompositingAnimator />,
  },
  "3-2": {
    key: "reduced-motion",
    title: "Simulasi Aksesibilitas WCAG: useReducedMotion untuk Kebutuhan Vestibular",
    subtitle: "Simulasikan mode hemat gerak sistem operasi dan amati substitusi animasi menjadi fade lembut",
    component: <ReducedMotionAnimator />,
  },
};

// Mapping Konfigurasi Visualizer Interaktif untuk Seluruh 12 Subpoin Konsep Pertemuan 9
const MODULE_9_VISUALIZERS: Record<string, { key: string; title: string; subtitle: string; component: React.ReactNode }> = {
  // Pilar 1: Arsitektur Inti @dnd-kit, Sensor Primitives, & Algoritma Collision Detection
  "0-0": {
    key: "dnd-context-lifecycle",
    title: "Simulasi DndContext Lifecycle: Collision Detection (closestCorners vs rectIntersection)",
    subtitle: "Eksperimen perbandingan algoritma tabrakan dan amati 4 siklus event (onDragStart, onDragOver, onDragEnd, onDragCancel)",
    component: <DndContextLifecycleAnimator />,
  },
  "0-1": {
    key: "dnd-sensors",
    title: "Simulasi Rekayasa Sensor: activationConstraint (Pointer, Touch, & Keyboard WAI-ARIA)",
    subtitle: "Uji coba toleransi geser (distance: 8px vs delay: 250ms), sentuhan seluler, dan navigasi aksesibel via tombol Spasi & Panah",
    component: <DndSensorsAnimator />,
  },
  "0-2": {
    key: "drag-overlay-portal",
    title: "Simulasi DragOverlay & Portal: Pencegahan Z-Index Clipping & DOM Layout Shift",
    subtitle: "Bandingkan bahaya rendering kartu di dalam kontainer ber-overflow:hidden vs rendering melayang di React Portal (document.body)",
    component: <DragOverlayPortalAnimator />,
  },

  // Pilar 2: Primitif Sortable, Transform Matrix, & Arsitektur Multi-Column Kanban
  "1-0": {
    key: "css-translate-vs-transform",
    title: "Simulasi Geometri CSS: CSS.Translate.toString vs CSS.Transform.toString",
    subtitle: "Bandingkan distorsi visual skala/blur font akibat Transform Matrix vs translasi koordinat murni tanpa distorsi",
    component: <CssTranslateVsTransformAnimator />,
  },
  "1-1": {
    key: "sortable-array-move",
    title: "Simulasi SortableContext & arrayMove: Transisi Urutan Imutabel O(N)",
    subtitle: "Pelajari algoritma penggeseran indeks arrayMove(items, oldIndex, newIndex) secara visual step-by-step",
    component: <SortableArrayMoveAnimator />,
  },
  "1-2": {
    key: "multi-container-kanban",
    title: "Simulasi Orkestrasi Multi-Kolom Kanban: onDragOver (Hopping) vs onDragEnd (Commit)",
    subtitle: "Saksikan bagaimana perpindahan sementara kartu antar-kolom di-handle di onDragOver sebelum finalisasi posisi di onDragEnd",
    component: <MultiContainerKanbanAnimator />,
  },

  // Pilar 3: Optimistic UI Updates & Manajemen State Reaktif React 19
  "2-0": {
    key: "use-optimistic-kanban",
    title: "Simulasi React 19 useOptimistic: Latensi 0ms Spekulatif pada Kolom Kanban",
    subtitle: "Eksperimen pemindahan kartu instan tanpa jeda jaringan (0ms) sambil menunggu respons server asinkron",
    component: <UseOptimisticKanbanAnimator />,
  },
  "2-1": {
    key: "speculative-cache-harmony",
    title: "Simulasi Harmonisasi Cache: Mencegah Visual Glitch / Flickering Pascamutasi",
    subtitle: "Amati bagaimana transisi state yang keliru memicu efek jentikan (flicker) vs transisi mulus berbasis startTransition",
    component: <SpeculativeCacheHarmonyAnimator />,
  },
  "2-2": {
    key: "dnd-rollback-recovery",
    title: "Simulasi Rollback Otomatis: Pemulihan State Kartu saat Mutasi Jaringan Gagal",
    subtitle: "Simulasikan skenario error 500 / Network Timeout dan amati kartu kembali memantul ke kolom asal secara anggun",
    component: <DndRollbackRecoveryAnimator />,
  },

  // Pilar 4: Persistensi Urutan Database PostgreSQL & Integrasi Supabase RPC
  "3-0": {
    key: "integer-vs-lexorank",
    title: "Simulasi Skema Urutan: Integer Sequence O(N) vs Fractional Indexing (Lexorank O(1))",
    subtitle: "Bandingkan pergeseran baris database integer batch vs kalkulasi titik tengah (midpoint) leksikografis",
    component: <IntegerVsLexorankAnimator />,
  },
  "3-1": {
    key: "batch-rpc-reorder",
    title: "Simulasi PostgreSQL RPC: Atomic Batch Reorder via jsonb_to_recordset",
    subtitle: "Bandingkan bahaya N+1 Client Update Loop vs 1 Transaksi Atomik Terisolasi auth.uid()",
    component: <BatchRpcReorderAnimator />,
  },
  "3-2": {
    key: "dnd-server-action-sync",
    title: "Simulasi Pipeline Server Action: Zod SafeParse ➔ Async Cookies Supabase RPC ➔ revalidatePath",
    subtitle: "Lacak perjalanan payload [{ id, status, position }] dari peramban, validasi skema, eksekusi RPC, hingga revalidasi cache",
    component: <DndServerActionSyncAnimator />,
  },
};

const MODULE_10_VISUALIZERS: Record<string, { key: string; title: string; subtitle: string; component: React.ReactNode }> = {
  // Pilar 1: Arsitektur Media Serverless & CDN Edge Delivery
  "0-0": {
    key: "blob-vs-cdn",
    title: "Simulasi Arsitektur: Database BLOB vs Dedicated Media CDN",
    subtitle: "Analisis dampak performa OOM, pembengkakan database PostgreSQL, dan latensi FaaS serverless",
    component: <BlobVsCdnAnimator />,
  },
  "0-1": {
    key: "multi-tier-cdn",
    title: "Simulasi Multi-Tier Global Edge Caching & Origin Shield",
    subtitle: "Bandingkan alur Cache MISS (transformasi pertama di Origin) vs Cache HIT (distribusi Edge 18ms)",
    component: <MultiTierCdnAnimator />,
  },
  "0-2": {
    key: "auto-format-quality",
    title: "Simulasi AI Optimization: f_auto (Format AVIF/WebP) & q_auto (Kualitas)",
    subtitle: "Uji coba kompresi cerdas tanpa degradasi mata manusia (SSIM) dan reduksi bobot hingga 85%",
    component: <AutoFormatQualityAnimator />,
  },

  // Pilar 2: Pipeline Unggah Aset: Client-Side Direct Upload vs Signed Server Actions
  "1-0": {
    key: "direct-upload-pipeline",
    title: "Simulasi Direct Client Upload vs Serverless Function Proxy",
    subtitle: "Uji batasan payload 4.5MB Vercel Serverless dan efisiensi zero-compute <CldUploadWidget>",
    component: <DirectUploadPipelineAnimator />,
  },
  "1-1": {
    key: "signed-vs-unsigned-preset",
    title: "Simulasi Keamanan: Unsigned vs HMAC SHA-1 Signed Upload Preset",
    subtitle: "Bandingkan kemudahan unsigned preset publik dengan proteksi kriptografis signed preset di Server Action",
    component: <SignedVsUnsignedPresetAnimator />,
  },
  "1-2": {
    key: "public-id-schema",
    title: "Arsitektur Schema Supabase: Menyimpan public_id vs Hardcoded URL",
    subtitle: "Analisis fleksibilitas pemeliharaan jangka panjang dan portabilitas aset di tabel PostgreSQL",
    component: <PublicIdSchemaAnimator />,
  },

  // Pilar 3: Transformasi Gambar Dinamis Berbasis AI & Smart Cropping
  "2-0": {
    key: "smart-crop-face",
    title: "Simulasi AI Smart Cropping & Gravity Detection (g_face vs g_center)",
    subtitle: "Cegah tragedi kepala terpotong (headless avatar) pada foto profil dan thumbnail dinamis",
    component: <SmartCropFaceAnimator />,
  },
  "2-1": {
    key: "generative-ai-transform",
    title: "Cloudinary Generative AI Playground: Generative Fill & Background Removal",
    subtitle: "Eksplorasi kemampuan Generative AI langsung melalui parameter URL tanpa software pengolah grafis eksternal",
    component: <GenerativeAiTransformAnimator />,
  },
  "2-2": {
    key: "cld-image-srcset",
    title: "Simulasi Responsive <CldImage>: Otomasi srcset & Blur-Up Placeholder",
    subtitle: "Mencegah Cumulative Layout Shift (CLS = 0.00) dan memuat resolusi yang tepat sesuai viewport perangkat",
    component: <CldImageSrcsetAnimator />,
  },

  // Pilar 4: Keamanan Aset Media, Manajemen Siklus Hidup, & Webhook Notification
  "3-0": {
    key: "signed-url-access",
    title: "Access Control: Public Assets vs Authenticated Expiring Signed URLs",
    subtitle: "Lindungi dokumen rahasia, bukti transfer, dan slip nilai dengan URL bertanda tangan berbatas waktu",
    component: <SignedUrlAccessAnimator />,
  },
  "3-1": {
    key: "media-cleanup-cascade",
    title: "Siklus Hidup Aset: Pencegahan File Zombie (Orphan Assets) saat Hapus Data",
    subtitle: "Menghapus baris data di PostgreSQL wajib diiringi pembersihan aset fisik di Cloudinary CDN",
    component: <MediaCleanupCascadeAnimator />,
  },
  "3-2": {
    key: "cloudinary-webhook-audit",
    title: "Simulasi Webhook Asinkron & Audit Penggunaan Kuota Kredit",
    subtitle: "Menerima notifikasi transformasi asinkron dan memvalidasi keaslian signature webhook HMAC",
    component: <CloudinaryWebhookAuditAnimator />,
  },
};

const MODULE_11_VISUALIZERS: Record<string, { key: string; title: string; subtitle: string; component: React.ReactNode }> = {
  // Pilar 1: Arsitektur Komunikasi Real-Time & Change Data Capture (CDC)
  "0-0": {
    key: "polling-vs-websocket",
    title: "Simulasi Arsitektur: Short Polling vs WebSocket Full-Duplex",
    subtitle: "Analisis komparasi latensi pembaruan, frekuensi request, dan penghematan header HTTP overhead",
    component: <PollingVsWebsocketAnimator />,
  },
  "0-1": {
    key: "wal-cdc-pipeline",
    title: "Anatomi Pipeline CDC: PostgreSQL WAL ke Phoenix Channels",
    subtitle: "Lacak perjalanan mutasi data dari Write-Ahead Log, logical decoding, hingga ditransmisikan via WebSocket",
    component: <WalCdcPipelineAnimator />,
  },
  "0-2": {
    key: "publication-toggle",
    title: "Aktivasi Publikasi: ALTER PUBLICATION supabase_realtime",
    subtitle: "Penyebab utama kegagalan real-time pemula: mengapa tabel wajib didaftarkan ke publikasi replikasi",
    component: <PublicationToggleAnimator />,
  },

  // Pilar 2: Mendengarkan Mutasi Data (Postgres Changes Subscriptions)
  "1-0": {
    key: "postgres-changes-event",
    title: "Granularitas Event postgres_changes: INSERT, UPDATE, DELETE",
    subtitle: "Inspeksi anatomi payload JSON { eventType, new, old } dan strategi pemutakhiran state lokal React",
    component: <PostgresChangesEventAnimator />,
  },
  "1-1": {
    key: "server-filter-stream",
    title: "Server-Side Filtering: filter: 'column=eq.value'",
    subtitle: "Mencegah pemborosan bandwidth klien dengan menyaring event langsung di server Supabase Realtime",
    component: <ServerFilterStreamAnimator />,
  },
  "1-2": {
    key: "rls-realtime-filter",
    title: "Pertahanan Keamanan: Row Level Security (RLS) pada Realtime WebSocket",
    subtitle: "Supabase mengevaluasi kebijakan RLS PostgreSQL sebelum mem-broadcast event ke token JWT klien",
    component: <RlsRealtimeFilterAnimator />,
  },

  // Pilar 3: Komunikasi Ephemeral: Presence & Broadcast (Zero-DB Load)
  "2-0": {
    key: "presence-crdt-sync",
    title: "Supabase Presence: Pelacakan Pengguna Online Berbasis CRDT",
    subtitle: "Sinkronisasi status kehadiran multi-klien tanpa menulis satu byte pun ke disk database PostgreSQL",
    component: <PresenceCrdtSyncAnimator />,
  },
  "2-1": {
    key: "ephemeral-broadcast",
    title: "Ephemeral Broadcast: Siaran Kilat Tanpa Beban Disk PostgreSQL",
    subtitle: "Komunikasi pesan instan (typing indicator, mouse cursor) yang diteruskan langsung via RAM server",
    component: <EphemeralBroadcastAnimator />,
  },
  "2-2": {
    key: "cdc-vs-broadcast-matrix",
    title: "Matriks Keputusan: Postgres Changes vs Broadcast vs Presence",
    subtitle: "Panduan arsitektur menentukan kapan harus persistensi ke database vs kapan cukup in-memory PubSub",
    component: <CdcVsBroadcastMatrixAnimator />,
  },

  // Pilar 4: Ketahanan, Siklus Hidup & Harmonisasi State di Next.js 16
  "3-0": {
    key: "channel-cleanup-leak",
    title: "Siklus Hidup React: channel.unsubscribe() & Pencegahan Memory Leak",
    subtitle: "Dampak fatal lupa membersihkan subscription saat komponen unmount atau saat re-render",
    component: <ChannelCleanupLeakAnimator />,
  },
  "3-1": {
    key: "optimistic-vs-realtime-sync",
    title: "Harmonisasi Optimistic UI & Real-Time Sync: Anti Double-Render",
    subtitle: "Mencegah kemunculan item ganda ketika antarmuka lokal melakukan optimistic update lalu disusul WebSocket",
    component: <OptimisticVsRealtimeSyncAnimator />,
  },
  "3-2": {
    key: "heartbeat-reconnect",
    title: "Ketahanan Jaringan: Heartbeat Ping/Pong & Reconnection Catch-Up",
    subtitle: "Mekanisme deteksi koneksi mati melalui frame heartbeat dan pemulihan data yang terlewat (catch-up query)",
    component: <HeartbeatReconnectAnimator />,
  },
};

const MODULE_12_VISUALIZERS: Record<string, { key: string; title: string; subtitle: string; component: React.ReactNode }> = {
  // Pilar 1: Fondasi Row Level Security (RLS) & Ancaman Publishable Key Expose
  "0-0": {
    key: "rls-table-defense",
    title: "Anatomi RLS: Table-Level Permissions vs Row-Level Isolation",
    subtitle: "Melihat perbedaan eksekusi query SELECT * FROM tasks sebelum dan sesudah ALTER TABLE ENABLE RLS",
    component: <RlsTableDefenseAnimator />,
  },
  "0-1": {
    key: "publishable-key-risk",
    title: "Ancaman Serverless: Mengapa Publishable Key Publik BUKAN Rahasia Keamanan",
    subtitle: "Simulasi serangan eksploitasi peretas yang menembak PostgREST API langsung dari DevTools memakai sb_publishable_...",
    component: <PublishableKeyRiskAnimator />,
  },
  "0-2": {
    key: "kernel-where-injection",
    title: "Mekanisme Kernel: Injeksi Predikat WHERE Otomatis oleh Query Planner",
    subtitle: "Bagaimana C-engine PostgreSQL memodifikasi pohon sintaks (AST) query secara transparan",
    component: <KernelWhereInjectionAnimator />,
  },

  // Pilar 2: Sintaksis & Granularitas Kebijakan RLS (SELECT, INSERT, UPDATE, DELETE)
  "1-0": {
    key: "using-vs-with-check",
    title: "Klausa USING vs WITH CHECK: Membedakan Data Eksisting vs Data Masuk",
    subtitle: "USING mengevaluasi baris di disk sebelum dibaca/dimutasi; WITH CHECK mengevaluasi payload baru",
    component: <UsingVsWithCheckAnimator />,
  },
  "1-1": {
    key: "rls-read-insert",
    title: "Isolasi Baca & Tulis: SELECT USING & INSERT WITH CHECK",
    subtitle: "Mencegah kebocoran data saat membaca dan memblokir upaya spoofing identitas saat membuat baris baru",
    component: <RlsReadInsertAnimator />,
  },
  "1-2": {
    key: "rls-update-delete",
    title: "Proteksi UPDATE & DELETE: Mencegah Pembajakan Baris & ID Enumeration",
    subtitle: "Respon hening (0 Rows Affected) PostgreSQL saat peretas memanipulasi parameter ID pengguna lain",
    component: <RlsUpdateDeleteAnimator />,
  },

  // Pilar 3: Pragmatic Role-Based Access Control (RBAC): Admin vs Member
  "2-0": {
    key: "pragmatic-rbac-flow",
    title: "Pragmatic RBAC: Kolom Tunggal role & Unified Single-Door Login",
    subtitle: "Arsitektur anti-overengineering: satu pintu login /login dengan wewenang dari public.profiles",
    component: <PragmaticRbacFlowAnimator />,
  },
  "2-1": {
    key: "subquery-exists-policy",
    title: "Evaluasi Subquery Policy: Operasi EXISTS Lintas-Tabel",
    subtitle: "Penelusuran evaluasi auth.uid() = user_id OR EXISTS (SELECT 1 FROM profiles ...)",
    component: <SubqueryExistsPolicyAnimator />,
  },
  "2-2": {
    key: "infinite-recursion",
    title: "Jebakan Infinite Recursion (Error 42P17) vs SECURITY DEFINER",
    subtitle: "Mengapa policy yang membaca tabelnya sendiri memicu loop rekursif dan cara mengatasinya dengan fungsi helper",
    component: <InfiniteRecursionAnimator />,
  },

  // Pilar 4: Optimasi Performa RLS, Indeksasi & Audit Keamanan Berlapis
  "3-0": {
    key: "rls-performance-index",
    title: "Performa RLS: Mengapa Kolom user_id Wajib Diindeks B-Tree",
    subtitle: "Komparasi EXPLAIN ANALYZE: Sequential Scan O(N) 245ms vs B-Tree Index Scan O(log N) 1.2ms",
    component: <RlsPerformanceIndexAnimator />,
  },
  "3-1": {
    key: "defense-in-depth",
    title: "Pertahanan Berlapis (Defense-in-Depth): Next.js vs PostgreSQL Kernel",
    subtitle: "Harmonisasi validasi Zod + Server Actions (Layer 1) dan pertahanan pamungkas RLS Kernel (Layer 2)",
    component: <DefenseInDepthAnimator />,
  },
  "3-2": {
    key: "rls-audit-impersonation",
    title: "Playground Audit Keamanan: Simulasi Impersonasi Sesi Multi-Akun",
    subtitle: "Audit akses antar-akun (Publishable Only, Member A, Member B, Admin) serta isolasi Secret Key (sb_secret_...)",
    component: <RlsAuditImpersonationAnimator />,
  },
};

const MODULE_13_VISUALIZERS: Record<string, { key: string; title: string; subtitle: string; component: React.ReactNode }> = {
  "0-0": {
    key: "vercel-cicd-pipeline",
    title: "Simulasi Pipeline CI/CD: GitHub Push hingga Atomic Alias Swap",
    subtitle: "Amati perjalanan commit dari GitHub webhook ke Build Container hingga Zero-Downtime Edge Deployment",
    component: <VercelCicdPipelineAnimator />,
  },
  "0-1": {
    key: "preview-vs-production",
    title: "Simulasi Branching Strategy: Preview URL PR vs Production & Instant Rollback",
    subtitle: "Isolasi pengujian fitur di URL pratinjau terpisah serta mekanisme rollback 1-klik tanpa rebuild",
    component: <PreviewVsProductionAnimator />,
  },
  "0-2": {
    key: "vercel-env-scopes",
    title: "Inspector Env Scopes & Jebakan Build-Time Inlining NEXT_PUBLIC_*",
    subtitle: "Bandingkan perilaku Production/Preview/Dev dan dampak pembekuan Publishable Key saat next build",
    component: <VercelEnvScopesAnimator />,
  },
  "1-0": {
    key: "static-vs-dynamic-render",
    title: "Inspektor Routing Build Next.js 16: Static (○) vs Dynamic (ƒ) & connection()",
    subtitle: "Pahami bagaimana await cookies() dan await connection() memicu rendering dinamis per-request",
    component: <StaticVsDynamicRenderAnimator />,
  },
  "1-1": {
    key: "nextjs-revalidation-swr",
    title: "Simulasi Revalidasi Next.js 16: revalidateTag(tag, 'max') vs updateTag()",
    subtitle: "Bandingkan pola Stale-While-Revalidate (SWR) latar belakang vs immediate read-your-own-writes",
    component: <NextjsRevalidationSwrAnimator />,
  },
  "1-2": {
    key: "cold-start-region",
    title: "Simulator Cold Start & Latency Co-location Region (Vercel ↔ Supabase)",
    subtitle: "Hitung penalti latency cross-region iad1 vs sin1 dan perbedaannya antara Cold vs Warm Serverless Container",
    component: <ColdStartRegionAnimator />,
  },
  "2-0": {
    key: "error-boundary-blast",
    title: "Simulasi Isolasi Crash: error.tsx, Next.js 16 retry() & Proteksi Digest",
    subtitle: "Bandingkan White Screen Crash vs Blast-Radius Containment dengan retry() dan penyamaran error.digest",
    component: <ErrorBoundaryBlastAnimator />,
  },
  "2-1": {
    key: "error-hierarchy-tree",
    title: "Diagram Interaktif Hierarki Bubbling: not-found.tsx, error.tsx & global-error.tsx",
    subtitle: "Lacak kemana exception memantul naik dari page.tsx, sub-layout, notFound(), hingga root layout.tsx",
    component: <ErrorHierarchyTreeAnimator />,
  },
  "2-2": {
    key: "expected-vs-uncaught-error",
    title: "Matrix Klasifikasi Error: Expected Return Value vs Uncaught Boundary",
    subtitle: "Pilah validasi form (useActionState), bug redirect() di dalam try/catch, dan database outage 500",
    component: <ExpectedVsUncaughtErrorAnimator />,
  },
  "3-0": {
    key: "predeploy-gate",
    title: "Simulasi Local Pre-Deploy Gate: TypeScript ➔ ESLint CLI ➔ Turbopack Build",
    subtitle: "Tangkap error params Promise, import unused, dan useSearchParams tanpa <Suspense> sebelum push ke GitHub",
    component: <PredeployGateAnimator />,
  },
  "3-1": {
    key: "vercel-logs-inspector",
    title: "Simulator Observability: Filter Vercel Runtime Logs & Lacak Error Digest",
    subtitle: "Praktikkan pencarian Digest ID layar browser ke stack trace serverless terperinci di Vercel Logs",
    component: <VercelLogsInspectorAnimator />,
  },
  "3-2": {
    key: "reverse-prompt-debugger",
    title: "Lab Reverse Prompting: Ekstraksi Stack Trace ➔ Prompt AI Aman Tanpa Bocor Secret",
    subtitle: "Ubah potongan error Vercel menjadi prompt debugging presisi sekaligus menyensor credential sensitif",
    component: <ReversePromptDebuggerAnimator />,
  },
};

const MODULE_14_VISUALIZERS: Record<string, { key: string; title: string; subtitle: string; component: React.ReactNode }> = {
  // Pilar 1: Limitasi Timeout Serverless & Arsitektur Vercel Cron Jobs
  "0-0": {
    key: "serverless-timeout-lifecycle",
    title: "Siklus Hidup Container Serverless: Daemon setInterval() vs Event-Driven Cron",
    subtitle: "Saksikan mengapa loop background mati saat timeout 10s/container freeze vs wakeup kilat Vercel Cron",
    component: <ServerlessTimeoutAnimator />,
  },
  "0-1": {
    key: "cron-expression-hobby",
    title: "Kalkulator 5-Field Cron, Konversi UTC ➔ WIB & Batas Paket Hobby",
    subtitle: "Ubah ekspresi UTC ('0 17 * * *' = 00:00 WIB) & uji ekspresi apa saja yang ditolak saat deploy Hobby",
    component: <CronExpressionHobbyAnimator />,
  },
  "0-2": {
    key: "vercel-json-cron-merge",
    title: "Merge Hybrid vercel.json: Menambahkan crons Tanpa Menghapus Region sin1",
    subtitle: "Bandingkan regresi latency iad1 akibat overwrite total vs konfigurasi hybrid sin1 + crons",
    component: <VercelJsonCronMergeAnimator />,
  },

  // Pilar 2: Proteksi Endpoint Cron (CRON_SECRET) & Akses Server-Only Supabase
  "1-0": {
    key: "cron-secret-bearer",
    title: "Proteksi Endpoint Cron: Bearer CRON_SECRET & Guard Env undefined",
    subtitle: "Uji simulasi serangan bot publik, token palsu, dan bahaya lupa mengisi CRON_SECRET",
    component: <CronSecretBearerAnimator />,
  },
  "1-1": {
    key: "secret-key-rls-bypass",
    title: "Akses Database Tanpa Sesi Browser: Publishable Key vs SUPABASE_SECRET_KEY",
    subtitle: "Mengapa Cron & Webhook butuh sb_secret_... server-only agar tidak terblokir auth.uid() = NULL pada RLS",
    component: <SecretKeyRlsBypassAnimator />,
  },
  "1-2": {
    key: "cron-dynamic-execution",
    title: "Next.js 16 Dynamic Cron Handler: await connection() vs Cache Jam Beku",
    subtitle: "Pastikan Route Handler GET menghitung cutoff tanggal terbaru di runtime serta mencatat automation_logs",
    component: <CronDynamicExecutionAnimator />,
  },

  // Pilar 3: Arsitektur Event-Driven Webhooks & Integritas Kriptografis HMAC SHA-256
  "2-0": {
    key: "push-webhook-vs-polling",
    title: "Efisiensi Arsitektur: Short Polling Boros vs Push Webhook 0-Waste",
    subtitle: "Simulasikan pemborosan invocation HTTP Polling dibandingkan ketenangan Push Webhook",
    component: <PushWebhookVsPollingAnimator />,
  },
  "2-1": {
    key: "raw-body-hmac-integrity",
    title: "Lab Kriptografi Live: Raw Body (await request.text()) vs JSON.stringify()",
    subtitle: "Edit 1 karakter atau hapus spasi untuk menyaksikan Avalanche Effect hash HMAC SHA-256 secara real-time",
    component: <RawBodyHmacIntegrityAnimator />,
  },
  "2-2": {
    key: "timing-safe-replay-defense",
    title: "Pertahanan Berlapis: timingSafeEqual + Length Guard + Anti-Replay 300s",
    subtitle: "Uji pencegahan RangeError HTTP 500, Timing Attack, dan penolakan paket sadapan kadaluarsa",
    component: <TimingSafeReplayDefenseAnimator />,
  },

  // Pilar 4: Idempotensi Transaksi, Network Retries & Pengujian End-to-End
  "3-0": {
    key: "at-least-once-retry",
    title: "Simulasi At-Least-Once Delivery: Mengatasi Mutasi Ganda Saat Retry Jaringan",
    subtitle: "Kirim event yang sama berulang kali dan amati konsistensi tabel tasks dengan & tanpa idempotensi",
    component: <AtLeastOnceRetryAnimator />,
  },
  "3-1": {
    key: "idempotency-unique-lock",
    title: "Atomic Idempotency Lock: Concurrency SELECT-Then-INSERT vs PostgreSQL 23505",
    subtitle: "Simulasikan 2 request paralel pada t=0ms untuk melihat keunggulan konstrain UNIQUE webhook_events",
    component: <IdempotencyUniqueLockAnimator />,
  },
  "3-2": {
    key: "webhook-playground-tester",
    title: "Simulator Pengujian End-to-End (Opsi A): Signer HMAC + Replay + Generator cURL",
    subtitle: "Rakit payload, hitung signature HMAC SHA-256 asli, uji 401/200/deduplicated & salin cURL-nya",
    component: <WebhookPlaygroundTesterAnimator />,
  },
};


// Helper to format inline markdown like `code`, **bold**, and *italic*
function formatInlineText(str: string) {
  if (!str) return null;
  // Regex for matching `code`, **bold**, or *italic*
  const parts = str.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      const code = part.slice(1, -1);
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded text-[11px] sm:text-xs font-mono font-bold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/70 mx-0.5 inline-block align-baseline"
        >
          {code}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      const bold = part.slice(2, -2);
      return (
        <strong key={idx} className="font-bold text-zinc-950 dark:text-white">
          {bold}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      const italic = part.slice(1, -1);
      return (
        <em key={idx} className="italic text-zinc-800 dark:text-zinc-200 font-medium">
          {italic}
        </em>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedSubpointText({ text }: { text: string }) {
  if (!text) return null;

  // Split into paragraphs by double newlines or single newlines
  const paragraphs = text.split(/\n\n+/).filter(Boolean);

  const renderDescription = (descText: string) => {
    if (!descText) return null;

    // Normalisasi: pecah bullet point yang terformat inline (misal " - **Berkas" atau " - Prasyarat")
    const normalizedText = descText
      .replace(/\s+-\s+(?=(\*\*|Berkas|Prasyarat|Route|Helper|Client|Server))/g, "\n- ")
      .trim();

    const rawLines = normalizedText.split("\n").map((l) => l.trim()).filter(Boolean);

    if (rawLines.length <= 1 && !rawLines[0]?.match(/^[-*•]\s+/)) {
      return (
        <div className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-xs md:text-sm">
          {formatInlineText(descText)}
        </div>
      );
    }

    return (
      <div className="space-y-2.5 pt-1 text-zinc-600 dark:text-zinc-300">
        {rawLines.map((line, lIdx) => {
          const bulletMatch = line.match(/^[-*•]\s+(.*)$/);
          if (!bulletMatch) {
            return (
              <p key={lIdx} className="leading-relaxed text-xs md:text-sm text-zinc-700 dark:text-zinc-300 font-medium">
                {formatInlineText(line)}
              </p>
            );
          }

          const bulletContent = bulletMatch[1].trim();

          // Cek apakah item adalah Blueprint Berkas / Prasyarat Komponen Teknis
          // Format contoh: "**Berkas 1 (Kontrak Validasi)**: `src/lib/schemas.ts` — Skema Zod..."
          // atau "**Prasyarat Proyek**: Pemasangan pustaka..."
          const fileMatch = bulletContent.match(/^\*\*(Berkas\s+\d+[^:*]*|Prasyarat[^:*]*)\*\*:\s*(.*)$/);

          if (fileMatch) {
            const fileBadge = fileMatch[1].trim();
            const restContent = fileMatch[2].trim();
            const isPrerequisite = fileBadge.toLowerCase().includes("prasyarat");

            return (
              <div
                key={lIdx}
                className={`p-3 rounded-xl border transition-all ${
                  isPrerequisite
                    ? "bg-amber-500/5 dark:bg-amber-950/20 border-amber-500/20 dark:border-amber-500/30 text-amber-950 dark:text-amber-100"
                    : "bg-zinc-50/90 dark:bg-zinc-800/60 border-zinc-200/90 dark:border-zinc-700/80 hover:border-indigo-400 dark:hover:border-indigo-500/70"
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-bold font-mono tracking-tight ${
                      isPrerequisite
                        ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30"
                        : "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30"
                    }`}
                  >
                    {isPrerequisite ? <Sparkles className="w-3 h-3 text-amber-500" /> : <FileCode className="w-3 h-3 text-indigo-500" />}
                    {fileBadge}
                  </span>
                </div>
                <div className="text-xs md:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 pl-0.5">
                  {formatInlineText(restContent)}
                </div>
              </div>
            );
          }

          // Cek apakah bullet memiliki judul tebal: "- **Judul**: Deskripsi..."
          const titleMatch = bulletContent.match(/^\*\*([^*]+)\*\*:\s*(.*)$/);
          if (titleMatch) {
            return (
              <div key={lIdx} className="flex items-start gap-2.5 pl-1 py-0.5 group/item">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 mt-2 shrink-0 group-hover/item:scale-125 transition-transform" />
                <div className="flex-1 leading-relaxed text-xs md:text-sm">
                  <strong className="font-bold text-zinc-950 dark:text-white mr-1.5">
                    {titleMatch[1]}:
                  </strong>
                  <span className="text-zinc-600 dark:text-zinc-300">
                    {formatInlineText(titleMatch[2])}
                  </span>
                </div>
              </div>
            );
          }

          // Bullet standar
          return (
            <div key={lIdx} className="flex items-start gap-2.5 pl-1 py-0.5 group/item">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 mt-2 shrink-0 group-hover/item:scale-125 transition-transform" />
              <div className="flex-1 leading-relaxed text-xs md:text-sm text-zinc-600 dark:text-zinc-300">
                {formatInlineText(bulletContent)}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // If there's only 1 paragraph and it's not a numbered list item
  if (paragraphs.length === 1 && !paragraphs[0].match(/^\d+\.\s+/)) {
    return (
      <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
        {formatInlineText(paragraphs[0])}
      </p>
    );
  }

  return (
    <div className="space-y-3 pt-1">
      {paragraphs.map((p, pIdx) => {
        // Cek apakah paragraf adalah numbered item:
        // Pola multi-line: baris pertama "1. Judul: ...", sisa baris adalah deskripsi/list
        const firstLineEnd = p.indexOf("\n");
        let num = "";
        let itemTitle = "";
        let itemDesc = "";
        let isNumbered = false;

        if (firstLineEnd !== -1) {
          const firstLine = p.slice(0, firstLineEnd).trim();
          const rest = p.slice(firstLineEnd + 1).trim();
          const numMatch = firstLine.match(/^(\d+)\.\s+(.*)$/);
          if (numMatch) {
            isNumbered = true;
            num = numMatch[1];
            let rawTitle = numMatch[2].trim();
            if (rawTitle.endsWith(":")) rawTitle = rawTitle.slice(0, -1).trim();
            itemTitle = rawTitle;
            itemDesc = rest;
          }
        }

        // Fallback untuk single-line numbered item
        if (!isNumbered) {
          const singleMatch = p.match(/^(\d+)\.\s+([^:]+):?\s*([\s\S]*)$/);
          if (singleMatch) {
            isNumbered = true;
            num = singleMatch[1];
            const hasColon = p.includes(":");
            itemTitle = hasColon ? singleMatch[2].trim() : "";
            itemDesc = hasColon ? singleMatch[3].trim() : singleMatch[2].trim() + (singleMatch[3] ? ": " + singleMatch[3].trim() : "");
          }
        }

        if (isNumbered) {
          return (
            <div
              key={pIdx}
              className="group relative flex items-start gap-3 p-3.5 sm:p-4 rounded-xl border border-zinc-200 dark:border-zinc-700/80 bg-white dark:bg-zinc-900 shadow-sm transition-all duration-300 ease-out origin-center cursor-pointer hover:scale-[1.2] hover:z-50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.22)] dark:hover:shadow-[0_25px_70px_rgba(0,0,0,0.9)] hover:border-indigo-500 hover:ring-2 hover:ring-indigo-500/25"
            >
              <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-indigo-600 text-white font-bold font-mono text-xs shrink-0 shadow-xs mt-0.5 group-hover:scale-110 transition-transform">
                {num}
              </span>
              <div className="space-y-1.5 flex-1 text-xs md:text-sm leading-relaxed">
                {itemTitle && (
                  <div className="font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-1.5 flex-wrap">
                    {formatInlineText(itemTitle)}
                  </div>
                )}
                {renderDescription(itemDesc)}
              </div>
            </div>
          );
        }

        // Standard introductory or concluding paragraph
        return (
          <p
            key={pIdx}
            className="text-xs md:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium"
          >
            {formatInlineText(p)}
          </p>
        );
      })}
    </div>
  );
}

// Konfigurasi Alur Kerja Eksekusi AI Agent di IDE (VS Code / Integrated IDE)
const AI_AGENT_WORKFLOW: Record<
  number,
  {
    theme: {
      border: string;
      bg: string;
      badge: string;
      stepBorder: string;
      stepBadge: string;
    };
    step1: string;
    step2: string;
    step3: string;
  }
> = {
  1: {
    theme: {
      border: "border-indigo-200 dark:border-indigo-900/60",
      bg: "bg-gradient-to-br from-indigo-50/70 via-white to-purple-50/60 dark:from-zinc-900 dark:via-zinc-900 dark:to-indigo-950/40",
      badge: "bg-indigo-100/60 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800",
      stepBorder: "border-indigo-100 dark:border-zinc-800",
      stepBadge: "bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300",
    },
    step1: "Salin formula prompt di bawah, lalu tempelkan langsung ke panel AI Agent Anda di IDE (Antigravity / Cursor / VS Code Copilot).",
    step2: "AI Agent otomatis mengeksekusi instalasi CLI Next.js 16 jika folder proyek kosong, lalu menyusun berkas .gitignore, .env.example, dan README.md.",
    step3: "Tinjau diff perubahan kode di editor, lalu jalankan npm run dev di terminal untuk memverifikasi starter Next.js 16 berjalan mulus.",
  },
  2: {
    theme: {
      border: "border-indigo-200 dark:border-indigo-900/60",
      bg: "bg-gradient-to-br from-indigo-50/70 via-white to-blue-50/60 dark:from-zinc-900 dark:via-zinc-900 dark:to-indigo-950/40",
      badge: "bg-indigo-100/60 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800",
      stepBorder: "border-indigo-100 dark:border-zinc-800",
      stepBadge: "bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300",
    },
    step1: "Salin formula prompt di bawah, lalu tempelkan langsung ke panel AI Agent Anda di IDE.",
    step2: "AI Agent otomatis menginisialisasi Shadcn UI via terminal CLI jika belum ada, lalu merakit 5 berkas antarmuka manajemen tugas (termasuk landing page root di /).",
    step3: "Tinjau diff komponen di editor, lalu akses rute http://localhost:3000/tasks di browser untuk menguji filter status dan hierarki layout.",
  },
  3: {
    theme: {
      border: "border-indigo-200 dark:border-indigo-900/60",
      bg: "bg-gradient-to-br from-indigo-50/70 via-white to-violet-50/60 dark:from-zinc-900 dark:via-zinc-900 dark:to-indigo-950/40",
      badge: "bg-indigo-100/60 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800",
      stepBorder: "border-indigo-100 dark:border-zinc-800",
      stepBadge: "bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300",
    },
    step1: "Salin formula prompt di bawah, lalu tempelkan langsung ke panel AI Agent Anda di IDE.",
    step2: "AI Agent otomatis memeriksa dependensi zod di terminal, lalu merakit 5 berkas Server Actions mutasi data dan hook formulir React 19.",
    step3: "Tinjau diff berkas di editor, lalu uji kirim formulir di browser untuk memverifikasi feedback error Zod dan optimistik UI 0ms.",
  },
  4: {
    theme: {
      border: "border-emerald-200 dark:border-emerald-900/60",
      bg: "bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/60 dark:from-zinc-900 dark:via-zinc-900 dark:to-emerald-950/40",
      badge: "bg-emerald-100/60 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
      stepBorder: "border-emerald-100 dark:border-zinc-800",
      stepBadge: "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300",
    },
    step1: "Salin formula prompt di bawah, lalu tempelkan langsung ke panel AI Agent Anda di IDE.",
    step2: "AI Agent otomatis menginstal @supabase/ssr & @supabase/supabase-js via terminal CLI, menyusun skema DDL SQL 3 tabel, dan membuat utilitas klien/server async cookies.",
    step3: "Jalankan skrip DDL di Supabase SQL Editor, tinjau kode di editor, dan verifikasi konektivitas query database di browser.",
  },
  5: {
    theme: {
      border: "border-rose-200 dark:border-rose-900/60",
      bg: "bg-gradient-to-br from-rose-50/70 via-white to-pink-50/60 dark:from-zinc-900 dark:via-zinc-900 dark:to-rose-950/40",
      badge: "bg-rose-100/60 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800",
      stepBorder: "border-rose-100 dark:border-zinc-800",
      stepBadge: "bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300",
    },
    step1: "Pilih metode eksekusi di bawah (Jalur Bertahap 5 Tahap atau Jalur All-in-One), lalu salin prompt ke panel AI Agent IDE Anda.",
    step2: "AI Agent otomatis memeriksa dependensi @supabase/ssr & Shadcn, lalu merakit proxy session refresher (src/proxy.ts), route handler callback, dan formulir login.",
    step3: "Jalankan DDL trigger di Supabase SQL Editor, tinjau diff berkas di editor, dan verifikasi checkpoint autentikasi langsung di browser.",
  },
  6: {
    theme: {
      border: "border-cyan-200 dark:border-cyan-900/60",
      bg: "bg-gradient-to-br from-cyan-50/70 via-white to-sky-50/60 dark:from-zinc-900 dark:via-zinc-900 dark:to-cyan-950/40",
      badge: "bg-cyan-100/60 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border-cyan-300 dark:border-cyan-800",
      stepBorder: "border-cyan-100 dark:border-zinc-800",
      stepBadge: "bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300",
    },
    step1: "Salin formula prompt di bawah, lalu tempelkan langsung ke panel AI Agent Anda di IDE.",
    step2: "AI Agent otomatis menginstal use-debounce di terminal, lalu merakit 6 berkas REST API terproteksi Bearer JWT, penanganan CORS, dan sinkronisasi URL as State.",
    step3: "Tinjau diff di editor, lalu uji query pencarian di browser dan verifikasi proteksi rute API menggunakan cURL / Postman.",
  },
  9: {
    theme: {
      border: "border-violet-200 dark:border-violet-900/60",
      bg: "bg-gradient-to-br from-violet-50/70 via-white to-indigo-50/60 dark:from-zinc-900 dark:via-zinc-900 dark:to-violet-950/40",
      badge: "bg-violet-100/60 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border-violet-300 dark:border-violet-800",
      stepBorder: "border-violet-100 dark:border-zinc-800",
      stepBadge: "bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300",
    },
    step1: "Pilih metode eksekusi di bawah (Jalur Bertahap 6 Tahap atau Jalur All-in-One), lalu salin formula prompt ke panel AI Agent IDE Anda (Antigravity / Cursor / Copilot).",
    step2: "AI Agent otomatis memeriksa & menginstal pustaka @dnd-kit di terminal, menyusun migrasi SQL RPC atomik Supabase, serta merakit komponen Kanban berarsitektur headless.",
    step3: "Jalankan migrasi SQL di Supabase SQL Editor, tinjau diff di editor, lalu uji drag and drop antar-kolom di browser http://localhost:3000/tasks/kanban untuk memverifikasi respon 0ms dan sinkronisasi urutan ke database.",
  },
  10: {
    theme: {
      border: "border-amber-200 dark:border-amber-900/60",
      bg: "bg-gradient-to-br from-amber-50/70 via-white to-orange-50/60 dark:from-zinc-900 dark:via-zinc-900 dark:to-amber-950/40",
      badge: "bg-amber-100/60 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800",
      stepBorder: "border-amber-100 dark:border-zinc-800",
      stepBadge: "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300",
    },
    step1: "Pilih metode eksekusi di bawah (Jalur Bertahap 6 Tahap atau Jalur All-in-One), lalu salin formula prompt ke panel AI Agent IDE Anda (Antigravity / Cursor / Copilot).",
    step2: "AI Agent otomatis memeriksa & menginstal next-cloudinary di terminal, mengonfigurasi remotePatterns di next.config.ts, menyusun skema database image_public_id di Supabase, dan merakit komponen CldUploadWidget serta CldImage.",
    step3: "Tinjau diff di editor, jalankan migrasi SQL di Supabase, lalu uji coba upload gambar langsung di browser http://localhost:3000/tasks untuk memverifikasi f_auto, q_auto, dan responsivitas tanpa CLS.",
  },
  11: {
    theme: {
      border: "border-emerald-200 dark:border-emerald-900/60",
      bg: "bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/60 dark:from-zinc-900 dark:via-zinc-900 dark:to-emerald-950/40",
      badge: "bg-emerald-100/60 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
      stepBorder: "border-emerald-100 dark:border-zinc-800",
      stepBadge: "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300",
    },
    step1: "Pilih metode eksekusi di bawah (Jalur Bertahap 6 Tahap atau Jalur All-in-One), lalu salin formula prompt ke panel AI Agent IDE Anda (Antigravity / Cursor / Copilot).",
    step2: "AI Agent otomatis memverifikasi dependensi Supabase Realtime, merakit skrip SQL publikasi supabase_realtime, membuat custom hook useRealtimeTasks dengan pembersihan channel.unsubscribe(), serta mengintegrasikan status kehadiran Presence dan broadcast indikator mengetik.",
    step3: "Buka dua jendela peramban berdampingan (misal Normal vs Incognito) di http://localhost:3000/tasks/kanban, lakukan mutasi data atau ketik pesan di salah satu jendela, dan saksikan sinkronisasi instan < 50ms tanpa reload halaman!",
  },
  12: {
    theme: {
      border: "border-rose-200 dark:border-rose-900/60",
      bg: "bg-gradient-to-br from-rose-50/70 via-white to-amber-50/50 dark:from-zinc-900 dark:via-zinc-900 dark:to-rose-950/40",
      badge: "bg-rose-100/60 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800",
      stepBorder: "border-rose-100 dark:border-zinc-800",
      stepBadge: "bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300",
    },
    step1: "Pilih metode eksekusi di bawah (Jalur Bertahap 6 Tahap atau Jalur All-in-One), lalu salin formula prompt ke panel AI Agent IDE Anda (Antigravity / Cursor / Copilot).",
    step2: "AI Agent otomatis menginspeksi nomor migrasi terakhir di repo, merakit <NN>_rls_and_rbac.sql di urutan paling akhir (policy granular, is_admin SECURITY DEFINER, indeks B-Tree), memperkuat Server Actions & src/proxy.ts, serta memasang <UserRoleBadge /> dan Admin Panel /tasks/admin.",
    step3: "Jalankan <NN>_rls_and_rbac.sql (misal 07_ atau 09_) di Supabase SQL Editor, lalu uji 4 bukti keamanan di browser & DevTools: /tasks redirect ke /login saat belum login, fetch Publishable Key tanpa JWT mengembalikan [], Member A terisolasi dari Member B, dan Admin bisa mengakses /tasks/admin.",
  },
  13: {
    theme: {
      border: "border-cyan-200 dark:border-cyan-900/60",
      bg: "bg-gradient-to-br from-cyan-50/70 via-white to-emerald-50/50 dark:from-zinc-900 dark:via-zinc-900 dark:to-cyan-950/40",
      badge: "bg-cyan-100/60 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border-cyan-300 dark:border-cyan-800",
      stepBorder: "border-cyan-100 dark:border-zinc-800",
      stepBadge: "bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300",
    },
    step1: "Gunakan Jalur Bertahap (5 Tahap) di bawah untuk mempraktikkan simulasi visual persis seperti di Dashboard Vercel sebelum menerapkannya di cloud.",
    step2: "Pada Tahap 1, AI Agent menyiapkan vercel.json (sin1), resolver Auth origin dinamis, serta Error Boundaries Next.js 16 (error.tsx, global-error.tsx, not-found.tsx) dan memvalidasi tsc/lint/build; pada Tahap 2–4 Anda mempraktikkan Import Repo, pengisian Environment Variables & Scopes, dan Redeploy di simulator Vercel; pada Tahap 5 AI membantu Reverse Prompting log.",
    step3: "Dorong aplikasi Anda ke GitHub & Vercel, sinkronkan seluruh 6 Environment Variables + Redirect URL wildcard (https://*.vercel.app/**) di Supabase, lalu uji URL live Production dan Preview Pull Request.",
  },
  14: {
    theme: {
      border: "border-emerald-200 dark:border-emerald-900/60",
      bg: "bg-gradient-to-br from-emerald-50/70 via-white to-indigo-50/50 dark:from-zinc-900 dark:via-zinc-900 dark:to-emerald-950/40",
      badge: "bg-emerald-100/60 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
      stepBorder: "border-emerald-100 dark:border-zinc-800",
      stepBadge: "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300",
    },
    step1: "Pilih Jalur Bertahap (5 Tahap Terarah) untuk membangun backend otomasi secara inkremental pada proyek Snowballing Anda, lalu salin prompt ke panel AI Agent IDE.",
    step2: "AI Agent otomatis memeriksa nomor migrasi terakhir, merakit <NN>_cron_and_webhooks.sql & menggabung crons ke vercel.json sin1, menyiapkan helper SUPABASE_SECRET_KEY, Route Handler Cron, verifikasi HMAC tahan RangeError, lock idempotensi 23505, filter Arsip /tasks, dan skrip uji Node.",
    step3: "Jalankan SQL migrasi di Supabase, uji endpoint Cron lewat cURL (401 vs 200), jalankan `node scripts/test-webhook.mjs` (401, 200, & deduplicated replay), lalu sinkronkan secrets ke Vercel Dashboard dan uji live URL.",
  },
};

const DEFAULT_AI_AGENT_WORKFLOW = {
  theme: {
    border: "border-indigo-200 dark:border-indigo-900/60",
    bg: "bg-gradient-to-br from-indigo-50/70 via-white to-purple-50/60 dark:from-zinc-900 dark:via-zinc-900 dark:to-indigo-950/40",
    badge: "bg-indigo-100/60 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800",
    stepBorder: "border-indigo-100 dark:border-zinc-800",
    stepBadge: "bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300",
  },
  step1: "Salin formula prompt di bawah, lalu tempelkan langsung ke panel AI Agent Anda di IDE (Antigravity / Cursor / Copilot).",
  step2: "AI Agent akan otomatis memeriksa dependensi CLI di terminal, lalu merakit struktur berkas modular ke workspace Anda.",
  step3: "Tinjau diff perubahan kode di editor, lalu jalankan verifikasi checkpoint pengujian langsung di peramban.",
};

function PromptOutcomeCard({ outcome }: { outcome: PromptOutcome }) {
  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 shadow-2xs ${
        outcome.hasUiImpact
          ? "border-cyan-200 dark:border-cyan-900/70 bg-gradient-to-br from-cyan-50/70 via-white to-emerald-50/50 dark:from-zinc-900 dark:via-zinc-900 dark:to-cyan-950/30"
          : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/70"
      }`}
    >
      {/* Baris Header & Status Dampak UI */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-zinc-200/80 dark:border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
              outcome.hasUiImpact
                ? "bg-cyan-100 dark:bg-cyan-950/80 text-cyan-700 dark:text-cyan-300"
                : "bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
            }`}
          >
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h5 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-zinc-100">
              Output &amp; Dampak Tampilan dari Prompt Ini
            </h5>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Peta keluaran artefak, status tampilan UI, lokasi uji, dan deskripsi hasil
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border self-start sm:self-auto shrink-0 ${
            outcome.hasUiImpact
              ? "bg-emerald-100/90 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800"
              : "bg-amber-100/80 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800/80"
          }`}
        >
          {outcome.hasUiImpact ? (
            <>
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>Berdampak ke Tampilan UI</span>
            </>
          ) : (
            <>
              <EyeOff className="w-3.5 h-3.5 shrink-0" />
              <span>Tidak Mengubah Tampilan UI Langsung</span>
            </>
          )}
        </span>
      </div>

      {/* Ringkasan & Daftar Hasil */}
      <div className="space-y-2.5">
        <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-zinc-900 dark:text-zinc-100">Hasil yang Diproduksi:</strong>{" "}
          {outcome.summary}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {outcome.deliverables.map((d, idx) => (
            <div
              key={`${d.item}-${idx}`}
              className="p-2.5 rounded-xl bg-white/95 dark:bg-zinc-950/70 border border-zinc-200/80 dark:border-zinc-800 space-y-1"
            >
              <div className="flex items-start gap-1.5">
                <FileCode className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                <code className="text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-300 break-all">
                  {d.item}
                </code>
              </div>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed pl-5">
                {d.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Lokasi Uji & Deskripsi Perilaku */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
        {outcome.whereToSee && (
          <div
            className={`p-3 rounded-xl border space-y-1 ${
              outcome.hasUiImpact
                ? "bg-white/95 dark:bg-zinc-950/70 border-cyan-200/90 dark:border-cyan-900/60"
                : "bg-white/80 dark:bg-zinc-950/60 border-zinc-200/80 dark:border-zinc-800"
            }`}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>
                {outcome.hasUiImpact
                  ? "Lokasi Melihat & Mencoba"
                  : "Kapan / Di Mana Bisa Dilihat"}
              </span>
            </div>
            <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {outcome.whereToSee}
            </p>
          </div>
        )}

        <div
          className={`p-3 rounded-xl border space-y-1 ${
            outcome.whereToSee ? "" : "md:col-span-2"
          } bg-white/95 dark:bg-zinc-950/70 border-zinc-200/80 dark:border-zinc-800`}
        >
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>
              {outcome.hasUiImpact
                ? "Deskripsi Tampilan & Interaksi"
                : "Deskripsi Perilaku & Cara Verifikasi"}
            </span>
          </div>
          <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {outcome.uiDescription}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ModuleDetailPage() {
  const params = useParams();
  const moduleId = Number(params.id) || 1;
  const currentModule = MODULES.find((m) => m.id === moduleId);

  const [activeTab, setActiveTab] = useState<"concept" | "lab" | "mission" | "quiz">("concept");
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});
  const [mergeStrategy, setMergeStrategy] = useState<"terminal" | "pr">("terminal");
  const [expandedVisualizers, setExpandedVisualizers] = useState<Record<string, boolean>>({});
  const [promptViewMode, setPromptViewMode] = useState<"stepped" | "all-in-one">("stepped");
  const [steppedPromptIndex, setSteppedPromptIndex] = useState<number>(0);

  // State untuk Floating Timer Mode Open-Book (sinkronisasi dari ModuleQuizPanel)
  const [quizTimerSeconds, setQuizTimerSeconds] = useState<number>(0);
  const [quizTimerRunning, setQuizTimerRunning] = useState<boolean>(false);

  const handleQuizTimeUpdate = (secondsLeft: number, isRunning: boolean) => {
    setQuizTimerSeconds(secondsLeft);
    setQuizTimerRunning(isRunning);
  };

  const formatTimerDisplay = (totalSec: number): string => {
    const m = Math.floor(Math.max(0, totalSec) / 60);
    const s = Math.max(0, totalSec) % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const toggleVisualizer = (key: string) => {
    setExpandedVisualizers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleTabChange = (tab: "concept" | "lab" | "mission" | "quiz") => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      const hero = document.getElementById("module-hero-banner");
      if (hero) {
        // Scroll tepat hingga sticky tab bar menempel di atas (di bawah navbar 57px)
        const heroBottomInDoc = hero.getBoundingClientRect().bottom + window.scrollY;
        const targetY = heroBottomInDoc + 32 - 57;
        window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  if (!currentModule) {
    return notFound();
  }

  const prevModule = MODULES.find((m) => m.id === moduleId - 1);
  const nextModule = MODULES.find((m) => m.id === moduleId + 1);

  const toggleTask = (taskIndex: number) => {
    const key = `${currentModule.id}-${taskIndex}`;
    setCompletedTasks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Group modules by world for the sidebar
  const worldGroups = [
    { id: "world-1", title: "Dunia 1: Fondasi & Backend", badge: "M1 – M7", modules: MODULES.filter((m) => m.worldId === "world-1") },
    { id: "boss-1", title: "Boss Fight 1: UTS Pitching", badge: "M8", modules: MODULES.filter((m) => m.worldId === "boss-1") },
    { id: "world-2", title: "Dunia 2: Rich UI & Media", badge: "M9 – M15", modules: MODULES.filter((m) => m.worldId === "world-2") },
    { id: "boss-2", title: "Final Boss: UAS Live Demo", badge: "M16", modules: MODULES.filter((m) => m.worldId === "boss-2") },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col transition-colors duration-300">
      {/* Top sticky navbar */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800/80 px-4 md:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline font-medium">Quest Map</span>
            </Button>
          </Link>
          <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Minggu {currentModule.weekNumber.toString().padStart(2, "0")}
            </span>
            <span className="text-zinc-400 dark:text-zinc-600 hidden md:inline">•</span>
            <span className="text-sm font-semibold text-zinc-900 dark:text-white truncate max-w-xs md:max-w-md hidden md:inline">
              {currentModule.title}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Badge variant="outline" className="border-amber-500/40 text-amber-600 dark:text-amber-400 bg-amber-500/5 font-semibold text-xs py-0.5">
            +{currentModule.xp} XP
          </Badge>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Workspace: 2 Columns (Sidebar + Content) */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-[1600px] w-full mx-auto">
        {/* Left Sidebar: 16 Weeks Navigator */}
        <aside className="w-full lg:w-80 lg:shrink-0 border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800/80 p-4 lg:p-6 bg-zinc-100/40 dark:bg-zinc-900/20 lg:h-[calc(100vh-57px)] lg:sticky lg:top-[57px] overflow-y-auto">
          <div className="flex items-center gap-2 mb-4 px-2">
            <Map className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Daftar Pertemuan (RPS)
            </h2>
          </div>

          <div className="space-y-6">
            {worldGroups.map((group) => (
              <div key={group.id} className="space-y-1.5">
                <div className="flex items-center justify-between px-2 py-1">
                  <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300">
                    {group.title}
                  </span>
                  <span className="text-[10px] font-semibold text-zinc-400 dark:text-zinc-500">
                    {group.badge}
                  </span>
                </div>

                <div className="space-y-1">
                  {group.modules.map((m) => {
                    const isCurrent = m.id === currentModule.id;
                    return (
                      <Link key={m.id} href={`/modules/${m.id}`}>
                        <div
                          className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                            isCurrent
                              ? "bg-indigo-600 text-white shadow-sm font-semibold"
                              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60 hover:text-zinc-900 dark:hover:text-zinc-100"
                          }`}
                        >
                          <span className="truncate pr-2">
                            {m.weekNumber}. {m.title.split(":")[0]}
                          </span>
                          {m.worldId.startsWith("boss") && (
                            <Badge
                              className={`text-[9px] px-1 py-0 h-4 uppercase ${
                                isCurrent
                                  ? "bg-white/20 text-white"
                                  : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30"
                              }`}
                            >
                              Exam
                            </Badge>
                          )}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Right Content Area: Hero + 3 Pillars */}
        <main className="flex-1 p-6 md:p-10 lg:p-12 space-y-8 max-w-5xl">
          {/* Module Hero Banner */}
          <div
            id="module-hero-banner"
            className="space-y-4 pb-6 border-b border-zinc-200 dark:border-zinc-800"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30 text-xs font-semibold">
                {currentModule.worldTitle}
              </Badge>
              <Badge variant="outline" className="border-indigo-500/30 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-semibold">
                MK: KK112112
              </Badge>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {currentModule.duration}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
              {currentModule.title}
            </h1>

            <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
              {currentModule.subtitle}
            </p>

            {/* Target CPMK Box - Eye-Catching Structured View */}
            <div className="relative rounded-2xl border border-indigo-500/25 dark:border-indigo-500/30 bg-gradient-to-br from-indigo-50/80 via-white to-purple-50/40 dark:from-indigo-950/30 dark:via-zinc-900/60 dark:to-purple-950/20 p-5 md:p-6 shadow-xs">
              {/* Decorative background glow isolated in overflow-hidden */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-3xl" />
              </div>

              {/* Header Box */}
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-indigo-200/60 dark:border-indigo-900/50">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-sm shadow-indigo-500/25 shrink-0">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                        Target Capaian Pembelajaran (CPMK)
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-300/60 dark:border-indigo-700/60">
                        {currentModule.cpmkPoints ? `${currentModule.cpmkPoints.length} Sub-CPMK Terukur` : "Standar Capaian"}
                      </span>
                      <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                        🔍 Hover Zoom 1.2x
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                      Standar kompetensi dan capaian pembelajaran terukur setelah menuntaskan materi pertemuan ini:
                    </p>
                  </div>
                </div>
              </div>

              {/* Points Content */}
              {currentModule.cpmkPoints && currentModule.cpmkPoints.length > 0 ? (
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-4">
                  {currentModule.cpmkPoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="group relative p-4 rounded-xl border border-indigo-200/70 dark:border-indigo-900/50 bg-white dark:bg-zinc-900 hover:border-indigo-500 dark:hover:border-indigo-400 hover:scale-[1.2] hover:z-50 hover:shadow-[0_25px_60px_rgba(79,70,229,0.22)] dark:hover:shadow-[0_25px_60px_rgba(0,0,0,0.85)] transition-all duration-300 ease-out origin-center flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 group-hover:bg-indigo-500/20 transition-colors">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400"></span>
                            {point.code}
                          </span>
                          {point.badge && (
                            <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
                              {point.badge}
                            </span>
                          )}
                        </div>
                        <h4 className="text-xs md:text-sm font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {point.title}
                        </h4>
                        <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal mt-1.5">
                          {point.desc.split(/(`[^`]+`)/g).map((part, pIdx) => {
                            if (part.startsWith("`") && part.endsWith("`")) {
                              return (
                                <code
                                  key={pIdx}
                                  className="px-1.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20"
                                >
                                  {part.slice(1, -1)}
                                </code>
                              );
                            }
                            return part;
                          })}
                        </p>
                      </div>

                      {point.keywords && point.keywords.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80">
                          {point.keywords.map((kw, kwIdx) => (
                            <span
                              key={kwIdx}
                              className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-700/60 group-hover:border-indigo-300/60 dark:group-hover:border-indigo-700/60 transition-colors"
                            >
                              #{kw}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-3.5 p-4 rounded-xl bg-white/70 dark:bg-zinc-900/60 border border-indigo-200/60 dark:border-indigo-900/50">
                  <p className="text-xs md:text-sm text-zinc-700 dark:text-zinc-300 font-medium leading-relaxed">
                    {currentModule.cpmk}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 3 Pillars Tabs Navigation (Sticky Sub-Header) */}
          <div
            id="tab-navigation-bar"
            className="sticky top-[57px] z-20 -mx-6 md:-mx-10 lg:-mx-12 px-6 md:px-10 lg:px-12 py-3 bg-zinc-50/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/80 transition-all shadow-xs"
          >
            <div className="flex items-center gap-2 p-1.5 bg-zinc-200/80 dark:bg-zinc-900 border border-zinc-300/80 dark:border-zinc-800 rounded-2xl shadow-inner max-w-5xl mx-auto">
              <button
                type="button"
                onClick={() => handleTabChange("concept")}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs md:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === "concept"
                    ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-700"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                <BookOpen className="w-4 h-4 text-cyan-500" />
                <span>1. Konsep &amp; Teori</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabChange("lab")}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs md:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === "lab"
                    ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-700"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                <Terminal className="w-4 h-4 text-indigo-500" />
                <span>2. Lab &amp; Prompt AI</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabChange("mission")}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs md:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === "mission"
                    ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-700"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                <Target className="w-4 h-4 text-emerald-500" />
                <span>3. Misi Proyek</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabChange("quiz")}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs md:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === "quiz"
                    ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-700"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                <Brain className="w-4 h-4 text-amber-500" />
                <span>4. Uji Pemahaman</span>
              </button>
            </div>
          </div>

          {/* TAB 1: KONSEP & TEORI */}
          {activeTab === "concept" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-cyan-500" />
                  Intisari Arsitektur
                </h3>
                {currentModule.id === 1 ? (
                  <div className="space-y-2">
                    <div className="text-zinc-600 dark:text-zinc-300 text-base leading-relaxed">
                      Serverless membebaskan developer dari manajemen infrastruktur server manual. Kita berfokus pada dua pilar utama:{" "}
                      <InteractiveTerm term="faas">FaaS (Vercel Serverless Functions)</InteractiveTerm>{" "}
                      dan{" "}
                      <InteractiveTerm term="baas">BaaS (Supabase)</InteractiveTerm>.
                    </div>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium flex items-center gap-1">
                      <span>💡</span>
                      <span>Arahkan kursor (hover) atau klik badge FaaS / BaaS untuk melihat definisi & simulasi alur kerjanya.</span>
                    </p>
                  </div>
                ) : currentModule.id === 2 ? (
                  <div className="space-y-2">
                    <div className="text-zinc-600 dark:text-zinc-300 text-base leading-relaxed">
                      Next.js 16 App Router memadukan performa tinggi{" "}
                      <InteractiveTerm term="rsc">Server Components (RSC)</InteractiveTerm>{" "}
                      dengan interaktivitas dinamis{" "}
                      <InteractiveTerm term="client-component">Client Components (&apos;use client&apos;)</InteractiveTerm>,{" "}
                      sistem navigasi{" "}
                      <InteractiveTerm term="app-router">App Router</InteractiveTerm>,{" "}
                      serta arsitektur komponen terbuka{" "}
                      <InteractiveTerm term="shadcn">Shadcn UI</InteractiveTerm>.
                    </div>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium flex items-center gap-1">
                      <span>💡</span>
                      <span>Arahkan kursor (hover) atau klik badge istilah untuk melihat analogi, panduan teknis & simulasi komputasi.</span>
                    </p>
                  </div>
                ) : currentModule.id === 3 ? (
                  <div className="space-y-2">
                    <div className="text-zinc-600 dark:text-zinc-300 text-base leading-relaxed">
                      Server Actions merevolusi mutasi data di Next.js 16 melalui pemanggilan fungsi server langsung via{" "}
                      <InteractiveTerm term="server-actions">Server Actions (&apos;use server&apos;)</InteractiveTerm>,{" "}
                      pertahanan input berlapis dengan skema deklaratif{" "}
                      <InteractiveTerm term="zod">Zod</InteractiveTerm>,{" "}
                      serta orkestrasi siklus hidup formulir menggunakan hook native{" "}
                      <InteractiveTerm term="use-action-state">React 19 useActionState</InteractiveTerm>{" "}
                      dan komponen terstandarisasi{" "}
                      <InteractiveTerm term="shadcn">Shadcn UI</InteractiveTerm>.
                    </div>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium flex items-center gap-1">
                      <span>💡</span>
                      <span>Arahkan kursor (hover) atau klik badge istilah untuk melihat analogi, panduan teknis & simulasi komputasi.</span>
                    </p>
                  </div>
                ) : currentModule.id === 4 ? (
                  <div className="space-y-2">
                    <div className="text-zinc-600 dark:text-zinc-300 text-base leading-relaxed">
                      Supabase menyediakan fondasi database relasional modern berbasis{" "}
                      <InteractiveTerm term="postgresql">PostgreSQL</InteractiveTerm>{" "}
                      terkelola penuh dalam arsitektur{" "}
                      <InteractiveTerm term="baas">Backend as a Service (BaaS)</InteractiveTerm>.{" "}
                      Minggu ini menandai Kick-off Resmi Proyek Akhir: merancang entitas dengan kunci kriptografis{" "}
                      <InteractiveTerm term="uuid">UUID v4</InteractiveTerm>,{" "}
                      menegakkan integritas referensial dan keamanan baris{" "}
                      <InteractiveTerm term="rls">Row Level Security (RLS)</InteractiveTerm>,{" "}
                      serta mengintegrasikan klien Next.js 16 SSR melalui adapter async cookies.
                    </div>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium flex items-center gap-1">
                      <span>💡</span>
                      <span>Arahkan kursor (hover) atau klik badge istilah untuk melihat analogi, panduan teknis & simulasi komputasi.</span>
                    </p>
                  </div>
                ) : currentModule.id === 5 ? (
                  <div className="space-y-2">
                    <div className="text-zinc-600 dark:text-zinc-300 text-base leading-relaxed">
                      Sistem autentikasi modern serverless mengombinasikan integrasi multi-provider{" "}
                      <InteractiveTerm term="supabase-auth">Supabase Auth</InteractiveTerm>{" "}
                      dengan protokol standar industri{" "}
                      <InteractiveTerm term="oauth">OAuth 2.0 (GitHub)</InteractiveTerm>{" "}
                      dan penerbitan token sesi{" "}
                      <InteractiveTerm term="jwt">Stateless JWT</InteractiveTerm>.{" "}
                      Proteksi rute ditegakkan di Network Boundary melalui{" "}
                      <InteractiveTerm term="proxy">Next.js 16 Proxy (src/proxy.ts)</InteractiveTerm>{" "}
                      yang me-refresh token secara transparan via updateSession() serta mengisolasi profil pengguna di tabel PostgreSQL dengan trigger otomatis.
                    </div>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium flex items-center gap-1">
                      <span>💡</span>
                      <span>Arahkan kursor (hover) atau klik badge istilah untuk melihat analogi, panduan teknis & simulasi komputasi.</span>
                    </p>
                  </div>
                ) : currentModule.id === 6 ? (
                  <div className="space-y-2">
                    <div className="text-zinc-600 dark:text-zinc-300 text-base leading-relaxed">
                      Arsitektur komputasi modern menuntut fleksibilitas ganda: Web Dashboard yang cepat via Server Actions (BFF), serta{" "}
                      <InteractiveTerm term="route-handler">Route Handlers (route.ts)</InteractiveTerm>{" "}
                      sebagai gateway{" "}
                      <InteractiveTerm term="rest-api">Universal REST API</InteractiveTerm>{" "}
                      untuk Klien Mobile (Flutter/React Native). Seluruh endpoint publik diamankan dengan verifikasi{" "}
                      <InteractiveTerm term="bearer-token">Bearer Token JWT</InteractiveTerm>,{" "}
                      protokol keamanan lintas-domain{" "}
                      <InteractiveTerm term="cors">CORS Preflight (OPTIONS)</InteractiveTerm>,{" "}
                      dan penegakan isolasi data{" "}
                      <InteractiveTerm term="rls">Row Level Security (RLS)</InteractiveTerm>.
                    </div>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium flex items-center gap-1">
                      <span>💡</span>
                      <span>Arahkan kursor (hover) atau klik badge istilah untuk melihat analogi, panduan teknis & simulasi komputasi.</span>
                    </p>
                  </div>
                ) : currentModule.id === 7 ? (
                  <div className="space-y-2">
                    <div className="text-zinc-600 dark:text-zinc-300 text-base leading-relaxed">
                      Antarmuka web modern ditransformasikan menjadi sistem interaktif yang hidup menggunakan engine{" "}
                      <InteractiveTerm term="framer-motion">Framer Motion</InteractiveTerm>{" "}
                      berbasis{" "}
                      <InteractiveTerm term="spring-physics">Spring Physics</InteractiveTerm>{" "}
                      alami. Orkestrasi visual bersarang dikendalikan oleh objek{" "}
                      <InteractiveTerm term="variants">Variants & Stagger</InteractiveTerm>,{" "}
                      siklus unmounting ditahan oleh{" "}
                      <InteractiveTerm term="animate-presence">AnimatePresence</InteractiveTerm>,{" "}
                      serta transisi layout magis meluncur mulus menggunakan{" "}
                      <InteractiveTerm term="layout-id">layoutId (Shared Element Transitions)</InteractiveTerm>{" "}
                      terakselerasi penuh pada GPU 60 FPS.
                    </div>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium flex items-center gap-1">
                      <span>💡</span>
                      <span>Arahkan kursor (hover) atau klik badge istilah untuk melihat analogi, panduan teknis & simulasi komputasi.</span>
                    </p>
                  </div>
                ) : (
                  <p className="text-zinc-600 dark:text-zinc-300 text-base leading-relaxed">
                    {currentModule.concepts.summary}
                  </p>
                )}
              </div>



              {/* Point-by-point breakdowns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentModule.concepts.points.map((pt, i) => (
                  <Card key={i} className="border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 shadow-none">
                    <CardHeader className="p-4 pb-2">
                      <CardTitle className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-black">
                          {i + 1}
                        </span>
                        {pt.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-1 text-xs md:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {pt.desc}
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Deep Dive Conceptual Sections */}
              {currentModule.concepts.deepDiveSections && currentModule.concepts.deepDiveSections.length > 0 && (
                <div className="space-y-6 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                      <Layers className="w-5 h-5 text-indigo-500" />
                      Landasan Teori & Arsitektur Mendalam
                    </h3>
                    <span className="text-xs text-zinc-500 hidden sm:inline">Pemahaman Konsep Komprehensif</span>
                  </div>

                  <div className="space-y-6">
                    {currentModule.concepts.deepDiveSections.map((section, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 p-5 md:p-6 space-y-4 shadow-sm"
                      >
                        {/* Header & Badge */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-100 dark:border-zinc-800/80">
                          <h4 className="text-base md:text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-indigo-500" />
                            {section.title}
                          </h4>
                          {section.badge && (
                            <Badge className="bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30 text-xs font-semibold">
                              {section.badge}
                            </Badge>
                          )}
                        </div>

                        {/* Main Content Card with Architecture Foundation Badge & Semantic Emphasis */}
                        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-50/70 via-zinc-50/40 to-white dark:from-indigo-950/30 dark:via-zinc-900/50 dark:to-zinc-900/70 p-4 sm:p-5 border border-indigo-100/90 dark:border-indigo-900/50 shadow-xs space-y-3">
                          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-bold text-xs uppercase tracking-wider">
                            <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                            <span>Landasan Konsep & Arsitektur</span>
                          </div>
                          <div className="text-sm md:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed space-y-2.5">
                            {section.content.split(/\n\n+/).map((par, pIdx) => (
                              <p key={pIdx} className="leading-relaxed">
                                {formatInlineText(par)}
                              </p>
                            ))}
                          </div>
                        </div>

                        {/* Diagram & Grafik Proses Always-Visible untuk Teori Mendalam Modul 13 */}
                        {currentModule.id === 13 && (
                          <Module13PillarDiagrams pillarIndex={sIdx} />
                        )}

                        {/* Subpoints */}
                        {section.subpoints && section.subpoints.length > 0 && (
                          <div className="space-y-3 pt-1">
                            {section.subpoints.map((sub, subIdx) => (
                              <div
                                key={subIdx}
                                className="p-4 rounded-xl bg-zinc-50/90 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-700/60 space-y-3 transition-all hover:border-zinc-300 dark:hover:border-zinc-600"
                              >
                                <div className="flex items-start gap-3">
                                  <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold shrink-0 mt-0.5 text-xs">
                                    {subIdx + 1}
                                  </span>
                                  <div className="space-y-1 flex-1">
                                    <h5 className="font-bold text-zinc-900 dark:text-zinc-100 text-sm">
                                      {sub.label}
                                    </h5>
                                    <FormattedSubpointText text={sub.text} />
                                  </div>
                                </div>

                                {/* VS Code Styled Code / File Structure Example Box with 1.2x Zoom on Hover */}
                                {sub.code && (
                                  <div className="ml-0 sm:ml-9 pt-2 pb-2">
                                    <VsCodeSnippet
                                      code={sub.code}
                                      language={sub.language}
                                      caption={sub.caption}
                                      enableZoom={true}
                                    />
                                  </div>
                                )}

                                {/* Interactive Simulation Accordions for Module Concepts (Option 2: Smooth Accordion Unfold) */}
                                {(() => {
                                  const activeVizMap = currentModule.id === 1 ? MODULE_1_VISUALIZERS : currentModule.id === 2 ? MODULE_2_VISUALIZERS : currentModule.id === 3 ? MODULE_3_VISUALIZERS : currentModule.id === 4 ? MODULE_4_VISUALIZERS : currentModule.id === 5 ? MODULE_5_VISUALIZERS : currentModule.id === 6 ? MODULE_6_VISUALIZERS : currentModule.id === 7 ? MODULE_7_VISUALIZERS : currentModule.id === 9 ? MODULE_9_VISUALIZERS : currentModule.id === 10 ? MODULE_10_VISUALIZERS : currentModule.id === 11 ? MODULE_11_VISUALIZERS : currentModule.id === 12 ? MODULE_12_VISUALIZERS : currentModule.id === 13 ? MODULE_13_VISUALIZERS : currentModule.id === 14 ? MODULE_14_VISUALIZERS : null;
                                  const viz = activeVizMap ? activeVizMap[`${sIdx}-${subIdx}`] : null;
                                  if (!viz) return null;
                                  const isExpanded = !!expandedVisualizers[viz.key];

                                  return (
                                    <div className="ml-0 sm:ml-9 pt-2">
                                      <button
                                        type="button"
                                        onClick={() => toggleVisualizer(viz.key)}
                                        className={`w-full group flex items-center justify-between p-3.5 sm:p-4 rounded-xl border transition-all duration-200 text-left cursor-pointer ${
                                          isExpanded
                                            ? "bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-400 dark:border-indigo-600 shadow-md ring-2 ring-indigo-500/20"
                                            : "bg-white dark:bg-zinc-800/80 border-indigo-200/80 dark:border-zinc-700/80 hover:border-indigo-400 dark:hover:border-indigo-500/50 hover:bg-indigo-50/40 dark:hover:bg-zinc-800 shadow-sm"
                                        }`}
                                      >
                                        <div className="flex items-center gap-3">
                                          <div className={`p-2 rounded-lg transition-colors ${
                                            isExpanded
                                              ? "bg-indigo-600 text-white"
                                              : "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white"
                                          }`}>
                                            <Sparkles className="w-4 h-4" />
                                          </div>
                                          <div>
                                            <div className="text-xs sm:text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                                              <span>{viz.title}</span>
                                              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                                                Interactive Lab
                                              </span>
                                            </div>
                                            <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-normal mt-0.5">
                                              {isExpanded
                                                ? "Klik untuk melipat panel simulasi interaktif"
                                                : viz.subtitle}
                                            </p>
                                          </div>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 shrink-0">
                                          <span className="hidden sm:inline">{isExpanded ? "Tutup Simulasi" : "Jalankan Simulasi"}</span>
                                          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                                        </div>
                                      </button>

                                      <AnimatePresence>
                                        {isExpanded && (
                                          <motion.div
                                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                            animate={{ opacity: 1, height: "auto", marginTop: 14 }}
                                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                            transition={{ duration: 0.35, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                          >
                                            {viz.component}
                                          </motion.div>
                                        )}
                                      </AnimatePresence>
                                    </div>
                                  );
                                })()}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Comparison Table */}
                        {section.comparisonTable && (
                          <div className="space-y-2 pt-2">
                            <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                              <table className="w-full text-left text-xs md:text-sm border-collapse">
                                <thead>
                                  <tr className="bg-zinc-100 dark:bg-zinc-800/80 border-b border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-bold">
                                    {section.comparisonTable.headers.map((h, hIdx) => (
                                      <th key={hIdx} className="py-3 px-4 first:rounded-tl-xl last:rounded-tr-xl whitespace-nowrap">
                                        {h}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-zinc-700 dark:text-zinc-300">
                                  {section.comparisonTable.rows.map((row, rIdx) => (
                                    <tr
                                      key={rIdx}
                                      className={rIdx % 2 === 0 ? "bg-white dark:bg-zinc-900/40" : "bg-zinc-50/70 dark:bg-zinc-900/80"}
                                    >
                                      {row.map((cell, cIdx) => (
                                        <td
                                          key={cIdx}
                                          className={`py-3 px-4 ${cIdx === 0 ? "font-bold text-zinc-900 dark:text-zinc-100 whitespace-nowrap" : ""}`}
                                        >
                                          {cell}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}

                        {/* Callout Box */}
                        {section.callout && (
                          <div
                            className={`rounded-xl p-4 flex items-start gap-3 border ${
                              section.callout.type === "warning"
                                ? "bg-amber-500/10 border-amber-500/30 text-amber-900 dark:text-amber-200"
                                : section.callout.type === "tip"
                                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-900 dark:text-emerald-200"
                                : "bg-blue-500/10 border-blue-500/30 text-blue-900 dark:text-blue-200"
                            }`}
                          >
                            {section.callout.type === "warning" && (
                              <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                            )}
                            {section.callout.type === "tip" && (
                              <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            )}
                            {section.callout.type === "info" && (
                              <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                            )}
                            <div className="space-y-1">
                              <h5 className="text-sm font-bold">{section.callout.title}</h5>
                              <p className="text-xs md:text-sm opacity-90 leading-relaxed">
                                {section.callout.text}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Official References Section (Primary Sources) */}
              <div className="space-y-3 pt-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-indigo-500" />
                    Dokumentasi Resmi (Primary Sources)
                  </h4>
                  <span className="text-[11px] text-zinc-500">Wajib dijadikan acuan sintaks</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {currentModule.references.map((ref, idx) => (
                    <a
                      key={idx}
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 hover:border-indigo-500/60 dark:hover:border-indigo-500/60 transition-all shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <Badge variant="outline" className="text-[10px] py-0 px-1.5 font-semibold text-indigo-600 dark:text-indigo-400 border-indigo-500/30">
                          {ref.source}
                        </Badge>
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover:text-indigo-500 transition-colors" />
                      </div>
                      <span className="text-xs font-semibold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 line-clamp-2">
                        {ref.title}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Bottom Flow CTA: Proceed to Lab */}
              <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800">
                <div className="p-5 md:p-6 rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-r from-indigo-50/80 via-white to-purple-50/80 dark:from-zinc-900 dark:via-zinc-900 dark:to-indigo-950/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Langkah Selanjutnya
                    </span>
                    <h4 className="text-base font-bold text-zinc-900 dark:text-white">
                      Selesai Mempelajari Teori?
                    </h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      Uji kode &amp; jalankan eksperimen langsung di tab Lab Praktek serta Formula Prompt AI.
                    </p>
                  </div>
                  <Button
                    type="button"
                    onClick={() => handleTabChange("lab")}
                    className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs h-10 px-5 rounded-xl shrink-0 shadow-sm cursor-pointer"
                  >
                    <span>Lanjut ke Lab &amp; Prompt AI</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: LAB PRAKTEK & PROMPT AI */}
          {activeTab === "lab" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Warning Alert if exists */}
              {currentModule.lab.warningZone && (
                <div className="bg-rose-500/10 border-2 border-rose-500/30 rounded-2xl p-4 flex items-start gap-3.5 text-rose-900 dark:text-rose-200">
                  <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold mb-1">{currentModule.lab.warningZone.title}</h4>
                    <p className="text-xs md:text-sm text-rose-800 dark:text-rose-300 leading-relaxed">
                      {currentModule.lab.warningZone.desc}
                    </p>
                  </div>
                </div>
              )}

              {/* Lab Steps standar hanya untuk modul tanpa Stepped Prompts (Modul 1-4) */}
              {(!currentModule.lab.aiPromptTemplate.steppedPrompts || currentModule.lab.aiPromptTemplate.steppedPrompts.length === 0) && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-indigo-500" />
                    Langkah-Langkah Praktek
                  </h3>

                  <div className="space-y-4">
                    {currentModule.lab.steps.map((step) => (
                      <div
                        key={step.stepNumber}
                        className="border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 bg-white dark:bg-zinc-900/90 space-y-3"
                      >
                        <div className="flex items-start gap-3">
                          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold shrink-0 mt-0.5">
                            {step.stepNumber}
                          </span>
                          <div>
                            <p className="text-sm font-bold text-zinc-900 dark:text-white">
                              {step.instruction}
                            </p>
                          </div>
                        </div>

                        {step.code && (
                          <div className="pt-1 pb-1 pl-0 sm:pl-9">
                            <VsCodeSnippet
                              code={step.code}
                              language={step.language}
                            />
                          </div>
                        )}

                        {step.explanation && (
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 italic pl-9">
                            💡 Catatan: {step.explanation}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* KONTEN UTAMA PRAKTEK: UNIFIED STEPPED FLOW (MODUL 5+) vs STANDARD PROMPT BOX */}
              {currentModule.lab.aiPromptTemplate.steppedPrompts && currentModule.lab.aiPromptTemplate.steppedPrompts.length > 0 ? (
                /* UNIFIED STEPPED LAB FLOW (MODUL 5+) */
                <div id="stepped-lab-flow" className="space-y-6 pt-1 scroll-mt-24">
                  {/* Header Kontrol Praktek & Dual-Track Switcher */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                        <Terminal className="w-5 h-5 text-indigo-500" />
                        Alur Praktek &amp; Eksekusi AI Terpadu
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        Gunakan <strong>Jalur Bertahap</strong> untuk alur mandiri per model autentikasi, atau <strong>Jalur Cepat</strong> untuk perakitan all-in-one.
                      </p>
                    </div>

                    {/* Dual-Mode Pill Switcher */}
                    <div className="flex items-center gap-1.5 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg self-start sm:self-center shrink-0 border border-zinc-200 dark:border-zinc-700">
                      <button
                        type="button"
                        onClick={() => setPromptViewMode("stepped")}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
                          promptViewMode === "stepped"
                            ? "bg-indigo-600 text-white shadow-xs"
                            : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
                        }`}
                      >
                        <span>🧩</span>
                        <span>Jalur Bertahap ({currentModule.lab.aiPromptTemplate.steppedPrompts.length} Tahap)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPromptViewMode("all-in-one")}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
                          promptViewMode === "all-in-one"
                            ? "bg-indigo-600 text-white shadow-xs"
                            : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
                        }`}
                      >
                        <span>⚡</span>
                        <span>Jalur Cepat (All-in-One)</span>
                      </button>
                    </div>
                  </div>

                  {/* Alur Kerja Eksekusi AI Agent Terintegrasi di IDE (VS Code) */}
                  {(() => {
                    const wf = AI_AGENT_WORKFLOW[currentModule.id] || DEFAULT_AI_AGENT_WORKFLOW;
                    return (
                      <div className={`p-4 rounded-xl border ${wf.theme.border} ${wf.theme.bg} text-xs space-y-3 shadow-2xs`}>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-base">🤖</span>
                            <span className="font-bold text-zinc-900 dark:text-zinc-100">
                              Alur Kerja Eksekusi AI Agent di IDE (VS Code):
                            </span>
                            <Badge variant="outline" className={`text-[10px] ${wf.theme.badge}`}>
                              Native AI Agent Workflow
                            </Badge>
                          </div>
                          <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium hidden sm:inline">
                            Antigravity • Cursor • Copilot • Roo Code
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-0.5">
                          <div className={`p-3 rounded-lg bg-white/90 dark:bg-zinc-900/80 border ${wf.theme.stepBorder} space-y-1.5 shadow-2xs`}>
                            <div className="flex items-center gap-2">
                              <span className={`w-5 h-5 rounded-full font-bold text-[10px] flex items-center justify-center shrink-0 ${wf.theme.stepBadge}`}>
                                1
                              </span>
                              <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100">
                                Kirim ke Agent Panel
                              </span>
                            </div>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-[11px]">
                              {wf.step1}
                            </p>
                          </div>

                          <div className={`p-3 rounded-lg bg-white/90 dark:bg-zinc-900/80 border ${wf.theme.stepBorder} space-y-1.5 shadow-2xs`}>
                            <div className="flex items-center gap-2">
                              <span className={`w-5 h-5 rounded-full font-bold text-[10px] flex items-center justify-center shrink-0 ${wf.theme.stepBadge}`}>
                                2
                              </span>
                              <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100">
                                Otomasi CLI &amp; Berkas
                              </span>
                            </div>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-[11px]">
                              {wf.step2}
                            </p>
                          </div>

                          <div className={`p-3 rounded-lg bg-white/90 dark:bg-zinc-900/80 border ${wf.theme.stepBorder} space-y-1.5 shadow-2xs`}>
                            <div className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full font-bold text-[10px] flex items-center justify-center shrink-0 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                                3
                              </span>
                              <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100">
                                Review Diff &amp; Checkpoint
                              </span>
                            </div>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-[11px]">
                              {wf.step3}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* KONTEN BERDASARKAN MODE: JALUR BERTAHAP vs ALL-IN-ONE */}
                  {promptViewMode === "stepped" ? (
                    <div className="space-y-6 pt-1">
                      {/* Stepped Navigation Header Bar (5 Tabs) */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="font-semibold flex items-center gap-1.5">
                            <span>Pilih Tahap Pengerjaan Praktek:</span>
                          </span>
                          <span className="font-mono text-[11px]">
                            Tahap {steppedPromptIndex + 1} dari {currentModule.lab.aiPromptTemplate.steppedPrompts.length}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs scrollbar-thin">
                          {currentModule.lab.aiPromptTemplate.steppedPrompts.map((st, idx) => (
                            <button
                              key={st.stepNumber}
                              type="button"
                              onClick={() => {
                                setSteppedPromptIndex(idx);
                                const el = document.getElementById("stepped-lab-flow");
                                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                              }}
                              className={`px-3.5 py-2.5 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-2.5 shrink-0 border text-xs cursor-pointer ${
                                steppedPromptIndex === idx
                                  ? "bg-white dark:bg-zinc-800 text-indigo-700 dark:text-indigo-300 border-indigo-400 dark:border-indigo-600 shadow-md ring-2 ring-indigo-500/20"
                                  : "bg-zinc-50 dark:bg-zinc-900/60 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                              }`}
                            >
                              <span className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 ${
                                steppedPromptIndex === idx
                                  ? "bg-indigo-600 text-white"
                                  : "bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300"
                              }`}>
                                {st.stepNumber}
                              </span>
                              <span>{st.badge}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Detail Tahap Aktif */}
                      {(() => {
                        const currentStep = currentModule.lab.aiPromptTemplate.steppedPrompts[steppedPromptIndex] || currentModule.lab.aiPromptTemplate.steppedPrompts[0];
                        const totalSteps = currentModule.lab.aiPromptTemplate.steppedPrompts.length;

                        return (
                          <div className="space-y-5">
                            {/* Header Ringkasan Tahap */}
                            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-zinc-900/90 border border-indigo-100 dark:border-zinc-800 space-y-3 shadow-xs">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                                <div className="flex flex-wrap items-center gap-2">
                                  <Badge className="bg-indigo-600 text-white font-mono text-xs px-2.5 py-0.5">
                                    Tahap {currentStep.stepNumber} dari {totalSteps}
                                  </Badge>
                                  <h4 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                                    {currentStep.title}
                                  </h4>
                                </div>
                                <Badge variant="outline" className="text-xs font-mono py-1 px-2.5 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 self-start sm:self-auto">
                                  {currentStep.badge}
                                </Badge>
                              </div>

                              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                {currentStep.description}
                              </p>

                              <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-zinc-100 dark:border-zinc-800">
                                <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                                  <Code className="w-3.5 h-3.5 text-indigo-500" /> Target Berkas:
                                </span>
                                {currentStep.targetFiles.map((file) => (
                                  <code
                                    key={file}
                                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-indigo-50/80 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800"
                                  >
                                    {file}
                                  </code>
                                ))}
                              </div>
                            </div>

                            {/* BLOK 1: TINDAKAN MANUAL MAHASISWA vs OTOMASI AI */}
                            {currentStep.manualAction?.required ? (
                              <div className="rounded-2xl border-2 border-amber-300 dark:border-amber-800/80 bg-amber-50/60 dark:bg-amber-950/20 p-4 sm:p-5 space-y-4 shadow-xs">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-200 dark:border-amber-900/60 pb-3">
                                  <div className="flex items-center gap-2.5">
                                    <span className="px-2.5 py-1 rounded-md bg-amber-500 text-white text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-2xs">
                                      <span>🛠️</span>
                                      <span>Langkah 1: Aksi Manual Mahasiswa</span>
                                    </span>
                                    <span className="text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200">
                                      {currentStep.manualAction.title}
                                    </span>
                                  </div>
                                  {currentStep.manualAction.location && (
                                    <Badge variant="outline" className="text-[11px] font-mono bg-white/80 dark:bg-zinc-900/80 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 self-start sm:self-auto">
                                      📍 {currentStep.manualAction.location}
                                    </Badge>
                                  )}
                                </div>

                                <p className="text-xs sm:text-sm text-amber-950 dark:text-amber-200/90 leading-relaxed">
                                  {currentStep.manualAction.description}
                                </p>

                                {currentStep.manualAction.codeSnippet && (
                                  <div className="space-y-1.5">
                                    <div className="flex items-center justify-between text-[11px] text-amber-800 dark:text-amber-300 font-semibold">
                                      <span>Skrip yang wajib disalin &amp; dijalankan di {currentStep.manualAction.location}:</span>
                                    </div>
                                    <VsCodeSnippet
                                      code={currentStep.manualAction.codeSnippet.code}
                                      language={currentStep.manualAction.codeSnippet.language}
                                    />
                                  </div>
                                )}

                                {/* Interactive Simulator jika simulatorKey === "github-oauth-setup" */}
                                {currentStep.manualAction.simulatorKey === "github-oauth-setup" && (
                                  <div className="pt-1">
                                    {(() => {
                                      const vizKey = "github-oauth-setup-guide";
                                      const isExpanded = !!expandedVisualizers[vizKey];

                                      return (
                                        <div className="space-y-3">
                                          <button
                                            type="button"
                                            onClick={() => toggleVisualizer(vizKey)}
                                            className={`w-full group flex items-center justify-between p-3.5 sm:p-4 rounded-xl border transition-all duration-200 text-left cursor-pointer ${
                                              isExpanded
                                                ? "bg-indigo-50/90 dark:bg-indigo-950/50 border-indigo-500 dark:border-indigo-500 shadow-md ring-2 ring-indigo-500/20"
                                                : "bg-white dark:bg-zinc-800 border-amber-300 dark:border-zinc-700 hover:border-indigo-400 dark:hover:border-indigo-500/50 hover:bg-indigo-50/40 dark:hover:bg-zinc-800 shadow-xs"
                                            }`}
                                          >
                                            <div className="flex items-center gap-3">
                                              <div className={`p-2 rounded-lg transition-colors ${
                                                isExpanded
                                                  ? "bg-indigo-600 text-white"
                                                  : "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white"
                                              }`}>
                                                <Sparkles className="w-4 h-4" />
                                              </div>
                                              <div>
                                                <div className="text-xs sm:text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                                                  <span>Simulasi Panduan: Konfigurasi Dashboard GitHub &amp; Supabase Studio</span>
                                                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                                                    Interactive Lab Guide
                                                  </span>
                                                </div>
                                                <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-normal mt-0.5">
                                                  {isExpanded
                                                    ? "Klik untuk melipat panel simulasi dashboard"
                                                    : "Buka panduan visual interaktif pendaftaran OAuth App di GitHub Developer Settings & penyambungan kredensial ke Supabase Studio"}
                                                </p>
                                              </div>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 shrink-0">
                                              <span className="hidden sm:inline">{isExpanded ? "Tutup Simulasi" : "Buka Panduan Visual"}</span>
                                              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                                            </div>
                                          </button>

                                          <AnimatePresence>
                                            {isExpanded && (
                                              <motion.div
                                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                                animate={{ opacity: 1, height: "auto", marginTop: 14 }}
                                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                                transition={{ duration: 0.35, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                              >
                                                <GithubOauthSetupSimulator />
                                              </motion.div>
                                            )}
                                          </AnimatePresence>
                                        </div>
                                      );
                                    })()}
                                  </div>
                                )}

                                {/* Interactive Simulator jika simulatorKey === "supabase-auth-config" */}
                                {currentStep.manualAction.simulatorKey === "supabase-auth-config" && (
                                  <div className="pt-1">
                                    {(() => {
                                      const vizKey = `supabase-auth-config-guide-${currentStep.stepNumber}`;
                                      const isExpanded = !!expandedVisualizers[vizKey];

                                      return (
                                        <div className="space-y-3">
                                          <button
                                            type="button"
                                            onClick={() => toggleVisualizer(vizKey)}
                                            className={`w-full group flex items-center justify-between p-3.5 sm:p-4 rounded-xl border transition-all duration-200 text-left cursor-pointer ${
                                              isExpanded
                                                ? "bg-emerald-50/90 dark:bg-emerald-950/50 border-emerald-500 dark:border-emerald-500 shadow-md ring-2 ring-emerald-500/20"
                                                : "bg-white dark:bg-zinc-800 border-amber-300 dark:border-zinc-700 hover:border-emerald-400 dark:hover:border-emerald-500/50 hover:bg-emerald-50/40 dark:hover:bg-zinc-800 shadow-xs"
                                            }`}
                                          >
                                            <div className="flex items-center gap-3">
                                              <div className={`p-2 rounded-lg transition-colors ${
                                                isExpanded
                                                  ? "bg-emerald-600 text-white"
                                                  : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white"
                                              }`}>
                                                <Sparkles className="w-4 h-4" />
                                              </div>
                                              <div>
                                                <div className="text-xs sm:text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                                                  <span>Simulasi Panduan: Konfigurasi Supabase Studio (Auth &amp; URL Redirect)</span>
                                                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                                                    Interactive Lab Guide
                                                  </span>
                                                </div>
                                                <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-normal mt-0.5">
                                                  {isExpanded
                                                    ? "Klik untuk melipat panel simulasi dashboard Supabase"
                                                    : "Buka panduan visual interaktif pengaturan Site URL, Redirect Whitelist, dan toggle Confirm email di Supabase Studio"}
                                                </p>
                                              </div>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
                                              <span className="hidden sm:inline">{isExpanded ? "Tutup Simulasi" : "Buka Panduan Visual"}</span>
                                              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                                            </div>
                                          </button>

                                          <AnimatePresence>
                                            {isExpanded && (
                                              <motion.div
                                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                                animate={{ opacity: 1, height: "auto", marginTop: 14 }}
                                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                                transition={{ duration: 0.35, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                              >
                                                <SupabaseAuthConfigSimulator />
                                              </motion.div>
                                            )}
                                          </AnimatePresence>
                                        </div>
                                      );
                                    })()}
                                  </div>
                                )}

                                {/* Interactive Simulator jika simulatorKey === "supabase-sql-editor" */}
                                {currentStep.manualAction.simulatorKey === "supabase-sql-editor" && (
                                  <div className="pt-1">
                                    {(() => {
                                      const vizKey = `supabase-sql-editor-guide-${currentStep.stepNumber}`;
                                      const isExpanded = !!expandedVisualizers[vizKey];

                                      return (
                                        <div className="space-y-3">
                                          <button
                                            type="button"
                                            onClick={() => toggleVisualizer(vizKey)}
                                            className={`w-full group flex items-center justify-between p-3.5 sm:p-4 rounded-xl border transition-all duration-200 text-left cursor-pointer ${
                                              isExpanded
                                                ? "bg-emerald-50/90 dark:bg-emerald-950/50 border-emerald-500 dark:border-emerald-500 shadow-md ring-2 ring-emerald-500/20"
                                                : "bg-white dark:bg-zinc-800 border-amber-300 dark:border-zinc-700 hover:border-emerald-400 dark:hover:border-emerald-500/50 hover:bg-emerald-50/40 dark:hover:bg-zinc-800 shadow-xs"
                                            }`}
                                          >
                                            <div className="flex items-center gap-3">
                                              <div className={`p-2 rounded-lg transition-colors ${
                                                isExpanded
                                                  ? "bg-emerald-600 text-white"
                                                  : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white"
                                              }`}>
                                                <Sparkles className="w-4 h-4" />
                                              </div>
                                              <div>
                                                <div className="text-xs sm:text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                                                  <span>Simulasi Panduan: Supabase SQL Editor &amp; Database Trigger</span>
                                                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                                                    Interactive Lab Guide
                                                  </span>
                                                </div>
                                                <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-normal mt-0.5">
                                                  {isExpanded
                                                    ? "Klik untuk melipat panel simulasi SQL Editor"
                                                    : "Buka panduan visual interaktif eksekusi DDL, verifikasi tabel public.profiles, dan pengecekan trigger di Supabase"}
                                                </p>
                                              </div>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
                                              <span className="hidden sm:inline">{isExpanded ? "Tutup Simulasi" : "Buka Panduan Visual"}</span>
                                              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                                            </div>
                                          </button>

                                          <AnimatePresence>
                                            {isExpanded && (
                                              <motion.div
                                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                                animate={{ opacity: 1, height: "auto", marginTop: 14 }}
                                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                                transition={{ duration: 0.35, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                              >
                                                <SupabaseSqlEditorSimulator />
                                              </motion.div>
                                            )}
                                          </AnimatePresence>
                                        </div>
                                      );
                                    })()}
                                  </div>
                                )}

                                {/* Interactive Simulator jika simulatorKey === "supabase-api-keys" */}
                                {currentStep.manualAction.simulatorKey === "supabase-api-keys" && (
                                  <div className="pt-1">
                                    {(() => {
                                      const vizKey = `supabase-api-keys-guide-${currentStep.stepNumber}`;
                                      const isExpanded = !!expandedVisualizers[vizKey];

                                      return (
                                        <div className="space-y-3">
                                          <button
                                            type="button"
                                            onClick={() => toggleVisualizer(vizKey)}
                                            className={`w-full group flex items-center justify-between p-3.5 sm:p-4 rounded-xl border transition-all duration-200 text-left cursor-pointer ${
                                              isExpanded
                                                ? "bg-indigo-50/90 dark:bg-indigo-950/50 border-indigo-500 dark:border-indigo-500 shadow-md ring-2 ring-indigo-500/20"
                                                : "bg-white dark:bg-zinc-800 border-amber-300 dark:border-zinc-700 hover:border-indigo-400 dark:hover:border-indigo-500/50 hover:bg-indigo-50/40 dark:hover:bg-zinc-800 shadow-xs"
                                            }`}
                                          >
                                            <div className="flex items-center gap-3">
                                              <div className={`p-2 rounded-lg transition-colors ${
                                                isExpanded
                                                  ? "bg-indigo-600 text-white"
                                                  : "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white"
                                              }`}>
                                                <Sparkles className="w-4 h-4" />
                                              </div>
                                              <div>
                                                <div className="text-xs sm:text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                                                  <span>Simulasi Panduan: Supabase API Keys &amp; Bahaya Kebocoran Kunci Rahasia</span>
                                                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                                                    Interactive Lab Guide
                                                  </span>
                                                </div>
                                                <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-normal mt-0.5">
                                                  {isExpanded
                                                    ? "Klik untuk melipat panel simulasi API Keys"
                                                    : "Buka panduan visual interaktif perbedaan anon public vs service_role secret dan simulasi eksploitasi RLS"}
                                                </p>
                                              </div>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 shrink-0">
                                              <span className="hidden sm:inline">{isExpanded ? "Tutup Simulasi" : "Buka Panduan Visual"}</span>
                                              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                                            </div>
                                          </button>

                                          <AnimatePresence>
                                            {isExpanded && (
                                              <motion.div
                                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                                animate={{ opacity: 1, height: "auto", marginTop: 14 }}
                                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                                transition={{ duration: 0.35, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                              >
                                                <SupabaseApiKeysSimulator />
                                              </motion.div>
                                            )}
                                          </AnimatePresence>
                                        </div>
                                      );
                                    })()}
                                  </div>
                                )}

                                {/* Interactive Simulator jika simulatorKey === "magic-link-inbox" */}
                                {currentStep.manualAction.simulatorKey === "magic-link-inbox" && (
                                  <div className="pt-1">
                                    {(() => {
                                      const vizKey = `magic-link-inbox-guide-${currentStep.stepNumber}`;
                                      const isExpanded = !!expandedVisualizers[vizKey];

                                      return (
                                        <div className="space-y-3">
                                          <button
                                            type="button"
                                            onClick={() => toggleVisualizer(vizKey)}
                                            className={`w-full group flex items-center justify-between p-3.5 sm:p-4 rounded-xl border transition-all duration-200 text-left cursor-pointer ${
                                              isExpanded
                                                ? "bg-indigo-50/90 dark:bg-indigo-950/50 border-indigo-500 dark:border-indigo-500 shadow-md ring-2 ring-indigo-500/20"
                                                : "bg-white dark:bg-zinc-800 border-amber-300 dark:border-zinc-700 hover:border-indigo-400 dark:hover:border-indigo-500/50 hover:bg-indigo-50/40 dark:hover:bg-zinc-800 shadow-xs"
                                            }`}
                                          >
                                            <div className="flex items-center gap-3">
                                              <div className={`p-2 rounded-lg transition-colors ${
                                                isExpanded
                                                  ? "bg-indigo-600 text-white"
                                                  : "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white"
                                              }`}>
                                                <Sparkles className="w-4 h-4" />
                                              </div>
                                              <div>
                                                <div className="text-xs sm:text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                                                  <span>Simulasi Panduan: Magic Link OTP &amp; InBucket Webmail Viewer</span>
                                                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                                                    Interactive Lab Guide
                                                  </span>
                                                </div>
                                                <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-normal mt-0.5">
                                                  {isExpanded
                                                    ? "Klik untuk melipat panel simulasi email"
                                                    : "Buka panduan visual interaktif simulasi email masuk, uji coba klik Magic Link, dan inspeksi token PKCE"}
                                                </p>
                                              </div>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 shrink-0">
                                              <span className="hidden sm:inline">{isExpanded ? "Tutup Simulasi" : "Buka Panduan Visual"}</span>
                                              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                                            </div>
                                          </button>

                                          <AnimatePresence>
                                            {isExpanded && (
                                              <motion.div
                                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                                animate={{ opacity: 1, height: "auto", marginTop: 14 }}
                                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                                transition={{ duration: 0.35, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                              >
                                                <MagicLinkInboxSimulator />
                                              </motion.div>
                                            )}
                                          </AnimatePresence>
                                        </div>
                                      );
                                    })()}
                                  </div>
                                )}

                                {/* Interactive Simulator jika simulatorKey === "nim-auth-architecture" */}
                                {currentStep.manualAction.simulatorKey === "nim-auth-architecture" && (
                                  <div className="pt-1">
                                    {(() => {
                                      const vizKey = `nim-auth-architecture-guide-${currentStep.stepNumber}`;
                                      const isExpanded = !!expandedVisualizers[vizKey];

                                      return (
                                        <div className="space-y-3">
                                          <button
                                            type="button"
                                            onClick={() => toggleVisualizer(vizKey)}
                                            className={`w-full group flex items-center justify-between p-3.5 sm:p-4 rounded-xl border transition-all duration-200 text-left cursor-pointer ${
                                              isExpanded
                                                ? "bg-indigo-50/90 dark:bg-indigo-950/50 border-indigo-500 dark:border-indigo-500 shadow-md ring-2 ring-indigo-500/20"
                                                : "bg-white dark:bg-zinc-800 border-amber-300 dark:border-zinc-700 hover:border-indigo-400 dark:hover:border-indigo-500/50 hover:bg-indigo-50/40 dark:hover:bg-zinc-800 shadow-xs"
                                            }`}
                                          >
                                            <div className="flex items-center gap-3">
                                              <div className={`p-2 rounded-lg transition-colors ${
                                                isExpanded
                                                  ? "bg-indigo-600 text-white"
                                                  : "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white"
                                              }`}>
                                                <GraduationCap className="w-4 h-4" />
                                              </div>
                                              <div>
                                                <div className="text-xs sm:text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                                                  <span>Simulasi Panduan: Arsitektur Login NIM Institusi &amp; Dual-Identifier</span>
                                                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                                                    Academic Architecture Guide
                                                  </span>
                                                </div>
                                                <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-normal mt-0.5">
                                                  {isExpanded
                                                    ? "Klik untuk melipat panel simulasi autentikasi NIM"
                                                    : "Buka panduan visual interaktif bagaimana platform kampus memetakan NIM ke Supabase Auth secara transparan"}
                                                </p>
                                              </div>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 shrink-0">
                                              <span className="hidden sm:inline">{isExpanded ? "Tutup Simulasi" : "Buka Panduan Visual"}</span>
                                              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                                            </div>
                                          </button>

                                          <AnimatePresence>
                                            {isExpanded && (
                                              <motion.div
                                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                                animate={{ opacity: 1, height: "auto", marginTop: 14 }}
                                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                                transition={{ duration: 0.35, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                              >
                                                <NimAuthArchitectureSimulator />
                                              </motion.div>
                                            )}
                                          </AnimatePresence>
                                        </div>
                                      );
                                    })()}
                                  </div>
                                )}

                                {/* Interactive Simulator jika simulatorKey === "cloudinary-console" atau "cloudinary-upload-preset" atau "cloudinary-media-library" */}
                                {(currentStep.manualAction.simulatorKey === "cloudinary-console" ||
                                  currentStep.manualAction.simulatorKey === "cloudinary-upload-preset" ||
                                  currentStep.manualAction.simulatorKey === "cloudinary-media-library") && (
                                  <div className="pt-1">
                                    {(() => {
                                      const vizKey = `cloudinary-guide-${currentStep.stepNumber}`;
                                      const isExpanded = !!expandedVisualizers[vizKey];

                                      const initialTab =
                                        currentStep.manualAction.simulatorKey === "cloudinary-upload-preset"
                                          ? "presets"
                                          : currentStep.manualAction.simulatorKey === "cloudinary-media-library"
                                          ? "media_library"
                                          : "credentials";

                                      const title =
                                        currentStep.manualAction.simulatorKey === "cloudinary-upload-preset"
                                          ? "Simulasi Panduan: Cloudinary Console (Upload Presets & Signing Mode)"
                                          : currentStep.manualAction.simulatorKey === "cloudinary-media-library"
                                          ? "Simulasi Panduan: Cloudinary Console (Media Library & Dynamic Delivery URL)"
                                          : "Simulasi Panduan: Cloudinary Console (Dashboard, API Keys & .env.local)";

                                      const subtitle =
                                        currentStep.manualAction.simulatorKey === "cloudinary-upload-preset"
                                          ? "Buka panduan visual interaktif pembuatan Unsigned Upload Preset untuk <CldUploadWidget> direct client upload"
                                          : currentStep.manualAction.simulatorKey === "cloudinary-media-library"
                                          ? "Buka panduan visual interaktif inspeksi aset, simulasi transformasi on-the-fly, dan optimasi f_auto/q_auto"
                                          : "Buka panduan visual interaktif menemukan Cloud Name, API Key, API Secret, dan konfigurasi .env.local";

                                      return (
                                        <div className="space-y-3">
                                          <button
                                            type="button"
                                            onClick={() => toggleVisualizer(vizKey)}
                                            className={`w-full group flex items-center justify-between p-3.5 sm:p-4 rounded-xl border transition-all duration-200 text-left cursor-pointer ${
                                              isExpanded
                                                ? "bg-blue-50/90 dark:bg-blue-950/50 border-blue-500 dark:border-blue-500 shadow-md ring-2 ring-blue-500/20"
                                                : "bg-white dark:bg-zinc-800 border-amber-300 dark:border-zinc-700 hover:border-blue-400 dark:hover:border-blue-500/50 hover:bg-blue-50/40 dark:hover:bg-zinc-800 shadow-xs"
                                            }`}
                                          >
                                            <div className="flex items-center gap-3">
                                              <div className={`p-2 rounded-lg transition-colors ${
                                                isExpanded
                                                  ? "bg-blue-600 text-white"
                                                  : "bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white"
                                              }`}>
                                                <Sparkles className="w-4 h-4" />
                                              </div>
                                              <div>
                                                <div className="text-xs sm:text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                                                  <span>{title}</span>
                                                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                                                    Interactive Cloudinary Guide
                                                  </span>
                                                </div>
                                                <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-normal mt-0.5">
                                                  {isExpanded
                                                    ? "Klik untuk melipat panel simulasi Cloudinary Console"
                                                    : subtitle}
                                                </p>
                                              </div>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 shrink-0">
                                              <span className="hidden sm:inline">{isExpanded ? "Tutup Simulasi" : "Buka Panduan Visual"}</span>
                                              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                                            </div>
                                          </button>

                                          <AnimatePresence>
                                            {isExpanded && (
                                              <motion.div
                                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                                animate={{ opacity: 1, height: "auto", marginTop: 14 }}
                                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                                transition={{ duration: 0.35, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                              >
                                                <CloudinaryDashboardSimulator initialTab={initialTab} />
                                              </motion.div>
                                            )}
                                          </AnimatePresence>
                                        </div>
                                      );
                                    })()}
                                  </div>
                                )}

                                {/* Interactive Simulator jika simulatorKey === "supabase-realtime-studio" */}
                                {currentStep.manualAction.simulatorKey === "supabase-realtime-studio" && (
                                  <div className="pt-1">
                                    {(() => {
                                      const vizKey = `supabase-realtime-guide-${currentStep.stepNumber}`;
                                      const isExpanded = !!expandedVisualizers[vizKey];

                                      return (
                                        <div className="space-y-3">
                                          <button
                                            type="button"
                                            onClick={() => toggleVisualizer(vizKey)}
                                            className={`w-full group flex items-center justify-between p-3.5 sm:p-4 rounded-xl border transition-all duration-200 text-left cursor-pointer ${
                                              isExpanded
                                                ? "bg-emerald-50/90 dark:bg-emerald-950/50 border-emerald-500 dark:border-emerald-500 shadow-md ring-2 ring-emerald-500/20"
                                                : "bg-white dark:bg-zinc-800 border-amber-300 dark:border-zinc-700 hover:border-emerald-400 dark:hover:border-emerald-500/50 hover:bg-emerald-50/40 dark:hover:bg-zinc-800 shadow-xs"
                                            }`}
                                          >
                                            <div className="flex items-center gap-3">
                                              <div className={`p-2 rounded-lg transition-colors ${
                                                isExpanded
                                                  ? "bg-emerald-600 text-white"
                                                  : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white"
                                              }`}>
                                                <Radio className="w-4 h-4" />
                                              </div>
                                              <div>
                                                <div className="text-xs sm:text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                                                  <span>Simulasi Panduan: Supabase Studio (Database Publications &amp; Realtime Inspector)</span>
                                                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                                                    Interactive Realtime Guide
                                                  </span>
                                                </div>
                                                <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-normal mt-0.5">
                                                  {isExpanded
                                                    ? "Klik untuk melipat panel simulasi Supabase Realtime"
                                                    : "Buka panduan visual interaktif pendaftaran tabel tasks ke publikasi supabase_realtime dan uji coba live WebSocket inspector"}
                                                </p>
                                              </div>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
                                              <span className="hidden sm:inline">{isExpanded ? "Tutup Simulasi" : "Buka Panduan Visual"}</span>
                                              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                                            </div>
                                          </button>

                                          <AnimatePresence>
                                            {isExpanded && (
                                              <motion.div
                                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                                animate={{ opacity: 1, height: "auto", marginTop: 14 }}
                                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                                transition={{ duration: 0.35, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                              >
                                                <SupabaseRealtimeStudioSimulator />
                                              </motion.div>
                                            )}
                                          </AnimatePresence>
                                        </div>
                                      );
                                    })()}
                                  </div>
                                )}

                                {/* Interactive Simulator Persis Tampilan Vercel Dashboard */}
                                {currentStep.manualAction.simulatorKey?.startsWith("vercel-dashboard-") && (
                                  <div className="pt-1">
                                    {(() => {
                                      const rawTab = currentStep.manualAction.simulatorKey.replace("vercel-dashboard-", "");
                                      const initialTab: VercelSimTab =
                                        rawTab === "import" || rawTab === "env" || rawTab === "region" || rawTab === "deployments" || rawTab === "logs"
                                          ? rawTab
                                          : "env";
                                      const vizKey = `vercel-dash-${currentStep.stepNumber}-${initialTab}`;
                                      const isExpanded = !expandedVisualizers[vizKey];

                                      return (
                                        <div className="space-y-3">
                                          <button
                                            type="button"
                                            onClick={() => toggleVisualizer(vizKey)}
                                            className={`w-full group flex items-center justify-between p-3.5 sm:p-4 rounded-xl border transition-all duration-200 text-left cursor-pointer ${
                                              isExpanded
                                                ? "bg-cyan-50/90 dark:bg-cyan-950/40 border-cyan-500 shadow-md ring-2 ring-cyan-500/20"
                                                : "bg-white dark:bg-zinc-800 border-amber-300 dark:border-zinc-700 hover:border-cyan-400 shadow-xs"
                                            }`}
                                          >
                                            <div className="flex items-center gap-3">
                                              <div className={`p-2 rounded-lg transition-colors ${
                                                isExpanded
                                                  ? "bg-zinc-900 dark:bg-white text-white dark:text-black"
                                                  : "bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-white"
                                              }`}>
                                                <Rocket className="w-4 h-4" />
                                              </div>
                                              <div>
                                                <div className="text-xs sm:text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                                                  <span>Simulator Persis Vercel Dashboard (▲ Interaktif)</span>
                                                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20">
                                                    Interactive Vercel UI
                                                  </span>
                                                </div>
                                                <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-normal mt-0.5">
                                                  {isExpanded
                                                    ? "Praktikkan klik demi klik tampilan asli Vercel sebelum menerapkannya di akun cloud Anda (klik untuk melipat)"
                                                    : "Klik untuk membuka simulasi tampilan Vercel Dashboard"}
                                                </p>
                                              </div>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300 shrink-0">
                                              <span className="hidden sm:inline">{isExpanded ? "Lipat Simulasi" : "Buka Simulasi"}</span>
                                              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                                            </div>
                                          </button>

                                          <AnimatePresence>
                                            {isExpanded && (
                                              <motion.div
                                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                                animate={{ opacity: 1, height: "auto", marginTop: 14 }}
                                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                                transition={{ duration: 0.35, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                              >
                                                <VercelDashboardSimulator key={vizKey} initialTab={initialTab} />
                                              </motion.div>
                                            )}
                                          </AnimatePresence>
                                        </div>
                                      );
                                    })()}
                                  </div>
                                )}

                                {currentStep.manualAction.note && (
                                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                                    <span className="leading-relaxed">{currentStep.manualAction.note}</span>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div className="rounded-2xl border border-emerald-300 dark:border-emerald-800/60 bg-emerald-50/60 dark:bg-emerald-950/20 p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs">
                                <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                                  <CheckCircle2 className="w-5 h-5" />
                                </div>
                                <div className="space-y-1">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-600 text-white">
                                      ✨ 100% Diotomasi oleh AI Agent
                                    </span>
                                    <h5 className="font-bold text-xs sm:text-sm text-emerald-950 dark:text-emerald-200">
                                      Tidak Ada Langkah Koding Manual
                                    </h5>
                                  </div>
                                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                    {currentStep.manualAction?.description || "Mahasiswa tidak perlu mengetik atau menyalin kode secara manual untuk tahap ini. Cukup salin Formula Prompt AI di bawah ke panel AI Agent (Cursor / Antigravity / Copilot) di IDE Anda, dan AI Agent akan merakit seluruh berkas kode secara mandiri."}
                                  </p>
                                </div>
                              </div>
                            )}

                            {/* BLOK 2: EKSEKUSI PROMPT AI AGENT */}
                            <div className="rounded-2xl border border-indigo-200 dark:border-indigo-800/80 bg-white dark:bg-zinc-900/90 p-4 sm:p-5 space-y-4 shadow-xs">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-indigo-100 dark:border-zinc-800 pb-3">
                                <div className="flex items-center gap-2.5">
                                  <span className="px-2.5 py-1 rounded-md bg-indigo-600 text-white text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-2xs">
                                    <span>🤖</span>
                                    <span>Langkah {currentStep.manualAction?.required ? 2 : 1}: Eksekusi AI Agent</span>
                                  </span>
                                  <span className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-zinc-100">
                                    Formula Prompt AI Teruji (Tahap {currentStep.stepNumber})
                                  </span>
                                </div>
                                <span className="text-xs text-zinc-500 hidden sm:inline">
                                  Salin ke Antigravity / Cursor / Copilot
                                </span>
                              </div>

                              <VsCodePrompt
                                role={currentModule.lab.aiPromptTemplate.role}
                                prompt={currentStep.prompt}
                                tip={currentStep.tip || currentModule.lab.aiPromptTemplate.tip}
                              />

                              {currentStep.outcome && (
                                <PromptOutcomeCard outcome={currentStep.outcome} />
                              )}
                            </div>

                            {/* BLOK 3: CHECKPOINT PENGUJIAN & VERIFIKASI */}
                            <div className="rounded-2xl border border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 sm:p-5 space-y-4 shadow-xs">
                              <div className="flex items-center gap-2.5 border-b border-emerald-200 dark:border-emerald-900/50 pb-3">
                                <span className="px-2.5 py-1 rounded-md bg-emerald-600 text-white text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-2xs">
                                  <span>🧪</span>
                                  <span>Langkah {currentStep.manualAction?.required ? 3 : 2}: Checkpoint &amp; Verifikasi</span>
                                </span>
                                <span className="text-xs font-bold text-emerald-950 dark:text-emerald-200">
                                  Pengujian Langsung di Browser &amp; Database
                                </span>
                              </div>

                              <div className="space-y-2">
                                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                                  {currentStep.checkpoint}
                                </p>
                              </div>

                              {/* Stepper Navigation Footer Buttons */}
                              <div className="flex items-center justify-between pt-3 border-t border-emerald-200 dark:border-emerald-900/50">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  disabled={steppedPromptIndex === 0}
                                  onClick={() => {
                                    setSteppedPromptIndex((prev) => Math.max(0, prev - 1));
                                    const el = document.getElementById("stepped-lab-flow");
                                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                                  }}
                                  className="text-xs h-9 gap-1.5 cursor-pointer"
                                >
                                  <ChevronLeft className="w-4 h-4" />
                                  <span>Tahap Sebelumnya</span>
                                </Button>

                                <span className="text-xs font-mono font-bold text-zinc-600 dark:text-zinc-400">
                                  Tahap {currentStep.stepNumber} / {totalSteps}
                                </span>

                                {steppedPromptIndex < totalSteps - 1 ? (
                                  <Button
                                    variant="default"
                                    size="sm"
                                    onClick={() => {
                                      setSteppedPromptIndex((prev) => Math.min(totalSteps - 1, prev + 1));
                                      const el = document.getElementById("stepped-lab-flow");
                                      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                                    }}
                                    className="text-xs h-9 gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer font-bold"
                                  >
                                    <span>Lanjut ke Tahap {steppedPromptIndex + 2}</span>
                                    <ChevronRight className="w-4 h-4" />
                                  </Button>
                                ) : (
                                  <Button
                                    variant="default"
                                    size="sm"
                                    onClick={() => handleTabChange("mission")}
                                    className="text-xs h-9 gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer font-bold shadow-sm"
                                  >
                                    <CheckCircle2 className="w-4 h-4" />
                                    <span>Semua {totalSteps} Tahap Tuntas! Lanjut ke Misi Proyek</span>
                                    <ArrowRight className="w-4 h-4" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  ) : (
                    /* MODE ALL-IN-ONE */
                    (() => {
                      const steps = currentModule.lab.aiPromptTemplate.steppedPrompts || [];
                      const manualSteps = steps.filter((s) => s.manualAction?.required && s.manualAction);
                      const uniqueFileCount = Array.from(
                        new Set(steps.flatMap((s) => s.targetFiles))
                      ).length;

                      return (
                        <div className="space-y-5 pt-1">
                          <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
                            <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">
                              <strong>Mode All-in-One Aktif:</strong> Prompt di bawah ini menginstruksikan AI Agent untuk merakit keseluruhan solusi Pertemuan {currentModule.weekNumber} ({steps.length} tahap terpadu{uniqueFileCount > 0 ? `, ~${uniqueFileCount} target berkas` : ""}) sekaligus.
                              {manualSteps.length > 0
                                ? ` Sebelum menjalankan prompt, pastikan ${manualSteps.length} prasyarat manual pada kotak di bawah telah dikonfigurasi.`
                                : ""}{" "}
                              Anda dapat beralih ke <strong>Jalur Bertahap</strong> kapan saja jika ingin membangun dan menguji fitur langkah demi langkah.
                            </span>
                          </div>

                          {manualSteps.length > 0 && (
                            <div className="rounded-2xl border-2 border-amber-300 dark:border-amber-800/80 bg-amber-50/50 dark:bg-amber-950/20 p-4 sm:p-5 space-y-3">
                              <div className="flex items-center gap-2">
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-500 text-white">
                                  🛠️ Prasyarat Manual
                                </span>
                                <h5 className="font-bold text-xs sm:text-sm text-amber-950 dark:text-amber-200">
                                  Eksekusi Sebelum Menjalankan Prompt AI
                                </h5>
                              </div>
                              <ul className="text-xs text-amber-900 dark:text-amber-300 space-y-2 list-disc pl-5">
                                {manualSteps.map((ms) => (
                                  <li key={ms.stepNumber} className="leading-relaxed">
                                    <strong>
                                      [Tahap {ms.stepNumber}] {ms.manualAction?.title}
                                      {ms.manualAction?.location ? ` (${ms.manualAction.location})` : ""}:
                                    </strong>{" "}
                                    {ms.manualAction?.description}
                                    {ms.manualAction?.note && (
                                      <span className="block mt-0.5 text-[11px] opacity-90">
                                        Catatan: {ms.manualAction.note}
                                      </span>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <VsCodePrompt
                            role={currentModule.lab.aiPromptTemplate.role}
                            prompt={currentModule.lab.aiPromptTemplate.prompt}
                            tip={currentModule.lab.aiPromptTemplate.tip}
                          />

                          {currentModule.lab.aiPromptTemplate.outcome && (
                            <PromptOutcomeCard outcome={currentModule.lab.aiPromptTemplate.outcome} />
                          )}
                        </div>
                      );
                    })()
                  )}
                </div>
              ) : (
                /* TAMPILAN STANDAR FORMULA PROMPT UNTUK MODUL TANPA STEPPED PROMPTS (MODUL 1-4) */
                <div id="ai-prompt-box" className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-indigo-500" />
                      <h4 className="text-base font-bold text-zinc-900 dark:text-white">
                        Formula Prompt AI Teruji
                      </h4>
                    </div>
                    <span className="text-xs text-zinc-500 hidden sm:inline">Format Editor Prompt VS Code</span>
                  </div>

                  {/* Alur Kerja Eksekusi AI Agent Terintegrasi di IDE (VS Code) */}
                  {(() => {
                    const wf = AI_AGENT_WORKFLOW[currentModule.id] || DEFAULT_AI_AGENT_WORKFLOW;
                    return (
                      <div className={`p-4 rounded-xl border ${wf.theme.border} ${wf.theme.bg} text-xs space-y-3 shadow-2xs`}>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-base">🤖</span>
                            <span className="font-bold text-zinc-900 dark:text-zinc-100">
                              Alur Kerja Eksekusi AI Agent di IDE (VS Code):
                            </span>
                            <Badge variant="outline" className={`text-[10px] ${wf.theme.badge}`}>
                              Native AI Agent Workflow
                            </Badge>
                          </div>
                          <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium hidden sm:inline">
                            Antigravity • Cursor • Copilot • Roo Code
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-0.5">
                          <div className={`p-3 rounded-lg bg-white/90 dark:bg-zinc-900/80 border ${wf.theme.stepBorder} space-y-1.5 shadow-2xs`}>
                            <div className="flex items-center gap-2">
                              <span className={`w-5 h-5 rounded-full font-bold text-[10px] flex items-center justify-center shrink-0 ${wf.theme.stepBadge}`}>
                                1
                              </span>
                              <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100">
                                Kirim ke Agent Panel
                              </span>
                            </div>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-[11px]">
                              {wf.step1}
                            </p>
                          </div>

                          <div className={`p-3 rounded-lg bg-white/90 dark:bg-zinc-900/80 border ${wf.theme.stepBorder} space-y-1.5 shadow-2xs`}>
                            <div className="flex items-center gap-2">
                              <span className={`w-5 h-5 rounded-full font-bold text-[10px] flex items-center justify-center shrink-0 ${wf.theme.stepBadge}`}>
                                2
                              </span>
                              <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100">
                                Otomasi CLI &amp; Berkas
                              </span>
                            </div>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-[11px]">
                              {wf.step2}
                            </p>
                          </div>

                          <div className={`p-3 rounded-lg bg-white/90 dark:bg-zinc-900/80 border ${wf.theme.stepBorder} space-y-1.5 shadow-2xs`}>
                            <div className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full font-bold text-[10px] flex items-center justify-center shrink-0 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                                3
                              </span>
                              <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100">
                                Review Diff &amp; Checkpoint
                              </span>
                            </div>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-[11px]">
                              {wf.step3}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  <VsCodePrompt
                    role={currentModule.lab.aiPromptTemplate.role}
                    prompt={currentModule.lab.aiPromptTemplate.prompt}
                    tip={currentModule.lab.aiPromptTemplate.tip}
                  />

                  {currentModule.lab.aiPromptTemplate.outcome && (
                    <PromptOutcomeCard outcome={currentModule.lab.aiPromptTemplate.outcome} />
                  )}
                </div>
              )}

              {/* Bottom Flow CTA: Proceed to Mission */}
              <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800">
                <div className="p-5 md:p-6 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-r from-emerald-50/80 via-white to-teal-50/80 dark:from-zinc-900 dark:via-zinc-900 dark:to-emerald-950/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5" />
                      Langkah Selanjutnya
                    </span>
                    <h4 className="text-base font-bold text-zinc-900 dark:text-white">
                      Kunci &amp; Kode Lab Sudah Teruji?
                    </h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      Terapkan hasil kode langsung ke repositori proyek akhir Anda pada branch mingguan.
                    </p>
                  </div>
                  <Button
                    type="button"
                    onClick={() => handleTabChange("mission")}
                    className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs h-10 px-5 rounded-xl shrink-0 shadow-sm cursor-pointer"
                  >
                    <span>Lanjut ke Misi Proyek</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: MISI PROYEK AKHIR (BOLA SALJU) */}
          {activeTab === "mission" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Mission Briefing Hero Card */}
              <div className="relative overflow-hidden rounded-2xl border border-indigo-200 dark:border-indigo-900/50 bg-gradient-to-br from-indigo-50/70 via-white to-indigo-50/30 dark:from-zinc-900 dark:via-zinc-900/90 dark:to-indigo-950/30 p-6 md:p-8 space-y-4 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <Target className="w-5 h-5" />
                    </span>
                    <Badge className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 text-xs font-semibold">
                      Target Capaian Mingguan
                    </Badge>
                  </div>
                  <Badge variant="outline" className="text-xs border-indigo-500/30 text-indigo-700 dark:text-indigo-300 bg-indigo-500/5 px-3 py-1 font-semibold flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-500" />
                    Reward: +{currentModule.xp} XP
                  </Badge>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl md:text-2xl font-black text-zinc-900 dark:text-white tracking-tight">
                    {currentModule.mission.taskTitle}
                  </h3>
                  <p className="text-sm md:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-3xl">
                    {currentModule.mission.taskDesc}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 text-xs text-indigo-800 dark:text-indigo-300 font-medium">
                  <span className="inline-block w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                  <span>
                    Metode Bola Salju: Dikerjakan langsung pada repositori proyek akhir Anda (tanpa membuat repositori baru).
                  </span>
                </div>
              </div>

              {/* Git Branch & Merge Workflow Guide */}
              {(() => {
                const branchName = currentModule.mission.gitBranchTask.replace("git checkout -b ", "").trim();
                return (
                  <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 p-5 md:p-6 space-y-5 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                      <div>
                        <h4 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                          <GitBranch className="w-4 h-4 text-indigo-500" />
                          Alur Kerja Git Branch & Penggabungan (*Merge*)
                        </h4>
                        <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                          Standar industri: pisahkan fitur mingguan ke branch terpisah agar cabang <code>main</code> selalu aman dan stabil.
                        </p>
                      </div>

                      {/* Merge Mode Toggle */}
                      <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl shrink-0 self-start sm:self-auto border border-zinc-200/60 dark:border-zinc-700/60">
                        <button
                          type="button"
                          onClick={() => setMergeStrategy("terminal")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                            mergeStrategy === "terminal"
                              ? "bg-indigo-600 text-white shadow-xs"
                              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                          }`}
                        >
                          <GitMerge className="w-3.5 h-3.5" />
                          Opsi 1: Terminal Merge
                        </button>
                        <button
                          type="button"
                          onClick={() => setMergeStrategy("pr")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                            mergeStrategy === "pr"
                              ? "bg-indigo-600 text-white shadow-xs"
                              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                          }`}
                        >
                          <GitPullRequest className="w-3.5 h-3.5" />
                          Opsi 2: GitHub PR
                        </button>
                      </div>
                    </div>

                    {/* 4 Steps Grid with Improved Readability */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Step 1: Create Branch */}
                      <div className="p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/40 space-y-3 flex flex-col justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-500 text-white text-[11px] font-bold">1</span>
                            <span className="font-bold text-sm text-zinc-900 dark:text-white">Buat & Masuk ke Branch Fitur</span>
                          </div>
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pl-7">
                            Isolasi pengerjaan misi minggu ini ke dalam cabang baru agar branch <code>main</code> tidak rusak.
                          </p>
                        </div>

                        <div className="rounded-lg overflow-hidden border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-xs">
                          <div className="flex items-center justify-between px-3 py-1 bg-zinc-900/90 border-b border-zinc-800 text-[10px] text-zinc-400 font-mono">
                            <span className="flex items-center gap-1.5 text-[#4ec9b0]">
                              <Terminal className="w-3 h-3" />
                              terminal
                            </span>
                            <CopyButton text={currentModule.mission.gitBranchTask} />
                          </div>
                          <pre className="p-3 text-xs font-mono text-zinc-200 overflow-x-auto">
                            <code>{currentModule.mission.gitBranchTask}</code>
                          </pre>
                        </div>
                      </div>

                      {/* Step 2: Commit */}
                      <div className="p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/40 space-y-3 flex flex-col justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-500 text-white text-[11px] font-bold">2</span>
                            <span className="font-bold text-sm text-zinc-900 dark:text-white">Kerjakan & Simpan (*Commit*)</span>
                          </div>
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pl-7">
                            Setelah fitur berfungsi dan teruji, buat snapshot riwayat pekerjaan Anda.
                          </p>
                        </div>

                        <div className="rounded-lg overflow-hidden border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-xs">
                          <div className="flex items-center justify-between px-3 py-1 bg-zinc-900/90 border-b border-zinc-800 text-[10px] text-zinc-400 font-mono">
                            <span className="flex items-center gap-1.5 text-[#4ec9b0]">
                              <Terminal className="w-3 h-3" />
                              terminal
                            </span>
                            <CopyButton text={`git add .\ngit commit -m "feat: complete week ${currentModule.weekNumber} mission"`} />
                          </div>
                          <pre className="p-3 text-xs font-mono text-zinc-200 overflow-x-auto leading-relaxed">
                            <code>{`git add .\ngit commit -m "feat: complete week ${currentModule.weekNumber} mission"`}</code>
                          </pre>
                        </div>
                      </div>

                      {/* Step 3: Merge */}
                      <div className="p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/40 space-y-3 flex flex-col justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500 text-white text-[11px] font-bold">3</span>
                            <span className="font-bold text-sm text-zinc-900 dark:text-white">
                              {mergeStrategy === "terminal" ? "Gabungkan ke Main (Terminal)" : "Merge via GitHub Pull Request"}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pl-7">
                            {mergeStrategy === "terminal"
                              ? "Beralih ke cabang main, lalu tarik perubahan dari branch fitur."
                              : "Push branch ke GitHub, buat Pull Request, lalu lakukan konfirmasi merge di web."}
                          </p>
                        </div>

                        <div className="rounded-lg overflow-hidden border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-xs">
                          <div className="flex items-center justify-between px-3 py-1 bg-zinc-900/90 border-b border-zinc-800 text-[10px] text-zinc-400 font-mono">
                            <span className="flex items-center gap-1.5 text-emerald-400">
                              <Terminal className="w-3 h-3" />
                              terminal
                            </span>
                            <CopyButton
                              text={
                                mergeStrategy === "terminal"
                                  ? `git checkout main\ngit merge ${branchName}\ngit push origin main`
                                  : `git push -u origin ${branchName}\n# Buka GitHub repo & klik 'Compare & pull request'\ngit checkout main && git pull`
                              }
                            />
                          </div>
                          <pre className="p-3 text-xs font-mono text-zinc-200 overflow-x-auto leading-relaxed">
                            <code>
                              {mergeStrategy === "terminal"
                                ? `git checkout main\ngit merge ${branchName}\ngit push origin main`
                                : `git push -u origin ${branchName}\n# Buka GitHub & merge PR\ngit checkout main && git pull`}
                            </code>
                          </pre>
                        </div>
                      </div>

                      {/* Step 4: Cleanup */}
                      <div className="p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/40 space-y-3 flex flex-col justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-rose-500 text-white text-[11px] font-bold">4</span>
                            <span className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
                              <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                              Bersihkan Branch Fitur (*Housekeeping*)
                            </span>
                          </div>
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pl-7">
                            Hapus branch fitur yang sudah selesai di-merge agar repositori tetap rapi.
                          </p>
                        </div>

                        <div className="rounded-lg overflow-hidden border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-xs">
                          <div className="flex items-center justify-between px-3 py-1 bg-zinc-900/90 border-b border-zinc-800 text-[10px] text-zinc-400 font-mono">
                            <span className="flex items-center gap-1.5 text-rose-400">
                              <Terminal className="w-3 h-3" />
                              terminal
                            </span>
                            <CopyButton
                              text={
                                mergeStrategy === "terminal"
                                  ? `git branch -d ${branchName}`
                                  : `git branch -d ${branchName}\ngit push origin --delete ${branchName}`
                              }
                            />
                          </div>
                          <pre className="p-3 text-xs font-mono text-zinc-200 overflow-x-auto leading-relaxed">
                            <code>
                              {mergeStrategy === "terminal"
                                ? `git branch -d ${branchName}`
                                : `git branch -d ${branchName}\ngit push origin --delete ${branchName}`}
                            </code>
                          </pre>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Definition of Done (Checklist Mandiri & Quest Tracker) */}
              {(() => {
                const totalDod = currentModule.mission.definitionOfDone.length;
                const completedDodCount = currentModule.mission.definitionOfDone.filter(
                  (_, idx) => !!completedTasks[`${currentModule.id}-${idx}`]
                ).length;
                const dodProgress = totalDod > 0 ? Math.round((completedDodCount / totalDod) * 100) : 0;
                const isAllCompleted = totalDod > 0 && completedDodCount === totalDod;

                return (
                  <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 p-5 md:p-6 space-y-4 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-zinc-100 dark:border-zinc-800">
                      <div>
                        <h4 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                          Kriteria Selesai (*Definition of Done*)
                        </h4>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                          Centang setiap kriteria setelah Anda memverifikasinya di aplikasi lokal.
                        </p>
                      </div>

                      {/* Progress Counter Badge */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                          {completedDodCount} dari {totalDod} Kriteria ({dodProgress}%)
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-500 h-full rounded-full transition-all duration-300 ease-out"
                        style={{ width: `${dodProgress}%` }}
                      />
                    </div>

                    {/* All Completed Banner */}
                    {isAllCompleted && (
                      <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-800 dark:text-emerald-300 text-xs md:text-sm font-semibold animate-in fade-in duration-300">
                        <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>
                          🎉 Hebat! Seluruh kriteria misi minggu ini telah terpenuhi. Siap untuk di-merge ke main dan dilaporkan!
                        </span>
                      </div>
                    )}

                    {/* Interactive Checklist Cards */}
                    <div className="space-y-2.5 pt-1">
                      {currentModule.mission.definitionOfDone.map((dod, idx) => {
                        const isChecked = !!completedTasks[`${currentModule.id}-${idx}`];
                        return (
                          <div
                            key={idx}
                            onClick={() => toggleTask(idx)}
                            className={`flex items-start gap-3.5 p-3.5 rounded-xl border cursor-pointer select-none transition-all duration-200 ${
                              isChecked
                                ? "bg-emerald-500/10 border-emerald-500/30 text-zinc-900 dark:text-white shadow-xs"
                                : "bg-zinc-50/60 dark:bg-zinc-950/40 border-zinc-200/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700"
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 ${
                                isChecked
                                  ? "bg-emerald-500 border-emerald-500 text-white shadow-xs scale-105"
                                  : "border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-900"
                              }`}
                            >
                              {isChecked && <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />}
                            </div>
                            <div className="space-y-0.5 flex-1">
                              <span
                                className={`text-xs md:text-sm leading-relaxed transition-all duration-200 ${
                                  isChecked
                                    ? "line-through text-zinc-500 dark:text-zinc-400 font-normal"
                                    : "font-medium text-zinc-900 dark:text-zinc-100"
                                }`}
                              >
                                {dod}
                              </span>
                            </div>
                            {isChecked && (
                              <Badge className="bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 text-[10px] font-semibold">
                                Selesai
                              </Badge>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Bottom CTA Sequential Flow: Lanjut ke Uji Pemahaman */}
                    <div className="pt-6">
                      <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border-2 border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="space-y-1 text-center sm:text-left">
                          <div className="flex items-center justify-center sm:justify-start gap-2">
                            <Badge className="bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/30 text-[10px] uppercase font-bold">
                              Langkah Terakhir: Evaluasi Pemahaman
                            </Badge>
                          </div>
                          <h4 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                            Siap Menguji Penguasaan Konsep Arsitektur?
                          </h4>
                          <p className="text-xs text-zinc-600 dark:text-zinc-400">
                            Kerjakan kuis esai interaktif untuk mengukur pemahaman konsep dengan ambang kelulusan &ge; 80.
                          </p>
                        </div>
                        <Button
                          type="button"
                          onClick={() => handleTabChange("quiz")}
                          className="shrink-0 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md shadow-amber-600/20 gap-2 px-5 py-2.5 rounded-xl cursor-pointer"
                        >
                          <span>Lanjut ke Uji Pemahaman</span>
                          <Sparkles className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}

          {/* TAB 4: UJI PEMAHAMAN — Selalu di-mount (hidden saat tab lain) agar timer tidak reset */}
          <div className={activeTab === "quiz" ? "space-y-6" : "hidden"}>
            {currentModule.quiz ? (
              <ModuleQuizPanel
                moduleId={currentModule.id}
                moduleTitle={currentModule.title}
                questions={currentModule.quiz.questions}
                passingScore={currentModule.quiz.passingScore}
                onTimeUpdate={handleQuizTimeUpdate}
              />
            ) : (
              activeTab === "quiz" && (
                <div className="p-12 text-center rounded-2xl bg-card border border-border space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
                    <Award className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-base text-foreground">Kuis Belum Tersedia</h3>
                  <p className="text-xs text-muted-foreground">
                    Modul ini sedang dalam tahap perakitan soal evaluasi AI.
                  </p>
                </div>
              )
            )}
          </div>

          {/* Floating Timer Badge (Mode Open-Book) — muncul saat quiz timer berjalan & tab bukan quiz */}
          <AnimatePresence>
            {quizTimerRunning && activeTab !== "quiz" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 16 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="fixed bottom-6 right-6 z-50"
              >
                <button
                  type="button"
                  onClick={() => handleTabChange("quiz")}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl shadow-2xl font-bold text-sm border transition-all ${
                    quizTimerSeconds <= 60
                      ? "bg-red-600 border-red-500 text-white animate-pulse shadow-red-500/40"
                      : quizTimerSeconds <= 120
                      ? "bg-amber-500 border-amber-400 text-white shadow-amber-500/30"
                      : "bg-zinc-900 dark:bg-zinc-100 border-zinc-700 dark:border-zinc-300 text-white dark:text-zinc-900 shadow-zinc-900/30"
                  }`}
                  title="Kembali ke Tab Uji Pemahaman"
                >
                  <Clock className="w-4 h-4 shrink-0" />
                  <span className="font-mono tracking-wider text-base">{formatTimerDisplay(quizTimerSeconds)}</span>
                  <span className="text-[10px] font-semibold opacity-80 hidden sm:inline">▶ Kembali Ujian</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer Navigation (Previous / Next Week) */}
          <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4">
            {prevModule ? (
              <Link href={`/modules/${prevModule.id}`}>
                <Button variant="outline" className="gap-2 border-zinc-200 dark:border-zinc-800">
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Minggu {prevModule.weekNumber}:</span> {prevModule.title.split(":")[0]}
                </Button>
              </Link>
            ) : (
              <div />
            )}

            {nextModule ? (
              <Link href={`/modules/${nextModule.id}`}>
                <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">
                  <span className="hidden sm:inline">Minggu {nextModule.weekNumber}:</span> {nextModule.title.split(":")[0]}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            ) : (
              <Link href="/">
                <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">
                  Selesai & Kembali ke Quest Map
                  <CheckCircle2 className="w-4 h-4" />
                </Button>
              </Link>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
