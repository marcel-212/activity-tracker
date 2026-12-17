import { baseApi } from "../api";
import {
    type UserProfile,
    type UpdateProfileDto,
    type ChangePasswordDto,
    type ApiMessage,
    DeleteUserDto,
} from '@/utils/profile/types';

export const profileApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getProfile: builder.query<{ profile: UserProfile }, void>({
            query: () => "/profile",
            providesTags: ["profile"],
        }),

        updateProfile: builder.mutation<ApiMessage, UpdateProfileDto>({
            query: (data) => ({
                url: "/profile",
                method: "PATCH",
                body: data,
            }),
            invalidatesTags: ["profile"],
        }),

        changePassword: builder.mutation<ApiMessage, ChangePasswordDto>({
            query: (data) => ({
                url: "/profile/password",
                method: "PATCH",
                body: data,
            }),
        }),

        deleteUser: builder.mutation<ApiMessage, DeleteUserDto>({
            query: (data) => ({
                url: '/profile/',
                method: 'DELETE',
                body: data
            }),
        }),
    }),
});

export const {
    useGetProfileQuery,
    useUpdateProfileMutation,
    useChangePasswordMutation,
    useDeleteUserMutation
} = profileApi;