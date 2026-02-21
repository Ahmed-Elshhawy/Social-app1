import { Link, RouterProvider } from "react-router-dom";
import "./App.css";
import { createBrowserRouter } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import { HeroUIProvider } from "@heroui/react";
import Login from "./auth/Login/Login";
import Home from "./Pages/Home/Home";
import Profile from "./Pages/Profile/Profile";
import Singlepost from "./Pages/Singlepost/Singlepost";
import Register from "./auth/Register/Register";
import { CounterContextProvider } from "./context/counterContext";
import { AuthContextProvider } from "./context/authContext";
import ProtectRoutes from "./Pages/ProtectRoutes/ProtectRoutes";
import { Toaster } from "react-hot-toast";

let routers = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <Login /> },
      { path: "register", element: <Register /> },
      {
        path: "home",
        element: (
          <ProtectRoutes>
            <Home />
          </ProtectRoutes>
        ),
      },
      {
        path: "profile",
        element: (
          <ProtectRoutes>
            <Profile />
          </ProtectRoutes>
        ),
      },
      {
        path: "singlepost/:postId",
        element: (
          <ProtectRoutes>
            <Singlepost />
          </ProtectRoutes>
        ),
      },
      { path: "*", element: <div>Not found</div> },
    ],
  },
]);

function App() {
  return (
    <>
      <HeroUIProvider>
        <CounterContextProvider>
          <AuthContextProvider>
            <RouterProvider router={routers} />
            <Toaster position="top-center" />
          </AuthContextProvider>
        </CounterContextProvider>
      </HeroUIProvider>
    </>
  );
}

export default App;
