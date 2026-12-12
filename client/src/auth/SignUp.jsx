import { useState } from "react";
import { useForm } from "react-hook-form";
import { axiosInstanse } from "../api/axios";
import { Link } from "react-router-dom";
import { useStore } from "../store/zustand";

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const setIsAdmin = useStore((state) => state.setIsAdmin);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      console.log(data);

      let response = await axiosInstanse.post("/signup", data);
      console.log(response);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#4169f5] p-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
        <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">
          SignUp
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Name */}
          <div className="mb-3">
            <input
              type="text"
              placeholder="Name"
              {...register("name", {
                required: "Name kiritish shart",
                minLength: {
                  value: 2,
                  message: "Name kamida 2 ta belgidan iborat bo'lishi kerak",
                },
              })}
              className="w-full rounded border border-gray-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="mb-3">
            <input
              type="email"
              placeholder="Email"
              {...register("email", {
                required: "Email kiritish shart",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Email noto'g'ri",
                },
              })}
              className="w-full rounded border border-gray-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Age */}
          <div className="mb-3">
            <input
              type="number"
              placeholder="Age"
              {...register("age", {
                required: "Age kiritish shart",
                min: { value: 1, message: "Age noto'g'ri" },
              })}
              className="w-full rounded border border-gray-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
            />
            {errors.age && (
              <p className="mt-1 text-xs text-red-500">{errors.age.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="relative mb-3">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create password"
              {...register("password", {
                required: "Parol kiritish majburiy",
                minLength: {
                  value: 6,
                  message: "Parol kamida 6 ta belgidan iborat bo'lishi kerak",
                },
              })}
              className="w-full rounded border border-gray-300 px-3 py-3 pr-16 text-sm outline-none focus:border-blue-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-xs text-gray-500"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="relative mb-4">
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm password"
              {...register("confirmPassword", {
                required: "Parolni tasdiqlang",
                validate: (value) =>
                  value === password || "Parollar mos emas",
              })}
              className="w-full rounded border border-gray-300 px-3 py-3 pr-16 text-sm outline-none focus:border-blue-500"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-3 text-xs text-gray-500"
            >
              {showConfirm ? "Hide" : "Show"}
            </button>
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded bg-[#0b75c9] py-3 text-sm font-semibold text-white hover:bg-[#095fa3]"
          >
            SignUp
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
