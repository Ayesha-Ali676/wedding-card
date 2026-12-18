import { useEffect, useState } from "react";

/**
 * usePerformanceTier
 * Detects small screens or lower-end devices so ambient particle counts
 * (bokeh orbs, falling petals) stay lightweight and scrolling stays smooth.
 */
export function usePerformanceTier() {
  const [isConstrained, setIsConstrained] = useState(true);

  useEffect(() => {
    const evaluate = () => {
      const smallViewport = window.innerWidth < 640;
      const lowCores =
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 4;
      const lowMemory =
        typeof navigator.deviceMemory === "number" &&
        navigator.deviceMemory <= 4;
      const saveData = Boolean(navigator.connection?.saveData);

      setIsConstrained(smallViewport || lowCores || lowMemory || saveData);
    };

    evaluate();
    window.addEventListener("resize", evaluate, { passive: true });
    return () => window.removeEventListener("resize", evaluate);
  }, []);

  return { isConstrained };
}

export default usePerformanceTier;
