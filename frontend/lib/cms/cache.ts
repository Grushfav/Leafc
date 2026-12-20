/**
 * Stale-while-revalidate cache for published CMS responses.
 *
 * - In-memory map: instant on in-site navigation.
 * - localStorage: survives refresh and new tabs so return visits never
 *   flash built-in fallback copy while the API loads.
 *
 * Only browser code should read or write it (storage access is guarded).
 */

const STORAGE_PREFIX = "leafc:cms:v5:";

const memory = new Map<string, unknown>();
const inflight = new Map<string, Promise<unknown>>();

export type CacheHit<T> = { hit: true; value: T } | { hit: false };

function storage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/** Drop older CMS cache keys so stale expert/page payloads are not reused. */
function clearLegacySessionCache() {
  if (typeof window === "undefined") return;
  for (const store of [window.sessionStorage, window.localStorage]) {
    try {
      const keys: string[] = [];
      for (let i = 0; i < store.length; i += 1) {
        const key = store.key(i);
        if (
          key?.startsWith("leafc:cms:v1:") ||
          key?.startsWith("leafc:cms:v2:") ||
          key?.startsWith("leafc:cms:v3:") ||
          key?.startsWith("leafc:cms:v4:")
        ) {
          keys.push(key);
        }
      }
      for (const key of keys) store.removeItem(key);
    } catch {
      // Ignore storage access errors.
    }
  }
}

let legacyCleared = false;

export function readCmsCache<T>(key: string): CacheHit<T> {
  if (!legacyCleared) {
    legacyCleared = true;
    clearLegacySessionCache();
  }

  if (memory.has(key)) {
    return { hit: true, value: memory.get(key) as T };
  }
  const store = storage();
  if (!store) return { hit: false };
  try {
    const raw = store.getItem(STORAGE_PREFIX + key);
    if (raw == null) return { hit: false };
    const parsed = JSON.parse(raw) as { value: T };
    memory.set(key, parsed.value);
    return { hit: true, value: parsed.value };
  } catch {
    return { hit: false };
  }
}

export function writeCmsCache<T>(key: string, value: T): void {
  memory.set(key, value);
  const store = storage();
  if (!store) return;
  try {
    store.setItem(STORAGE_PREFIX + key, JSON.stringify({ value }));
  } catch {
    // Quota or serialization problems should never break the page.
  }
}

/** Fetches, de-duplicates concurrent calls for the same key, and stores the result. */
export function fetchAndCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: { cache?: boolean } = {},
): Promise<T> {
  const existing = inflight.get(key) as Promise<T> | undefined;
  if (existing) return existing;

  const request = fetcher()
    .then((value) => {
      if (options.cache !== false) writeCmsCache(key, value);
      return value;
    })
    .finally(() => {
      inflight.delete(key);
    });

  inflight.set(key, request);
  return request;
}
