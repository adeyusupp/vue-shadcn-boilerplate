export interface SwInfo {
  total: number;
  page: number;
  limit: number;
  next: string | null;
  prev: string | null;
}

export interface SwCharacter {
  _id: string;
  name: string;
  description: string;
  image: string;
}

export interface SwListResponse<T> {
  info: SwInfo;
  data: T[];
}
