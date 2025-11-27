import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./index.css";
import MainNavigation from "./components/mainNavigation/MainNavigation.js";
import Home from "./pages/home.js";
import BrandPage from "./pages/brandPage.js";
import Model from "./pages/model.js";
import AddPost from "./pages/addPost.js";
import SignIn from "./pages/signIn.js";
import SignUp from "./pages/signUp.js";
import { UserProvider } from "./context/UserContext.js";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import reportWebVitals from "./reportWebVitals.js";
import ForgotPassowrd from "./pages/forgotPassword.js";
import Footer from "./components/Footer/Footer.js";

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.js";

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
