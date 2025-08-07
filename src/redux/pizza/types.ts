export type FetchPizzasParams = {
  sortBy: string;
  order: string;
  page: number;
  limit: number;
  search?: string;
  category?: number;
};

export type Pizza = {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
  sizes: number[];
  types: number[];
  rating: number;
};

export enum Status {
  IDLE = 'idle',
  LOADING = 'loading',
  SUCCEEDED = 'succeeded',
  FAILED = 'failed',
}

export interface IPizzaSliceState {
  items: Pizza[];
  status: Status;
  error: string | null;
}
