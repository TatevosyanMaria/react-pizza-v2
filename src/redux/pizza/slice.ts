import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IPizzaSliceState, Status, Pizza } from './types';
import { fetchPizzas } from './asyncActions';

const initialState: IPizzaSliceState = {
  items: [],
  status: Status.IDLE,
  error: null,
};

const pizzaSlice = createSlice({
  name: 'pizza',
  initialState,
  reducers: {
    clearItems: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPizzas.pending, (state) => {
        state.status = Status.LOADING;
        state.error = null;
      })
      .addCase(
        fetchPizzas.fulfilled,
        (state, action: PayloadAction<Pizza[]>) => {
          state.status = Status.SUCCEEDED;
          state.items = action.payload;
        }
      )
      .addCase(
        fetchPizzas.rejected,
        (state, action: PayloadAction<unknown>) => {
          state.status = Status.FAILED;
          state.error =
            typeof action.payload === 'string'
              ? action.payload
              : 'Failed to fetch pizzas';
          state.items = [];
        }
      );
  },
});

export const { clearItems } = pizzaSlice.actions;
export default pizzaSlice.reducer;
