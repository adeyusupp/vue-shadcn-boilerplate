import http from './axios';
import { mockUsers } from '@/data/mockUsers';
import type { User, CollectibilityStatus } from '@/types/user';
import type { PaginatedResponse } from '@/types/api';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export interface ListUsersParams {
  page: number;
  pageSize: number;
  search?: string;
  status?: CollectibilityStatus | 'all';
  dateFrom?: string;
  dateTo?: string;
}

function filterMock(params: ListUsersParams): PaginatedResponse<User> {
  let rows = mockUsers;
  if (params.search) {
    const q = params.search.toLowerCase();
    rows = rows.filter((r) =>
      [r.creditNumber, r.partnerName, r.businessName].some((v) => v.toLowerCase().includes(q)),
    );
  }
  if (params.status && params.status !== 'all') {
    rows = rows.filter((r) => r.status === params.status);
  }
  const total = rows.length;
  const start = (params.page - 1) * params.pageSize;
  const data = rows.slice(start, start + params.pageSize);
  return { data, total, page: params.page, pageSize: params.pageSize };
}

export async function listUsers(params: ListUsersParams): Promise<PaginatedResponse<User>> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 250));
    return filterMock(params);
  }
  const res = await http.get<PaginatedResponse<User>>('/users', { params });
  return res.data;
}
