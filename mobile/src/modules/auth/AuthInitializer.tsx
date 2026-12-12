import { useLazyMeQuery } from "@/api/endpoints/auth.api";
import { getAccessToken } from "@/utils/token";
import { useAuthStore } from "@/zustand/auth.store";
import { useEffect } from "react";

export function AuthInitializer() {
    const [getMe] = useLazyMeQuery();
    const setInitialized = useAuthStore((state) => state.setInitialized);

    useEffect(() => {
        const initialize = async () => {
            try{
                const token = await getAccessToken();

                if(token){
                    await getMe().unwrap();
                }
            } catch (error) {
                //console.error('błąd inicjalizacji sesji:', error);
            } finally {
                setInitialized(true);
            }
        }

        initialize();
    }, [getMe, setInitialized]);

    return null;
}