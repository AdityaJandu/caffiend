import { useState } from "react";
import Modal from "./Modal";
import Authentication from "./Authentication";
import { useAuth } from "../context/AuthContext";

export default function Layout(props) {

    const { children } = props;
    const [showModal, setShowModal] = useState(false);
    const { globalUser, logOut } = useAuth();

    const header = (
        <header>
            <div>
                <h1 className="text-gradient">CAFFIEND</h1>
                <p>For Coffee Insatiates</p>
            </div>
            {globalUser ?
                (
                    <button onClick={
                        () => {
                            logOut();
                        }
                    }>
                        <p>Logout</p>
                    </button>
                )
                :
                (
                    <button onClick={
                        () => {
                            setShowModal(true);
                        }
                    }>
                        <p>Sign up free</p>
                        <i className="fa-solid fa-mug-hot"></i>
                    </button>
                )
            }
        </header>
    );

    const footer = (
        <footer className="footer-app">
            <p>
                <span className="text-gradient">Caffiend </span>
                was created by <a href="https://my-portfolio-aditya-jandu.netlify.app/" target="_blank" className="text-gradient">Aditya</a>
                <br /> using <span className="text-gradient">FantaCSS</span> design library. <br /> Check out this project on <a className="text-gradient" href="https://github.com/AdityaJandu" target="_blank">Github</a>.
            </p>
        </footer>
    );

    function handleCloseModal() {
        setShowModal(false);
    }


    return (
        <>
            {showModal && <Modal handleCloseModal={
                handleCloseModal
            }>
                <Authentication handleCloseModal={
                    handleCloseModal
                } />
            </Modal>}
            {header}
            <main>
                {children}
            </main>
            {footer}
        </>
    );
};