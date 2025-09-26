import { configureStore } from "@reduxjs/toolkit";
import { adminApi } from "./apis/adminApi";
import authSlice from "./slices/auth.slice";
import { productApi } from "./apis/productApi";
import adminSlice from "./slices/admin.slice";
import { orderApi } from "./apis/orderApi";
// import { hotelApi } from "./apis/hotelApi";
import { hotelDashApi } from "./apis/hotelDashApi";

const reduxStore = configureStore({
    reducer: {
        [productApi.reducerPath]: productApi.reducer,
        [adminApi.reducerPath]: adminApi.reducer,
        [orderApi.reducerPath]: orderApi.reducer,
        [hotelDashApi.reducerPath]: hotelDashApi.reducer,
        // [hotelApi.reducerPath]: hotelApi.reducer,

        auth: authSlice,
        productdetail: adminSlice,

    },
    middleware: def => [...def(), adminApi.middleware, productApi.middleware, orderApi.middleware, hotelDashApi.middleware]
})

export default reduxStore