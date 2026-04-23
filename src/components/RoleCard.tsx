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
      className={`group relative text-left rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
        selected
          ? "border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg shadow-blue-500/20"
          : "border-slate-200 bg-white shadow-sm hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/10"
      }`}
    >
      {selected && (
        <div className="absolute inset-x-0 top-0 h-1.5 rounded-t-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600" />
      )}
      <span
        className={`inline-flex items-center justify-center h-12 w-12 rounded-xl mb-4 transition-all ${
          selected
            ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/30"
            : "bg-blue-50 text-blue-600 group-hover:bg-blue-100"
        }`}
      >
        {ICONS[role]}
      </span>
      <h3 className="text-lg font-bold text-slate-900 mb-1.5">{title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed mb-5">{description}</p>
      <Button
        variant={selected ? "default" : "outline"}
        size="sm"
        className={`w-full pointer-events-none rounded-lg ${
          selected
            ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white border-0"
            : ""
        }`}
      >
        {selected ? "✓ Selected" : "Select"}
      </Button>
    </button>
  );
}
