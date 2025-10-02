import { configureStore } from '@reduxjs/toolkit';
import { authApi } from '../api/authApi';
import { teamApi } from '../api/teamApi';
import { userApi } from '../api/userApi';
import { userTeamApi } from '../api/userTeamApi';
import { planApi } from '../api/planApi';
import { subscriptionApi } from '../api/subscriptionApi';
import { otpApi } from '../api/otpApi';
import { invoiceApi } from '../api/invoiceApi';
import authReducer from './authSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [teamApi.reducerPath]: teamApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [userTeamApi.reducerPath]: userTeamApi.reducer,
    [planApi.reducerPath]: planApi.reducer,
    [subscriptionApi.reducerPath]: subscriptionApi.reducer,
    [otpApi.reducerPath]: otpApi.reducer,
    [invoiceApi.reducerPath]: invoiceApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      teamApi.middleware,
      userApi.middleware,
      userTeamApi.middleware,
      planApi.middleware,
      subscriptionApi.middleware,
      otpApi.middleware,
      invoiceApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;