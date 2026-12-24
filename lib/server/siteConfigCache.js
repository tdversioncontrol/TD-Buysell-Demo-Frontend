import { FALLBACK_MODULE } from "@/lib/constants";

// In-memory site config for proxy.js; refreshed every TTL_MS or after clearSiteConfigCache().

// Webhook clears only one serverless instance, so keep TTL short there.
const isServerless = Boolean(process.env.VERCEL || process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME);
const TTL_MS = isServerless ? 60 * 1000 : 60 * 60 * 1000;
const RETRY_MS = 30 * 1000;
export const FALLBACK_SITE_CONFIG = {
    supportedLangs: ["en"],
    defaultLangCode: "en",
    supportedModules: [FALLBACK_MODULE],
    defaultModule: FALLBACK_MODULE,
};

// globalThis so proxy and route handler bundles share one cache.
const cache = (globalThis[Symbol.for("TDBuysell.siteConfig")] ??= {
    value: null,
    expiresAt: 0,
    inflight: null,
});

async function fetchSiteConfig() {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}get-site-config`,
        { cache: "no-store" }
    );
    if (!res.ok) throw new Error(`site-config fetch failed: ${res.status}`);
    const { error, data } = await res.json();
    // Backend reports errors as 200 + error:true; caching that would drop every non-default lang.
    if (error || !data) throw new Error("site-config: empty response");
    return parseSiteConfig(data);
}

// Shared with seo.js so the proxy and SEO always read the config the same way.
export function parseSiteConfig(data) {
    const defaultLangCode = (data?.default_language_code || "en").toLowerCase();
    const defaultModule = (data?.default_module || FALLBACK_MODULE).toLowerCase();
    const supportedLangs = (data?.language_codes || []).map((lng) => lng.toLowerCase());
    const supportedModules = (data?.modules || []).map((m) => m.toLowerCase());

    if (!supportedLangs.includes(defaultLangCode)) supportedLangs.push(defaultLangCode);
    if (!supportedModules.includes(defaultModule)) supportedModules.push(defaultModule);

    return { supportedLangs, defaultLangCode, supportedModules, defaultModule };
}

// Concurrent callers share one fetch.
function refresh() {
    cache.inflight ??= (async () => {
        try {
            const value = await fetchSiteConfig();
            cache.value = value;
            cache.expiresAt = Date.now() + TTL_MS;
            return value;
        } catch (err) {
            // Keep the last good value; retry later, not per request.
            if (cache.value) cache.expiresAt = Date.now() + RETRY_MS;
            throw err;
        } finally {
            cache.inflight = null;
        }
    })();
    return cache.inflight;
}

// waitUntil keeps the background refresh alive on serverless.
export async function getSiteConfig(waitUntil) {
    if (cache.value) {
        if (Date.now() > cache.expiresAt) {
            // Not awaited, so failures are dropped here; the cached value keeps serving.
            const pending = refresh().catch(() => { });
            waitUntil?.(pending);
        }
        return cache.value;
    }
    try {
        return await refresh();
    } catch {
        // Fallback isn't cached, so the next request retries.
        return FALLBACK_SITE_CONFIG;
    }
}

export function clearSiteConfigCache() {
    cache.value = null;
}
