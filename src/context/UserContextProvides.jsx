import { useEffect, useState } from "react";
import UserContext from "./UserContext";

const UserContextProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    console.log("contextData:",user);


    // useEffect(() => {
    //   const userId = localStorage.getItem("loggedUserId");

    //   if (userId) {
    //     // fetch user again from server
    //     fetch(`http://localhost:5000/users/${userId}`)
    //       .then((res) => res.json())
    //       .then((data) => {
    //         setUser(data);
    //       });
    //   }
    // }, []);

        
    
    return(
        <UserContext.Provider value={{user,setUser}}>
            {children}
        </UserContext.Provider>
    )
};
export default UserContextProvider;
