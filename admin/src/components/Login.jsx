import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { backendUrl } from "../App";

const Login = ({ setToken }) => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {

      const response = await axios.post(
        `${backendUrl}/api/users/adminlogin`,
        { email, password }
      );

      if (response.data.success) {

        setToken(response.data.token);
        localStorage.setItem("adminToken", response.data.token);

        toast.success("Admin Login Successful");

      } else {
        toast.error(response.data.message);
      }

    } catch (error) {

      toast.error(error.response?.data?.message || "Login Failed");

    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={onSubmitHandler}
        className="bg-white p-8 rounded-lg shadow-md w-96 flex flex-col gap-4"
      >

        <h2 className="text-2xl font-semibold text-center">
          Admin Login
        </h2>

        {/* Email */}
        <div>
          <p className="mb-1 text-sm font-medium">Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className="w-full px-3 py-2 border rounded-md"
            type="email"
            placeholder="admin@email.com"
            required
          />
        </div>

        {/* Password */}
        <div>
          <p className="mb-1 text-sm font-medium">Password</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className="w-full px-3 py-2 border rounded-md"
            type="password"
            placeholder="Enter password"
            required
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="bg-black text-white py-2 rounded-md hover:bg-gray-800"
        >
          Login
        </button>

      </form>

    </div>
  );
};

export default Login;