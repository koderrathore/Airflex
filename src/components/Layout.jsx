// Layout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";

const layout = () => {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
};

export default layout;
