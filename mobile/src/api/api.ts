import {
    type BaseQueryFn,
    createApi,
    type FetchArgs,
    fetchBaseQuery,
    type FetchBaseQueryError
} from '@reduxjs/toolkit/query/react';

import { Mutex } from 'async-mutex';
import { useAuthStore } from '../zustand/auth.store';
import {
    getAccessToken,
    getRefreshToken,
    saveTokens,
    clearTokens
} from '../utils/token';

const mutex = new Mutex();

const baseQuery = fetchBaseQuery({
    baseUrl: process.env.EXPO_PUBLIC_API_URL,

    prepareHeaders: async (headers) => {
        const token = await getAccessToken();

        if (token) {
            headers.set('Authorization', `Bearer ${token}`);
        }

        return headers;
    }
});

const baseQueryWithReauth: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {
    await mutex.waitForUnlock();

    let result = await baseQuery(args, api, extraOptions);
    const url = typeof args === 'string' ? args : args.url;

    const isPublicAuthEndpoint = [
        '/auth/login',
        '/auth/register',
        '/auth/refresh'
    ].includes(url);

    if (result.error?.status === 401 && !isPublicAuthEndpoint) {
        if (!mutex.isLocked()) {
            const release = await mutex.acquire();

            try {
                const refreshToken = await getRefreshToken();

                if (!refreshToken) {
                    throw new Error('Brak refresh tokena');
                }

                const refreshResult = await baseQuery(
                    {
                        url: '/auth/refresh',
                        method: 'POST',
                        body: { refreshToken }
                    },
                    api,
                    extraOptions
                );

                if (refreshResult.data) {
                    const tokens = refreshResult.data as {
                        accessToken: string;
                        refreshToken: string;
                    };

                    await saveTokens(
                        tokens.accessToken,
                        tokens.refreshToken
                    );

                    result = await baseQuery(args, api, extraOptions);
                } else {
                    await clearTokens();
                    useAuthStore.getState().clearAuth();
                }
            } catch {
                await clearTokens();
                useAuthStore.getState().clearAuth();
            } finally {
                release();
            }
        } else {
            await mutex.waitForUnlock();
            result = await baseQuery(args, api, extraOptions);
        }
    }

    return result;
};

export const baseApi = createApi({
    reducerPath: 'api',
    baseQuery: baseQueryWithReauth,
    tagTypes: ['auth', 'user', 'activity', 'run', 'profile'],
    endpoints: () => ({})
});