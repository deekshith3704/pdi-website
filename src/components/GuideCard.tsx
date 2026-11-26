import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import type { Guide } from "@/lib/guides";

/** Guide card: cover photo when the guide has one, otherwise its icon. */
export default function GuideCard({ g, lead = false, summary = true }: { g: Guide; lead?: boolean; summary?: boolean }) {
  return (
    <Link href={`/guides/${g.slug}`} className={`gd-card ${lead ? "is-lead" : ""} ${g.cover ? "has-cover" : ""}`}>
      {g.cover && (
        <div className="gd-cover">
          <Image src={g.cover} alt="" fill sizes={lead ? "(max-width: 1080px) 100vw, 600px" : "(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 400px"} />
        </div>
      )}
      <div className="gd-card-body">
        {!g.cover && (
          <span className="gd-ic">
            <Icon name={g.icon} size={22} />
          </span>
        )}
        <p className="gd-meta">
          {g.category} · {g.minutes} min read
        </p>
        <h2>{g.title}</h2>
        {summary && <p className="gd-sum">{g.summary}</p>}
        <span className="gd-read">
          Read guide <Icon name="arrow" size={14} />
        </span>
      </div>
    </Link>
  );
}
