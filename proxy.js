import { NextResponse } from "next/server";
import { PATHNAME_HEADER, SEED_COOKIE, SEED_HEADER } from "@/lib/constants";
import { getSiteConfig } from "@/lib/server/siteConfigCache";

// Session cookie (no max-age): one shuffle seed per browser session.
const getOrCreateSeedKey = (request) =>
    request.cookies.get(SEED_COOKIE)?.value ||
    crypto.randomUUID().replace(/-/g, "").slice(0, 16);

// seedKey isn't httpOnly — client reels pagination reads it back to keep the same shuffle.
const withSeedCookie = (response, seedKey) => {
    response.cookies.set(SEED_COOKIE, seedKey, { path: "/", httpOnly: false, sameSite: "lax" });
    return response;
};

const buildUrl = (request, path) => {
    const url = new URL(path, request.url);
    url.search = request.nextUrl.search;
    return url;
};

// Same default-strip / valid-prefix / fallback rule as lang, for the segment after lang.
const resolveModule = (restSegments, { supportedModules, defaultModule }) => {
    const firstSegment = restSegments[0]?.toLowerCase();

    if (firstSegment === defaultModule) {
        return { redirect: true, rest: restSegments.slice(1) };
    }
    if (firstSegment && supportedModules.includes(firstSegment)) {
        return { module: firstSegment, rest: restSegments.slice(1) };
    }
    return { module: defaultModule, rest: restSegments };
};

export async function proxy(request, event) {
    const { supportedLangs, defaultLangCode, supportedModules, defaultModule } =
        await getSiteConfig(event.waitUntil.bind(event));

    const { pathname } = request.nextUrl;
    const segments = pathname.split("/").filter(Boolean);
    const firstSegment = segments[0]?.toLowerCase();
    const seedKey = getOrCreateSeedKey(request);

    // URL already has the default lang prefix (e.g. /en/...) → redirect to the bare version.
    // Module isn't checked here: the redirected request runs through proxy again and resolves it then.
    if (firstSegment === defaultLangCode) {
        const rest = segments.slice(1).join("/");
        const redirectUrl = buildUrl(request, rest ? `/${rest}` : "/");
        const response = NextResponse.redirect(redirectUrl, { status: 301 });
        return withSeedCookie(response, seedKey);
    }

    const hasLangPrefix = firstSegment && supportedLangs.includes(firstSegment);
    const lang = hasLangPrefix ? firstSegment : defaultLangCode;
    const afterLang = hasLangPrefix ? segments.slice(1) : segments;

    const moduleResult = resolveModule(afterLang, { supportedModules, defaultModule });

    // URL has the default module prefix right after lang → redirect to the bare version.
    if (moduleResult.redirect) {
        const rest = [...(hasLangPrefix ? [lang] : []), ...moduleResult.rest].join("/");
        const redirectUrl = buildUrl(request, rest ? `/${rest}` : "/");
        const response = NextResponse.redirect(redirectUrl, { status: 301 });
        return withSeedCookie(response, seedKey);
    }

    const rewritePath = `/${lang}/${moduleResult.module}${moduleResult.rest.length ? `/${moduleResult.rest.join("/")}` : ""}`;

    // Server components can't read pathname via headers() directly, so pass the internal one through.
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set(PATHNAME_HEADER, rewritePath);
    // Cookies set on the response aren't visible to cookies() in the same render.
    requestHeaders.set(SEED_HEADER, seedKey);

    // URL already matches the internal /{lang}/{module}/... shape → pass through untouched.
    if (rewritePath === pathname) {
        const response = NextResponse.next({ request: { headers: requestHeaders } });
        return withSeedCookie(response, seedKey);
    }

    // Otherwise rewrite internally to /{lang}/{module}/... so app/[lang]/[module] always resolves.
    const rewriteUrl = buildUrl(request, rewritePath);
    const response = NextResponse.rewrite(rewriteUrl, { request: { headers: requestHeaders } });
    return withSeedCookie(response, seedKey);
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
