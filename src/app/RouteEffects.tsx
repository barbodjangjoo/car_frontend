import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title =
      pathname === "/" ? "خانه خودرو | عشق به رانندگی" : "خانه خودرو | گاراژ شخصی";
  }, [pathname]);
  return null;
}
