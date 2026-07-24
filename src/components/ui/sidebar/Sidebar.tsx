"use client";

import {
  forwardRef,
  type ComponentType,
  type ElementType,
  type Ref,
  type UIEventHandler,
} from "react";
import {
  PanelLeft,
  ChevronRight,
  BookOpen,
  Settings,
  Box,
  Terminal,
} from "lucide-react";

import { useSidebar } from "@/components/providers/sidebar";
import { cn } from "@/lib/cn";

export type SidebarLinkItem = {
  title: string;
  href: string;
  icon?: ComponentType<{ className?: string }>;
};

export type SidebarSection = {
  title: string;
  items: SidebarLinkItem[];
};

export type SidebarProps = {
  sections?: SidebarSection[];
  activeHref?: string;
  title?: string;
  ariaLabel?: string;
  className?: string;
  contentClassName?: string;
  onScroll?: UIEventHandler<HTMLElement>;
  showHeader?: boolean;
  linkComponent?: ElementType;
};

const Sidebar = forwardRef<HTMLElement, SidebarProps>(function Sidebar(
  {
    sections,
    activeHref,
    title = "Menu",
    ariaLabel = "Sidebar navigation",
    className,
    contentClassName,
    onScroll,
    showHeader = true,
    linkComponent: LinkComponent = "a",
  },
  ref,
) {
  const {
    collapsed,
    toggleSidebar,

    playgroundOpen,
    togglePlayground,

    modelsOpen,
    toggleModels,

    docsOpen,
    toggleDocs,

    settingsOpen,
    toggleSettings,
  } = useSidebar();

  const hasCustomSections = sections && sections.length > 0;

  return (
    <aside
      aria-label={ariaLabel}
      className={cn("flex h-full overflow-hidden bg-canvas", className)}
    >
      <div
        className={cn(
          "flex h-full min-h-0 flex-col border-r border-border bg-canvas transition-all duration-200",
          collapsed ? "w-16" : "w-56 sm:w-64 md:w-80",
        )}
      >
        <div className="flex h-full min-h-0 flex-col">
          {/* Sidebar Header Toggle Area */}
          {showHeader && (
            <div
              className={cn(
                "flex items-center p-2 sm:p-3 md:p-4 border-b border-border min-h-16.25",
                collapsed ? "justify-center" : "justify-between",
              )}
            >
              <button
                type="button"
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                aria-expanded={!collapsed}
                onClick={toggleSidebar}
                className={cn(
                  "p-2 rounded-radius border border-border bg-canvas hover:bg-subtle focus-ring-visible shrink-0",
                )}
              >
                <PanelLeft className="h-5 w-5 text-fg shrink-0" />
              </button>

              {!collapsed && (
                <span className="text-sm font-medium text-fg-muted animate-in fade-in duration-200">
                  {title}
                </span>
              )}
            </div>
          )}

          {!hasCustomSections && (
            <div
              className={cn(
                "mt-2 flex min-h-9 shrink-0 items-center px-3 py-2.5 text-xs font-bold tracking-wider text-fg-muted uppercase sm:px-4 md:px-6",
                collapsed && "px-0",
              )}
              aria-hidden={collapsed ? "true" : undefined}
            >
              {!collapsed ? "Platform" : null}
            </div>
          )}

          {/* Navigation Action Container */}
          <div
            ref={ref as Ref<HTMLDivElement>}
            onScroll={onScroll}
            className={cn(
              "no-scrollbar min-h-0 flex-1 overflow-y-auto bg-canvas p-2 pt-0 sm:p-3",
              collapsed && "flex flex-col items-center",
              contentClassName,
            )}
          >
            {hasCustomSections ? (
              <nav className="w-full space-y-6" aria-label="Documentation">
                {sections.map((section) => (
                  <div key={section.title}>
                    <div
                      className={cn(
                        "flex h-8 shrink-0 items-center px-3 pb-2 pt-2 text-xs font-semibold uppercase tracking-wider text-fg-muted",
                        collapsed && "justify-center px-0",
                      )}
                      aria-hidden={collapsed ? "true" : undefined}
                    >
                      {!collapsed ? section.title : null}
                    </div>

                    <div className="space-y-1">
                      {section.items.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeHref === item.href;

                        return (
                          <LinkComponent
                            key={item.href}
                            href={item.href}
                            aria-current={isActive ? "page" : undefined}
                            title={collapsed ? item.title : undefined}
                            className={cn(
                              "flex w-full items-center gap-3 rounded-radius py-2 text-sm transition-colors focus-ring-visible",
                              collapsed ? "justify-center px-0" : "px-3",
                              isActive
                                ? "bg-subtle text-fg"
                                : "text-fg-muted hover:bg-subtle hover:text-fg",
                            )}
                          >
                            {Icon && (
                              <Icon className="h-4 w-4 shrink-0" />
                            )}
                            {!Icon && collapsed && (
                              <span className="text-xs font-medium uppercase">
                                {getCollapsedLabel(item.title)}
                              </span>
                            )}
                            {!collapsed && (
                              <span className="truncate">{item.title}</span>
                            )}
                          </LinkComponent>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </nav>
            ) : (
              <nav className="space-y-1 w-full" aria-label="Main">
              {/* Item 1: Playground */}
              <button
                type="button"
                aria-expanded={collapsed ? undefined : playgroundOpen}
                onClick={togglePlayground}
                className={cn(
                  "w-full flex items-center gap-3 py-2.5 rounded-radius hover:bg-subtle text-fg focus-ring-visible transition-colors",
                  collapsed ? "justify-center px-0" : "px-3",
                )}
              >
                <Terminal className="h-5 w-5 shrink-0" />
                {!collapsed && (
                  <div className="flex flex-1 items-center justify-between min-w-0 animate-in fade-in duration-150">
                    <span className="truncate text-sm">Playground</span>
                    <ChevronRight
                      className={cn(
                        "h-4 w-4 shrink-0 text-fg-subtle transition-transform duration-200",
                        playgroundOpen && "rotate-90",
                      )}
                    />
                  </div>
                )}
              </button>

              {!collapsed && playgroundOpen && (
                <div className="ml-4 flex flex-col border-l border-border pl-4 animate-in slide-in-from-top-1 duration-150">
                  <button
                    type="button"
                    className="rounded-radius py-2 text-left text-sm text-fg-muted hover:text-fg focus-ring-visible transition-colors"
                  >
                    History
                  </button>
                  <button
                    type="button"
                    className="rounded-radius py-2 text-left text-sm text-fg-muted hover:text-fg focus-ring-visible transition-colors"
                  >
                    Starred
                  </button>
                  <button
                    type="button"
                    className="rounded-radius py-2 text-left text-sm text-fg-muted hover:text-fg focus-ring-visible transition-colors"
                  >
                    Settings
                  </button>
                </div>
              )}

              {/* Item 2: Models */}
              <button
                type="button"
                aria-expanded={collapsed ? undefined : modelsOpen}
                onClick={toggleModels}
                className={cn(
                  "w-full flex items-center gap-3 py-2.5 rounded-radius hover:bg-subtle text-fg focus-ring-visible transition-colors",
                  collapsed ? "justify-center px-0" : "px-3",
                )}
              >
                <Box className="h-5 w-5 shrink-0" />
                {!collapsed && (
                  <div className="flex flex-1 items-center justify-between min-w-0 animate-in fade-in duration-150">
                    <span className="truncate text-sm">Models</span>
                    <ChevronRight
                      className={cn(
                        "h-4 w-4 shrink-0 text-fg-subtle transition-transform duration-200",
                        modelsOpen && "rotate-90",
                      )}
                    />
                  </div>
                )}
              </button>

              {!collapsed && modelsOpen && (
                <div className="ml-4 flex flex-col border-l border-border pl-4 animate-in slide-in-from-top-1 duration-150">
                  <button
                    type="button"
                    className="rounded-radius py-2 text-left text-sm text-fg-muted hover:text-fg focus-ring-visible transition-colors"
                  >
                    Genesis
                  </button>
                  <button
                    type="button"
                    className="rounded-radius py-2 text-left text-sm text-fg-muted hover:text-fg focus-ring-visible transition-colors"
                  >
                    Explorer
                  </button>
                  <button
                    type="button"
                    className="rounded-radius py-2 text-left text-sm text-fg-muted hover:text-fg focus-ring-visible transition-colors"
                  >
                    Quantum
                  </button>
                </div>
              )}

              {/* Item 3: Documentation */}
              <button
                type="button"
                aria-expanded={collapsed ? undefined : docsOpen}
                onClick={toggleDocs}
                className={cn(
                  "w-full flex items-center gap-3 py-2.5 rounded-radius hover:bg-subtle text-fg focus-ring-visible transition-colors",
                  collapsed ? "justify-center px-0" : "px-3",
                )}
              >
                <BookOpen className="h-5 w-5 shrink-0" />
                {!collapsed && (
                  <div className="flex flex-1 items-center justify-between min-w-0 animate-in fade-in duration-150">
                    <span className="truncate text-sm">Documentation</span>
                    <ChevronRight
                      className={cn(
                        "h-4 w-4 shrink-0 text-fg-subtle transition-transform duration-200",
                        docsOpen && "rotate-90",
                      )}
                    />
                  </div>
                )}
              </button>

              {!collapsed && docsOpen && (
                <div className="ml-4 flex flex-col border-l border-border pl-4 animate-in slide-in-from-top-1 duration-150">
                  <button
                    type="button"
                    className="rounded-radius py-2 text-left text-sm text-fg-muted hover:text-fg focus-ring-visible transition-colors"
                  >
                    Introduction
                  </button>
                  <button
                    type="button"
                    className="rounded-radius py-2 text-left text-sm text-fg-muted hover:text-fg focus-ring-visible transition-colors"
                  >
                    Get Started
                  </button>
                </div>
              )}

              {/* Item 4: Settings */}
              <button
                type="button"
                aria-expanded={collapsed ? undefined : settingsOpen}
                onClick={toggleSettings}
                className={cn(
                  "w-full flex items-center gap-3 py-2.5 rounded-radius hover:bg-subtle text-fg focus-ring-visible transition-colors",
                  collapsed ? "justify-center px-0" : "px-3",
                )}
              >
                <Settings className="h-5 w-5 shrink-0" />
                {!collapsed && (
                  <div className="flex flex-1 items-center justify-between min-w-0 animate-in fade-in duration-150">
                    <span className="truncate text-sm">Settings</span>
                    <ChevronRight
                      className={cn(
                        "h-4 w-4 shrink-0 text-fg-subtle transition-transform duration-200",
                        settingsOpen && "rotate-90",
                      )}
                    />
                  </div>
                )}
              </button>

              {!collapsed && settingsOpen && (
                <div className="ml-4 flex flex-col border-l border-border pl-4 animate-in slide-in-from-top-1 duration-150">
                  <button
                    type="button"
                    className="rounded-radius py-2 text-left text-sm text-fg-muted hover:text-fg focus-ring-visible transition-colors"
                  >
                    General
                  </button>
                  <button
                    type="button"
                    className="rounded-radius py-2 text-left text-sm text-fg-muted hover:text-fg focus-ring-visible transition-colors"
                  >
                    Billing
                  </button>
                </div>
              )}
              </nav>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
});

export default Sidebar;

function getCollapsedLabel(title: string) {
  return title.replace(/[^a-z0-9]/gi, "").slice(0, 2).toUpperCase();
}
