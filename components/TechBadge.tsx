type TechBadgeProps = {
  children: string;
};

export default function TechBadge({ children }: TechBadgeProps) {
  return <span className="skill-pill">{children}</span>;
}
