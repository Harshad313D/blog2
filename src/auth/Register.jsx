import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Register() {
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      password: "",
    });
    const navigate = useNavigate();

    const handleRegister = async (e) => {
      e.preventDefault();
 
      // SENDING DATA TO THE SERVER
      const response = await fetch("http://localhost:5000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }
    );
    console.log("response::",response.ok );
    

      if (response.ok) {
        alert("Registration Successful on Server!");
        navigate("/login");
      }
      else{
        alert("failed")
      }

    };




  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleRegister}
        className="bg-white p-8 rounded-xl shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-6">Register</h2>
        <input
          className="w-full p-2 mb-4 border rounded"
          type="text"
          placeholder="Name"
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <input
          className="w-full p-2 mb-4 border rounded"
          type="email"
          placeholder="Email"
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <input
          className="w-full p-2 mb-4 border rounded"
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
          required
        />
        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Sign Up
        </button>
        {/* <Link to="/login" className="text-blue-500">
          <p>already have an account </p>
        </Link> */}
      </form>
    </div>
  );
}

export default Register
