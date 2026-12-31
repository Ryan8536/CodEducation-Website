"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";

/** Lets a card be picked up and moved with a mouse or pen. Touch still scrolls. */
export default function Draggable({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const pos = useRef({ x: 0, y: 0 });
  const grab = useRef<{ x: number; y: number } | null>(null);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    e.preventDefault(); // no native image drag
    e.currentTarget.setPointerCapture(e.pointerId);
    grab.current = { x: e.clientX - pos.current.x, y: e.clientY - pos.current.y };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!grab.current) return;
    pos.current = { x: e.clientX - grab.current.x, y: e.clientY - grab.current.y };
    e.currentTarget.style.translate = `${pos.current.x}px ${pos.current.y}px`;
  };
  const up = () => {
    grab.current = null;
  };

  return (
    <div
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      style={style}
      className={`cursor-grab transition-[scale] duration-300 ease-out-expo select-none hover:scale-[1.03] active:z-10 active:scale-[1.06] active:cursor-grabbing ${className}`}
    >
      {children}
    </div>
  );
}
