import { useAppContext } from "../context/app.provider";

const UserPage = () => {
      const { theme, setTheme } = useAppContext();
    return (
        <div>
            User Page with theme = {theme}
            <div>
                <button onClick={() => setTheme("dark")}>Dark Theme</button>
                <button onClick={() => setTheme("light")}>Light Theme</button>
            </div>
        </div>
    );
};
export default UserPage;
