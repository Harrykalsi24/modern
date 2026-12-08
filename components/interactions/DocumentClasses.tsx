"use client";

import { useEffect } from "react";

export default function DocumentClasses() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");

    const mq = window.matchMedia("(pointer: coarse)");
    const syncCoarse = () => {
      root.classList.toggle("coarse", mq.matches);
    };
    syncCoarse();
    mq.addEventListener("change", syncCoarse);

    return () => {
      mq.removeEventListener("change", syncCoarse);
      root.classList.remove("js", "coarse");
    };
  }, []);

  return null;
}
