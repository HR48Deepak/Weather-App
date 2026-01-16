const ForecastList = ({ forecastDays }) => {
    return (
        <div className="mt-5 flex flex-col gap-3">
            <h1 className="text-xl font-bold text-white mb-4 self-center">The Next Days Forecast</h1>

            {forecastDays?.map((item) => (
                <div key={item.date_epoch} className="flex justify-between items-center p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                    <div className="flex items-center">
                        <div className="p-1 shadow-lg mr-4 bg-white/10 rounded-full">
                            <img src={item.day.condition.icon} alt="condition" className="w-10 h-10" />
                        </div>
                        <div className="flex flex-col">
                            <h2 className="text-sm text-white font-medium">
                                
                                {new Date(item.date).toLocaleDateString("en-GB", {
                                    weekday: "long",
                                    day: "2-digit",
                                    month: "long"
                                })}
                            </h2>
                            <p className="text-xs text-[#ddd]">{item.day.condition.text}</p>
                        </div>
                    </div>
                    <div className="border-l-2 border-[#a0a7a7] pl-4 flex flex-col items-center">
                        <h2 className="text-sm font-bold text-white">{Math.round(item.day.maxtemp_c)}°C</h2>
                        <h2 className="text-sm opacity-60 text-white">{Math.round(item.day.mintemp_c)}°C</h2>
                    </div>
                </div>
            ))}
        </div>
    );
};
export default ForecastList;