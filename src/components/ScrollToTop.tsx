import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// React Router keeps the scroll position between pages; reset it on every
// navigation so a new page opens at its top. Links with a #hash are left to
// the browser so in-page anchors still work.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
