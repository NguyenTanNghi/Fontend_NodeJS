import { createContext, use, useContext, useState } from "react";

interface IAppData {
    theme: string;
    setTheme: (theme: string) => void;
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
    const { children } = props;
    return <AppContext value={{ theme, setTheme }}>{children}</AppContext>;
};
export default AppProvider;
