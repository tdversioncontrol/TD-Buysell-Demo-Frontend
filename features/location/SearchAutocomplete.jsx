import { saveCity } from "@/lib/location";
import { getIsPaidApi } from "@/store/slices/settingSlice";
import { useTranslation } from "@/lang/useTranslation";
import { getLocationApi } from "@/lib/api";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { useDebounce } from "use-debounce";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useUpdateLocationInUrl } from "@/hooks/useUpdateLocationInUrl";
import { useNavigate } from "@/hooks/useNavigate";
import { MapPinIcon } from "@phosphor-icons/react";

const SearchAutocomplete = ({
  saveOnSuggestionClick,
  OnHide,
  setSelectedLocation,
  shouldSaveToRedux = true,
}) => {
  const isSuggestionClick = useRef(false);
  const IsPaidApi = useSelector(getIsPaidApi);
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 500);
  const [autoState, setAutoState] = useState({
    suggestions: [],
    loading: false,
    show: false,
  });
  const sessionTokenRef = useRef(null);
  const { updateLocationInUrl } = useUpdateLocationInUrl();
  const { t } = useTranslation();
  const { navigate } = useNavigate();

  // UUID v4, with a fallback where crypto.randomUUID is missing
  const generateSessionToken = () => {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
      /[xy]/g,
      function (c) {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      }
    );
  };

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (isSuggestionClick.current) {
        isSuggestionClick.current = false;
        return;
      }
      if (debouncedSearch && debouncedSearch.length > 1) {
        setAutoState((prev) => ({ ...prev, loading: true, show: true }));
        try {
          // one token per search session, so Google bills it once
          if (!sessionTokenRef.current) {
            sessionTokenRef.current = generateSessionToken();
          }
          const response = await getLocationApi.getLocation({
            search: debouncedSearch,
            lang: "en",
            ...(IsPaidApi && { session_id: sessionTokenRef.current }),
          });

          if (IsPaidApi) {
            const results = response?.data?.data?.predictions || [];
            setAutoState({ suggestions: results, loading: false, show: true });
          } else {
            const results = response?.data?.data || [];
            const formattedResults = results.map((result) => ({
              description: [
                result?.area_translation,
                result?.city_translation,
                result?.state_translation,
                result?.country_translation,
              ]
                .filter(Boolean)
                .join(", "),
              original: result,
            }));
            setAutoState({
              suggestions: formattedResults,
              loading: false,
              show: true,
            });
          }
        } catch (error) {
          console.log("error", error);
          setAutoState({ suggestions: [], loading: false, show: true });
        }
      } else {
        sessionTokenRef.current = null;
        setAutoState({ suggestions: [], loading: false, show: false });
      }
    };
    fetchSuggestions();
  }, [debouncedSearch, IsPaidApi]);

  const handleSuggestionClick = async (suggestion) => {
    isSuggestionClick.current = true;

    if (IsPaidApi) {
      // same token as autocomplete: one billing session
      const response = await getLocationApi.getLocation({
        place_id: suggestion.place_id,
        lang: "en",
        ...(sessionTokenRef.current && {
          session_id: sessionTokenRef.current,
        }),
      });
      const result = response?.data?.data?.results?.[0];
      const addressComponents = result.address_components || [];

      const getAddressComponent = (type) => {
        const component = addressComponents.find((comp) =>
          comp.types.includes(type)
        );
        return component?.long_name || "";
      };
      const area = getAddressComponent("sublocality_level_1") || getAddressComponent("neighborhood");
      const city = getAddressComponent("locality");
      const state = getAddressComponent("administrative_area_level_1");
      const country = getAddressComponent("country");
      const formattedAddress = [area, city, state, country].filter(Boolean).join(", ");

      const data = {
        lat: result?.geometry?.location?.lat,
        long: result?.geometry?.location?.lng,
        area,
        city,
        state,
        country,
        formattedAddress,
      };
      setSearch(formattedAddress || "");
      setAutoState({ suggestions: [], loading: false, show: false });
      // session ends after place details
      sessionTokenRef.current = null;
      if (saveOnSuggestionClick) {
        if (shouldSaveToRedux) {
          saveCity(data);
          navigate('/');
        } else {
          updateLocationInUrl(data);
        }
        OnHide?.();
      } else {
        setSelectedLocation(data);
      }
    } else {
      const original = suggestion.original;
      const data = {
        lat: original?.latitude,
        long: original?.longitude,
        city: original?.city || "",
        state: original?.state || "",
        country: original?.country || "",
        formattedAddress: suggestion.description || "",
        area: original?.area || "",
      };
      setSearch(suggestion?.description || "");
      setAutoState({ suggestions: [], loading: false, show: false });
      if (saveOnSuggestionClick) {
        if (shouldSaveToRedux) {
          saveCity(data);
          navigate('/')
        } else {
          updateLocationInUrl(data);
        }
        OnHide?.();
      } else {
        setSelectedLocation(data);
      }
    }
  };

  return (
    <>
      <div className="relative w-full">
        <Command
          shouldFilter={false} // API already filters; cmdk would hide results
        >
          <CommandInput
            placeholder={t("selectLocation")}
            value={search}
            onValueChange={(value) => {
              setSearch(value);

              if (!sessionTokenRef.current) {
                sessionTokenRef.current = generateSessionToken();
              }
            }}
            onFocus={() => {
              if (autoState.suggestions.length > 0) {
                setAutoState((p) => ({ ...p, show: true }));
              }
            }}
            wrapperClassName="border-b-0"
          />

          {autoState.show &&
            (autoState.suggestions.length > 0 || autoState.loading) && (
              <CommandList className="absolute top-full left-0 right-0 z-1500 max-h-55 overflow-y-auto rounded-lg border bg-white shadow-lg">
                {autoState.loading && (
                  <CommandEmpty>{t("loading")}</CommandEmpty>
                )}
                <CommandGroup>
                  {autoState.suggestions.map((s, idx) => (
                    <CommandItem
                      key={idx}
                      value={s.description}
                      onSelect={() => {
                        handleSuggestionClick(s);
                        setAutoState((p) => ({ ...p, show: false }));
                      }}
                    >
                      <MapPinIcon size={16} className="shrink-0" />
                      <span className="text-sm">
                        {s.description || "Unknown"}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            )}
        </Command>
      </div>
    </>
  );
};

export default SearchAutocomplete;
