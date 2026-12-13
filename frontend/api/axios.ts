import axios from "axios";

const apiURL = process.env.NEXT_PUBLIC_API_URL;
const apiHost = process.env.NEXT_PUBLIC_API_HOST;

const baseURL =
  apiURL ||
  (apiHost
    ? `${apiHost.startsWith("http") ? apiHost : `https://${apiHost}`}/api`
    : undefined);

if (!baseURL) {
  throw new Error(
    "Set NEXT_PUBLIC_API_URL or NEXT_PUBLIC_API_HOST to configure the API.",
  );
}

const api = axios.create({
  baseURL,
});

export default api;
