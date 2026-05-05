import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="flex items-center gap-2 text-sm text-gray-400">
      <Link href="/" className="hover:text-[#C9A84C] transition-colors flex items-center gap-1">
        <Home size={14} />
        <span>Accueil</span>
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          <ChevronRight size={14} className="text-gray-600" />
          {item.href ? (
            <Link href={item.href} className="hover:text-[#C9A84C] transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#C9A84C]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
