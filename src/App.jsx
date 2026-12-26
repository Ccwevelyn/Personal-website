import { useEffect } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { SiteCursor } from "./components/SiteCursor";

export default function App() {
  const { pathname } = useLocation();
  const isHello = pathname === "/hello" || pathname === "/hello/";

  useEffect(() => {
    document.documentElement.classList.toggle("hello-mode", isHello);
    return () => document.documentElement.classList.remove("hello-mode");
  }, [isHello]);

  return (
    <>
      <ScrollRestoration />
      {isHello ? null : <SiteCursor />}
      <Outlet />
    </>
  );
}
