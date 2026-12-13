import { useEffect, useState } from "react";

export default function useWindowWidth(): number {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  function handleWidth() {
    setWindowWidth(window.innerWidth);
  }

  useEffect(() => {
    window.addEventListener("resize", handleWidth);

    return () => {
      window.removeEventListener("resize", handleWidth);
    };
  }, []);

  return windowWidth;
}
