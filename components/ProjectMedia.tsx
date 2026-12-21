import Image from "next/image";
import { projectMedia } from "@/lib/proof";
import DevTodo from "@/components/DevTodo";

// Only these embed hosts are accepted, so a typo in data can never inject an arbitrary iframe.
const EMBED_HOSTS = ["www.youtube-nocookie.com", "www.loom.com", "player.vimeo.com"];

function safeEmbed(url: string): string | null {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && EMBED_HOSTS.includes(u.hostname) ? u.toString() : null;
  } catch {
    return null;
  }
}

/** Screenshot carousel (CSS scroll-snap, no JS) and optional demo video. Real media only. */
export default function ProjectMedia({ projectId }: { projectId: string }) {
  const media = projectMedia[projectId];
  const shots = media?.screenshots ?? [];
  const embed = media?.video ? safeEmbed(media.video.url) : null;

  if (!shots.length && !embed) {
    return <DevTodo>Add screenshots and an optional demo video for “{projectId}” in lib/proof.ts → projectMedia (files go in /public).</DevTodo>;
  }

  return (
    <div style={{ marginBottom: 40, display: "flex", flexDirection: "column", gap: 16 }}>
      {shots.length > 0 && (
        <div className="shot-row" role="group" aria-label="Screenshots" tabIndex={0}>
          {shots.map((s, i) => (
            <figure key={s.src} className="shot">
              <Image src={s.src} alt={s.alt} fill sizes="(max-width: 820px) 86vw, 640px" priority={i === 0} />
            </figure>
          ))}
        </div>
      )}
      {embed && media?.video && (
        <div className="video-frame">
          <iframe
            src={embed}
            title={media.video.title}
            loading="lazy"
            allow="fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      )}
    </div>
  );
}
