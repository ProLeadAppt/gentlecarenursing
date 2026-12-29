import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

const CACHE_DIR = ".cache/preserved-next-static";

export const onPreBuild = async ({ utils }) => {
  const cacheRoot = join(process.cwd(), CACHE_DIR);
  try {
    if (await utils.cache.restore(cacheRoot)) {
      console.log("Restored preserved previous /_next/static assets");
    }
  } catch (error) {
    console.warn(`Could not restore preserved static cache: ${error.message}`);
  }
};

export const onPostBuild = async ({ utils }) => {
  const cacheRoot = join(process.cwd(), CACHE_DIR);
  if (!existsSync(cacheRoot)) return;
  try {
    await utils.cache.save(cacheRoot);
    console.log("Saved preserved previous /_next/static assets");
  } catch (error) {
    console.warn(`Could not save preserved static cache: ${error.message}`);
  }
};

export const onBuild = async () => {
  // The Next.js plugin copies .next/static during onBuild. Previous assets
  // must already be in .next/static before that copy runs. The npm build
  // script writes them there after next build.
  await mkdir(join(process.cwd(), ".tmp"), { recursive: true });
};
