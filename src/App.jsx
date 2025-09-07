import './App.css'
import { useState, useEffect } from 'react'

function App() {
  const [city, setcity] = useState("")
  const [weatherdata, setweatherdata] = useState(null)
  const [error, seterror] = useState("")
  const [isDark, setIsDark] = useState(false)

  // Apply dark mode class to document
  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [isDark])

  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  const fetchdata = async () => {
    if (!city) return;

    const apikey = "a214e5e6b37d7c836249c1e06631add3"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apikey}`;
    try {
      const res = await fetch(url)
      const data = await res.json();
      if (data.cod !== 200) {
        seterror(`${city} was not found`)
        setweatherdata(null)
        return
      }
      else {
        seterror("")
        setweatherdata(data)
      }
    } catch (error) {
      seterror("Something went wrong")
      setweatherdata(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-200 via-purple-100 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 transition-colors duration-300">
      <div className="flex justify-between items-center px-4">
        <h1 className="text-center text-xl font-bold py-4 text-gray-800 dark:text-white">🌦️ Weather App</h1>
        <button 
          onClick={toggleTheme}
          className="px-4 py-2 rounded-lg bg-purple-500 hover:bg-purple-600 dark:bg-slate-600 dark:hover:bg-slate-500 text-white transition-colors duration-200 shadow-lg"
        >
          {isDark ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
      
      <div className="rounded-[20px] container h-[500px] w-11/12 m-5 bg-gradient-to-tl from-purple-400 to-pink-300 dark:from-gray-700 dark:to-gray-600 mx-auto transition-colors duration-300 shadow-2xl">
        <div id='Search bar' className='flex py-3 justify-between mx-4'>
          <input 
            onChange={(e) => { setcity(e.target.value) }} 
            onKeyDown={(e) => { if (e.key === "Enter") fetchdata(); }} 
            type="text" 
            value={city} 
            placeholder='Search city' 
            className='mx-2 my-2 border border-blue-400 dark:border-gray-500 rounded-2xl px-4 py-1 text-sm outline-none focus:ring-2 focus:ring-blue-300 dark:focus:ring-gray-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors duration-200' 
          />
          <button onClick={fetchdata} className="button my-3.5 text-blue-800 dark:text-blue-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-200">
            <svg className="w-6 h-6"
              xmlns="http://www.w3.org/2000/svg" fill="none"
              viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
            </svg>
          </button>
        </div>
        
        {error && <div className="text-red-500 dark:text-red-400 text-sm mx-4 font-medium">{error}</div>}
        
        {weatherdata ? (
          <div id="Details" className='p-4 w-[90%] mx-auto mt-6 rounded-2xl bg-white dark:bg-gray-800 shadow-xl shadow-purple-200 dark:shadow-gray-900 text-gray-700 dark:text-gray-200 space-y-3 transition-colors duration-300 border dark:border-gray-700'>
            <div className="flex justify-between items-center">
              <span className="font-semibold">City:</span>
              <span className="font-medium">{weatherdata.name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-semibold">Temperature:</span>
              <span className="font-medium text-lg">{Math.round(weatherdata.main.temp)}°C</span>
            </div>
            <div className="condition flex justify-between items-center">
              <span className="font-semibold">Condition:</span>
              <div className="flex items-center gap-2">
                <span className="capitalize">{weatherdata.weather[0].description}</span>
                <img
                  src={`https://openweathermap.org/img/wn/${weatherdata.weather[0].icon}@2x.png`}
                  alt="weather icon"
                  className="w-8 h-8"
                />
              </div>
            </div>
            <div className='Extra-details flex justify-between items-center'>
              <span className='font-semibold'>Feels Like:</span>
              <span className="font-medium">{Math.round(weatherdata.main.feels_like)}°C</span>
            </div>
            <div className='Extra-details flex justify-between items-center'>
              <span className='font-semibold'>Humidity:</span>
              <span className="font-medium">{weatherdata.main.humidity}%</span>
            </div>
            {weatherdata.main.temp > 42 && (
              <div className="flex justify-center">
                <span className="font-semibold text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30 px-3 py-1 rounded-full text-sm">
                  🔥 Ghar betho bhai!
                </span>
              </div>
            )}
          </div>
        ) : (
          <div id="Details" className='p-4 w-[90%] max-w-xs mx-auto mt-6 rounded-2xl bg-white dark:bg-gray-800 shadow-2xl text-gray-700 dark:text-gray-200 space-y-3 transition-colors duration-300 border dark:border-gray-700'>
            <div className="flex justify-between">
              <span className="font-semibold hover:cursor-pointer">City:</span>
              <span className='searchtext text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300' onClick={() => {}}>Search</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Temperature:</span>
              <span>--°C</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Condition:</span>
              <span>--</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App