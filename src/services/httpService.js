import axios from "axios";

const app = axios.create({
  withCredentials: true,
  baseURL: "http://localhost:3000/api",
});
const http = {
  get: app.get,
  put: app.put,
  post: app.post,
  delete: app.delete,
  patch: app.patch,
};
export default http