import { useState } from "react";
import { useToastStore } from "../../zustand/toast.store";

const LoginForm = () => {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log({ login, password });
        useToastStore.getState().addToast('Fajno', 'success');
        useToastStore.getState().addToast('Fajno', 'info');
        useToastStore.getState().addToast('Fajno', 'error');
    }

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

            <button type="submit">
                Zaloguj
            </button>
        </form>
     );
}
 
export default LoginForm;