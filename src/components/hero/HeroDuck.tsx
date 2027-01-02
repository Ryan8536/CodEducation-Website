"use client";

import { useState } from "react";
import Duck from "@/components/Duck";

export default function HeroDuck() {
  const [quacks, setQuacks] = useState(0);

  return (
    <button
      type="button"
      aria-label="Quack"
      onClick={() => setQuacks((n) => n + 1)}
      className="relative block cursor-pointer"
    >
      {quacks > 0 && (
        <span
          key={`q${quacks}`}
          className="enter absolute -top-3 left-[72%] font-pixel text-2xl text-accent"
        >
          quack
        </span>
      )}
      <span key={quacks} className={`block ${quacks > 0 ? "duck-hop" : ""}`}>
        <Duck className="block w-[clamp(190px,19vw,264px)]" />
      </span>
    </button>
  );
}
