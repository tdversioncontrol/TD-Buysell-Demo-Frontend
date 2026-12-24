import StructuredData from "@/components/layout/StructuredData";
import { getSellerData, getSellerItems } from "@/features/seller/lib/sellerData";
import { buildSeoUrls, getLanguageCodes } from "@/lib/server/seo";

// Own Suspense boundary so the schema fetches never delay the page shell.
// All three are cached and shared with the page, profile and listings section.
const SellerJsonLd = async ({ id, langCode, sortBy }) => {
  if (process.env.NEXT_PUBLIC_SEO === "false") return null;

  const [{ seller }, items, { supportedLangs, defaultLangCode }] = await Promise.all([
    getSellerData(id, langCode),
    getSellerItems(id, langCode, sortBy),
    getLanguageCodes(),
  ]);
  if (!seller) return null;

  const { canonical } = buildSeoUrls({
    supportedLangs,
    defaultLangCode,
    langCode,
    pagePath: `seller/${id}`,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: canonical,
    dateCreated: seller.created_at,
    dateModified: seller.updated_at,
    mainEntity: {
      "@type": "Person",
      name: seller.name,
      identifier: String(seller.id),
      ...(seller.profile && { image: seller.profile }),
      ...(seller.followers_count != null && {
        interactionStatistic: {
          "@type": "InteractionCounter",
          interactionType: "https://schema.org/FollowAction",
          userInteractionCount: seller.followers_count,
        },
      }),
      // seller's ad count
      ...(items?.total != null && {
        agentInteractionStatistic: {
          "@type": "InteractionCounter",
          interactionType: "https://schema.org/WriteAction",
          userInteractionCount: items.total,
        },
      }),
    },
  };

  return <StructuredData data={jsonLd} />;
};

export default SellerJsonLd;
