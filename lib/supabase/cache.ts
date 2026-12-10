export const FRESH_TTL_MS = 30_000;
export const STALE_TTL_MS = 5 * 60_000;
export const MAX_AGE_MS = 15 * 60_000;

export interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const memoryCache = new Map<string, CacheEntry<unknown>>();
const STORAGE_PREFIX = "me_cat_cache_v1:";

export type CacheFreshness = "fresh" | "stale" | "expired" | "miss";

export function getCacheFreshness(timestamp: number, now = Date.now()): CacheFreshness {
  const age = now - timestamp;
  if (age < 0) return "expired";
  if (age <= FRESH_TTL_MS) return "fresh";
  if (age <= STALE_TTL_MS) return "stale";
  if (age <= MAX_AGE_MS) return "stale";
  return "expired";
}

export function readCache<T>(key: string): { entry: CacheEntry<T>; freshness: CacheFreshness } | null {
  const mem = memoryCache.get(key) as CacheEntry<T> | undefined;
  if (mem) {
    const freshness = getCacheFreshness(mem.timestamp);
    if (freshness !== "expired") {
      return { entry: mem, freshness };
    }
    memoryCache.delete(key);
  }

  if (typeof window === "undefined") return null;

  try {
    const raw = window.sessionStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEntry<T>;
    if (!parsed || typeof parsed.timestamp !== "number" || !("data" in parsed)) {
      return null;
    }
    const freshness = getCacheFreshness(parsed.timestamp);
    if (freshness === "expired") {
      window.sessionStorage.removeItem(`${STORAGE_PREFIX}${key}`);
      return null;
    }
    memoryCache.set(key, parsed);
    return { entry: parsed, freshness };
  } catch {
    return null;
  }
}

export function writeCache<T>(key: string, data: T): void {
  const entry: CacheEntry<T> = { data, timestamp: Date.now() };
  memoryCache.set(key, entry);

  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(entry));
  } catch {
    // ignore storage quota / privacy mode errors
  }
}
