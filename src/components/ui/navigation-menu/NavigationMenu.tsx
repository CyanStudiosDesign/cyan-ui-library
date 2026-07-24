"use client";

import { useState } from "react";
import type { ElementType } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  menuItems as defaultMenuItems,
  type MenuItem,
  type MenuName,
  menus as defaultMenus,
} from "./NavigationMenuData";

export interface NavigationMenuProps {
  menuItems?: Record<MenuName, MenuItem[]>;
  menus?: { label: string; value: MenuName }[];
  activeHref?: string;
  linkComponent?: ElementType;
  className?: string;
}

export default function NavigationMenu({
  menuItems = defaultMenuItems,
  menus = defaultMenus,
  activeHref,
  linkComponent: LinkComponent = "a",
  className,
}: NavigationMenuProps) {
  const [activeMenu, setActiveMenu] = useState<MenuName | null>(null);

  return (
    <nav
      className={cn(
        "rounded-md border border-border bg-surface px-4 py-3 shadow-sm",
        className,
      )}
    >
      <ul className="flex list-none items-center gap-2">
        {menus.map((menu) => (
          <li
            key={menu.value}
            className="relative"
            onMouseEnter={() => setActiveMenu(menu.value)}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <Button
              type="button"
              variant="subtle"
              className={cn(
                "h-9",
                activeMenu === menu.value &&
                  "border-primary bg-surface text-primary shadow-sm"
              )}
            >
              {menu.label}
            </Button>

            {activeMenu === menu.value && (
              <div className="absolute left-0 top-full z-50 pt-2">
                <div className="w-80 rounded-md border border-border bg-surface p-2 shadow-md">
                  {menuItems[menu.value].map((item) => (
                    <LinkComponent
                      key={item.title}
                      href={item.href}
                      className={cn(
                        "block rounded-md px-3 py-2 transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        activeHref === item.href.split("?")[0].split("#")[0] &&
                          "bg-subtle text-primary",
                      )}
                    >
                      <span className="block text-sm font-medium text-fg">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-xs leading-normal text-fg-muted">
                        {item.description}
                      </span>
                    </LinkComponent>
                  ))}
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
