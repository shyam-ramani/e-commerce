import React, { useEffect, useState } from "react";
import Title from "../components/Title";
import { ShopContext } from "../context/Shop.context";
import axios from "axios";
const Login = () => {

  const [currentState, setCurrentState] = useState("Login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const { setToken, token, navigate, backendUrl, toast } = React.useContext(ShopContext);
  console.log(token);
  const handleLogin = async (e) => {
    try {
      e.preventDefault();
      if (currentState === "Sign Up") {
        const response = await axios.post(
          `${backendUrl}/api/users/signup`,
          { name, email, password }
        );
        if (response.data.success) {

          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          toast.success("Signup Successful");
          navigate("/");
        } else {
          toast.error(response.data.message);
        }

      } else {
        const response = await axios.post(
          `${backendUrl}/api/users/login`,
          { email, password }
        );
        if (response.data.success) {

          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          toast.success("Login Successful");
          navigate("/");
        } else {
          toast.error(response.data.message);
        }
      }

    } catch (error) {
      toast.error(error.response?.data?.message || "Authentication Failed");
    }

  }

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

      <div className="bg-white shadow-lg rounded-xl p-10 w-full max-w-md">

        {/* Title Component */}
        <Title
          tex1={currentState === "Login" ? "Welcome Back" : "Create"}
          tex2={currentState === "Login" ? "Account" : "Account"}
        />

        {/* Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4 mt-8">

          {currentState === "Sign Up" && (
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              type="text"
              placeholder="Full Name"
              className="border p-3 rounded-lg outline-none focus:border-black"
            />
          )}

          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            placeholder="Email"
            className="border p-3 rounded-lg outline-none focus:border-black"
          />

          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type="password"
            placeholder="Password"
            className="border p-3 rounded-lg outline-none focus:border-black"
          />

          {/* Options */}
          <div className="flex justify-between text-sm text-gray-600">

            <span className="cursor-pointer hover:underline">
              Forgot Password?
            </span>

            {currentState === "Login" ? (
              <span
                className="cursor-pointer hover:underline"
                onClick={() => setCurrentState("Sign Up")}
              >
                Create Account
              </span>
            ) : (
              <span
                className="cursor-pointer hover:underline"
                onClick={() => setCurrentState("Login")}
              >
                Login Here
              </span>
            )}

          </div>

          {/* Button */}
          <button className="bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition">
            {currentState === "Login" ? "Login" : "Sign Up"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default Login;