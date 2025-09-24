export default function WeatherCard({ weather, isNight }) {
  return (
    <div
      className={
        'p-4 mt-6 rounded-xl shadow-md transition-all ' +
        (isNight ? 'bg-[#2d2d44] text-white' : 'bg-white text-gray-900')
      }
    >
      <h2 className="text-2xl font-semibold">
        {weather.name}, {weather.sys.country}
      </h2>
      <p>🌡️ Temp: {weather.main.temp} °C</p>
      <p>💧 Humidity: {weather.main.humidity} %</p>
      <p>🌬️ Wind: {weather.wind.speed} m/s</p>
      <p>📅 {new Date(weather.dt * 1000).toLocaleString()}</p>
    </div>
  );
}
