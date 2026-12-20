"use client";

import Image from "next/image";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { cn } from "@/lib/utils";

export const MASCOT_ALT =
  "Online MD mascot, an owl physician wearing glasses, a white coat, and a stethoscope";

type MascotReaction = "idle" | "bounce" | "settle";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return reduced;
}

function MascotFigure({
  className,
  priority = false,
  decorative = false,
}: {
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  return (
    <Image
      src="/mascot/owl-doctor.png"
      alt={decorative ? "" : MASCOT_ALT}
      width={606}
      height={820}
      priority={priority}
      className={className}
    />
  );
}

export function Mascot({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const [bouncing, setBouncing] = useState(false);
  const bounceTimer = useRef<number | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    return () => {
      if (bounceTimer.current) window.clearTimeout(bounceTimer.current);
    };
  }, []);

  function leanToward(event: PointerEvent<HTMLButtonElement>) {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const offset = (event.clientX - rect.left) / rect.width - 0.5;
    const lean = Math.max(-8, Math.min(8, offset * 16));
    event.currentTarget.style.setProperty("--mascot-lean", `${lean.toFixed(2)}deg`);
  }

  function restLean() {
    buttonRef.current?.style.setProperty("--mascot-lean", "0deg");
  }

  function bounce() {
    if (reducedMotion) return;
    setBouncing(true);
    if (bounceTimer.current) window.clearTimeout(bounceTimer.current);
    bounceTimer.current = window.setTimeout(() => setBouncing(false), 480);
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={MASCOT_ALT}
      className={cn(
        "mascot-interactive flex min-h-11 min-w-11 items-end justify-center rounded-md bg-transparent p-0",
        className,
      )}
      style={{ "--mascot-lean": "0deg" } as CSSProperties}
      onPointerMove={leanToward}
      onPointerLeave={restLean}
      onBlur={restLean}
      onClick={bounce}
    >
      <span className="mascot-lean inline-flex">
        <span
          className={cn(
            "inline-flex",
            bouncing ? "mascot-bounce" : "mascot-bob",
          )}
        >
          <MascotFigure decorative priority={priority} className={className} />
        </span>
      </span>
    </button>
  );
}

export function MascotCompanion({
  reaction = "idle",
  reactionKey = 0,
  status,
}: {
  reaction?: MascotReaction;
  reactionKey?: number;
  status?: string | null;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const statusId = useId();
  const active = !reducedMotion && reaction !== "idle" ? reaction : "idle";

  return (
    <div className="flex items-end gap-3">
      <span
        key={`${reaction}-${reactionKey}`}
        className={cn(
          "inline-flex h-[72px] w-auto shrink-0",
          active === "bounce" && "mascot-bounce",
          active === "settle" && "mascot-settle",
          active === "idle" && "mascot-bob",
        )}
      >
        <MascotFigure className="h-[72px] w-auto" />
      </span>
      {status ? (
        <p id={statusId} role="status" className="pb-1 text-sm leading-6 text-[var(--muted)]">
          {status}
        </p>
      ) : null}
    </div>
  );
}
