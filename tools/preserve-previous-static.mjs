#!/usr/bin/env node
/**
 * Copy the previous production /_next/static hashed assets into this build.
 * Only immutable static files are copied. HTML pages are never fetched into
 * the publish output.
 */

import { createWriteStream, existsSync } from "node:fs";
import { mkdir, readdir, rm, stat, writeFile, cp } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";

export const PRODUCTION_ORIGIN = "https://gentlecarenursing.com.au";
export const STATIC_PREFIX = "/_next/static/";
export const CACHE_DIR = ".cache/preserved-next-static";
export const MAX_GENERATIONS = 2;
export const ALLOWED_EXTENSIONS = new Set([
  ".js",
  ".css",
  ".woff",
  ".woff2",
  ".ttf",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".svg",
  ".json",
  ".map",
  ".txt",
]);

const STATIC_PATH_RE = /^\/_next\/static\/[A-Za-z0-9._\-\/]+$/;

export function isAllowedStaticPath(pathname) {
  if (typeof pathname !== "string") return false;
  if (pathname.includes("..") || pathname.includes("\\") || pathname.includes("%")) return false;
  if (!STATIC_PATH_RE.test(pathname)) return false;
  const ext = pathname.slice(pathname.lastIndexOf("."));
  return ALLOWED_EXTENSIONS.has(ext);
}

export function extractStaticPaths(html) {
  const found = new Set();
  const re = /\/_next\/static\/[A-Za-z0-9._\-\/]+\.[A-Za-z0-9]+/g;
  for (const match of html.matchAll(re)) {
    const path = match[0].replace(/\\+$/, "");
    if (isAllowedStaticPath(path)) found.add(path);
  }
  return [...found];
}

async function fetchText(url, timeoutMs = 15000) {
  const response = await fetch(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(timeoutMs),
    headers: { "user-agent": "GentleCareStaticPreserve/1.0" },
  });
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  const finalUrl = new URL(response.url);
  if (finalUrl.origin !== PRODUCTION_ORIGIN) {
    throw new Error(`Refusing redirected origin ${finalUrl.origin}`);
  }
  return response.text();
}

async function downloadFile(pathname, destRoot) {
  const url = `${PRODUCTION_ORIGIN}${pathname}`;
  const response = await fetch(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(20000),
    headers: { "user-agent": "GentleCareStaticPreserve/1.0" },
  });
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  const finalUrl = new URL(response.url);
  if (finalUrl.origin !== PRODUCTION_ORIGIN) {
    throw new Error(`Refusing redirected origin ${finalUrl.origin}`);
  }
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("text/html")) {
    throw new Error(`Refusing HTML response for ${pathname}`);
  }
  const dest = join(destRoot, pathname.slice(STATIC_PREFIX.length));
  await mkdir(dirname(dest), { recursive: true });
  if (!response.body) throw new Error(`Empty body for ${pathname}`);
  await pipeline(Readable.fromWeb(response.body), createWriteStream(dest));
  return dest;
}

async function listFiles(root) {
  if (!existsSync(root)) return [];
  const out = [];
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) await walk(full);
      else out.push(full);
    }
  }
  await walk(root);
  return out;
}

async function copyMissing(fromRoot, toRoot) {
  let copied = 0;
  let bytes = 0;
  for (const file of await listFiles(fromRoot)) {
    const rel = relative(fromRoot, file);
    const dest = join(toRoot, rel);
    if (existsSync(dest)) continue;
    await mkdir(dirname(dest), { recursive: true });
    await cp(file, dest);
    copied += 1;
    bytes += (await stat(file)).size;
  }
  return { copied, bytes };
}

async function collectLiveStaticPaths() {
  const pages = new Set(["/"]);
  try {
    const sitemap = await fetchText(`${PRODUCTION_ORIGIN}/sitemap.xml`);
    for (const match of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
      const loc = new URL(match[1]);
      if (loc.origin === PRODUCTION_ORIGIN) pages.add(loc.pathname);
    }
  } catch (error) {
    console.warn(`Could not read live sitemap: ${error.message}`);
  }

  const assets = new Set();
  const queue = [...pages];
  const concurrency = 6;
  async function worker() {
    while (queue.length) {
      const path = queue.shift();
      try {
        const html = await fetchText(`${PRODUCTION_ORIGIN}${path}`);
        for (const asset of extractStaticPaths(html)) assets.add(asset);
      } catch (error) {
        console.warn(`Skip ${path}: ${error.message}`);
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return [...assets].sort();
}

async function rotateCache(cacheRoot, downloadedRoot) {
  const gen1 = join(cacheRoot, "gen1");
  const gen2 = join(cacheRoot, "gen2");
  if (existsSync(gen1)) {
    await mkdir(cacheRoot, { recursive: true });
    if (existsSync(gen2)) {
      await rm(gen2, { recursive: true, force: true });
    }
    await cp(gen1, gen2, { recursive: true });
  }
  await rm(gen1, { recursive: true, force: true });
  await cp(downloadedRoot, gen1, { recursive: true });
}

export async function preservePreviousStatic({
  siteRoot = process.cwd(),
  origin = PRODUCTION_ORIGIN,
} = {}) {
  if (origin !== PRODUCTION_ORIGIN) {
    throw new Error("Only the live production origin is allowed");
  }
  const staticDir = resolve(siteRoot, ".next/static");
  if (!existsSync(staticDir)) {
    console.warn("No .next/static directory; skip preserving previous assets");
    return { copied: 0, bytes: 0, downloaded: 0 };
  }

  const cacheRoot = resolve(siteRoot, CACHE_DIR);
  const downloadRoot = resolve(siteRoot, ".tmp/previous-static-download");
  await mkdir(downloadRoot, { recursive: true });

  let downloaded = 0;
  try {
    const paths = await collectLiveStaticPaths();
    console.log(`Found ${paths.length} live /_next/static assets`);
    for (const pathname of paths) {
      try {
        await downloadFile(pathname, downloadRoot);
        downloaded += 1;
      } catch (error) {
        console.warn(`Could not download ${pathname}: ${error.message}`);
      }
    }
  } catch (error) {
    console.warn(`Live asset discovery failed: ${error.message}`);
  }

  let copied = 0;
  let bytes = 0;
  if (downloaded > 0) {
    const result = await copyMissing(downloadRoot, staticDir);
    copied += result.copied;
    bytes += result.bytes;
    await rotateCache(cacheRoot, downloadRoot);
  }

  for (const gen of ["gen1", "gen2"].slice(0, MAX_GENERATIONS)) {
    const genDir = join(cacheRoot, gen);
    if (!existsSync(genDir)) continue;
    const result = await copyMissing(genDir, staticDir);
    copied += result.copied;
    bytes += result.bytes;
  }

  const summary = {
    downloaded,
    copied,
    bytes,
    megabytes: Number((bytes / (1024 * 1024)).toFixed(2)),
  };
  await mkdir(resolve(siteRoot, ".tmp"), { recursive: true });
  await writeFile(
    resolve(siteRoot, ".tmp/preserve-previous-static.json"),
    JSON.stringify(summary, null, 2)
  );
  console.log(
    `Preserved ${copied} previous static files (${summary.megabytes} MB) from ${downloaded} live assets`
  );
  return summary;
}

const isDirectRun = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  preservePreviousStatic().catch((error) => {
    console.warn(`Previous static preserve skipped: ${error.message}`);
    process.exitCode = 0;
  });
}
