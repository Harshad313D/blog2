
import { useEffect, useRef, useState } from "react";

export default function Pomodoro() {
  // 1500 seconds = 25 minutes
  const [timeLeft, setTimeLeft] = useState(1500);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("work"); // 'work', 'shortBreak', 'longBreak'

  // Helper function to format seconds into MM:SS
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  useEffect(() => {
    let intervalId;

    if (isRunning && timeLeft > 0) {
      // 1. The Action: Count down every 1000ms (1 second)
      intervalId = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // The timer finished!
      setIsRunning(false);
      if (alarmRef.current) alarmRef.current.play()

    }
    return ()=>clearInterval(intervalId);
    // 2. The Cleanup: Clear the timer if we pause or change modes
  }, [isRunning, timeLeft]); // 3. The Dependencies: Run this effect when these change
  
  
  
  // switchmode
  const alarmRef = useRef(null);
  const switchMode = (newMode)=>{
    setMode(newMode);
    setIsRunning(false);

    if (newMode === "work") setTimeLeft(1500); 
    if (newMode === "shortBreak") setTimeLeft(5);
    if (newMode === "longBreak") setTimeLeft(10);
  }
  return (
    <div className="p-8 max-w-sm mx-auto bg-red-500 text-white rounded-2xl text-center shadow-xl">
      <h2 className="text-2xl font-bold mb-6">Pomodoro Focus</h2>

      {/* The Timer Display */}
      <div className="text-6xl font-mono font-bold mb-8">
        {formatTime(timeLeft)}
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="bg-white text-red-500 font-bold px-6 py-2 rounded-full shadow-md hover:bg-gray-100"
        >
          {isRunning ? "PAUSE" : "START"}
        </button>
      </div>

      {/* modes */}
      <audio
        ref={alarmRef}
        src="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"
      />
      <div className="flex justify-center gap-2 text-md font-semibold mb-6">
        <button
          onClick={() => {
            switchMode("work");
          }}
          className={`px-3 py-1 rounded-full ${mode === "work" ? "bg-red-700" : "bg-red-400"}`}
        >
          Work
        </button>
        <button
          onClick={() => {
            switchMode("shortBreak");
          }}
          className={`px-3 py-1 rounded-full ${mode === "shortBreak" ? "bg-sky-700" : "bg-sky-400"}`}
        >
          Short Break
        </button>
        <button
          onClick={() => switchMode("longBreak")}
          className={`px-3 py-1 rounded-full ${mode === "longBreak" ? "bg-green-700" : "bg-green-400"}`}
        >
          Long Break
        </button>
      </div>
    </div>
  );
}
