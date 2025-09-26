import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const orderApi = createApi({
    reducerPath: "orderApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/order`, credentials: "include" }),
    tagTypes: ["order"],
    endpoints: (builder) => {
        return {
            placeOrder: builder.mutation({
                query: orderData => {
                    return {
                        url: "/order",
                        method: "post",
                        body: orderData

                    }
                },
                providesTags: ["order"]
            }),


        }
    }
})

export const { usePlaceOrderMutation } = orderApi
