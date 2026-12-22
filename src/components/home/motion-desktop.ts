import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Scroll choreography for large screens. Loaded on demand by HomeMotion, never on phones. */
export function start() {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const desktop = true;

    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        const q = <T extends Element = HTMLElement>(
          s: string,
          root: ParentNode = document,
        ) => Array.from(root.querySelectorAll<T>(s));
        /* Whatever is already on screen when this loads stays put, so nothing blinks. */
        const below = (els: HTMLElement[]) => els.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);
        const ease = "power3.out";

        /* Hero copy drifts up gently; its entrance is plain CSS (globals.css). */
        q("[data-g='hero']").forEach((hero) => {
          // Desktop only, and keep copy readable — no opacity wipe.
          if (desktop) {
            const content = hero.querySelector("[data-hero-content]");
            if (content) {
              gsap.to(content, {
                yPercent: -8,
                ease: "none",
                scrollTrigger: {
                  trigger: hero,
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                },
              });
            }
          }
        });

        below(q("[data-g='words']")).forEach((h) => {
          gsap.from(q("[data-word]", h), {
            yPercent: desktop ? 110 : 60,
            rotate: desktop ? 2 : 0,
            duration: desktop ? 1 : 0.65,
            ease: "expo.out",
            stagger: 0.05,
            scrollTrigger: { trigger: h, start: "top 90%" },
          });
        });

        /* Headings: the rule draws, the title rises out of a mask, the text follows. */
        below(q("[data-g='heading']")).forEach((h) => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: h, start: "top 88%", once: true },
            defaults: { ease: "expo.out" },
          });
          const kicker = h.querySelector(".kicker");
          const title = h.querySelector("h2");
          const rule = h.querySelector(".kicker > span, .rule");
          const text = q("p:not(.kicker)", h).slice(0, 4);
          if (kicker) tl.from(kicker, { opacity: 0, duration: 0.5 }, 0);
          if (rule) tl.from(rule, { scaleX: 0, transformOrigin: "left", duration: 0.9 }, 0);
          if (title)
            tl.fromTo(
              title,
              { y: desktop ? 44 : 26, clipPath: "inset(0% 0% 100% 0%)" },
              { y: 0, clipPath: "inset(0% 0% -20% 0%)", duration: desktop ? 1.1 : 0.85, clearProps: "clipPath,transform" },
              0.08,
            );
          if (text.length) tl.from(text, { y: 16, opacity: 0, duration: 0.8, stagger: 0.08, clearProps: "transform,opacity" }, 0.3);
        });

        /* Photos: wipe open once while the picture settles from a slight zoom. */
        below(q("[data-g='clip']")).forEach((el) => {
          const from = el.dataset.from ?? "bottom";
          const start =
            from === "left"
              ? "inset(0% 100% 0% 0%)"
              : from === "right"
                ? "inset(0% 0% 0% 100%)"
                : "inset(100% 0% 0% 0%)";
          const duration = desktop ? 1.3 : 0.95;
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } });
          tl.fromTo(el, { clipPath: start }, { clipPath: "inset(0% 0% 0% 0%)", duration, ease: "expo.inOut", clearProps: "clipPath" }, 0);
          const img = el.querySelector("img");
          if (img) tl.from(img, { scale: desktop ? 1.18 : 1.12, duration: duration + 0.5, ease: "power3.out", clearProps: "transform" }, 0.1);
        });

        /* Lists: every item rises when it reaches the screen itself, so long lists never finish out of view. */
        q("[data-g='stagger']").forEach((g) => {
          const items = below(q("[data-item]", g));
          if (!items.length) return;
          gsap.set(items, { y: desktop ? 36 : 22, opacity: 0 });
          ScrollTrigger.batch(items, {
            start: "top 94%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: desktop ? 0.9 : 0.65,
                ease,
                stagger: desktop ? 0.09 : 0.06,
                overwrite: true,
                clearProps: "transform,opacity",
              }),
          });
        });

        /* The fixed background drifts slowly through the page (large screens). */
        const backdrop = document.querySelector("[data-g='backdrop']");
        if (backdrop && desktop) {
          gsap.fromTo(
            backdrop,
            { scale: 1 },
            { scale: 1.1, transformOrigin: "50% 60%", ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.8 } },
          );
        }

        below(q("[data-g='panel']")).forEach((p) => {
          gsap.from(p, {
            x: desktop ? (p.dataset.from === "left" ? -48 : 48) : 0,
            y: desktop ? 0 : 16,
            opacity: 0,
            duration: desktop ? 1.1 : 0.55,
            ease,
            scrollTrigger: { trigger: p, start: "top 88%" },
          });
        });

        /* Parallax: desktop only — fights touch scroll on phones. */
        if (desktop) {
          q("[data-speed]").forEach((el) => {
            const s = parseFloat(el.dataset.speed || "0");
            gsap.fromTo(
              el,
              { yPercent: s * 40 },
              {
                yPercent: -s * 40,
                ease: "none",
                scrollTrigger: {
                  trigger: el.parentElement ?? el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });
        }

        if (desktop) {
          q("[data-g='hpin']").forEach((pin) => {
            const track = pin.querySelector<HTMLElement>("[data-g='htrack']");
            if (!track) return;
            const distance = () =>
              Math.max(0, track.scrollWidth - pin.clientWidth);
            gsap.to(track, {
              x: () => -distance(),
              ease: "none",
              scrollTrigger: {
                trigger: pin,
                start: "top top",
                end: () => `+=${distance()}`,
                pin: true,
                scrub: 0.8,
                invalidateOnRefresh: true,
                anticipatePin: 1,
              },
            });
          });
        }

        /* Process: scrub on desktop, one-shot on mobile */
        q("[data-g='steps']").forEach((s) => {
          const line = s.querySelector("[data-line]");
          if (desktop) {
            const st = {
              trigger: s,
              start: "top 70%",
              end: "bottom 60%",
              scrub: true,
            };
            if (line)
              gsap.fromTo(
                line,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  ease: "none",
                  transformOrigin: "left",
                  scrollTrigger: st,
                },
              );
            q("[data-step]", s).forEach((step, i, all) => {
              gsap.fromTo(
                step,
                { opacity: 0.35, y: 24 },
                {
                  opacity: 1,
                  y: 0,
                  ease: "none",
                  scrollTrigger: {
                    trigger: s,
                    start: () =>
                      `top+=${(i / all.length) * s.offsetHeight * 0.55} 75%`,
                    end: () =>
                      `top+=${((i + 1) / all.length) * s.offsetHeight * 0.55} 60%`,
                    scrub: true,
                  },
                },
              );
            });
          } else {
            if (line) {
              gsap.from(line, {
                scaleX: 0,
                transformOrigin: "left",
                duration: 0.7,
                ease,
                scrollTrigger: { trigger: s, start: "top 85%" },
              });
            }
            gsap.from(q("[data-step]", s), {
              y: 16,
              opacity: 0,
              duration: 0.55,
              stagger: 0.08,
              ease,
              scrollTrigger: { trigger: s, start: "top 88%" },
            });
          }
        });

        q("[data-g='vsteps']").forEach((s) => {
          const line = s.querySelector("[data-line]");
          if (desktop) {
            if (line) {
              gsap.fromTo(
                line,
                { scaleY: 0 },
                {
                  scaleY: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: s,
                    start: "top 75%",
                    end: "bottom 55%",
                    scrub: true,
                  },
                },
              );
            }
            q("[data-icon]", s).forEach((icon) => {
              gsap.from(icon, {
                scale: 0.7,
                opacity: 0,
                duration: 0.6,
                ease: "back.out(1.6)",
                scrollTrigger: { trigger: icon, start: "top 88%" },
              });
            });
            q("[data-step]", s).forEach((step) => {
              gsap.from(step, {
                opacity: 0,
                x: 16,
                duration: 0.55,
                ease,
                scrollTrigger: { trigger: step, start: "top 88%" },
              });
            });
          } else {
            if (line) {
              gsap.from(line, {
                scaleY: 0,
                duration: 0.7,
                ease,
                scrollTrigger: { trigger: s, start: "top 85%" },
              });
            }
            gsap.from(q("[data-step]", s), {
              y: 14,
              opacity: 0,
              duration: 0.5,
              stagger: 0.07,
              ease,
              scrollTrigger: { trigger: s, start: "top 88%" },
            });
          }
        });

        below(q("[data-g='letters']")).forEach((w) => {
          if (desktop) {
            gsap.from(q("[data-letter]", w), {
              yPercent: 80,
              opacity: 0,
              ease: "none",
              stagger: 0.05,
              scrollTrigger: {
                trigger: w,
                start: "top 95%",
                end: "top 70%",
                scrub: 0.5,
              },
            });
          } else {
            gsap.from(q("[data-letter]", w), {
              y: 12,
              opacity: 0,
              duration: 0.45,
              stagger: 0.03,
              ease,
              scrollTrigger: { trigger: w, start: "top 92%" },
            });
          }
        });

        if (desktop) {
          q("[data-g='bgzoom']").forEach((el) => {
            gsap.fromTo(
              el,
              { scale: 1.12 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: el.parentElement ?? el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });
        }

        ScrollTrigger.refresh();
    });

    return () => mm.revert();
}
