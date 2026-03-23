export const PLUGIN_ID = "paperclip-fal-video";
export const PLUGIN_VERSION = "0.1.0";
export const PAGE_ROUTE = "fal-video";

export const SLOT_IDS = {
  page: "fal-video-page",
  settingsPage: "fal-video-settings-page",
  dashboardWidget: "fal-video-dashboard-widget",
  projectTab: "fal-video-project-tab",
  issueTab: "fal-video-issue-tab",
} as const;

export const EXPORT_NAMES = {
  page: "FalVideoPage",
  settingsPage: "FalVideoSettingsPage",
  dashboardWidget: "FalVideoDashboardWidget",
  projectTab: "FalVideoProjectTab",
  issueTab: "FalVideoIssueTab",
} as const;

export const JOB_KEYS = {
  cleanupOldJobs: "cleanup-old-jobs",
} as const;

export const TOOL_NAMES = {
  generateFromText: "generate-video-from-text",
  generateFromImage: "generate-video-from-image",
  checkStatus: "check-video-status",
  listVideos: "list-generated-videos",
} as const;

export const STREAM_CHANNELS = {
  generation: "video-generation",
  progress: "generation-progress",
} as const;

export const ENTITY_TYPES = {
  videoJob: "video-generation-job",
  generatedVideo: "generated-video",
} as const;

export const VIDEO_SIZES = {
  "16:9": { width: 1280, height: 720 },
  "9:16": { width: 720, height: 1280 },
  "1:1": { width: 720, height: 720 },
  "4:3": { width: 960, height: 720 },
} as const;

export type AspectRatio = keyof typeof VIDEO_SIZES;

export const FAL_MODELS = {
  textToVideo: "fal-ai/cogvideox-5b",
  imageToVideo: "fal-ai/ltx-video/image-to-video",
  videoUpscale: "fal-ai/video-upscaler",
} as const;

export const DEFAULT_CONFIG = {
  falKeyRef: "",
  defaultModel: "cogvideox-5b" as const,
  maxConcurrentJobs: 3,
  defaultAspectRatio: "16:9" as AspectRatio,
  defaultInferenceSteps: 50,
  defaultGuidanceScale: 7,
  autoCleanupDays: 30,
} as const;

export type FalVideoConfig = typeof DEFAULT_CONFIG;

export const JOB_STATUSES = {
  pending: "pending",
  processing: "processing",
  completed: "completed",
  failed: "failed",
} as const;

export type JobStatus = keyof typeof JOB_STATUSES;
