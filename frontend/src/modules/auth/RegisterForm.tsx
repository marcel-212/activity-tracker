
import { useState } from "react";
import { useToastStore } from "../../zustand/toast.store";
import { authApi, useRegisterMutation } from "../../api/endpoints/auth.api";
import { store } from "../../api/store";
import { useNavigate } from "react-router-dom";

const RegisterForm = () => {
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");

    const [register, { isLoading }] = useRegisterMutation();

    const navigate = useNavigate();

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(isLoading){
            return;
        }
        //dodać walidacje pól, poprawic zwracane błędy na backu podczas validacji na pl i bardziej tresciwe
        try{
            await register({
                login,
                password,
                firstName,
                lastName
            }).unwrap();

            await store.dispatch(
                authApi.endpoints.me.initiate(undefined, {
                    forceRefetch: true
                })
            ).unwrap();

            useToastStore.getState().addToast("Konto utworzone", "success");
            navigate("/", { replace: true });
        } catch (error: any) {        
            useToastStore.getState().addToast(error?.data?.message ?? 'Błąd', "error");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Login"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                required
            />

            <input
                type="password"
                placeholder="Hasło"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />

            <input
                type="text"
                placeholder="Imię"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
            />

            <input
                type="text"
                placeholder="Nazwisko"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
            />

            <button type="submit" disabled={isLoading}>
                Zarejestruj
            </button>
        </form>
    );
};

export default RegisterForm;
