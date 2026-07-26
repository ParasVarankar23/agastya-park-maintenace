"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import {
  FaBuilding,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaLock,
} from "react-icons/fa";

export default function Home() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Login Successful");
        console.log(data);

        window.location.href = "/dashboard";
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Login Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-700 via-slate-900 to-black flex items-center justify-center px-4">

      <div className="w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-8 shadow-2xl">

        <div className="text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white">

            <FaBuilding
              size={40}
              className="text-blue-700"
            />

          </div>

          <h1 className="mt-5 text-3xl font-bold text-white">

            Agastya Park

          </h1>

          <p className="mt-2 text-gray-300">

            Receipt Management System

          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6"
        >

          <div>

            <label className="mb-2 block text-white font-medium">

              Email

            </label>

            <div className="relative">

              <FaEnvelope
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="Enter Email"
                className="w-full rounded-lg py-3 pl-12 pr-4 bg-white text-black outline-none"
              />

            </div>

          </div>

          <div>

            <label className="mb-2 block text-white font-medium">

              Password

            </label>

            <div className="relative">

              <FaLock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="w-full rounded-lg py-3 pl-12 pr-12 bg-white text-black outline-none"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              >

                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}

              </button>

            </div>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >

            {loading
              ? "Signing In..."
              : "Login"}

          </button>

        </form>

        <div className="mt-8 text-center text-sm text-gray-300">

          © 2026 Agastya Park Cooperative Housing Society Ltd.

        </div>

      </div>

    </div>
  );
}