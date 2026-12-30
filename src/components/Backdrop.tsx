"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";

const Particles = dynamic(() => import("./Particles"), { ssr: false });

class Guard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Backdrop() {
  const [dim, setDim] = useState(false);
  useEffect(() => {
    const on = () => setDim(scrollY > innerHeight * 0.8);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <div aria-hidden className={`pointer-events-none fixed inset-0 -z-10 transition-opacity duration-700 ${dim ? "opacity-35" : "opacity-60 md:opacity-100"}`}>
      <Guard><Particles /></Guard>
    </div>
  );
}
