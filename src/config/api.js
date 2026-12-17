/**
 * Central API configuration for the website -> CRM form submissions.
 *
 * Set REACT_APP_API_BASE_URL in .env for form submissions.
 * REACT_APP_CRM_PUBLIC_URL overrides the public CRM origin;
 * production defaults to https://crm.bestnation.org.pk.
 */

const DEFAULT_CRM_PUBLIC_URL =
  process.env.NODE_ENV === 'production'
    ? 'https://crm.bestnation.org.pk'
    : 'http://localhost:5173';

export const API_BASE_URL = (process.env.REACT_APP_API_BASE_URL || '').replace(/\/+$/, '');
export const CRM_PUBLIC_URL = (
  (process.env.REACT_APP_CRM_PUBLIC_URL || '').trim() || DEFAULT_CRM_PUBLIC_URL
).replace(/\/+$/, '');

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
  if (!council || !level) return null;
  const params = new URLSearchParams();
  params.set('level', String(level).trim());
  if (type) params.set('type', String(type).trim());
  const councilSlug = encodeURIComponent(String(council).trim().toLowerCase());
  return `${CRM_PUBLIC_URL}/join/${councilSlug}?${params.toString()}`;
}
