import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  CONDITION_CARE_LINKS,
  CONDITIONS_HUB_LINK,
  DAILY_LIVING_LINK,
} from "@/content/condition-care-links";

export function ConditionCareLinks({ headingId }: { headingId: string }) {
  const links = [...CONDITION_CARE_LINKS, DAILY_LIVING_LINK];

  return (
    <section className="care-section" aria-labelledby={headingId}>
      <div className="care-wrap">
        <p className="care-eyebrow">Related care pages</p>
        <div className="care-section-head">
          <h2 id={headingId}>Condition guides and daily living support</h2>
          <p>These pages explain in-home nursing for named conditions, plus practical help with daily living at home.</p>
        </div>
        <div className="care-three-columns">
          {links.map((link) => (
            <article className="care-related" key={link.href}>
              <h3>{link.title}</h3>
              <p>{link.description}</p>
              <Link className="care-text-link" href={link.href}>
                Read {link.title}
                <ArrowRight aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <p className="care-intro">
          <Link className="care-text-link" href={CONDITIONS_HUB_LINK.href}>
            {CONDITIONS_HUB_LINK.title}
            <ArrowRight aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
