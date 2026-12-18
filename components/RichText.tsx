import Link from "next/link";

/**
 * Renders text with **bold** and [label](/internal-path) links, without injecting HTML.
 * Only internal paths (starting with "/") become links, which keeps article content safe.
 */
export default function RichText({ text }: { text: string }) {
  const tokens = text.split(/(\*\*.+?\*\*|\[[^\]]+\]\(\/[^)\s]*\))/g);
  return (
    <>
      {tokens.map((t, i) => {
        const bold = t.match(/^\*\*(.+)\*\*$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        const link = t.match(/^\[([^\]]+)\]\((\/[^)\s]*)\)$/);
        if (link) return <Link key={i} href={link[2]} className="inline-link">{link[1]}</Link>;
        return t;
      })}
    </>
  );
}
