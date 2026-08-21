import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { api, apiErrorMessage, clearToken, readStoredToken, storeToken } from '@/lib/api';
import type { ApiEnvelope, AuthPayload, User } from '@/lib/types';

export interface AuthState {
  user: User | null;
  token: string | null;
  status: 'idle' | 'loading' | 'authenticated' | 'error';
  error: string | null;
  /** False until the stored session has been checked, so the navbar can avoid flicker. */
  initialised: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  status: 'idle',
  error: null,
  initialised: false,
};

export const register = createAsyncThunk<
  AuthPayload,
  { name: string; email: string; password: string },
  { rejectValue: string }
>('auth/register', async (payload, { rejectWithValue }) => {
  try {
    const res = await api.post<ApiEnvelope<AuthPayload>>('/auth/register', payload);
    return res.data.data;
  } catch (error) {
    return rejectWithValue(apiErrorMessage(error, 'Could not create your account'));
  }
});

export const login = createAsyncThunk<
  AuthPayload,
  { email: string; password: string },
  { rejectValue: string }
>('auth/login', async (payload, { rejectWithValue }) => {
  try {
    const res = await api.post<ApiEnvelope<AuthPayload>>('/auth/login', payload);
    return res.data.data;
  } catch (error) {
    return rejectWithValue(apiErrorMessage(error, 'Could not sign you in'));
  }
});

/** Restores a session from localStorage on first mount. */
export const restoreSession = createAsyncThunk<User | null>('auth/restore', async () => {
  const token = readStoredToken();
  if (!token) return null;
  try {
    const res = await api.get<ApiEnvelope<User>>('/auth/me');
    return res.data.data;
  } catch {
    clearToken();
    return null;
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      clearToken();
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.error = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    const pending = (state: AuthState) => {
      state.status = 'loading';
      state.error = null;
    };

    const fulfilled = (state: AuthState, action: PayloadAction<AuthPayload>) => {
      storeToken(action.payload.token);
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.status = 'authenticated';
      state.error = null;
      state.initialised = true;
    };

    const rejected = (state: AuthState, action: { payload?: string }) => {
      state.status = 'error';
      state.error = action.payload ?? 'Something went wrong';
    };

    builder
      .addCase(login.pending, pending)
      .addCase(login.fulfilled, fulfilled)
      .addCase(login.rejected, rejected)
      .addCase(register.pending, pending)
      .addCase(register.fulfilled, fulfilled)
      .addCase(register.rejected, rejected)
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.user = action.payload;
        state.token = readStoredToken();
        state.status = action.payload ? 'authenticated' : 'idle';
        state.initialised = true;
      })
      .addCase(restoreSession.rejected, (state) => {
        state.initialised = true;
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
