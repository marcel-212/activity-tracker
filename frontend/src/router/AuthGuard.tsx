import { useAuthStore } from "../zustand/auth.store"
import { Navigate, Outlet } from "react-router-dom";

export const AuthGuard = () => {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const isInitialized = useAuthStore((state) => state.isInitialized);

    if (!isInitialized) {
        return <div>Ładowanie...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/auth" replace />;
    }

    return <Outlet />;
};