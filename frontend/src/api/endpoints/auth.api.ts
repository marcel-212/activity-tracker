import type { AuthResponse, LoginDto, RegisterDto, User } from "../../modules/auth/auth.types";
import { useAuthStore } from "../../zustand/auth.store";
import { baseApi } from "../api";

export const authApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        login: builder.mutation<AuthResponse, LoginDto>({
            query: (credentials) => ({
                url: '/auth/login',
                method: 'POST',
                body: credentials
            }),
            invalidatesTags: ['auth']
        }),

        register: builder.mutation<AuthResponse, RegisterDto>({
            query: (data) => ({
                url: '/auth/register',
                method: 'POST',
                body: data
            })
        }),

        me: builder.query<User, void>({
            query: () => '/auth/me',
            providesTags: ['auth', 'user'],

            async onQueryStarted(_, { queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled;
                    useAuthStore.getState().setUser(data);
                } catch {
                    useAuthStore.getState().clearAuth();
                } finally {
                    useAuthStore.getState().setInitialized(true);
                }
            }
        }),

        refresh: builder.mutation<void, void> ({
            query: () => ({
                url: '/auth/refresh',
                method: 'POST'
            })
        }),

        logout: builder.mutation<void, void>({
            query: () => ({
                url: '/auth/logout',
                method: 'POST'
            }),

            async onQueryStarted(_, { queryFulfilled, dispatch }) {
                try {
                    await queryFulfilled;
                } finally {
                    useAuthStore.getState().clearAuth();
                    dispatch(baseApi.util.resetApiState());
                }
            }
        })
    }),
    overrideExisting: false
});

export const {
    useLoginMutation,
    useRegisterMutation,
    useMeQuery,
    useLazyMeQuery,
    useRefreshMutation,
    useLogoutMutation
} = authApi;