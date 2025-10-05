import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { useState, useEffect, useContext, createContext } from "react";
import { auth, database } from "../../firebase";
import { doc, getDoc } from "firebase/firestore";


const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
};

export function AuthProvider(props) {
    const { children } = props;
    const [globalUser, setGlobalUser] = useState(null);
    const [globalData, setGlobalData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    function signUp(email, password) {
        return createUserWithEmailAndPassword(auth, email, password);
    }

    function login(email, password) {
        return signInWithEmailAndPassword(auth, email, password);
    }

    function logOut() {
        setGlobalUser(null);
        setGlobalData(null);
        return signOut(auth);
    }

    const value = { globalUser, globalData, setGlobalData, isLoading, signUp, login, logOut };

    useEffect(
        () => {
            const unsubscribe = onAuthStateChanged(auth, async (user) => {
                // no user:
                if (!user) {
                    console.log('No active user...');
                    return;
                }

                setGlobalUser(user);

                // there is a user:
                try {
                    setIsLoading(true);

                    const docRef = doc(database, 'users', user.uid);

                    const snapShot = await getDoc(docRef);

                    let firestoreData = {};

                    if (snapShot.exists()) {
                        firestoreData = snapShot.data();
                    }

                    setGlobalData(firestoreData);
                } catch (error) {
                    console.log(error);
                } finally {
                    setIsLoading(false);
                }
            }
            );

            return unsubscribe;
        }
        , []
    );


    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};