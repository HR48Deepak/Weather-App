import {  createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const API_KEY ="e180d304c72c4f86a2163610260601";
// const BASE_URL ="https://www.weatherapi.com";
const BASE_URL ="https://api.weatherapi.com/v1";
 
export const fetchForecastByCity = createAsyncThunk(
    "weather/fetchForecastByCity",
    async (city)=>{
        const response = await axios.get(`${BASE_URL}/forecast.json?key=${API_KEY}&q=${city}&days=5`);
        return response.data;
    }
);

const weatherSlice = createSlice({
    name:"weather",
    initialState:{
        forecast:{},
        status:"idle",
        error:null
    },
   
    extraReducers : (builder) =>{
        builder
        .addCase(fetchForecastByCity.pending,(state)=>{
            state.status = "loading"
        })
        .addCase(fetchForecastByCity.fulfilled,(state,action) =>{
            state.forecast = action.payload
        })
        .addCase(fetchForecastByCity.rejected,(state,action)=>{
            state.status = "failed"
            state.error = action.error.message
        })
    }
})

export default weatherSlice.reducer;
