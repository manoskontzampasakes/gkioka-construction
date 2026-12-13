"use client";

import { useLayoutEffect, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * All homepage scroll choreography in one place (GSAP + ScrollTrigger).
 * Markup stays fully visible without JS; with `prefers-reduced-motion` nothing moves.
 *
 * Hooks used in the markup:
 *   data-g="hero"                hero: [data-word] headline, [data-hero-item] supporting items
 *   data-g="heading"             section heading: .kicker, h2, .rule, p
 *   data-g="clip"                image wipes open; its <img> settles from a zoom
 *   data-g="stagger"             children [data-item] rise in turn
 *   data-speed="0.2"             parallax drift (fraction of own height)
 *   data-g="htrack"              horizontal scroll gallery (desktop), inside [data-g="hpin"]
 *   data-g="steps"               process: [data-line] draws, [data-step] light up
 *   data-g="letters"             [data-letter] fly in with scroll
 *   data-g="panel"               slides in from the side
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
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;
        const q = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) =>
          Array.from(root.querySelectorAll<T>(s));
        const ease = "power3.out";

        /* Scroll progress bar */
        const bar = document.querySelector("[data-g='progress']");
        if (bar) {
          gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
        }

        /* Hero: words rise out of their masks, then the block lifts away on scroll */
        q("[data-g='hero']").forEach((hero) => {
          const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.15 });
          tl.from(q("[data-word]", hero), { yPercent: 115, rotate: 4, duration: 1.3, stagger: 0.08 })
            .from(q("[data-hero-item]", hero), { y: 28, opacity: 0, duration: 1, stagger: 0.1 }, "-=0.9")
            .from(q("[data-hero-line]", hero), { scaleX: 0, transformOrigin: "left", duration: 1.2 }, "-=1")
            .from(q("[data-hero-trust] > *", hero), { y: 30, opacity: 0, duration: 0.9, stagger: 0.08 }, "-=0.8");

          const content = hero.querySelector("[data-hero-content]");
          if (content) {
            gsap.to(content, {
              yPercent: -28,
              opacity: 0,
              ease: "none",
              scrollTrigger: { trigger: hero, start: "top top", end: "bottom 30%", scrub: true },
            });
          }
          const cue = hero.querySelector("[data-hero-cue]");
          if (cue) gsap.to(cue, { y: 10, repeat: -1, yoyo: true, duration: 1.1, ease: "sine.inOut" });
        });

        /* Headlines whose words rise out of masks when they enter */
        q("[data-g='words']").forEach((h) => {
          gsap.from(q("[data-word]", h), {
            yPercent: 115,
            rotate: 3,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.07,
            scrollTrigger: { trigger: h, start: "top 88%" },
          });
        });

        /* Section headings */
        q("[data-g='heading']").forEach((h) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: h, start: "top 82%" }, defaults: { ease } });
          const kicker = h.querySelector(".kicker");
          const title = h.querySelector("h2");
          const rule = h.querySelector(".rule");
          const p = h.querySelector("p");
          if (kicker) tl.from(kicker, { x: -30, opacity: 0, duration: 0.8 });
          if (title) tl.from(title, { yPercent: 60, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1.1 }, "-=0.55");
          if (rule) tl.from(rule, { scaleX: 0, transformOrigin: "left", duration: 1.2 }, "-=0.8");
          if (p) tl.from(p, { y: 24, opacity: 0, duration: 0.9 }, "-=0.9");
        });

        /* Image wipes */
        q("[data-g='clip']").forEach((el) => {
          const from = el.dataset.from ?? "bottom";
          const start =
            from === "left" ? "inset(0 100% 0 0)" : from === "right" ? "inset(0 0 0 100%)" : "inset(100% 0 0 0)";
          gsap.fromTo(
            el,
            { clipPath: start },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 85%" } },
          );
          const img = el.querySelector("img");
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.3 },
              { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
            );
          }
        });

        /* Staggered groups */
        q("[data-g='stagger']").forEach((g) => {
          gsap.from(q("[data-item]", g), {
            y: 60,
            opacity: 0,
            duration: 1.1,
            ease,
            stagger: 0.12,
            scrollTrigger: { trigger: g, start: "top 80%" },
          });
        });

        /* Side panels */
        q("[data-g='panel']").forEach((p) => {
          gsap.from(p, {
            x: p.dataset.from === "left" ? -80 : 80,
            opacity: 0,
            duration: 1.3,
            ease,
            scrollTrigger: { trigger: p, start: "top 80%" },
          });
        });

        /* Parallax drift */
        q("[data-speed]").forEach((el) => {
          const s = parseFloat(el.dataset.speed || "0");
          gsap.fromTo(
            el,
            { yPercent: s * 50 },
            {
              yPercent: -s * 50,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        /* Horizontal gallery (desktop only) */
        if (desktop) {
          q("[data-g='hpin']").forEach((pin) => {
            const track = pin.querySelector<HTMLElement>("[data-g='htrack']");
            if (!track) return;
            const distance = () => Math.max(0, track.scrollWidth - pin.clientWidth);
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
            q("[data-hcard] img", track).forEach((img) => {
              gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: pin, start: "top top", end: () => `+=${distance()}`, scrub: true } });
            });
          });
        }

        /* Process line + steps */
        q("[data-g='steps']").forEach((s) => {
          const line = s.querySelector("[data-line]");
          const st = { trigger: s, start: "top 70%", end: "bottom 60%", scrub: true };
          if (line) gsap.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: "none", transformOrigin: "left", scrollTrigger: st });
          q("[data-step]", s).forEach((step, i, all) => {
            gsap.fromTo(
              step,
              { opacity: 0.25, y: 40 },
              {
                opacity: 1,
                y: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: s,
                  start: () => `top+=${(i / all.length) * s.offsetHeight * 0.6} 75%`,
                  end: () => `top+=${((i + 1) / all.length) * s.offsetHeight * 0.6} 60%`,
                  scrub: true,
                },
              },
            );
          });
        });

        /* Process (original layout): a vertical red line draws, steps light up in turn */
        q("[data-g='vsteps']").forEach((s) => {
          const line = s.querySelector("[data-line]");
          if (line) {
            gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: s, start: "top 75%", end: "bottom 55%", scrub: true } });
          }
          q("[data-icon]", s).forEach((icon) => {
            gsap.fromTo(
              icon,
              { scale: 0.4, rotate: -25 },
              { scale: 1, rotate: 0, ease: "back.out(2)", scrollTrigger: { trigger: icon, start: "top 85%", end: "top 60%", scrub: true } },
            );
          });
          q("[data-step]", s).forEach((step) => {
            gsap.fromTo(
              step,
              { opacity: 0.3, x: 24 },
              { opacity: 1, x: 0, ease: "none", scrollTrigger: { trigger: step, start: "top 85%", end: "top 55%", scrub: true } },
            );
          });
        });

        /* Project carousel glides sideways while the section passes through the screen */
        q<HTMLElement>("[data-hscroll]").forEach((sc) => {
          const max = () => Math.max(0, sc.scrollWidth - sc.clientWidth);
          const proxy = { x: 0 };
          gsap.to(proxy, {
            x: 1,
            ease: "none",
            scrollTrigger: { trigger: sc, start: "top 85%", end: "bottom 15%", scrub: 0.8, invalidateOnRefresh: true },
            onUpdate: () => {
              sc.scrollLeft = proxy.x * max();
            },
          });
        });

        /* Letters */
        q("[data-g='letters']").forEach((w) => {
          gsap.from(q("[data-letter]", w), {
            yPercent: 120,
            rotate: 8,
            opacity: 0,
            ease: "none",
            stagger: 0.06,
            scrollTrigger: { trigger: w, start: "top 100%", end: "top 65%", scrub: 0.6 },
          });
        });

        /* Generic zoom-out for section background photos */
        q("[data-g='bgzoom']").forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 1.25 },
            { scale: 1, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        // Images arriving late change heights: recompute once everything is loaded.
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
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-brand motion-reduce:hidden"
    />
  );
}
