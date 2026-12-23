"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { toast } from "sonner";

// const TIMEOUT_MS = 10 * 60 * 1000; // 10 minutes
const TIMEOUT_MS = 6000;
const ACTIVITY_KEY = "lastActivity";
const EXPIRED_KEY = "sessionExpired";

export default function SessionTimeout() {
  const pathname = usePathname();

  useEffect(() => {
    // No timer on the login page
    if (pathname.startsWith("/login")) {
      localStorage.removeItem(ACTIVITY_KEY);

      const t = setTimeout(() => {
        if (sessionStorage.getItem(EXPIRED_KEY)) {
          sessionStorage.removeItem(EXPIRED_KEY);
          toast.error("Session expired due to inactivity. Please login again.");
        }
      }, 300);
      return () => clearTimeout(t);
    }

    const save = () => localStorage.setItem(ACTIVITY_KEY, String(Date.now()));

    let loggedOut = false;
    const isExpired = () => {
      if (loggedOut) return true;
      const last = Number(localStorage.getItem(ACTIVITY_KEY));
      if (!last || Date.now() - last < TIMEOUT_MS) return false;

      loggedOut = true;
      // Change these to match what your login stores
      sessionStorage.clear();
      localStorage.removeItem("token");

      sessionStorage.setItem(EXPIRED_KEY, "1");
      window.location.replace("/login/"); // full reload also resets Redux
      return true;
    };

    const onActivity = () => {
      if (!isExpired()) save();
    };

    if (!localStorage.getItem(ACTIVITY_KEY)) save();

    const events = ["mousemove", "mousedown", "keydown", "scroll", "touchstart"];
    events.forEach((e) => window.addEventListener(e, onActivity, true));
    const timer = setInterval(isExpired, 1000);
    isExpired();

    return () => {
      events.forEach((e) => window.removeEventListener(e, onActivity, true));
      clearInterval(timer);
    };
  }, [pathname]);

  return null;
}