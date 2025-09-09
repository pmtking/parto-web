"use client";

import Particles, { initParticlesEngine } from "@tsparticles/react";
import { useEffect, useState } from "react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine); // نسخه سبک برای کارایی بهتر
    }).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) {
    return null; // تا زمانی که لود بشه چیزی نشون نده
  }

  return (
    <Particles
      id="tsparticles"
      options={{
        background: { color: "#000000" },
        fpsLimit: 60,
        particles: {
          color: { value: "#00ff66" },
          move: {
            enable: true,
            speed: 1,
            outModes: { default: "bounce" },
          },
          number: { value: 200 },
          opacity: { value: 0.5 },
          shape: { type: "circle" },
          size: { value: { min: 1, max: 3 } },
          links: {
            enable: true,
            distance: 150,
            color: "#00ff66",
            opacity: 0.4,
            width: 1,
          },
        },
        interactivity: {
          events: {
            onHover: { enable: true, mode: "repulse" },
            onClick: { enable: true, mode: "push" },
          },
          modes: {
            repulse: { distance: 100 },
            push: { quantity: 4 },
          },
        },
      }}
    />
  );
}
