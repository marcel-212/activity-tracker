import { createBrowserRouter, Navigate, } from "react-router-dom";
import Dashboard from "../modules/dashboard/Dashboard";
import AuthPage from "../modules/auth/AuthPage";
import { AuthGuard } from "./AuthGuard";
import { GuestGuard } from "./GuestGuard";

export const router = createBrowserRouter([
    {
        element: <GuestGuard />,
        children: [
            {
                path: "/auth",
                element: <AuthPage />
            }
        ]
    },
    {
        element: <AuthGuard/>,
        children: [
            {
                path: '/',
                element: <Dashboard />
            }
        ]
    },
    {
        path: '*',
        element: <Navigate to='/' replace />
    }
])