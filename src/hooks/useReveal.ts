import { useEffect } from "react";

/**
 * Reveals [data-reveal] images, cards and section panels as they enter
 * the viewport. Text and headings never carry data-reveal, so copy
 * stays still. No-ops when reveals are not armed (reduced motion),
 * leaving everything visible.
 */
export function useReveal(pathname: string) {
  useEffect(() => {
    if (!document.documentElement.classList.contains("reveal-ready")) return;
    const pending = () =>
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)");
    if (!("IntersectionObserver" in window)) {
      pending().forEach((el) => el.classList.add("is-revealed"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("is-revealed");
            observer.unobserve(el);
            const delay = parseFloat(el.style.getPropertyValue("--reveal-delay")) || 0;
            window.setTimeout(() => el.classList.add("reveal-done"), delay + 1700);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    const scan = () => pending().forEach((el) => observer.observe(el));
    scan();
    // Pick up cards/images rendered later (filters, galleries, planner).
    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);
}
