import "./ScrollProgress.css";
import { useEffect, useState } from "react";

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const calculateProgress = () => {
      const scrollTop =
        document.documentElement.scrollTop;

      const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const scrollPercent =
        (scrollTop / scrollHeight) * 100;

      setProgress(scrollPercent);
    };

    window.addEventListener(
      "scroll",
      calculateProgress
    );

    return () =>
      window.removeEventListener(
        "scroll",
        calculateProgress
      );
  }, []);

  return (
    <div
      className="scroll-progress"
      style={{
        width: `${progress}%`,
      }}
    />
  );
};

export default ScrollProgress;