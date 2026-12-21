import Link from "next/link";
import Reveal from "@/components/Reveal";
import { studio } from "@/lib/data";

const PRODUCTS = [
  { name: "LoopPack", href: "/work/looppack" },
  { name: "ProofCheck", href: "/work/proofcheck" },
];

/**
 * Highlighted Qooper Labs card. One component so the studio looks the same everywhere it appears
 * (home, about, hire, services, work). Set `hideStudioLink` on the /studio page itself.
 */
export default function StudioCard({ hideStudioLink = false }: { hideStudioLink?: boolean }) {
  const host = studio.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <Reveal direction="up">
      <aside className="studio-card" aria-label={`${studio.name}, founded by Jaspreet Singh`}>
        <div className="studio-card-body">
          <p className="studio-pill">
            <span className="eyebrow-dot" aria-hidden="true" />
            Founder&apos;s studio
          </p>
          <h2 className="studio-card-title">{studio.name}</h2>
          <p className="studio-card-tagline">{studio.tagline}</p>
          <p className="studio-card-desc">{studio.description}</p>
          <p className="studio-card-products">
            <span>Own products:</span>
            {PRODUCTS.map((p) => (
              <Link key={p.name} href={p.href} className="tag">{p.name}</Link>
            ))}
          </p>
        </div>
        <div className="studio-card-actions">
          <a href={studio.url} target="_blank" rel="noopener noreferrer" className="btn-primary btn-lg">
            Visit {host} ↗
          </a>
          {!hideStudioLink && (
            <Link href="/studio" className="btn-secondary btn-lg">About the studio →</Link>
          )}
        </div>
      </aside>
    </Reveal>
  );
}
