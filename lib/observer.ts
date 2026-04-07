// Module-level singleton — one IntersectionObserver for the entire page
type ObserverCallback = (entry: IntersectionObserverEntry) => void;

let observer: IntersectionObserver | null = null;
const callbacks = new WeakMap<Element, ObserverCallback>();

export function observeElement(el: Element, cb: ObserverCallback): () => void {
  // Fallback: if IntersectionObserver not supported, immediately call cb as visible
  if (typeof IntersectionObserver === "undefined") {
    cb({ isIntersecting: true } as IntersectionObserverEntry);
    return () => {};
  }

  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const fn = callbacks.get(entry.target);
          if (fn) fn(entry);
        });
      },
      { threshold: 0.12 }
    );
  }

  callbacks.set(el, cb);
  observer.observe(el);

  return () => {
    observer?.unobserve(el);
    callbacks.delete(el);
  };
}
