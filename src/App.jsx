import React, { useEffect, useRef, useState } from "react";
import Pomodoro1 from "./components/Pomodoro1";
import Demo from "./components/Demo";
import { Route, Routes } from "react-router-dom";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Profile from "./auth/Profile";
import ProtectedRoute from "./auth/Protect";
import Task from "./Task";

function App() {
  // const [admin,setAdmin] = useState({name:"Mark"})
  // console.log("admin:",admin);

  const user = {name:"raghav chadda", party:"BJP"}
  return (
    <main className="flex-grow">
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Pomodoro1 />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/task"
          element={<Task user={user} name={"harshad"} isAdmin={false} />}
        />
      </Routes>
    </main>
  );
}

export default App;

// import React, { useEffect, useRef, useState } from 'react'
// import Pomodoro1 from './components/Pomodoro1';
// import Demo from './components/Demo';
// import { Route, Routes } from 'react-router-dom';
// import Login from './auth/Login';
// import Register from './auth/Register';
// import Profile from './auth/Profile';
// import ProtectedRoute from './auth/Protect';

// function App() {

//   // const [admin,setAdmin] = useState({name:"Mark"})
//   // console.log("admin:",admin);

//   return (
//     <main className="flex-grow">
//       <Routes>
//         {/* Public Pages */}
//         <Route path="/" element={<Pomodoro1 />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route
//           path="/profile"
//           element={
//             <ProtectedRoute>
//               <Profile />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </main>
//   );
// }

// export default App
