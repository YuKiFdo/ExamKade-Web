const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/web';

export type Application = {
  id: string;
  name: string;
  code: string;
  dialogAppId?: string | null;
  dialogPassword?: string | null;
  dialogAppHash?: string | null;
  mobitelAppId?: string | null;
  mobitelPassword?: string | null;
  mobitelAppHash?: string | null;
  createdAt: string;
  updatedAt: string;
  _count?: { users: number };
};

export type DownloadItem = {
  id: string;
  createdAt: string;
  user: {
    mobile: string;
    operator: string;
    appCode?: string;
    app?: { name: string; code: string } | null;
  };
  document: { title: string; slug: string };
  documentFile: { medium: string; fileName: string };
};

export type AdminUser = {
  id: string;
  mobile: string;
  name?: string | null;
  operator: string;
  subscriptionStatus: string;
  registrationSource: string;
  subscribedAt?: string;
  appCode?: string;
  app?: { id: string; name: string; code: string } | null;
  _count?: { downloadLogs: number };
};

export type PaginatedUsers = {
  users: AdminUser[];
  total: number;
  page: number;
  totalPages: number;
};

export type PaginatedDownloads = {
  downloads: DownloadItem[];
  total: number;
  page: number;
  totalPages: number;
};

async function adminFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}/admin${path}`, {
    ...options,
    credentials: 'include',
    headers:
      options?.body instanceof FormData
        ? { ...options?.headers }
        : { 'Content-Type': 'application/json', ...options?.headers },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message || `Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const adminApi = {
  login: (email: string, password: string) =>
    adminFetch<{ admin: { id: string; email: string } }>('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  logout: () => adminFetch<{ ok: boolean }>('/logout', { method: 'POST' }),
  dashboard: () =>
    adminFetch<{
      users: number;
      documents: number;
      downloads: number;
      todayDownloads: number;
    }>('/dashboard'),
  users: (
    filterOrOptions?: { page?: number; limit?: number; source?: string; app?: string } | string,
    app?: string,
  ) => {
    const params = new URLSearchParams();
    if (typeof filterOrOptions === 'object' && filterOrOptions !== null) {
      if (filterOrOptions.page) params.append('page', filterOrOptions.page.toString());
      if (filterOrOptions.limit) params.append('limit', filterOrOptions.limit.toString());
      if (filterOrOptions.source && filterOrOptions.source !== 'ALL') params.append('source', filterOrOptions.source);
      if (filterOrOptions.app && filterOrOptions.app !== 'ALL') params.append('app', filterOrOptions.app);
    } else {
      if (filterOrOptions && filterOrOptions !== 'ALL') params.append('source', filterOrOptions);
      if (app && app !== 'ALL') params.append('app', app);
    }
    const qs = params.toString();
    return adminFetch<PaginatedUsers>(`/users${qs ? `?${qs}` : ''}`);
  },
  applications: () => adminFetch<Application[]>('/applications'),
  getApplication: (id: string) => adminFetch<Application>(`/applications/${id}`),
  createApplication: (data: Partial<Application>) =>
    adminFetch<Application>('/applications', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateApplication: (id: string, data: Partial<Application>) =>
    adminFetch<Application>(`/applications/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  deleteApplication: (id: string) =>
    adminFetch<{ id: string }>(`/applications/${id}`, { method: 'DELETE' }),
  downloads: (page = 1, limit = 20) =>
    adminFetch<PaginatedDownloads>(`/downloads?page=${page}&limit=${limit}`),
  facets: () =>
    adminFetch<{ id: string; label: string; facetKey: string; slug: string; sortOrder: number }[]>('/facets'),
  getFacet: (id: string) =>
    adminFetch<{ id: string; label: string; facetKey: string; slug: string; sortOrder: number }>(`/facets/${id}`),
  createFacet: (data: {
    facetKey: string;
    label: string;
    slug: string;
    sortOrder?: number;
  }) =>
    adminFetch<{ id: string }>('/facets', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateFacet: (
    id: string,
    data: Partial<{
      label: string;
      slug: string;
      sortOrder: number;
    }>,
  ) =>
    adminFetch(`/facets/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  deleteFacet: (id: string) =>
    adminFetch(`/facets/${id}`, { method: 'DELETE' }),
  categories: (rootType?: string) =>
    adminFetch<
      {
        id: string;
        name: string;
        rootType: string;
        slug: string;
        parentId: string | null;
        sortOrder: number;
        allowedFilters: string[];
      }[]
    >(`/categories${rootType ? `?rootType=${rootType}` : ''}`),
  createCategory: (data: {
    name: string;
    slug: string;
    rootType: string;
    parentId?: string;
    sortOrder?: number;
    allowedFilters?: string[];
  }) =>
    adminFetch<{ id: string }>('/categories', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateCategory: (
    id: string,
    data: Partial<{
      name: string;
      slug: string;
      parentId: string | null;
      sortOrder: number;
      allowedFilters: string[];
    }>,
  ) =>
    adminFetch(`/categories/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  deleteCategory: (id: string) =>
    adminFetch(`/categories/${id}`, { method: 'DELETE' }),
  documents: (page = 1) =>
    adminFetch<{
      documents: {
        id: string;
        title: string;
        slug: string;
        status: string;
        category: { name: string };
        files: { id: string; medium: string; fileName: string; sizeBytes: number }[];
      }[];
      total: number;
      page: number;
      totalPages: number;
    }>(`/documents?page=${page}`),
  getDocument: (id: string) =>
    adminFetch<{
      id: string;
      title: string;
      slug: string;
      status: string;
      description?: string | null;
      category: { id: string; name: string };
      facets: { facetValue: { id: string; label: string; facetKey: string; slug: string } }[];
      files: { id: string; medium: string; fileName: string; sizeBytes: number }[];
    }>(`/documents/${id}`),
  createDocument: (data: {
    title: string;
    slug?: string;
    description?: string;
    categoryId: string;
    facetValueIds?: string[];
    status?: string;
  }) =>
    adminFetch<{ id: string }>('/documents', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateDocument: (
    id: string,
    data: Partial<{
      title: string;
      slug: string;
      description: string;
      categoryId: string;
      facetValueIds: string[];
      status: string;
    }>,
  ) =>
    adminFetch(`/documents/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  deleteDocument: (id: string) =>
    adminFetch(`/documents/${id}`, { method: 'DELETE' }),
  uploadFile: (
    documentId: string,
    medium: string,
    file: File,
    onProgress?: (percent: number) => void,
  ) =>
    new Promise<{ id: string; medium: string; fileName: string; sizeBytes: number }>((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const formData = new FormData();
      formData.append('file', file);
      formData.append('medium', medium);

      xhr.withCredentials = true;

      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable && onProgress) {
          onProgress(Math.round((e.loaded / e.total) * 100));
        }
      });

      xhr.addEventListener('load', () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            resolve(JSON.parse(xhr.responseText));
          } catch {
            resolve({} as any);
          }
        } else {
          try {
            const err = JSON.parse(xhr.responseText);
            reject(new Error(err.message || `Upload failed: ${xhr.status}`));
          } catch {
            reject(new Error(`Upload failed: ${xhr.status}`));
          }
        }
      });

      xhr.addEventListener('error', () => {
        reject(new Error('Network error during file upload'));
      });

      xhr.open('POST', `${API_URL}/admin/documents/${documentId}/files`);
      xhr.send(formData);
    }),
  deleteFile: (id: string) =>
    adminFetch(`/files/${id}`, { method: 'DELETE' }),
  getLoginWarning: () =>
    adminFetch<{ showWarning: boolean }>('/settings/login-warning'),
  toggleLoginWarning: (showWarning: boolean) =>
    adminFetch<{ success: boolean }>('/settings/login-warning', {
      method: 'POST',
      body: JSON.stringify({ showWarning }),
    }),
  downloadCategoryZipTemplate: async (categoryId: string): Promise<Blob> => {
    const res = await fetch(`${API_URL}/admin/categories/${categoryId}/template-zip`, {
      credentials: 'include',
    });
    if (!res.ok) {
      throw new Error(`Download failed: ${res.status}`);
    }
    return res.blob();
  },
};
