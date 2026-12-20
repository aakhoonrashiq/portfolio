import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import type { ResumeData, ResumeSubmission } from "./resume-schema";

const REDIS_LIST_KEY = "portfolio:resume_submissions";
const LOCAL_FILE = path.join(process.cwd(), ".data", "resume-submissions.json");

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

export function getStorageMode(): "redis" | "local" {
  return getRedisConfig() ? "redis" : "local";
}

export async function saveSubmission(data: ResumeData): Promise<{
  submission: ResumeSubmission;
  storageMode: "redis" | "local";
}> {
  const submission: ResumeSubmission = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    data,
  };

  const redis = getRedisConfig();
  if (redis) {
    const res = await fetch(`${redis.url}/lpush/${REDIS_LIST_KEY}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redis.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([JSON.stringify(submission)]),
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to persist submission to Redis storage.");
    }
    return { submission, storageMode: "redis" };
  }

  // Local file fallback (great for localhost development; ephemeral on Vercel)
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  let existing: ResumeSubmission[] = [];
  try {
    const raw = await fs.readFile(LOCAL_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    existing = [];
  }

  existing.unshift(submission);
  await fs.writeFile(LOCAL_FILE, JSON.stringify(existing, null, 2), "utf8");
  return { submission, storageMode: "local" };
}

export async function listSubmissions(): Promise<{
  submissions: ResumeSubmission[];
  storageMode: "redis" | "local";
}> {
  const redis = getRedisConfig();
  if (redis) {
    const res = await fetch(`${redis.url}/lrange/${REDIS_LIST_KEY}/0/499`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${redis.token}`,
      },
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

  try {
    const raw = await fs.readFile(LOCAL_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return {
      submissions: Array.isArray(parsed) ? parsed : [],
      storageMode: "local",
    };
  } catch {
    return { submissions: [], storageMode: "local" };
  }
}
