import axios from 'axios';
import type { ApiResponse, Project, ProjectPayload } from '@/types';

const configuredApiUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, '');
const apiBaseUrl = configuredApiUrl
  ? `${configuredApiUrl}${configuredApiUrl.endsWith('/api') ? '' : '/api'}`
  : '/api';

const api = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
});

export async function fetchProjects(): Promise<Project[]> {
  const { data } = await api.get<ApiResponse<Project[]>>('/projects');
  return data.data;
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
  await api.post('/auth/login', { password });
}

export async function logoutAdmin(): Promise<void> {
  await api.post('/auth/logout');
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
