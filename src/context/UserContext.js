import { createContext, useState, useEffect } from "react";
import { onAuthStateChanged, getAuth } from "firebase/auth";
//import {auth} from "../firebase/firebaseConfig.js"

export const UserContext = createContext();
const auth = getAuth();

export function UserProvider({children}) {
    const [user, setUser] = useState(null);
    useEffect(()=> {
        const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
            if (currentUser) {
                setUser(currentUser);
                console.log(currentUser);
              } else {
                setUser(null);
              }
        });
        return () => unsubscribe();
    }, [auth]);
    return (
        <UserContext.Provider value={{ user }}>
        {/* <UserContext.Provider value="user"> */}
          {children}
        </UserContext.Provider>
      );
}