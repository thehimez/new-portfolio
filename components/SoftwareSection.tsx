import { Package } from "lucide-react";
import SoftwareRow, { SoftwareItem } from "./SoftwareRow";

export default function SoftwareSection({ software }: { software: SoftwareItem[] }) {
  return (
    <div id="software" className="software-list">
      {software.map((item) => (
        <SoftwareRow key={item.id} item={item} />
      ))}
    </div>
  );
}

export function SoftwareIcon() {
  return <Package size={20} aria-hidden="true" />;
}
