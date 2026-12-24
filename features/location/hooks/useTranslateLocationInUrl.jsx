import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import { getIsPaidApi } from "@/store/slices/settingSlice";
import { getLocationApi } from "@/lib/api";

// re-translates the URL's location label when the language changes
export const useTranslateLocationInUrl = () => {
    const searchParams = useSearchParams();
    const isFirstRender = useRef(true);
    const IsPaidApi = useSelector(getIsPaidApi);
    const langCode = searchParams.get("lang");


    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const translateLocation = async () => {
            const country = searchParams.get("country");
            const state = searchParams.get("state");
            const city = searchParams.get("city");
            const area = searchParams.get("area");
            const lat = searchParams.get("lat");
            const lng = searchParams.get("lng");
            if (IsPaidApi || !lat || !lng) return;
            if (!country && !state && !city && !area) return;
            try {
                const response = await getLocationApi.getLocation({
                    lat: lat,
                    lng: lng,
                    lang: langCode,
                });
                if (response?.data?.error === false) {
                    const result = response.data.data;

                    const newParams = new URLSearchParams(searchParams);
                    const parts = [];
                    if (area) parts.push(result?.area_translation);
                    if (city) parts.push(result?.city_translation);
                    if (state) parts.push(result?.state_translation);
                    if (country) parts.push(result?.country_translation);

                    const finalLocationLabel = parts.filter(Boolean).join(", ");
                    // only the display label changes; filter params stay as they are
                    if (finalLocationLabel) {
                        newParams.set("location", finalLocationLabel);
                    }
                    window.history.pushState(
                        null,
                        "",
                        `${window.location.pathname}?${newParams.toString()}`
                    );
                }
            } catch (error) {
                console.error("useTranslateLocationInUrl error:", error);
            }
        };

        translateLocation();
    }, [langCode]);
};
