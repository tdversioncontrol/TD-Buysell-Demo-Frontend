"use client";
import { useMemo, useSyncExternalStore } from "react";
import { LOCATION_COOKIE, LOCATION_COOKIE_MAX_AGE_SECONDS } from "./constants";

const emptyCityData = {
  area: "",
  city: "",
  state: "",
  country: "",
  lat: "",
  long: "",
  formattedAddress: "",
};

const readCookie = () => {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${LOCATION_COOKIE}=([^;]*)`)
  );
  if (!match) return null;
  try {
    return JSON.parse(decodeURIComponent(match[1]));
  } catch (error) {
    console.error("Error parsing location cookie:", error);
    return null;
  }
};

// raw string: useSyncExternalStore needs a value it can compare by value
const readRawCookie = () => {
  if (typeof document === "undefined") return null;
  return (
    document.cookie.match(
      new RegExp(`(?:^|;\\s*)${LOCATION_COOKIE}=([^;]*)`)
    )?.[1] ?? null
  );
};

// lets location labels update without a router.refresh()
export const LOCATION_CHANGE_EVENT = "locationchange";

const writeCookie = (parsed) => {
  if (typeof document === "undefined") return;
  const value = encodeURIComponent(JSON.stringify(parsed));
  document.cookie = `${LOCATION_COOKIE}=${value}; path=/; max-age=${LOCATION_COOKIE_MAX_AGE_SECONDS}`;
  window.dispatchEvent(new Event(LOCATION_CHANGE_EVENT));
};

// client only (handlers/effects); during SSR render it causes a hydration mismatch
export const getCityDataClient = () => {
  const parsed = readCookie();
  return {
    area: parsed?.area ?? emptyCityData.area,
    city: parsed?.city ?? emptyCityData.city,
    state: parsed?.state ?? emptyCityData.state,
    country: parsed?.country ?? emptyCityData.country,
    lat: parsed?.lat ?? emptyCityData.lat,
    long: parsed?.long ?? emptyCityData.long,
    formattedAddress: parsed?.formattedAddress ?? emptyCityData.formattedAddress,
  };
};

export const getKmRangeClient = () => Number(readCookie()?.kmRange) || 0;

export const saveCity = (data) => {
  writeCookie({ ...data, kmRange: getKmRangeClient() });
};

export const saveKilometerRange = (value) => {
  writeCookie({ ...getCityDataClient(), kmRange: value });
};

export const resetCityData = () => {
  writeCookie({ ...emptyCityData, kmRange: getKmRangeClient() });
};

const subscribeToLocationChange = (callback) => {
  window.addEventListener(LOCATION_CHANGE_EVENT, callback);
  return () => window.removeEventListener(LOCATION_CHANGE_EVENT, callback);
};

// server snapshot is undefined so hydration uses the SSR prop, then the live cookie
export const useLiveCityData = (serverCityData) => {
  const raw = useSyncExternalStore(
    subscribeToLocationChange,
    readRawCookie,
    () => undefined
  );
  return useMemo(
    () =>
      raw === undefined
        ? serverCityData
        : { ...getCityDataClient(), kmRange: getKmRangeClient() },
    [raw, serverCityData]
  );
};
