import { logoutSuccess } from "@/store/slices/authSlice";
import { setIsUnauthorized } from "@/store/slices/globalStateSlice";
import { routeLang, routeModule, store } from "@/store";
import { GET_REELS_PATH, MODULE_HEADER, SEED_COOKIE, SEED_HEADER } from "@/lib/constants";
import axios from "axios";

// Minted in proxy.js; not httpOnly so this can read it.
const getSeedKey = () => {
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${SEED_COOKIE}=([^;]*)`)
  );
  return match?.[1] || undefined;
};

const Api = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}`,
});

let isUnauthorizedToastShown = false;

Api.interceptors.request.use(function (config) {
  let token = undefined;
  let seedKey = undefined;

  if (typeof window !== "undefined") {
    const state = store?.getState();
    token = state?.UserSignup?.data?.token;
    // guests only; logged-in calls seed off the user
    if (!token && config.url?.startsWith(GET_REELS_PATH)) seedKey = getSeedKey();
  }

  if (token) config.headers.authorization = `Bearer ${token}`;
  // per-tab route from <Providers>; unset on the server
  if (routeLang) config.headers["Content-Language"] = routeLang;
  // caller's X-Module wins; `false` sends none
  if (routeModule && config.headers[MODULE_HEADER] === undefined) config.headers[MODULE_HEADER] = routeModule;
  if (seedKey) config.headers[SEED_HEADER] = seedKey;

  return config;
});

Api.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    if (error.response && error.response.status === 401) {
      logoutSuccess();
      // one toast per burst of parallel 401s
      if (!isUnauthorizedToastShown) {
        store?.dispatch(setIsUnauthorized(true));
        isUnauthorizedToastShown = true;
        setTimeout(() => {
          isUnauthorizedToastShown = false;
        }, 3000);
      }
    }
    return Promise.reject(error);
  }
);

export default Api;
