/** One-time reveals for browsers without scroll-driven animations: one IntersectionObserver, no library. */
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

type Step = { el: HTMLElement; from: Keyframe; delay: number; duration: number };

function stepsFor(root: HTMLElement): Step[] {
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
  const rise = (el: HTMLElement, i: number, y = 16, base = 0): Step => ({
    el,
    from: { opacity: 0, transform: `translateY(${y}px)` },
    delay: base + i * 70,
    duration: 600,
  });

  switch (root.dataset.g) {
    case "heading": {
      const title = root.querySelector<HTMLElement>("h1, h2");
      const rule = root.querySelector<HTMLElement>(".kicker > span");
      return [
        ...(rule ? [{ el: rule, from: { transform: "scaleX(0)", transformOrigin: "left" }, delay: 0, duration: 700 }] : []),
        ...(title ? [{ el: title, from: { opacity: 0, transform: "translateY(26px)" }, delay: 60, duration: 750 }] : []),
        ...all("p:not(.kicker)").slice(0, 3).map((el, i) => rise(el, i, 14, 180)),
      ];
    }
    case "clip": {
      const img = root.querySelector<HTMLElement>("img");
      const side = root.dataset.from === "left" ? "inset(0 100% 0 0)" : root.dataset.from === "right" ? "inset(0 0 0 100%)" : "inset(100% 0 0 0)";
      return [
        { el: root, from: { clipPath: side }, delay: 0, duration: 900 },
        ...(img ? [{ el: img, from: { transform: "scale(1.12)" }, delay: 0, duration: 1300 }] : []),
      ];
    }
    case "letters":
      return all("[data-letter]").map((el, i) => ({ ...rise(el, 0, 12), delay: i * 35 }));
    default:
      return [rise(root, 0)];
  }
}

export function startFallbackMotion() {
  // Lists reveal item by item, everything else as one block.
  const targets = Array.from(
    document.querySelectorAll<HTMLElement>(
      "[data-g='heading'], [data-g='clip'], [data-g='panel'], [data-g='letters'], [data-g='stagger'] [data-item], [data-g='row'] [data-item], [data-g='vsteps'] [data-step]",
    ),
  );
  const running: Animation[] = [];
  const waiting = new Map<Element, Animation[]>();

  const io = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const e of entries) {
        const prepared = waiting.get(e.target);
        if (!prepared) {
          // First report: leave what is already on screen (or above it) alone, hold the rest at its first frame.
          // Cards waiting further along a swipe row stay visible too: they must be there the moment someone swipes.
          if (e.isIntersecting || e.boundingClientRect.top < 0 || e.boundingClientRect.left >= window.innerWidth) {
            io.unobserve(e.target);
            continue;
          }
          const held = stepsFor(e.target as HTMLElement).map(({ el, from, delay, duration }) => {
            const a = el.animate([from, {}], { delay, duration, easing: EASE, fill: "backwards" });
            a.pause();
            return a;
          });
          waiting.set(e.target, held);
          running.push(...held);
        } else if (e.isIntersecting) {
          io.unobserve(e.target);
          const wait = (order++ % 4) * 60;
          prepared.forEach((a) => {
            a.currentTime = -wait;
            a.play();
          });
        }
      }
    },
    { rootMargin: "0px 0px -7% 0px" },
  );
  targets.forEach((t) => io.observe(t));

  return () => {
    io.disconnect();
    running.forEach((a) => a.cancel());
  };
}
