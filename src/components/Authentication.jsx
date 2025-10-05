import { useState } from "react";
import { useAuth } from "../context/AuthContext";


export default function Authentication(props) {

    const [isRegisteration, setIsRegisteration] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isAuthenticating, setIsAuthenticating] = useState(false);
    const { handleCloseModal } = props;

    const { signUp, login } = useAuth();

    async function handleAuthenticate() {
        if (!email || !email.includes('@') || !password || password.length <= 7 || isAuthenticating) {
            console.log('Dikkt h mitr thk krle...');
            return;
        }


        try {
            setIsAuthenticating(true);

            // Registeration:
            if (isRegisteration) {
                await signUp(email, password);
            }
            // Login:
            else {
                await login(email, password);
            }

            handleCloseModal();

        } catch (error) {
            console.log(error.message);
        } finally {
            setIsAuthenticating(false);
        }


    }

    return (
        <>
            <h2 className="sign-up-text">{isRegisteration ? 'Sign Up' : 'Login'}</h2>
            <p>{isRegisteration ? 'Create your account!' : 'Login to your account!'}</p>
            <input value={email} onChange={
                (event) => {
                    setEmail(event.target.value);
                }
            } type="email" placeholder="Email" />
            <input value={password} onChange={
                (event) => {
                    setPassword(event.target.value);
                }
            } type="password" placeholder="Password" />
            <button onClick={
                () => { handleAuthenticate() }
            } className="button-center"><p>{!isAuthenticating ? 'Submit' : 'Authenticating...'}</p></button>
            <hr />
            <div className="register-content">
                <p>{!isRegisteration ? "Don't have an account?" : 'Already have an account'}</p>
                <button onClick={
                    () => {
                        setIsRegisteration(!isRegisteration);
                    }
                } className="button-center"><p>{!isRegisteration ? 'Sign Up' : 'Login Now'}</p></button>
            </div>
        </>
    );
};