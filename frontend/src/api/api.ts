import {
    type BaseQueryFn,
    createApi,
    type FetchArgs,
    fetchBaseQuery,
    type FetchBaseQueryError
} from '@reduxjs/toolkit/query/react';
import { Mutex } from 'async-mutex';
import { useAuthStore } from '../zustand/auth.store';

const mutex = new Mutex();

const baseQuery = fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    credentials: 'include'
});

const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async(args, api, extraOptions) => {
    await mutex.waitForUnlock();

    let result = await baseQuery(args, api, extraOptions);
    const url = typeof args === 'string' ? args : args.url;

    const isPublicAuthEndpoint = [
        "/auth/login", '/auth/register', '/auth/refresh'
    ].includes(url);

    if(result.error?.status === 401 && !isPublicAuthEndpoint) {
        if(!mutex.isLocked()){
            const release = await mutex.acquire();

            try{
                const refreshResult = await baseQuery(
                    { url: '/auth/refresh', method: 'POST'},
                    api,
                    extraOptions
                );

                if(!refreshResult.error) {
                    result = await baseQuery(args, api, extraOptions);
                } else {
                    useAuthStore.getState().clearAuth();
                }
            } catch (error: any){
                console.log(error?.data?.message)
            } finally {
                release();
            }
        } else {
            await mutex.waitForUnlock();
            result = await baseQuery(args, api, extraOptions);
        }
    }

    return result;
}

export const baseApi = createApi({
    reducerPath: 'api',
    baseQuery: baseQueryWithReauth,
    tagTypes: ['auth', 'user', 'activity', 'run'],
    endpoints: () => ({})
})
