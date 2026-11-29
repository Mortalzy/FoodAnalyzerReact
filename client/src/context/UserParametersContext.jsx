import { useContext, createContext, useState } from "react";
import { createUserParameters, getUserParameters } from "../api/userParametersApi";

const UserParemetersContext = createContext({})

const UserParametersContextProvider = ({children}) => {

    const [userParameters, setUserParameters] = useState({})


    const loadUserParameters = async () => {
        try {
            const parameters = await getUserParameters()
            
        }
        catch (e) {
            console.log(e.message)
        }
    }

    const saveUserParameters = async () => {
        try {
            const parameters = await createUserParameters()
        }
        catch (e) {
            console.log(e.message);
            
        }
    }


    return (
        <UserParemetersContext.Provider 
        value={{
            userParameters,
            saveUserParameters
        }}>
            {children}
        </UserParemetersContext.Provider>
    )
}

const useUserParameters = () => {
    const context = useContext(UserParemetersContext)

    return context
}

export {
    UserParametersContextProvider,
    useUserParameters,
}