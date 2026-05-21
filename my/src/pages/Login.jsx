import { useState } from "react";
import api from "../api/axios";

export default function Login() {

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [msg, setMsg] = useState("");

  // Handle Input Change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await api.post("/auth/login", form);

      // Success Message
      setMsg(response.data.message);

      // Save Token (Important)
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("userId", response.data.user.id);

      // Clear Form
      setForm({
        email: "",
        password: "",
      });

    } catch (error) {

      setMsg(
        error.response?.data?.message || "Login Failed"
      );

    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100 px-4">

      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Login Account
        </h2>

        {/* Message */}
        {msg && (
          <div className="mb-4 text-center text-sm text-blue-600 font-medium">
            {msg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600"
          >
            Login
          </button>

        </form>

      </div>
    </div>
  );
}