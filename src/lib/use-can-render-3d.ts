import { useSyncExternalStore } from "react";

/** Same condition as the `cinematic:` Tailwind variant in globals.css. */
export const CINEMATIC_MQ =
  "(min-width: 64rem) and (prefers-reduced-motion: no-preference)";

let webgl2: boolean | null = null;
function hasWebGL2() {
  if (webgl2 === null) {
    try {
      webgl2 = !!document.createElement("canvas").getContext("webgl2");
    } catch {
      webgl2 = false;
    }
  }
  return webgl2;
}

/**
 * Decides whether this device gets the real-time 3D hero.
 * Everyone else sees the SVG pipeline, which tells the same story.
 */
function canRender3D(): boolean {
  if (!window.matchMedia(CINEMATIC_MQ).matches) return false;
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  if (nav.connection?.saveData) return false;
  // Only rule out devices that report being weak; unknown values
  // (Safari/Firefox expose no deviceMemory) get the benefit of the doubt.
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) return false;
  return hasWebGL2();
}

function subscribe(cb: () => void) {
  const mql = window.matchMedia(CINEMATIC_MQ);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

/** SSR-safe: false on the server and during hydration, then the real answer. */
export function useCanRender3D() {
  return useSyncExternalStore(subscribe, canRender3D, () => false);
}
