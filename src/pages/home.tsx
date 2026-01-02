import { useAppContext } from "../context/app.provider";

const HomePage = () => {
    const { theme, setTheme } = useAppContext();
    return (
        <div>
            Home Page theme = {theme}
            <div>
                <button onClick={() => setTheme("dark")}>Dark Theme</button>
                <button onClick={() => setTheme("light")}>Light Theme</button>
            </div>
        </div>
    );
};
export default HomePage;
