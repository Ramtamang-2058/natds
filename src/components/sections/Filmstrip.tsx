import {ChevronLeft, ChevronRight, Pause, Play} from "lucide-react";
import {useEffect, useRef, useState} from "react";
import {useReducedMotion} from "motion/react";
import {MediaSlot} from "@/components/media/MediaSlot";
import {EVENTS} from "@/data";

const FRAMES = EVENTS.flatMap((event) =>
  event.imagePaths.map((src, index) => ({
    src,
    eventId: event.id,
    event: event.title,
    sector: event.sector,
    alt: `${event.title}, training photograph ${index + 1}`,
    id: `${event.id}-${index}`,
  }))
);

export function Filmstrip({
  onPreview,
  forcePaused = false,
}: {
  onPreview?: (eventId: string, src: string) => void;
  forcePaused?: boolean;
}) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const sequenceRef = useRef<HTMLDivElement | null>(null);
  const pauseUntil = useRef(0);
  const dragState = useRef({active: false, startX: 0, startScrollLeft: 0});
  const [paused, setPaused] = useState(false);
  const isPaused = paused || forcePaused;
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const viewport = viewportRef.current;
    const sequence = sequenceRef.current;
    if (!viewport || !sequence || isPaused || prefersReducedMotion) return;

    const loopWidth = () => {
      const track = sequence.parentElement;
      const gap = track ? Number.parseFloat(window.getComputedStyle(track).columnGap) || 0 : 0;
      return sequence.getBoundingClientRect().width + gap;
    };
    const frame = viewport.querySelector<HTMLElement>(".film-frame");
    const sequenceGap = Number.parseFloat(window.getComputedStyle(sequence).columnGap) || 0;
    const step = (frame?.offsetWidth ?? 260) + sequenceGap;
    let wrapTimeout = 0;

    const interval = window.setInterval(() => {
      if (
        document.visibilityState === "hidden" ||
        Date.now() < pauseUntil.current ||
        viewport.matches(":focus-within")
      ) return;

      const boundary = loopWidth();
      if (boundary <= 0) return;
      if (viewport.scrollLeft >= boundary - 1) {
        viewport.scrollLeft -= boundary;
        return;
      }

      const target = Math.min(viewport.scrollLeft + step, boundary);
      viewport.scrollTo({left: target, behavior: "smooth"});
      if (target >= boundary) {
        window.clearTimeout(wrapTimeout);
        wrapTimeout = window.setTimeout(() => {
          if (viewport.scrollLeft >= boundary - 1) viewport.scrollLeft -= boundary;
        }, 700);
      }
    }, 4600);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(wrapTimeout);
    };
  }, [isPaused, prefersReducedMotion]);

  const move = (direction: -1 | 1) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    pauseUntil.current = Date.now() + 2400;
    const frameWidth = viewport.querySelector<HTMLElement>(".film-frame")?.offsetWidth ?? 260;
    viewport.scrollBy({
      left: direction * (frameWidth + 12),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const noteInteraction = () => {
    pauseUntil.current = Date.now() + 2400;
  };

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    noteInteraction();
    if (event.pointerType !== "mouse") return;
    dragState.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: event.currentTarget.scrollLeft,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const drag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    event.currentTarget.scrollLeft = dragState.current.startScrollLeft - (event.clientX - dragState.current.startX);
    noteInteraction();
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    dragState.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const renderFrames = (duplicate = false) => (
    <div
      className="filmstrip-sequence flex w-max gap-3"
      ref={duplicate ? undefined : sequenceRef}
      aria-hidden={duplicate || undefined}
      role={duplicate ? undefined : "list"}
      aria-label={duplicate ? undefined : "Training photo frames"}
    >
      {FRAMES.map((frame) => (
      <figure key={`${duplicate ? "loop-" : ""}${frame.id}`} role={duplicate ? undefined : "listitem"} className="film-frame relative m-0 w-[15rem] shrink-0 sm:w-[17rem]">
          {onPreview && !duplicate ? (
            <button
              type="button"
              onClick={() => onPreview(frame.eventId, frame.src)}
              aria-label={`Open larger photo: ${frame.alt}`}
              className="block w-full overflow-hidden rounded-[2px] focus-visible:outline-offset-4"
            >
              <MediaSlot
                src={frame.src}
                alt={frame.alt}
                placeholderLabel={`${frame.id}/…`}
                className="photo-filter aspect-[4/3] w-full rounded-[2px]"
              />
            </button>
          ) : (
            <MediaSlot
              src={frame.src}
              alt={frame.alt}
              placeholderLabel={`${frame.id}/…`}
              className="photo-filter aspect-[4/3] w-full rounded-[2px]"
            />
          )}
          <figcaption className="mt-2 grid gap-0.5 truncate">
            <span className="truncate text-[0.82rem] font-semibold text-snow">{frame.event}</span>
            <span className="label !text-glacier">{frame.sector}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );

  return (
    <section aria-label="Training photographs" className="mt-10 overflow-hidden border-y border-line-dark py-5 sm:py-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
        <p className="label !text-glacier">From recent training rooms</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Scroll filmstrip backward"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-line-dark text-snow transition-[color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-glacier hover:text-glacier active:scale-[0.96]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={isPaused ? "Resume automatic filmstrip scroll" : "Pause automatic filmstrip scroll"}
            aria-pressed={isPaused}
            disabled={Boolean(prefersReducedMotion)}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[3px] border border-line-dark px-3 text-[0.82rem] font-semibold text-snow transition-[color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-glacier hover:text-glacier active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPaused || prefersReducedMotion
              ? <Play className="h-4 w-4" aria-hidden="true" />
              : <Pause className="h-4 w-4" aria-hidden="true" />}
            {prefersReducedMotion ? "Motion reduced" : isPaused ? "Play" : "Pause"}
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Scroll filmstrip forward"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-line-dark text-snow transition-[color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-glacier hover:text-glacier active:scale-[0.96]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        ref={viewportRef}
        className="filmstrip-viewport no-scrollbar touch-pan-y cursor-grab overflow-x-auto overscroll-x-contain px-4 active:cursor-grabbing sm:px-6"
        role="region"
        aria-label="Looping filmstrip of recent training photographs"
        onWheel={noteInteraction}
        onTouchStart={noteInteraction}
        onTouchMove={noteInteraction}
        onPointerDown={startDrag}
        onPointerMove={drag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="filmstrip-track flex w-max gap-3">
          {renderFrames()}
          {renderFrames(true)}
        </div>
      </div>
      <p className="mt-3 px-4 text-[0.76rem] text-glacier sm:px-6">
        Drag or scroll through the roll, or use the arrows to move one frame at a time.
      </p>
    </section>
  );
}
