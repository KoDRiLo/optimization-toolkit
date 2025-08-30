import { configureStore } from '@reduxjs/toolkit';

import reducerCounter from './sliceCounter';

export const store = configureStore({
  reducer: {
    [reducerCounter.name]: reducerCounter.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
