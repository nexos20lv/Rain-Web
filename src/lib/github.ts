import { cacheLife } from "next/cache";

export interface ReleaseAsset {
  name: string;
  sizeBytes: number;
  sizeMb: string;
  downloadCount: number;
  downloadUrl: string;
  sha256: string | null;
}

export interface GitHubRelease {
  tag: string;
  name: string;
  publishedAt: string;
  htmlUrl: string;
  body: string;
  assets: ReleaseAsset[];
  setupAsset: ReleaseAsset | null;
}

export interface LatestReleaseSummary {
  tag: string;
  publishedAt: string;
  downloadUrl: string;
  sizeMb: string;
  sha256: string | null;
  downloadCount: number;
}

const FALLBACK_RELEASES: GitHubRelease[] = [
  {
    tag: "v2.0.0-alpha.2",
    name: "v2.0.0-alpha.2",
    publishedAt: "2026-12-04T07:47:09Z",
    htmlUrl: "https://github.com/neizsql/rain/releases/tag/v2.0.0-alpha.2",
    body: "",
    assets: [
      {
        name: "RainSetup.exe",
        sizeBytes: 134450492,
        sizeMb: "128",
        downloadCount: 31,
        downloadUrl:
          "https://github.com/neizsql/rain/releases/download/v2.0.0-alpha.2/RainSetup.exe",
        sha256: "543cfa498d0fee4f9e475f5e02e8bcdd5ab5c535a2f0da617f13ed3cb6b9db82",
      },
    ],
    setupAsset: {
      name: "RainSetup.exe",
      sizeBytes: 134450492,
      sizeMb: "128",
      downloadCount: 31,
      downloadUrl:
        "https://github.com/neizsql/rain/releases/download/v2.0.0-alpha.2/RainSetup.exe",
      sha256: "543cfa498d0fee4f9e475f5e02e8bcdd5ab5c535a2f0da617f13ed3cb6b9db82",
    },
  },
  {
    tag: "v2.0.0-alpha.1",
    name: "v2.0.0-alpha.1",
    publishedAt: "2026-12-04T07:37:48Z",
    htmlUrl: "https://github.com/neizsql/rain/releases/tag/v2.0.0-alpha.1",
    body: "",
    assets: [
      {
        name: "RainSetup.exe",
        sizeBytes: 134450492,
        sizeMb: "128",
        downloadCount: 2,
        downloadUrl:
          "https://github.com/neizsql/rain/releases/download/v2.0.0-alpha.1/RainSetup.exe",
        sha256: "3be20e5d2c61b598fd5c6cb66655f9fd601f7762187300f9637cca288bfc8c33",
      },
    ],
    setupAsset: {
      name: "RainSetup.exe",
      sizeBytes: 134450492,
      sizeMb: "128",
      downloadCount: 2,
      downloadUrl:
        "https://github.com/neizsql/rain/releases/download/v2.0.0-alpha.1/RainSetup.exe",
      sha256: "3be20e5d2c61b598fd5c6cb66655f9fd601f7762187300f9637cca288bfc8c33",
    },
  },
];

interface RawGitHubAsset {
  name?: string;
  size?: number;
  download_count?: number;
  browser_download_url?: string;
  digest?: string | null;
}

interface RawGitHubRelease {
  tag_name?: string;
  name?: string;
  published_at?: string;
  html_url?: string;
  body?: string;
  draft?: boolean;
  assets?: RawGitHubAsset[];
}

function mapAsset(raw: RawGitHubAsset): ReleaseAsset {
  const sizeBytes = typeof raw.size === "number" ? raw.size : 0;
  const sizeMb = sizeBytes > 0 ? String(Math.round(sizeBytes / (1024 * 1024))) : "128";
  const digest = typeof raw.digest === "string" ? raw.digest : "";
  const sha256 = digest.startsWith("sha256:") ? digest.slice(7) : null;

  return {
    name: raw.name ?? "RainSetup.exe",
    sizeBytes,
    sizeMb,
    downloadCount: typeof raw.download_count === "number" ? raw.download_count : 0,
    downloadUrl:
      raw.browser_download_url ??
      "https://github.com/neizsql/rain/releases/latest/download/RainSetup.exe",
    sha256,
  };
}

export async function fetchRainReleases(): Promise<GitHubRelease[]> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(
      "https://api.github.com/repos/neizsql/rain/releases?per_page=10",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "Rain-Web",
        },
      }
    );

    if (!res.ok) {
      return FALLBACK_RELEASES;
    }

    const data = (await res.json()) as RawGitHubRelease[];
    if (!Array.isArray(data) || data.length === 0) {
      return FALLBACK_RELEASES;
    }

    const mapped = data
      .filter((r) => !r.draft && Boolean(r.tag_name))
      .map((r) => {
        const assets = (r.assets ?? []).map(mapAsset);
        const setupAsset =
          assets.find((a) => a.name.toLowerCase().endsWith(".exe")) ?? null;

        return {
          tag: r.tag_name ?? "v2.0.0-alpha.2",
          name: r.name || r.tag_name || "v2.0.0-alpha.2",
          publishedAt: r.published_at ?? "",
          htmlUrl:
            r.html_url ??
            `https://github.com/neizsql/rain/releases/tag/${r.tag_name ?? ""}`,
          body: r.body ?? "",
          assets,
          setupAsset,
        };
      });

    return mapped.length > 0 ? mapped : FALLBACK_RELEASES;
  } catch {
    return FALLBACK_RELEASES;
  }
}

export async function getLatestReleaseSummary(): Promise<LatestReleaseSummary> {
  const releases = await fetchRainReleases();
  const latest = releases[0] ?? FALLBACK_RELEASES[0];
  const setup = latest.setupAsset;

  return {
    tag: latest.tag,
    publishedAt: latest.publishedAt,
    downloadUrl:
      setup?.downloadUrl ??
      "https://github.com/neizsql/rain/releases/latest/download/RainSetup.exe",
    sizeMb: setup?.sizeMb ?? "128",
    sha256: setup?.sha256 ?? null,
    downloadCount: setup?.downloadCount ?? 0,
  };
}
