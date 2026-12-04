// What every list endpoint of the backend returns
export interface Paginated<T> {
  data: T[];
  meta: { page: number; limit: number; total: number };
}
