import { createContext, useContext, useState } from "react";

interface IAppData {
    theme: string;
    setTheme: (v: string) => void;
    userInfo: {
        isAuthenticated: boolean;
        isLoading: boolean;
        id: number;
        username: string;
    };
    setUserInfo: (v: any) => void;

    username: string;
    setUsername: (v: string) => void;
}

// The context is created with `| null` in the type, to accurately reflect the default value.
const AppContext = createContext<IAppData | null>(null);

// The `| null` will be removed via the check in the Hook.
export const useAppContext = () => {
    const object = useContext(AppContext);
    if (!object) {
        throw new Error("useAppContext must be used within a Provider");
    }
    return object;
};

interface IProps {
    children: React.ReactNode;
}
const AppProvider = (props: IProps) => {
    const [theme, setTheme] = useState<string>("light");

    const [username, setUsername] = useState<string>("");

    const [userInfo, setUserInfo] = useState<{
        isAuthenticated: boolean;
        isLoading: boolean;
        id: number;
        username: string;
    }>({
        isAuthenticated: false,
        isLoading: false,
        id: 0,
        username: "",
    });

    const { children } = props;
    return (
        <AppContext
            value={{
                theme,
                setTheme,
                userInfo,
                setUserInfo,
                username,
                setUsername,
            }}
        >
            {children}
        </AppContext>
    );
};

export default AppProvider;
