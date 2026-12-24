import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { clearSiteConfigCache } from "@/lib/server/siteConfigCache";

export async function POST() {
    // Webhook means data changed now — expire instead of serving stale once more.
    revalidateTag("site-config", { expire: 0 });
    clearSiteConfigCache();
    return NextResponse.json({ revalidated: true });
}
