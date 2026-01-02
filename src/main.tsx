import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AppLayout from "./layout";
import "./styles/global.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import UserPage from "./pages/user";
import HomePage from "./pages/home";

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
        element: <div>Login Page</div>,
    },
]);
createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
);
