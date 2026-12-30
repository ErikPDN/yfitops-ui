import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from '../features/login/pages/LoginPage'
import SignUpPage from '../features/signup/pages/SignUpPage'
import ProtectedRoute from './ProtectedRoute'
import MainLayout from './layout/Main'
import Home from '../features/home/page/HomePage'
import NotFound from '../features/notfound/pages/NotFoundPage'
import Search from '../features/search/pages/SearchPage'


export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="*" element={<NotFound />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/search" element={<Search /> } /> 
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
