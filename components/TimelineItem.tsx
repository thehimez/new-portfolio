import { ChevronRight } from "lucide-react";

export type TimelineEntry = {
  company: string;
  initials: string;
  role: string;
  duration?: string;
  description?: string;
};

export default function TimelineItem({ item }: { item: TimelineEntry }) {
  const summary = (
    <>
      <span className="timeline-mark" aria-hidden="true">{item.initials}</span>
      <div>
        <div className="timeline-heading">
          <h3 className="card-title">{item.company}</h3>
          {item.duration && <span className="meta">{item.duration}</span>}
        </div>
        <p className="role">{item.role}</p>
      </div>
    </>
  );

  return item.description ? (
    <details className="timeline-entry">
      <summary className="timeline-item disclosure-summary">
        {summary}
        <ChevronRight className="disclosure-chevron" size={17} aria-hidden="true" />
      </summary>
      <p className="card-description">{item.description}</p>
    </details>
  ) : <article className="timeline-item">{summary}</article>;
}
