import { createContext, useContext, useState } from "react";

interface IAppData {
    theme: string;
    setTheme: (theme: string) => void;
    username: string;
    setUsername: (username: string) => void;

    userInfo: {
        isAuthenticated: boolean;
        id: number;
        username: string;
    };
    setUserInfo: (userInfo: any) => void;
}

const AppContext = createContext<IAppData | null>(null);

export const useAppContext = () => {
    const object = useContext(AppContext);
    if (!object) {
        throw new Error("useAppContext must be used within a AppProvider");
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
        id: number;
        username: string;
    }>({
        isAuthenticated: false,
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
