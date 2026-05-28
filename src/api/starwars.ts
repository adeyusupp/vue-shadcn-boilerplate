import axios from 'axios';
import type { SwCharacter, SwListResponse } from '@/types/starwars';

const starwarsAxios = axios.create({
  baseURL:
    import.meta.env.VITE_STARWARS_API_BASE_URL ||
    'https://starwars-databank-server.onrender.com/api/v1',
  timeout: 20_000,
});

export interface ListCharactersParams {
  page: number;
  limit: number;
}

export async function listCharacters(
  params: ListCharactersParams,
): Promise<SwListResponse<SwCharacter>> {
  const res = await starwarsAxios.get<SwListResponse<SwCharacter>>('/characters', { params });
  return res.data;
}

export async function getCharacter(id: string): Promise<SwCharacter> {
  const res = await starwarsAxios.get<SwCharacter>(`/characters/${id}`);
  return res.data;
}
