import { useState } from "react";
import RegisterForm from "./RegisterForm";
import LoginForm from "./LoginForm";

import styles from './auth.module.scss';

const AuthPage = () => {
    const [isActiveLogin, setIsActiveLogin] = useState<boolean>(false);

    return ( 
        <main className={styles['auth-page']}>
            <div className={styles['auth-page-box']}>
            {!isActiveLogin && <>
                <RegisterForm/>
                <p>Posiadasz już konto? <span onClick={() => setIsActiveLogin(true)}>Zaloguj się</span></p>
            </>}
            {isActiveLogin && <>
                <LoginForm/>
                <p>Nie masz jeszcze konta? <span onClick={() => setIsActiveLogin(false)}>Zarejestruj się</span></p>
            </>
            }
            </div>
        </main>
     );
}
 
export default AuthPage;