import axios from 'axios';
import type { ApiResponse, Project, ProjectPayload, RateCard } from '@/types';

const configuredApiUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, '');
const apiBaseUrl = configuredApiUrl
  ? `${configuredApiUrl}${configuredApiUrl.endsWith('/api') ? '' : '/api'}`
  : '/api';

const api = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
});

const adminTokenStorageKey = 'portfolio_admin_token';

api.interceptors.request.use((config) => {
  const token = getAdminToken();
  if (token) config.headers.set('Authorization', `Bearer ${token}`);
  return config;
});

export async function fetchProjects(signal?: AbortSignal): Promise<Project[]> {
  const { data } = await api.get<ApiResponse<Project[]>>('/projects', { signal, timeout: 8000 });
  if (!Array.isArray(data.data)) throw new Error('Invalid project response');
  return data.data;
}

export async function fetchPricing(signal?: AbortSignal): Promise<RateCard> {
  const { data } = await api.get<ApiResponse<RateCard>>('/pricing', { signal, timeout: 8000 });
  const card = data.data;
  const exchange = card?.exchange;
  if (
    card?.currency !== 'USD' || !exchange || typeof exchange.phpPerUsd !== 'string' ||
    !/^\d{1,8}(\.\d{1,8})?$/.test(exchange.phpPerUsd) || Number(exchange.phpPerUsd) <= 0 ||
    !/^\d{4}-\d{2}-\d{2}$/.test(exchange.effectiveDate) ||
    new Date(exchange.effectiveDate).toJSON()?.slice(0, 10) !== exchange.effectiveDate ||
    typeof exchange.source !== 'string' || new URL(exchange.sourceUrl).protocol !== 'https:' ||
    !Array.isArray(card.offers) || !card.offers.length ||
    !card.offers.every((offer) => offer && typeof offer.id === 'string' && typeof offer.name === 'string' &&
      typeof offer.scope === 'string' && Number.isSafeInteger(offer.usdCents) && offer.usdCents > 0 &&
      ['hourly', 'fixed', 'starting', 'monthly'].includes(offer.basis))
  ) {
    throw new Error('Invalid rate card response');
  }
  return card;
}

export async function fetchAdminProjects(): Promise<Project[]> {
  const { data } = await api.get<ApiResponse<Project[]>>('/projects/admin');
  return data.data;
}

export async function checkAdminSession(): Promise<boolean> {
  try {
    await api.get('/auth/session');
    return true;
  } catch {
    return false;
  }
}

export async function loginAdmin(password: string): Promise<void> {
  const { data } = await api.post<
    ApiResponse<{ authenticated: boolean; token: string }>
  >('/auth/login', { password });
  sessionStorage.setItem(adminTokenStorageKey, data.data.token);
}

export async function logoutAdmin(): Promise<void> {
  try {
    await api.post('/auth/logout');
  } finally {
    sessionStorage.removeItem(adminTokenStorageKey);
  }
}

function getAdminToken() {
  return typeof sessionStorage === 'undefined'
    ? null
    : sessionStorage.getItem(adminTokenStorageKey);
}

export async function createProject(project: ProjectPayload): Promise<Project> {
  const { data } = await api.post<ApiResponse<Project>>('/projects', project);
  return data.data;
}

export async function updateProject(
  id: string,
  project: Partial<ProjectPayload>
): Promise<Project> {
  const { data } = await api.put<ApiResponse<Project>>(`/projects/${id}`, project);
  return data.data;
}

export async function reorderProjects(ids: string[]): Promise<Project[]> {
  const { data } = await api.put<ApiResponse<Project[]>>('/projects/reorder', { ids });
  return data.data;
}

export async function deleteProject(id: string): Promise<void> {
  await api.delete(`/projects/${id}`);
}

export async function uploadProjectImage(file: File): Promise<string> {
  const { data } = await api.post<ApiResponse<{ imageUrl: string }>>(
    '/uploads/project-image',
    file,
    {
      headers: {
        'Content-Type': file.type,
        'X-File-Name': file.name,
      },
    }
  );
  return data.data.imageUrl;
}
