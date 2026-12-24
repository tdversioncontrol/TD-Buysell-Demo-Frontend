"use client";
import { useRef } from "react";
import { Provider } from "react-redux";
import { makeStore, setRoute, setStore } from ".";

// Seeded from app/[lang]/[module]/layout.jsx so first paint has real data, no post-hydration fetch.
export function Providers({ settings, languageData, categoryData, lang, module, children }) {
  const storeRef = useRef(null);

  // set during render so it's in place before any child effect fires an API call
  if (typeof window !== "undefined") setRoute({ lang, module });

  if (!storeRef.current) {
    storeRef.current = makeStore({
      Settings: { data: settings, lastFetch: null, loading: false, fcmToken: null },
      CurrentLanguage: { language: languageData || {} },
      Category: {
        cateData: categoryData?.cateData || [],
        catCurrentPage: categoryData?.currentPage || 1,
        catLastPage: categoryData?.lastPage || 1,
        isCatLoading: false,
        isCatLoadMore: false,
      },
    });
    if (typeof window !== "undefined") setStore(storeRef.current);
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
