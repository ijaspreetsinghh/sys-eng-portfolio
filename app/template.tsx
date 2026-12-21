import { ViewTransition } from "react";

// A template re-mounts on every navigation (unlike a layout), so enter/exit fire on each route change.
// The browser animates the swap with its native View Transitions API: no JS animation library, runs on
// the compositor, and browsers without support simply swap pages as before. Server HTML is unchanged,
// so crawlers see the same content. Styles live in motion.css (.page-enter / .page-exit).
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
