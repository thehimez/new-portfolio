"use client";

import { ChevronRight } from "lucide-react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import SoftwareVideo from "./SoftwareVideo";
import TechBadge from "./TechBadge";

export type SoftwareItem = {
  id: string;
  title: string;
  tagline: string;
  year?: string;
  href?: string;
  logo?: string;
  description: string;
  designedFor?: string[];
  features?: string[];
  stack?: string[];
  Icon?: LucideIcon;
  tags?: string[];
  youtube?: string;
};

function SoftwareLogo({ item }: { item: SoftwareItem }) {
  return (
    <span className="outline-logo" aria-hidden="true">
      {item.logo && <Image src={item.logo} alt="" width={56} height={56} className="outline-logo-image" />}
      {!item.logo && item.Icon && <item.Icon size={28} />}
    </span>
  );
}

export default function SoftwareRow({ item }: { item: SoftwareItem }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="software-row">
      <button
        type="button"
        className="software-button"
        aria-label={`${open ? "Collapse" : "Expand"} ${item.title}`}
        aria-expanded={open}
        aria-controls={`${item.id}-details`}
        onClick={() => setOpen((value) => !value)}
      >
        <SoftwareLogo item={item} />
        <span className="software-copy">
          <span className="software-name">{item.title}</span>
          <span className="software-tagline">{item.tagline}</span>
          {item.year && <span className="meta">{item.year}</span>}
        </span>
        <ChevronRight className="software-arrow" size={19} aria-hidden="true" />
      </button>

      <div hidden={!open} id={`${item.id}-details`} className="software-details">
        <div className="software-details-inner">
          <p className="software-lede">{item.description}</p>
          {item.tags && (
            <ul className="project-tags">
              {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          )}
          {item.href && (
            <a className="pill-button project-link" href={item.href} target="_blank" rel="noreferrer">
              Open {item.title}
            </a>
          )}

          {item.designedFor && item.features && <div className="software-columns">
            <div>
              <h4>Designed for</h4>
              <ul>
                {item.designedFor.map((value) => (
                  <li key={value}>{value}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Features</h4>
              <ul>
                {item.features.map((value) => (
                  <li key={value}>{value}</li>
                ))}
              </ul>
            </div>
          </div>}

          {item.stack && <div className="software-stack">
            <h4>Built With</h4>
            <div className="skills-list">
              {item.stack.map((value) => (
                <TechBadge key={value}>{value}</TechBadge>
              ))}
            </div>
          </div>}

          {open && item.youtube && <SoftwareVideo title={item.title} youtube={item.youtube} />}
        </div>
      </div>
    </article>
  );
}
