export type SortProperty =
  | 'rating'
  | 'price'
  | 'title'
  | '-rating'
  | '-price'
  | '-title';

export type Sort = {
  name: string;
  sortProperty: SortProperty;
};

export interface IFilterSliceState {
  searchValue: string;
  categoryId: number;
  currentPage: number;
  sort: Sort;
}
