import { Activity, CreateActivityDto } from '@/app/(app)/(activity)/utils/types';
import { baseApi } from '../api';

export const activityApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createActivity: builder.mutation<
            { message: string; activity: Activity },
            CreateActivityDto
        >({
            query: (data) => ({
                url: '/activity',
                method: 'POST',
                body: data,
            }),
        }),
    }),
});

export const { 
    useCreateActivityMutation
} = activityApi;