import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { RootState } from '../store';
import { Pizza, FetchPizzasParams } from './types';

export const fetchPizzas = createAsyncThunk<
  Pizza[],
  FetchPizzasParams,
  { state: RootState }
>('pizza/fetchPizzasStatus', async (params, { rejectWithValue }) => {
  try {
    const { data } = await axios.get<Pizza[]>(
      'https://687f951defe65e52008a4a91.mockapi.io/items',
      { params }
    );
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.message);
    }
    return rejectWithValue('Unknown error occurred');
  }
});
