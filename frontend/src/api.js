import axios from "axios";

// Frontend MUST use only REACT_APP_BACKEND_URL
const BASE = (typeof import !== "undefined" && import.meta && import.meta.env && import.meta.env.REACT_APP_BACKEND_URL)
  ? import.meta.env.REACT_APP_BACKEND_URL
  : process.env.REACT_APP_BACKEND_URL;

const API = `${BASE}/api`;

export async function getCategories() {
  const res = await axios.get(`${API}/categories`);
  const cats = Array.isArray(res.data?.categories) ? res.data.categories : [];
  return ["All", ...cats];
}

export async function getProducts({ q = "", category = "All", price = [0, 1000], limit = 24, offset = 0 } = {}) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (category && category !== "All") params.set("category", category);
  if (price && price.length === 2) { params.set("min_price", price[0]); params.set("max_price", price[1]); }
  params.set("limit", String(limit));
  params.set("offset", String(offset));
  const res = await axios.get(`${API}/products?${params.toString()}`);
  return res.data?.items || [];
}

export async function getFeaturedProducts() {
  const res = await axios.get(`${API}/products?limit=8`);
  return res.data?.items || [];
}

export async function getProductById(id) {
  const res = await axios.get(`${API}/products/${id}`);
  return res.data || null;
}

export async function postContact({ name, email, message }) {
  const res = await axios.post(`${API}/contact`, { name, email, message });
  return res.data;
}