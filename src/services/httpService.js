import axios from "axios";
const BASE_URL = "http://localhost:3000/api";
const app = axios.create({
  withCredentials: true,
  baseURL: BASE_URL,
});
app.interceptors.request.use(
  (res) => res,
  (error) => Promise.reject(error)
);
app.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalConfig = err.config;
    if (err.response.status === 401 && !originalConfig._retry) {
      originalConfig._retry = true;
      try {
        const { data } = await axios.get(`${BASE_URL}/user/refresh-token`, {
          withCredentials: true,
        });
        if (data) return app(originalConfig);
      } catch (error) {
        return Promise.reject(err);
      }
    }
    return Promise.reject(err);
  }
);
const http = {
  get: app.get,
  put: app.put,
  post: app.post,
  delete: app.delete,
  patch: app.patch,
};
export default http;
