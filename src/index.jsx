import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./index.css";
import MainNavigation from "./components/mainNavigation/MainNavigation.jsx";
import Home from "./pages/home.jsx";
import BrandPage from "./pages/brandPage.jsx";
import Model from "./pages/model.jsx";
import AddPost from "./pages/addPost.jsx";
import SignIn from "./pages/signIn.jsx";
import SignUp from "./pages/signUp.jsx";
import { UserProvider } from "./context/UserContext.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import reportWebVitals from "./reportWebVitals.js";
import ForgotPassowrd from "./pages/forgotPassword.jsx";
import Footer from "./components/Footer/Footer.jsx";

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.jsx";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/posts/:brandId", element: <BrandPage /> },
  { path: "/posts/:brandId/:modelId", element: <Model /> },
  { path: "/posts/add", element: <ProtectedRoute><AddPost /></ProtectedRoute> },
  { path: "/signin", element: <SignIn /> },
  { path: "/signup", element: <SignUp /> },
  { path: "/forgot-password", element: <ForgotPassowrd /> },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <UserProvider>
      <MainNavigation />
      <RouterProvider router={router} />
      <Footer />
    </UserProvider>
  </React.StrictMode>
);
reportWebVitals();
