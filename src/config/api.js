/**
 * Central API configuration for the website -> CRM form submissions.
 *
 * Set REACT_APP_API_BASE_URL in .env (for example http://localhost:8000).
 * Set REACT_APP_CRM_PUBLIC_URL to the public CRM origin (for example
 * http://localhost:5173 in development) to link membership cards to CRM join pages.
 */

export const API_BASE_URL = (process.env.REACT_APP_API_BASE_URL || '').replace(/\/+$/, '');
export const CRM_PUBLIC_URL = (process.env.REACT_APP_CRM_PUBLIC_URL || '')
  .trim()
  .replace(/\/+$/, '');

export const API_ENDPOINTS = {
  volunteers: '/api/v1/public/volunteers',
  beneficiaries: '/api/v1/public/beneficiaries',
  contact: '/api/v1/public/contact',
  newsletter: '/api/v1/public/newsletter/subscribe',
};

export function buildApiUrl(endpoint) {
  return `${API_BASE_URL}${endpoint}`;
}

export function buildCrmJoinUrl({ council, level, type } = {}) {
  if (!CRM_PUBLIC_URL || !council || !level) return null;
  const params = new URLSearchParams();
  params.set('level', String(level).trim());
  if (type) params.set('type', String(type).trim());
  const councilSlug = encodeURIComponent(String(council).trim().toLowerCase());
  return `${CRM_PUBLIC_URL}/join/${councilSlug}?${params.toString()}`;
}
