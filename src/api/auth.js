import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_API_URL = "https://personal-task-manager-back-end.vercel.app/api/auth"

export const signIn = createAsyncThunk("signIn", async (credentials, { rejectWithValue }) => {
    try {                      
        const { data } = await axios.post(`${BASE_API_URL}/login`, credentials)
        return data
    } catch (error) {
        console.log({ error });
        return rejectWithValue(error.response?.data?.message || "Login failed");
    }
})

