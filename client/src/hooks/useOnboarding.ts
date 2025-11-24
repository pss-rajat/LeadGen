// client/src/hooks/useOnboarding.ts
import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "leadgen_onboarding_seen_v1";

/**
 * useOnboarding - whether to show onboarding tour
 * - Uses localStorage for now. Later can call /api/me to check server flag.
 */
export function useOnboarding() {
  const [visible, setVisible] = useState(false);
  const [isFirstTime, setIsFirstTime] = useState(false);

  useEffect(() => {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      if (!val) {
        setVisible(true);
        setIsFirstTime(true);
      }
    } catch (e) {
      // ignore storage errors
      setVisible(true);
      setIsFirstTime(true);
    }
  }, []);

  const markSeen = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    setVisible(false);
  }, []);

  const reset = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setVisible(true);
    setIsFirstTime(true);
  }, []);

  return { visible, setVisible, isFirstTime, markSeen, reset };
}
