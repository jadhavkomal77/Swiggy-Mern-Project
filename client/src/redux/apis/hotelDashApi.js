import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const hotelDashApi = createApi({
    reducerPath: "hotelDashApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/hotelDash`, credentials: "include" }),
    tagTypes: ["auth"],
    endpoints: (builder) => {
        return {


            HotelRegister: builder.mutation({
                query: userData => {
                    return {
                        url: "/hotelregister",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),
            HotelLogin: builder.mutation({
                query: userData => {
                    return {
                        url: "/hotellogin",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"],
                transformResponse: data => {
                    localStorage.setItem("admin", JSON.stringify(data.result))
                    return data.result

                }
            }),
            HotelLogout: builder.mutation({
                query: userData => {
                    return {
                        url: "hotellogout",
                        method: "POST",
                        body: userData
                    }
                },
                transformResponse: data => {
                    localStorage.removeItem("admin")
                    return data

                }
            }),


            gethotels: builder.query({
                query: () => {
                    return {
                        url: "/hotel",
                        method: "GET"

                    }
                },
                transformResponse: data => data.result,
                providesTags: ["auth"]
            }),
            addhotel: builder.mutation({
                query: userData => {
                    return {
                        url: "/addhotel",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),

        }
    }
})

export const {
    useHotelRegisterMutation,
    useHotelLoginMutation,
    useHotelLogoutMutation,

    useGethotelsQuery,
    useAddhotelMutation
} = hotelDashApi

