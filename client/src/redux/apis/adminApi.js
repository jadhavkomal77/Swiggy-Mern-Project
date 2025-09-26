import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const adminApi = createApi({
    reducerPath: "adminApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/admin`, credentials: "include" }),
    tagTypes: ["auth"],
    endpoints: (builder) => {
        return {
            getAllAdminOrders: builder.query({
                query: () => {
                    return {
                        url: "/getAllOrders",
                        method: "GET"
                    }
                },
                transformResponse: data => data.result,
                providesTags: ["auth"]
            }),
            getAllUsers: builder.query({
                query: () => {
                    return {
                        url: "/getAllUsers",
                        method: "GET"
                    }
                },
                transformResponse: data => data.result,
                providesTags: ["auth"]
            }),
            ActivateUser: builder.mutation({
                query: userData => {
                    return {
                        url: `/activate/${userData._id}`,
                        method: "PUT",
                        body: userData
                    }
                },
                transformResponse: data => data.result,
                invalidatesTags: ["auth"]
            }),
            deActivateUser: builder.mutation({
                query: userData => {
                    return {
                        url: `/deactivate/${userData._id}`,
                        method: "PUT",
                        body: userData
                    }
                },
                transformResponse: data => data.result,
                invalidatesTags: ["auth"]
            }),
            getAllHotels: builder.query({
                query: () => {
                    return {
                        url: "/getAllHotels",
                        method: "GET"
                    }
                },
                transformResponse: data => data.result,
                providesTags: ["auth"]
            }),


            AdminRegister: builder.mutation({
                query: userData => {
                    return {
                        url: "/register",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),
            AdminLogin: builder.mutation({
                query: userData => {
                    return {
                        url: "/login",
                        method: "POST",
                        body: userData
                    }
                },
                transformResponse: data => {
                    localStorage.setItem("admin", JSON.stringify(data.result))
                    return data.result

                }
            }),
            AdminLogout: builder.mutation({
                query: userData => {
                    return {
                        url: "/logout",
                        method: "POST",
                        body: userData
                    }
                },
                transformResponse: data => {
                    localStorage.removeItem("admin")
                    return data

                }
            }),

        }
    }
})

export const {
    useGetAllAdminOrdersQuery,
    useGetAllUsersQuery,
    useDeActivateUserMutation,
    useActivateUserMutation,
    useGetAllHotelsQuery,

    useAdminRegisterMutation,
    useAdminLoginMutation,
    useAdminLogoutMutation
} = adminApi



{/**

     adminRegister: builder.mutation({
                query: adminData => {
                    return {
                        url: "/register",
                        method: "POST",
                        body: adminData
                    }
                },
                invalidatesTags: ["admin"]
            }),
            adminlogin: builder.mutation({
                query: adminData => {
                    return {
                        url: "/login",
                        method: "POST",
                        body: adminData
                    }
                },
                invalidatesTags: ["admin"],
                transformResponse: data => {
                    localStorage.setItem("admin", JSON.stringify(data.result))
                    return data.result

                }
            }),
            adminlogout: builder.mutation({
                query: adminData => {
                    return {
                        url: "/logout",
                        method: "POST",
                        body: adminData
                    }
                },
                invalidatesTags: ["admin"],
                transformResponse: data => {
                    localStorage.removeItem("admin")
                    return data

                }
            }),

     */}