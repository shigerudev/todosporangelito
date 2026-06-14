import { API_URL } from '../config';

export function getAdminHeaders(extraHeaders = {}) {
  const pin = sessionStorage.getItem('adminPin');
  return {
    'Content-Type': 'application/json',
    ...(pin ? { 'X-Admin-Pin': pin } : {}),
    ...extraHeaders,
  };
}

export { API_URL };
