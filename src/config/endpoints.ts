const normalizeBaseUrl = (value: string) => value.replace(/\/+$/, '');

export const BACKEND_API_BASE_URL = normalizeBaseUrl(
  import.meta.env.VITE_BACKEND_API_URL || 'http://127.0.0.1:8000',
);

export const LOCAL_CONNECTOR_BASE_URL = normalizeBaseUrl(
  import.meta.env.VITE_LOCAL_CONNECTOR_URL || 'http://127.0.0.1:18290',
);

export const backendApiUrl = (path: string) => `${BACKEND_API_BASE_URL}${path}`;
export const localConnectorUrl = (path: string) => `${LOCAL_CONNECTOR_BASE_URL}${path}`;
