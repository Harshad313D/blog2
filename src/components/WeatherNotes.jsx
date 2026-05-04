import { useEffect, useState } from "react";

export default function WeatherDashboard() {
  const [city, setCity] = useState("Mumbai");
  const [weather, setWeather] = useState("Loading...");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    // Simulating an API call for simplicity in class
    setWeather("Loading...");

    const timeoutId = setTimeout(() => {
      setWeather(`Sunny, 32°C in ${city}`);
    }, 1000);

    // Cleanup: If user types fast, cancel the old API call!
    // return () => clearTimeout(timeoutId);
  }, [city]);
  return (
    <div className="p-5 max-w-md mx-auto">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="border p-2 w-full mb-4"
      />

      <div className="bg-blue-100 p-4 rounded mb-4">
        <h2 className="font-bold text-xl">{city} Weather</h2>
        <p>{weather}</p>
      </div>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Type your notes here..."
        className="border p-2 w-full h-32"
      />
    </div>
  );
}
