import { getIsPaidApi } from "@/store/slices/settingSlice";
import { getLocationApi } from "@/lib/api";
import { useSelector } from "react-redux";
import { useParams } from "next/navigation";

const useGetLocation = () => {
  const IsPaidApi = useSelector(getIsPaidApi);

  const { lang: currentLangCode } = useParams();

  const fetchLocationData = async (pos) => {
    const { lat, lng } = pos;

    const response = await getLocationApi.getLocation({
      lat,
      lng,
      lang: IsPaidApi ? "en" : currentLangCode,
    });

    if (response?.data?.error !== false) {
      throw new Error("Location fetch failed");
    }

    // Google Places (paid API)
    if (IsPaidApi) {
      let area = "";
      let city = "";
      let state = "";
      let country = "";

      const results = response?.data?.data?.results || [];

      results.forEach((result) => {
        const getComponent = (type) =>
          result.address_components.find((c) => c.types.includes(type))
            ?.long_name || "";

        if (!area) area = getComponent("sublocality_level_1") || getComponent("neighborhood");
        if (!city) city = getComponent("locality");
        if (!state) state = getComponent("administrative_area_level_1");
        if (!country) country = getComponent("country");
      });

      return {
        lat,
        long: lng,
        area,
        city,
        state,
        country,
        formattedAddress: [area, city, state, country].filter(Boolean).join(", "),
      };
    }

    // internal location API
    const r = response?.data?.data;

    const formattedAddress = [r?.area, r?.city, r?.state, r?.country]
      .filter(Boolean)
      .join(", ");

    const address_translated = [
      r?.area_translation,
      r?.city_translation,
      r?.state_translation,
      r?.country_translation,
    ]
      .filter(Boolean)
      .join(", ");

    return {
      lat: r?.latitude,
      long: r?.longitude,
      city: r?.city || "",
      state: r?.state || "",
      country: r?.country || "",
      area: r?.area || "",
      // English, sent to the API
      formattedAddress,
      // translated, for display
      address_translated,
    };
  };

  return { fetchLocationData };
};

export default useGetLocation;
