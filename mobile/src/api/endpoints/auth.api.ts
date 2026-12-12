import { baseApi } from '../api';

import type {
    AuthResponse,
    LoginDto,
    RegisterDto,
    User
} from '../../modules/auth/auth.types';

import { useAuthStore } from '../../zustand/auth.store';
import { saveTokens, clearTokens, getRefreshToken } from '../../utils/token';

export const authApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        login: builder.mutation<AuthResponse, LoginDto>({
            async queryFn(credentials, _api, _extraOptions, baseQuery) {
                const result = await baseQuery({
                    url: '/auth/login',
                    method: 'POST',
                    body: credentials
                });

                if (result.error) {
                    return { error: result.error };
                }

                const data = result.data as AuthResponse;

                try {
                    await saveTokens(data.accessToken, data.refreshToken);
                    useAuthStore.getState().setUser(data.user);

                    return { data };
                } catch (error) {
                    return {
                        error: {
                            status: 'CUSTOM_ERROR',
                            error: 'Nie udało się zapisać tokenów.'
                        }
                    };
                }
            }
        }),

        register: builder.mutation<AuthResponse, RegisterDto>({
            async queryFn(credentials, _api, _extraOptions, baseQuery) {
                const result = await baseQuery({
                    url: '/auth/register',
                    method: 'POST',
                    body: credentials
                });

                if (result.error) {
                    return { error: result.error };
                }

                const data = result.data as AuthResponse;

                try {
                    await saveTokens(data.accessToken, data.refreshToken);
                    useAuthStore.getState().setUser(data.user);

                    return { data };
                } catch (error) {
                    return {
                        error: {
                            status: 'CUSTOM_ERROR',
                            error: 'Nie udało się zapisać tokenów.'
                        }
                    };
                }
            }
        }),

        me: builder.query<User, void>({
            query: () => '/auth/me',
            providesTags: ['auth', 'user'],

            async onQueryStarted(_, { queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled;
                    useAuthStore.getState().setUser(data);
                } catch {
                    await clearTokens();
                    useAuthStore.getState().clearAuth();
                }
            }
        }),

        logout: builder.mutation<void, void>({
            async queryFn(_arg, _api, _extraOptions, baseQuery) {
                const refreshToken = await getRefreshToken();

                if (!refreshToken) {
                    return { data: undefined };
                }

                const result = await baseQuery({
                    url: '/auth/logout',
                    method: 'POST',
                    body: { refreshToken }
                });

                if (result.error) {
                    return { error: result.error };
                }

                return { data: undefined };
            },

            async onQueryStarted(_, { queryFulfilled, dispatch }) {
                try {
                    await queryFulfilled;
                } finally {
                    await clearTokens();
                    useAuthStore.getState().clearAuth();
                    dispatch(baseApi.util.resetApiState());
                }
            }
        }),
    }),
    overrideExisting: false
});

export const {
    useLoginMutation,
    useRegisterMutation,
    useMeQuery,
    useLazyMeQuery,
    useLogoutMutation
} = authApi;