import { useEffect, useState } from "react";

export const useScrollRenderHeader = () => {
  const [isScrolledViewPort, setScrolledViewPort] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setScrolledViewPort(window.pageYOffset >= window.innerHeight);
    };

    window.addEventListener("scroll", handleResize);

    return () => window.removeEventListener("scroll", handleResize);
  }, []);

  return isScrolledViewPort;
};
