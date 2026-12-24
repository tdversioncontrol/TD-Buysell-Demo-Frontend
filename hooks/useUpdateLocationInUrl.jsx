"use client";

import { useSearchParams } from "next/navigation";
import { getCityDataClient, getKmRangeClient } from "@/lib/location";
import { useAdsBasePath } from "@/hooks/useAdsBasePath";
import { useNavigate } from "@/hooks/useNavigate";

// SSR callers pass the server-read cookie via overrides to avoid a hydration mismatch
export const useUpdateLocationInUrl = (overrides = {}) => {
    const searchParams = useSearchParams()
    const { navigate } = useNavigate();
    const cityData = overrides.cityData ?? getCityDataClient();
    const KmRange = overrides.kmRange ?? getKmRangeClient();
    const basePath = useAdsBasePath();


    const generateAdsUrl = (additionalParams = {}, useHeaderLocation = true) => {
        const { category, ...restParams } = additionalParams;
        const params = new URLSearchParams();

        if (useHeaderLocation) {
            // header location (cookie)
            if (cityData.country) params.set("country", cityData.country);
            if (cityData.state) params.set("state", cityData.state);
            if (cityData.city) params.set("city", cityData.city);
            if (cityData.area) params.set("area", cityData.area);
            const locationLabel = cityData.address_translated || cityData.formattedAddress;
            if (locationLabel) params.set("location", locationLabel);
            if (cityData.lat) params.set("lat", cityData.lat);
            if (cityData.long) params.set("lng", cityData.long);
            if (Number(KmRange) > 0 && (cityData.city || cityData.area)) {
                params.set("km_range", KmRange.toString());
            }
        } else {
            // ads page filter panel: keep the current URL's location + filters
            const currentParams = getParamsFromUrl();
            Object.entries(currentParams).forEach(([key, value]) => {
                if (value) params.set(key, value);
            });
        }

        Object.entries(restParams).forEach(([key, value]) => {
            if (value) {
                params.set(key, value);
            } else {
                params.delete(key);
            }
        });

        const queryString = params.toString();
        // category goes in the path, e.g. electronics/computers-laptops
        const categoryPath = category && category !== "all-categories" ? `/${category}` : "";
        const basePath = `/ads${categoryPath}`;

        return queryString ? `${basePath}?${queryString}` : basePath;
    };


    const updateLocationInUrl = (data) => {
        const params = new URLSearchParams(searchParams);
        ["country", "state", "city", "area", "lat", "lng", "km_range", "location"].forEach((key) =>
            params.delete(key)
        );
        if (data.country) params.set("country", data.country);
        if (data.state) params.set("state", data.state);
        if (data.city) params.set("city", data.city);
        if (data.area) params.set("area", data.area);
        const locationLabel = data.address_translated || data.formattedAddress;
        if (locationLabel) params.set("location", locationLabel);
        if (data.lat) params.set("lat", data.lat);
        if (data.long) params.set("lng", data.long);

        if (Number(data?.km_range) > 0) {
            params.set("km_range", data.km_range.toString());
        }
        const queryString = params.toString();
        navigate(`${basePath}${queryString ? `?${queryString}` : ""}`, {
            scroll: false,
        });
    };

    const getParamsFromUrl = () => {
        const locationSearchParams = {
            country: searchParams.get("country"),
            state: searchParams.get("state"),
            city: searchParams.get("city"),
            area: searchParams.get("area"),
            lat: searchParams.get("lat"),
            lng: searchParams.get("lng"),
            km_range: searchParams.get("km_range"),
            location: searchParams.get("location"),
            min_price: searchParams.get("min_price"),
            max_price: searchParams.get("max_price"),
            sort_by: searchParams.get("sort_by"),
            date_posted: searchParams.get("date_posted"),
            query: searchParams.get("query"),
        }
        return locationSearchParams;
    }

    return { updateLocationInUrl, getParamsFromUrl, generateAdsUrl };
};
