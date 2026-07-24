"use client";

import * as React from "react";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from "@/components/ui/breadcrumb";

const RouterLink = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentPropsWithoutRef<"a">
>(function RouterLink(props, ref) {
  return <a ref={ref} {...props} />;
});

export function BreadcrumbDefaultPreview() {
  return (
    <div className="w-full max-w-xl mx-auto flex justify-center p-4 bg-surface border border-border rounded-xl shadow-sm">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          
          <BreadcrumbSeparator />
          
          <BreadcrumbItem>
            <BreadcrumbPage>Dashboard</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}

export function BreadcrumbCompletePreview() {
  return (
    <div className="w-full max-w-xl mx-auto flex justify-center p-4 bg-surface border border-border rounded-xl shadow-sm">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          
          <BreadcrumbSeparator />
          
          <BreadcrumbItem>
            <BreadcrumbLink href="/products">Products</BreadcrumbLink>
          </BreadcrumbItem>
          
          <BreadcrumbSeparator />
          
          <BreadcrumbItem>
            <BreadcrumbPage>MacBook Pro</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}

export function BreadcrumbCollapsedPreview() {
  return (
    <div className="w-full max-w-xl mx-auto flex justify-center p-4 bg-surface border border-border rounded-xl shadow-sm">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
          
          <BreadcrumbEllipsis />
          
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
          
          <BreadcrumbItem>
            <BreadcrumbPage>Settings</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}

export function BreadcrumbAsChildPreview() {
  return (
    <div className="w-full max-w-xl mx-auto flex justify-center p-4 bg-surface border border-border rounded-xl shadow-sm">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <RouterLink href="/dashboard">Dashboard</RouterLink>
            </BreadcrumbLink>
          </BreadcrumbItem>
          
          <BreadcrumbSeparator>→</BreadcrumbSeparator>
          
          <BreadcrumbItem>
            <BreadcrumbPage>System Overrides</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
