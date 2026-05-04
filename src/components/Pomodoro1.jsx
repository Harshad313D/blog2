import React, { useEffect, useRef, useState } from 'react'

function Pomodoro1() {
  const [time, setTime] = useState(1500);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("work");

  const [boy,setBoy]=useState()
  // work
  // longBreak
  // shortbreak

  const intervalRef = useRef();
  // 25:00
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = Math.floor(seconds % 60)
      .toString()
      .padStart(2, "0");
    return `${m}:${s}`;
  };
// console.log("time=",formatTime(time));

useEffect(()=>{
  let interval;
  if(isRunning && time >0){
    interval = setInterval(()=>{
      setTime((prev)=>prev -1 )
      // console.log(("time")); 
    },1000)
  } 
  else if (time === 0){
    setIsRunning(true);
  }
  return () => clearInterval(interval);

},[isRunning,time])

  // useEffect(() => {
  //   let interval;
  //   if (isRunning && time > 0) {
  //     interval = setInterval(() => {
  //       setTime((prev) => prev - 1);
  //     }, 1000);
  //   } else if (time === 0) {
  //     setIsRunning(false);
  //   }
  //   return () => clearInterval(interval);
  // }, [isRunning, time]);

  // const handleStartPause = ()=>{
  //   console.log("state:",isRunning);
  //   console.log("time:",time);

    
  //   if(isRunning){
  //     clearInterval(intervalRef.current)
  //     setIsRunning(false);
  //   }
  //   else{
  //     intervalRef.current = setInterval(()=>{
  //       setTime((prev)=>{
  //         if(prev <= 1){
  //           clearInterval(intervalRef.current)
  //           setIsRunning(false);
  //           return 0;
  //         }
  //         return prev - 1;
  //       })
  //     },1000);

  //     setIsRunning(true);
  //   }
  // }

  const switcMode =(newmode)=>{
    if(newmode === "work") setTime(1500)
    if(newmode === "shortBreak") setTime(300);
    if(newmode === "longBreak") setTime(900)
  }

  
  return (
    <div className=" w-full bg-gray-600  flex justify-center mb-8">
      <div className="p-8 w-96 mx-auto bg-red-500 text-white rounded-2xl text-center shadow-xl">
        <h1>POMODORO TIMER</h1>
        <h2 className="font-bold text-4xl my-8">{formatTime(time)}</h2>
        {/* <h1>{setTime(time-1)}</h1> */}

        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? "PAUSE" : "START"}
        </button>

        <div className="flex flex-row justify-center items-center">
          <button onClick={() => switcMode("work")} className="p-1 border-2">
            work
          </button>
          <button
            onClick={() => switcMode("shortBreak")}
            className="p-1 border-2"
          >
            
            shortBreak
          </button>
          <button
            onClick={() => switcMode("longBreak")}
            className="p-1 border-2"
          >
            longBreak
          </button>
        </div>
      </div>
    </div>
  );
}

export default Pomodoro1;





// const switchMode = (newMode) => {
//   setMode(newMode);
//   setIsRunning(false);
//   if (newMode === "work") setTime(1500);
//   if (newMode === "shortBreak") setTime(300);
//   if (newMode === "longBreak") setTime(900);
// };

// {/* <div className=" flex justify-center items-center ">
//   {/* FIXED: Added arrow function wrapper */}
//   <button
//     onClick={() => switchMode("work")}
//     className={`px-4 py-2 m-2 rounded ${mode === "work" ? "bg-red-700" : "bg-red-400"}`}
//   >
//     Work
//   </button>

//   {/* FIXED: Added arrow function wrapper */}
//   <button
//     onClick={() => switchMode("shortBreak")}
//     className={`px-4 py-2 m-2 rounded ${mode === "shortBreak" ? "bg-yellow-700" : "bg-yellow-400"}`}
//   >
//     shortBreak
//   </button>
//   {/* FIXED: Added arrow function wrapper */}
//   <button
//     onClick={() => switchMode("longBreak")}
//     className={`px-4 py-2 m-2 rounded ${mode === "longBreak" ? "bg-green-700" : "bg-green-400"}`}
//   >
//     longBreak
//   </button>
// </div>; */}