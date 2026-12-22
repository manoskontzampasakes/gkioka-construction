"use client";

import { useLayoutEffect, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Homepage (and shared page) scroll choreography.
 * Mobile stays stable: no scrubbed hero fade, no parallax, no scroll-hijack.
 * Desktop keeps restrained entrance + optional gentle effects.
 *
 * Markup hooks:
 *   data-g="hero"     [data-word], [data-hero-item], [data-hero-trust]
 *   data-g="heading"  .kicker, h2, .rule, p
 *   data-g="clip"     image wipe + settle from a slight zoom
 *   data-g="stagger"  children [data-item]
 *   data-speed="0.2"  desktop parallax only
 *   data-g="htrack"   desktop horizontal gallery inside [data-g="hpin"]
 *   data-g="backdrop" the fixed background, slow drift on desktop
 *   data-g="steps" / data-g="vsteps"
 *   data-g="letters" / data-g="panel" / data-g="bgzoom"
 */
export function HomeMotion() {
  useIso(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 1024px)",
      },
      (ctx) => {
        const { motion, desktop } = ctx.conditions as {
          motion: boolean;
          desktop: boolean;
        };
        if (!motion) return;

        const q = <T extends Element = HTMLElement>(
          s: string,
          root: ParentNode = document,
        ) => Array.from(root.querySelectorAll<T>(s));
        const ease = "power3.out";

        /* Scroll progress bar — cheap, helpful orientation */
        const bar = document.querySelector("[data-g='progress']");
        if (bar) {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
            },
          );
        }

        /* Hero: short entrance. Never scrub the copy away on mobile. */
        q("[data-g='hero']").forEach((hero) => {
          const tl = gsap.timeline({
            defaults: { ease: "expo.out" },
            delay: desktop ? 0.12 : 0.05,
          });
          tl.from(q("[data-word]", hero), {
            yPercent: desktop ? 110 : 70,
            rotate: desktop ? 3 : 0,
            duration: desktop ? 1.2 : 0.7,
            stagger: desktop ? 0.07 : 0.04,
          })
            .from(
              q("[data-hero-item]", hero),
              {
                y: desktop ? 24 : 14,
                opacity: 0,
                duration: desktop ? 0.9 : 0.55,
                stagger: 0.08,
              },
              desktop ? "-=0.85" : "-=0.45",
            )
            .from(
              q("[data-hero-trust] > *", hero),
              {
                y: desktop ? 22 : 12,
                opacity: 0,
                duration: desktop ? 0.8 : 0.5,
                stagger: 0.06,
              },
              "-=0.55",
            );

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

        q("[data-g='words']").forEach((h) => {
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
        q("[data-g='heading']").forEach((h) => {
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
        q("[data-g='clip']").forEach((el) => {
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
          const items = q("[data-item]", g);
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

        q("[data-g='panel']").forEach((p) => {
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

        q("[data-g='letters']").forEach((w) => {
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

        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        return () => window.removeEventListener("load", refresh);
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <div
      data-g="progress"
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-brand motion-reduce:hidden"
    />
  );
}
