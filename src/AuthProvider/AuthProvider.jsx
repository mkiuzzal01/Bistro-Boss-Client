import { createContext, useEffect, useState } from "react";
import auth from "../Firebase/Firebase.config";
import { GoogleAuthProvider, createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import useAxiosCommon from "../hooks/useAxiosCommon";
import daisyui from "daisyui";

export const AuthContext = createContext(null);

const AuthProvider = ({children}) => {
    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState(true);
    const axiosCommon = useAxiosCommon();

    const googleProvider = new GoogleAuthProvider();

    const createUser = (email,pass)=>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth,email,pass);
    }
    const loginUser = (email,pass)=>{
        setLoading(true);
        return signInWithEmailAndPassword(auth,email,pass);
    }
    const updateUser = (name,photo)=>{
        setLoading(true);
        return updateProfile(auth.currentUser,{
            displayName:name,
            photoURL:photo
        })
    }
    const googleLogin = ()=>{
        return signInWithPopup(auth,googleProvider);
    }
    const logout = ()=>{
        setLoading(true);

    return <AuthContext.Provider value={{ user, loading, createUser, loginUser, updateUser, googleLogin, logout }}>{children}</AuthContext.Provider>;
};

export default AuthProvider;