import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "../features/login/pages/LoginPage";
import SignUpPage from "../features/signup/pages/SignUpPage";
import ProtectedRoute from "./ProtectedRoute";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<SignUpPage />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}></Route>
      </Routes>
    </BrowserRouter>
  );
}
