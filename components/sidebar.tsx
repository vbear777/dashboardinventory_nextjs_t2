import { UserButton } from "@stackframe/stack";
import { BarChart3, Package, Plus, Settings } from "lucide-react";
import Link from "next/link";

export default function Sidebar({
  currentPath = "/dashboard",
}: {
  currentPath: string;
}) {
  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
    { name: "Inventory", href: "/inventory", icon: Package },
    { name: "Add Product", href: "/add-product", icon: Plus },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="fixed left-0 top-0 bg-[#1f352d]/20 backdrop-blur-sm border-r border-[#cdd1c3]/40 text-[#cdd1c3] w-64 min-h-screen p-6 z-10">
      <div className="mb-8">
        <div className="flex items-center space-x-2 mb-4">
          <BarChart3 className="w-7 h-7" />
          <span className="ml-1 text-lg font-semibold text-white">Hventory</span>
        </div>
      </div>

      <nav className="space-y-2">
        <div className="text-sm font-semibold text-[#cdd1c3] uppercase mb-2">
          Inventory
        </div>

        {navigation.map((item, key) => {
          const Icon = item.icon;
          const isActive = currentPath === item.href;

          return (
            <Link
              href={item.href}
              key={key}
              className={`flex items-center space-x-3 py-2 px-3 rounded-lg transition-all
                ${
                  isActive
                    ? "bg-[#cdd1c3] text-[#1f352d] font-semibold"
                    : "hover:bg-[#586a5d]/60 text-[#cdd1c3]"
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-[#cdd1c3]">
        <div className="flex items-center justify-between">
            <UserButton showUserInfo />
        </div>
      </div>
    </div>
  );
}

