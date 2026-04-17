import { Button } from "@/components/ui/button";
import { Code2, Layout, Server } from "lucide-react";
import type { DevRole } from "@/lib/roleStore";

interface RoleCardProps {
  role: DevRole;
  title: string;
  description: string;
  selected: boolean;
  onSelect: (role: DevRole) => void;
}

const ICONS: Record<DevRole, React.ReactNode> = {
  sde: <Code2 className="h-6 w-6" />,
  frontend: <Layout className="h-6 w-6" />,
  backend: <Server className="h-6 w-6" />,
};

export function RoleCard({ role, title, description, selected, onSelect }: RoleCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(role)}
      className={`group relative text-left rounded-2xl border p-6 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)] ${
        selected
          ? "border-primary bg-primary-light shadow-[var(--shadow-glow)]"
          : "border-border bg-card hover:border-primary/40"
      }`}
    >
      {selected && (
        <div
          className="absolute inset-x-0 top-0 h-1.5 rounded-t-2xl"
          style={{ background: "var(--gradient-hero)" }}
        />
      )}
      <span
        className={`inline-flex items-center justify-center h-12 w-12 rounded-xl mb-4 transition-colors ${
          selected ? "bg-primary text-primary-foreground" : "bg-primary-light text-primary-dark"
        }`}
      >
        {ICONS[role]}
      </span>
      <h3 className="text-lg font-bold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{description}</p>
      <Button
        variant={selected ? "default" : "outline"}
        size="sm"
        className="w-full pointer-events-none"
      >
        {selected ? "Selected" : "Select"}
      </Button>
    </button>
  );
}
