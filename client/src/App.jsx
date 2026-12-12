import React, { useEffect } from "react";
import SignUp from "./auth/SignUp";
import Login from "./auth/Login";
import Home from "./pages/Home";
import Admin from "./admin/Admin";

import { Routes, Route, useNavigate, Navigate } from "react-router-dom";

import { useStore } from "./store/zustand";
import { useCookies } from "react-cookie";
import { jwtDecode } from "jwt-decode";

// Toastify
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const setIsAdmin = useStore((state) => state.setIsAdmin);
  const setIsLogin = useStore((state) => state.setIsLogin);

  const isLogin = useStore((state) => state.isLogin);
  const isAdmin = useStore((state) => state.isAdmin);

  const navigate = useNavigate();
  const [cookies, , removeCookie] = useCookies(["token"]);

  useEffect(() => {
    try {
      if (!cookies.token) {
        setIsLogin(false);
        setIsAdmin("");
        return;
      }

      const decode = jwtDecode(cookies.token);

      setIsLogin(true);
      setIsAdmin(decode.role);

      if (decode.role === "admin") {
        navigate("/");
      } else if (decode.role === "user") {
        navigate("/home");
      } else {
        removeCookie("token", { path: "/" });
        setIsLogin(false);
        setIsAdmin("");
        navigate("/login");
      }
    } catch (err) {
      console.log("Token xatosi:", err);
      removeCookie("token", { path: "/" });
      setIsLogin(false);
      setIsAdmin("");
      navigate("/login");
    }
  }, [cookies.token]);

  return (
    <div>
      <Routes>
        {!isLogin ? (
          <>
            <Route path="/" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        ) : isAdmin === "user" ? (
          <>
            <Route path="/home" element={<Home />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </>
        ) : isAdmin === "admin" ? (
          <Route path="/*" element={<Admin />} />
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>

      {/* Notification */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        theme="colored"
      />
    </div>
  );
}
