import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword,
            getAuth,
            signInWithEmailAndPassword,
            signOut } from "firebase/auth";
import { addDoc,
            collection,
            getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";


const firebaseConfig = {
    apiKey: "AIzaSyBiuTug34hi1eTE0AZmWgL1SWY95VJXz_0",
    authDomain: "nf-clone-nithish.firebaseapp.com",
    projectId: "nf-clone-nithish",
    storageBucket: "nf-clone-nithish.firebasestorage.app",
    messagingSenderId: "271958811382",
    appId: "1:271958811382:web:a554abc277fa52af1382d7"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async(name, email, pass) => {
    try{
        const res = await createUserWithEmailAndPassword(auth,email,pass);
        const user = res.user;
        await addDoc(collection(db,"user"),{
            uid : user.uid,
            name,
            authProvider: 'local',
            email,
        });
        return user;
    }catch(err){
        console.log(err);
        toast.error(err.code.split('/')[1].split('-').join(" "));
        throw err;
    }
}

const login = async (email, pass) => {
    try{
        const res = await signInWithEmailAndPassword(auth, email, pass);
        return res.user;
    }catch(err){
        console.log(err);
        toast.error(err.code.split('/')[1].split('-').join(" "));
        throw err;
    }
}

const logout = () => {
    signOut(auth);
}

export {auth, db, login, signup, logout};