export type ExtractArticleInput = {
  url: string;
  outputDir: string;
  headless?: boolean;
  timeoutMs?: number;
  userAgent?: string;
  maxImageCount?: number;
};

export type ExtractArticleStatus = "success" | "error";

export type ExtractArticleImage = {
  url: string;
  alt?: string;
  width?: number;
  height?: number;
};

export type ExtractArticleResult = {
  status: ExtractArticleStatus;
  message: string;
  inputUrl: string;
  finalUrl: string;
  resolvedUrl?: string;
  canonicalUrl?: string;
  title?: string;
  byline?: string;
  excerpt?: string;
  siteName?: string;
  publishedTime?: string;
  lang?: string;
  length?: number;
  images: ExtractArticleImage[];
  extractorUsed: "mozilla-readability";
  fallbackUsed: false;
};

const DEFAULT_TIMEOUT_MS = 30_000;
const DEFAULT_MAX_IMAGE_COUNT = 25;

function normalizeInput(options: ExtractArticleInput): Required<ExtractArticleInput> {
  return {
    ...options,
    headless: options.headless ?? true,
    timeoutMs: options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
    userAgent: options.userAgent ?? "",
    maxImageCount: options.maxImageCount ?? DEFAULT_MAX_IMAGE_COUNT,
  };
}

export async function extractArticle(
  options: ExtractArticleInput,
): Promise<ExtractArticleResult> {
  const normalized = normalizeInput(options);

  if (!normalized.url.trim()) {
    return {
      status: "error",
      message: "The url field is required.",
      inputUrl: options.url,
      finalUrl: options.url,
      images: [],
      extractorUsed: "mozilla-readability",
      fallbackUsed: false,
    };
  }

  return {
    status: "success",
    message: "Article extraction is not yet implemented.",
    inputUrl: normalized.url,
    finalUrl: normalized.url,
    images: [],
    extractorUsed: "mozilla-readability",
    fallbackUsed: false,
  };
}
