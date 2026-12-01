import TimelineItem, { TimelineEntry } from "./TimelineItem";

export default function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <TimelineItem key={`${item.company}-${item.duration}`} item={item} />
      ))}
    </div>
  );
}
