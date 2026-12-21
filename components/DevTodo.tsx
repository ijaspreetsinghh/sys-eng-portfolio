import { SHOW_TODOS } from "@/lib/proof";

/** Dashed reminder box that exists only in `npm run dev`. Renders nothing in production builds. */
export default function DevTodo({ children }: { children: React.ReactNode }) {
  if (!SHOW_TODOS) return null;
  return (
    <div
      role="note"
      style={{
        border: "1.5px dashed var(--warn)",
        borderRadius: 10,
        padding: "10px 14px",
        marginBottom: 16,
        fontSize: "0.76rem",
        lineHeight: 1.5,
        color: "var(--warn)",
        background: "color-mix(in srgb, var(--warn) 6%, transparent)",
      }}
    >
      <strong>TODO (dev only):</strong> {children}
    </div>
  );
}
