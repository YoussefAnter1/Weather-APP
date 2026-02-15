import axios from "axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// const apiKey = process.env.REACT_APP_API_KEY;
const apiKey = import.meta.env.VITE_WEATHER_API_KEY; // لو Vite
console.log("My API Key is:", apiKey);
export const featchWeather = createAsyncThunk(
  "weatherApi/fetchWeather",
  async () => {
    // console.log("Calling Fetch Weather");
    // Make a request for a user with a given ID
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=30.0444&lon=31.2357&appid=${apiKey}`,
      // {
      //   signal: controller.signal,
      // },
    );
    console.log("API SUCCESS → Response received");
    console.log(response);
    // handle success
    const responseTemp = Math.round(response.data.main.temp - 272.15);
    const min = Math.round(response.data.main.temp_min - 272.15);
    const max = Math.round(response.data.main.temp_max - 272.15);
    const description = response.data.weather[0].description;
    const responseIcon = response.data.weather[0].icon;
    // console.log(responseIcon);

    // console.log("State updated → temp =", responseTemp);

    return {
      number: responseTemp,
      min,
      max,
      description,
      icon: `https://openweathermap.org/img/wn/${responseIcon}@2x.png`,
    };
  },
);
export const weatherApiSlice = createSlice({
  name: "WeatherApi",
  initialState: {
    result: "empty",
    weather: {},
    isLoading: false,
  },
  reducers: {
    changeResult: (state) => {
      state.result = "changed";
    },
  },

  extraReducers(builder) {
    builder
      .addCase(featchWeather.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(featchWeather.fulfilled, (state, action) => {
        state.isLoading = false;
        state.weather = action.payload;
      })
      .addCase(featchWeather.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { changeResult } = weatherApiSlice.actions;

export default weatherApiSlice.reducer;
