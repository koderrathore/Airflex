import React from "react";
import "./App.css";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout"; // 👈 new layout with ScrollToTop
import Home from "./components/Home";
import Shoe1 from "./components/Shoe1";
import Shoe2 from "./components/Shoe2";
import Shoe3 from "./components/Shoe3";
import Shoe4 from "./components/Shoe4";
import Shoe5 from "./components/Shoe5";
import Shoe6 from "./components/Shoe6";
import Shoe7 from "./components/Shoe7";
import Shoe8 from "./components/Shoe8";
import Shoe9 from "./components/Shoe9";
import Shoe10 from "./components/Shoe10";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/shoe1", element: <Shoe1 /> },
      { path: "/shoe2", element: <Shoe2 /> },
      { path: "/shoe3", element: <Shoe3 /> },
      { path: "/shoe4", element: <Shoe4 /> },
      { path: "/shoe5", element: <Shoe5 /> },
      { path: "/shoe6", element: <Shoe6 /> },
      { path: "/shoe7", element: <Shoe7 /> },
      { path: "/shoe8", element: <Shoe8 /> },
      { path: "/shoe9", element: <Shoe9 /> },
      { path: "/shoe10", element: <Shoe10 /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
