import { createSlice } from "@reduxjs/toolkit";
import { adminApi } from "../apis/adminApi";
// import { authApi } from "../apis/authApi";


const authSlice = createSlice({
    name: "authSlice",
    initialState: { user: JSON.parse(localStorage.getItem("admin")) },
    reducers: {},
    extraReducers: builder => builder
        .addMatcher(adminApi.endpoints.AdminLogin.matchFulfilled, (state, { payload }) => {
            state.user = payload
        })
        .addMatcher(adminApi.endpoints.AdminLogout.matchFulfilled, (state, { payload }) => {
            state.user = null
        })

})

export default authSlice.reducer