import axios from "axios";

// const API = axios.create({ baseURL: "http://localhost:5000" });
const rawBaseUrl =
  process.env.NODE_ENV === "production"
    ? process.env.REACT_APP_PROD_API_BASE_URL || ""
    : process.env.REACT_APP_API_BASE_URL || "http://localhost:5000";

export const API_ORIGIN = rawBaseUrl.replace(/\/api\/?$|\/+$/, "");

const API = axios.create({
  baseURL: API_ORIGIN,
});

// user
// export const check = (userdata) => API.post("/api/user");

export const check = (userdata) =>
  API.get("/api/user/check", {
    params: { email: userdata.email },
  });

export const loginCheck = (userdata) => API.post("/api/user/login", userdata);

export const signupCheck = (userdata, config) =>
  API.post("/api/user/signup", userdata, config);

export const fetchela = () => API.get("/api/user/fetchela");

export const fetchUserData = (id) => API.get(`/api/user/${id}`)
