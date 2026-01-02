import { Outlet } from "react-router";
import AppHeader from "./components/layout/app.header";

const AppLayout = () => {
    return (
        <div>
            <AppHeader />
            <div className="app-content">
                <Outlet />
            </div>
        </div>
    );
};

export default AppLayout;
