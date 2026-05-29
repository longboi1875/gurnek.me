"use client";

import Scene from "@/components/scene/Scene";
import { useWorldStore } from "@/store/useWorldStore";

export default function Home() {
  const setZone = useWorldStore((s) => s.setZone);

  return (
    <>
      <div style={{ position: "absolute", zIndex: 10 }}>
        <button onClick={() => setZone("command")}>Command</button>
        <button onClick={() => setZone("lounge")}>Lounge</button>
        <button onClick={() => setZone("garage")}>Garage</button>
      </div>

      <div style={{ width: "100vw", height: "100vh" }}>
        <Scene />
      </div>
    </>
  );
}