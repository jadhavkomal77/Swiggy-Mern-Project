// add product de up get
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const productApi = createApi({
    reducerPath: "productApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/product`, credentials: "include" }),
    tagTypes: ["product"],
    endpoints: (builder) => {
        return {

            getProducts: builder.query({
                query: () => {
                    return {
                        url: "/product",
                        method: "GET"

                    }
                },
                transformResponse: data => data.result,
                providesTags: ["product"]
            }),
            getProductsById: builder.query({
                query: (id) => {
                    return {
                        url: `/product-product/${id}`,
                        method: "GET",


                    }
                },
                transformResponse: data => data.result,
                providesTags: ["product"]
            }),
            getProductMenu: builder.query({
                query: (hid) => {
                    return {
                        url: `/get-hotel-menu/${hid}`,
                        method: "GET",


                    }
                },
                transformResponse: data => data.result,
                providesTags: ["product"]
            }),

            addProduct: builder.mutation({
                query: userData => {
                    return {
                        url: "/product-add-product",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["product"]
            }),
            updateProduct: builder.mutation({
                query: userData => {
                    return {
                        url: `product-update-product/${userData._id}`,
                        method: "PUT",
                        body: userData
                    }
                },
                invalidatesTags: ["product"]
            }),
            deleteProduct: builder.mutation({
                query: id => {
                    return {
                        url: `product-delete-product/${id}`,
                        method: "DELETE",
                        // body: userData
                    }
                },
                invalidatesTags: ["product"]
            }),

        }
    }
})

export const { useGetProductsQuery, useGetProductsByIdQuery, useAddProductMutation, useUpdateProductMutation, useDeleteProductMutation, useGetProductMenuQuery } = productApi
