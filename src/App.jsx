import "./App.css";
import { createBrowserRouter, Link, RouterProvider } from "react-router-dom";

import SignInPage from "./pages/signIn";
import SignUpPage from "./pages/signUp";
import ErrorPage from "./pages/error";

function HomePage() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <Link to="/login" className="p-2 m-5 bg-primary text-white">
        Login
      </Link>

      <span>|</span>

      <Link to="/register" className="p-2 m-5 bg-primary text-white">
        Register
      </Link>
    </div>
  );
}

const myRouter = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/login",
    element: <SignInPage />,
  },
  {
    path: "/register",
    element: <SignUpPage />,
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
]);

function App() {
  return <RouterProvider router={myRouter} />;
}

export default App;
