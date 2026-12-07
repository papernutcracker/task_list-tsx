import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: 0,
  reducers: {
    incrementCounter(state, action: PayloadAction<number>) {
      return state + action.payload;
    },
    decrementCounter(state, action: PayloadAction<number>) {
      return state - action.payload;
    },
  },
});

export const { incrementCounter, decrementCounter } = counterSlice.actions;
export default counterSlice.reducer;
