import { cookies, headers } from "next/headers";
import { LOCATION_COOKIE, SEED_COOKIE, SEED_HEADER } from "@/lib/constants";

// null when the visitor never picked a location
export const getLocationCookie = async () => {
  try {
    const raw = (await cookies()).get(LOCATION_COOKIE)?.value;
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (error) {
    console.error("Error parsing location cookie:", error);
    return null;
  }
};

// gives user fields like is_liked; also skips etagFetch's shared cache
export const authHeader = async () => {
  const token = (await cookies()).get("token")?.value;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// header first: a cookie the proxy just set isn't readable in this same request
export const seedHeader = async (isAuthed = false) => {
  if (isAuthed) return {};
  const seed =
    (await headers()).get(SEED_HEADER) ||
    (await cookies()).get(SEED_COOKIE)?.value;
  return seed ? { [SEED_HEADER]: seed } : {};
};

// radius wins, else the most specific of area → city → state → country
export const buildLocationParams = (location) => {
  const params = {};
  if (!location) return params;
  const kmRange = Number(location.kmRange) || 0;
  if (kmRange > 0 && (location.area || location.city)) {
    params.radius = kmRange;
    params.latitude = location.lat;
    params.longitude = location.long;
  } else if (location.area) {
    params.area = location.area;
  } else if (location.city) {
    params.city = location.city;
  } else if (location.state) {
    params.state = location.state;
  } else if (location.country) {
    params.country = location.country;
  }
  return params;
};
