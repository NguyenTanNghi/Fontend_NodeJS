import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AppLayout from "./layout";
import "./styles/global.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import UserPage from "./pages/user";
import HomePage from "./pages/home";
import LoginPage from "./pages/login";
import { App } from "antd";
import AppProvider from "./context/app.provider";

const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: "users",
                element: <UserPage />,
            },
        ],
    },
    {
        path: "/login",
        element: (
            <App>
                <LoginPage />
            </App>
        ),
    },
]);
createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <AppProvider>
            <RouterProvider router={router} />
        </AppProvider>
    </StrictMode>
);
