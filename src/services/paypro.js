export const PAYPRO_FALLBACK_URL =
  'https://billing.paypro.com.pk/donation/best-nation-welfare-organization/';

export async function getPayProStatus() {
  try {
    const response = await fetch('/api/paypro/status');
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export async function createPayProOrder(payload) {
  const response = await fetch('/api/paypro/create-order', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Server returned an invalid response. The backend may be misconfigured.');
  }

  return { response, data };
}
