const HourlyForecast = ({ hours }) => {
  return (
    <div className="w-full mt-8 animate-fadeIn">
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide cursor-grab active:cursor-grabbing">
        {hours.map((hourData, index) => (
          <div
            key={hourData.time_epoch}
            className="flex flex-col items-center min-w-22.5 bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:bg-black/30 transition-all duration-300 "
          >
            <p className="text-gray-300 text-xs font-semibold">
             
              {index === 0 ? (
                <span className="text-blue-400">NOW</span>
              ) : (
                hourData.time.split(" ")[1]
              )}
            </p>

            <img
              src={hourData.condition.icon}
              alt="weather icon"
              className="w-12 h-12 my-2 drop-shadow-md"
            />

            <p className="text-white font-bold text-xl">
              {Math.round(hourData.temp_c)}°
            </p>

            {hourData.chance_of_rain > 0 && (
              <p className="text-[10px] text-blue-300 mt-1">
                {hourData.chance_of_rain}% rain
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;