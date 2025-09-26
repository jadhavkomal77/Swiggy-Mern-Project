import { createSlice } from "@reduxjs/toolkit";

const adminSlice = createSlice({
    name: "adminSlice",
    initialState: {
        cart: [],
        cart: JSON.parse(localStorage.getItem("cart")) || [],
        info: JSON.parse(localStorage.getItem("info")) || {}
    },
    reducers: {
        addToCart: (state, { payload }) => {
            state.cart.push(payload);
            localStorage.setItem("cart", JSON.stringify(state.cart));
        },
        removeToCart: (state, { payload }) => {
            state.cart = state.cart.filter(product => product._id !== payload);
            localStorage.removeItem("cart");
        },
        EmptyCart: (state, { payload }) => {
            state.cart = []
            localStorage.removeItem("cart");
        },
        info: (state, { payload }) => {
            state.info = payload;
            localStorage.setItem("info", JSON.stringify(state.info));
        },
    },
    extraReducers: builder => builder
})

export const { addToCart, info, removeToCart, EmptyCart } = adminSlice.actions
export default adminSlice.reducer