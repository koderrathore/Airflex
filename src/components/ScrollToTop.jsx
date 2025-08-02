// ScrollToTop.jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const scrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // This will scroll to the top when route changes
  }, [pathname]);

  return null;
};

export default scrollToTop;
