import { useEffect, useRef, type PointerEvent } from "react";

const isSheet = () => window.matchMedia("(max-width: 47.999rem), (max-height: 30rem) and (pointer: coarse)").matches;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useServiceDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const drag = useRef<{ id: number; start: number; offset: number; threshold: number } | null>(null);
  const motion = useRef<Animation | null>(null);

  useEffect(() => {
    const viewer = dialog.current;
    if (!viewer || viewer.open) return;
    viewer.showModal();
    if (isSheet() && !reducedMotion()) {
      motion.current = viewer.animate(
        [{ transform: "translateY(100%)" }, { transform: "translateY(0)" }],
        { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" },
      );
    }
  }, []);

  function close(result = "") {
    const viewer = dialog.current;
    if (!viewer?.open || viewer.hasAttribute("data-closing")) return;
    drag.current = null;
    if (!isSheet() || reducedMotion()) {
      viewer.close(result);
      return;
    }

    // Keep the native dialog open (and the page locked) until the exit ends.
    const transform = getComputedStyle(viewer).transform;
    motion.current?.cancel();
    viewer.setAttribute("data-closing", "");
    const exit = viewer.animate(
      [{ transform }, { transform: "translateY(100%)" }],
      { duration: 190, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" },
    );
    motion.current = exit;
    exit.onfinish = () => viewer.close(result);
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    const viewer = dialog.current;
    if (!viewer || viewer.hasAttribute("data-closing") || !event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const transform = getComputedStyle(viewer).transform;
    const offset = transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
    motion.current?.cancel();
    viewer.style.transform = `translateY(${offset}px)`;
    drag.current = {
      id: event.pointerId,
      start: event.clientY,
      offset,
      threshold: Math.min(104, viewer.offsetHeight * .18),
    };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId || !dialog.current) return;
    const distance = Math.max(0, drag.current.offset + event.clientY - drag.current.start);
    dialog.current.style.transform = `translateY(${distance}px)`;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const viewer = dialog.current;
    const gesture = drag.current;
    if (!viewer || gesture?.id !== event.pointerId) return;
    drag.current = null;
    if (event.type === "pointerup" && event.clientY - gesture.start > gesture.threshold) {
      close();
      return;
    }
    const transform = viewer.style.transform;
    viewer.style.removeProperty("transform");
    if (!reducedMotion()) {
      motion.current = viewer.animate(
        [{ transform }, { transform: "translateY(0)" }],
        { duration: 170, easing: "ease-out" },
      );
    }
  }

  return { dialog, close, startDrag, moveDrag, endDrag };
}
