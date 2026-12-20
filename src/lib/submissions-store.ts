import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import type { ResumeData, ResumeSubmission } from "./resume-schema";

const REDIS_LIST_KEY = "portfolio:resume_submissions";
const LOCAL_FILE = path.join(process.cwd(), ".data", "resume-submissions.json");
const TMP_FILE = path.join("/tmp", "portfolio-resume-submissions.json");

function getRedisConfig() {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  if (url && token) {
    return { url: url.replace(/\/$/, ""), token };
  }
  return null;
}

export type StorageMode = "redis" | "local" | "tmp";

export function getStorageMode(): StorageMode {
  if (getRedisConfig()) return "redis";
  return process.env.VERCEL ? "tmp" : "local";
}

async function readJsonFile(filePath: string): Promise<ResumeSubmission[]> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeJsonFile(filePath: string, items: ResumeSubmission[]) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(items, null, 2), "utf8");
}

export async function saveSubmission(data: ResumeData): Promise<{
  submission: ResumeSubmission;
  storageMode: StorageMode;
}> {
  const submission: ResumeSubmission = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    data,
  };

  const redis = getRedisConfig();
  if (redis) {
    const res = await fetch(redis.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redis.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["LPUSH", REDIS_LIST_KEY, JSON.stringify(submission)]),
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to persist submission to Redis storage.");
    }
    return { submission, storageMode: "redis" };
  }

  // Try local .data/ file on dev machines; fall back to writable /tmp on Vercel serverless
  if (!process.env.VERCEL) {
    try {
      const existing = await readJsonFile(LOCAL_FILE);
      existing.unshift(submission);
      await writeJsonFile(LOCAL_FILE, existing);
      return { submission, storageMode: "local" };
    } catch {
      // Fall through to /tmp if project directory is read-only
    }
  }

  const existingTmp = await readJsonFile(TMP_FILE);
  existingTmp.unshift(submission);
  await writeJsonFile(TMP_FILE, existingTmp);
  return { submission, storageMode: "tmp" };
}

export async function listSubmissions(): Promise<{
  submissions: ResumeSubmission[];
  storageMode: StorageMode;
}> {
  const redis = getRedisConfig();
  if (redis) {
    const res = await fetch(redis.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redis.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["LRANGE", REDIS_LIST_KEY, 0, 499]),
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to read submissions from Redis storage.");
    }

    const json = (await res.json()) as { result?: unknown[] };
    const items = Array.isArray(json.result) ? json.result : [];
    const submissions: ResumeSubmission[] = [];
    for (const raw of items) {
      try {
        if (typeof raw === "string") {
          submissions.push(JSON.parse(raw) as ResumeSubmission);
        } else if (raw && typeof raw === "object") {
          submissions.push(raw as ResumeSubmission);
        }
      } catch {
        // skip malformed entry
      }
    }
    return { submissions, storageMode: "redis" };
  }

  if (!process.env.VERCEL) {
    const localItems = await readJsonFile(LOCAL_FILE);
    if (localItems.length > 0) {
      return { submissions: localItems, storageMode: "local" };
    }
  }

  const tmpItems = await readJsonFile(TMP_FILE);
  return {
    submissions: tmpItems,
    storageMode: process.env.VERCEL ? "tmp" : "local",
  };
}
