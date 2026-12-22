import axios from 'axios';
import { parseCookies } from 'nookies';

export const TOKEN_COOKIE = 'productManager.token';

const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  // A API também grava um cookie httpOnly; mandamos junto quando houver.
  withCredentials: true
});

http.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = parseCookies()[TOKEN_COOKIE];
    if (token) config.headers.set('token', token);
  }
  return config;
});

export default http;
