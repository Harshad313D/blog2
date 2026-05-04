import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import UserContext from '../context/UserContext';

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate =useNavigate()


  const { setUser } = useContext(UserContext);
  


    const handleLogin = async (e) => {
      e.preventDefault();
      const response = await fetch(
        `http://localhost:5000/users?email=${email}&password=${password}`,
      );
      // params
      const users = await response.json();
      console.log("data:", users);
      console.log(users?.[0]?.name);      



      if (users.length > 0) {
        const loggedUserId = users[0];
        setUser(loggedUserId);
        console.log("loggeduserID",loggedUserId);
        

        localStorage.setItem("loggedUserId", loggedUserId.id);

        navigate("/profile");
      } else {
        alert("Invalid Credentials!");
        navigate("/");
      }
    };
  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-6">Login</h2>
        
        <input
          className="w-full p-2 mb-4 border rounded"
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="w-full p-2 mb-4 border rounded"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="w-full bg-black text-white py-2 rounded">
          Log In
        </button>
        {/* <Link to="/register" className="text-blue-500">
          <p>dont have account </p>
        </Link> */}
      </form>
    </div>
  );
}

export default Login
