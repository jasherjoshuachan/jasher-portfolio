"use client";

import { RotateCcw } from "lucide-react";

/** Runs the drawing on screen again. Picking an attack replays by itself, in CSS. */
export default function Replay({ stage }: { stage: string }) {
  const replay = () => {
    const running = document.getElementById(stage)?.getAnimations({ subtree: true }) ?? [];
    for (const animation of running) {
      animation.cancel();
      animation.play();
    }
  };
  return (
    <button type="button" onClick={replay} className="replay">
      <RotateCcw aria-hidden className="size-4" />
      Replay
    </button>
  );
}
