import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchForecastByCity } from '../redux/weatherSlice';
import SearchBar from './SearchBar';
import HourlyForecast from './HourlyForecast';
import ForecastList from './ForecastList';
import { FaWind } from 'react-icons/fa6';
import cloud from '../assets/cloud.jpg';
import sunny from '../assets/sunny.jpg';
import snow from '../assets/snow.jpg';
import rain from '../assets/rain.jpg';

const Weather = () => {
    const forecast = useSelector((state) => state.weather.forecast);
    const dispatch = useDispatch();
    const [city, setCity] = useState("");

    useEffect(() => {
        dispatch(fetchForecastByCity("India"));
    }, [dispatch]);

    const handleSearch = () => {
        if (city.trim() !== "")
            dispatch(fetchForecastByCity(city));
    };

    if (!forecast || !forecast.location || !forecast.forecast) {
        return (
            <div className="h-screen w-full bg-slate-900 flex items-center justify-center text-white">
                <h1 className="text-2xl animate-pulse">Loading Weather Data...</h1>
            </div>
        );
    }


    const currentHourIndex = new Date().getHours();
    const todayHours = forecast.forecast.forecastday[0]?.hour || [];
    const tomorrowHours = forecast.forecast.forecastday[1]?.hour || [];

    const allAvailableHours = [...todayHours, ...tomorrowHours];

    const displayHours = allAvailableHours.slice(currentHourIndex, currentHourIndex + 10);


    const weatherCondition = forecast?.current?.condition?.text?.toLowerCase() || "";
    let backgroundImage = sunny;
    if (weatherCondition.includes("rain")) backgroundImage = rain;
    else if (weatherCondition.includes("snow")) backgroundImage = snow;
    else if (weatherCondition.includes("cloud") || weatherCondition.includes("overcast") || weatherCondition.includes("fog")) backgroundImage = cloud;
    else if (weatherCondition.includes("sunny")) backgroundImage = sunny;

    return (
        <div
            className="min-h-screen w-full bg-cover bg-center overflow-hidden transition-all duration-500"
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <div className="flex min-h-screen flex-col md:flex-row">
                {/* Left*/}
                <div className="flex-2 flex flex-col p-10 justify-between">
                    <div className="text-right text-white">
                        <h3 className="text-2xl font-medium">{forecast.location.name} - {forecast.location.country}</h3>
                        <h1 className="text-[40px] font-bold">{forecast.current.condition.text}</h1>
                    </div>

                    <HourlyForecast hours={displayHours} />
                </div>

                {/* right */}
                <div className="flex-1 p-10 border-l-0 md:border-l-2 border-[#a0a7a7] backdrop-blur-[10px] flex flex-col bg-black/20 ">
                    <SearchBar city={city} setCity={setCity} onSearch={handleSearch} />

                    <div className="flex flex-col gap-2 items-center border-b-2 border-[#a0a7a7] pb-10">
                        <h1 className="text-[64px] font-bold text-white leading-none">
                            {Math.ceil(forecast.current.temp_c)}°C
                        </h1>
                        <p className="text-lg text-[#ddd] flex items-center gap-2">
                            <FaWind /> {forecast.current.wind_dir} {forecast.current.wind_kph} km/h
                        </p>
                    </div>

                    <ForecastList forecastDays={forecast.forecast.forecastday} />
                </div>
            </div>
        </div>
    );
};
export default Weather