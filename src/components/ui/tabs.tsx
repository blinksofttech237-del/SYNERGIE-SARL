"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type TabsListProps = React.HTMLAttributes<HTMLDivElement> & {
  className?: string;
};

const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("inline-flex items-center justify-center gap-1 -mx-2", className)}
      {...props}
    />
  ),
);
TabsList.displayName = "TabsList";

type TabsTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  className?: string;
};

const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-vert-profond/10 data-[state=active]:text-vert-profond data-[state=active]:shadow-sm",
        className,
      )}
      {...props}
    />
  ),
);
TabsTrigger.displayName = "TabsTrigger";

type TabsContentProps = React.HTMLAttributes<HTMLDivElement> & {
  className?: string;
};

const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("mt-2 focus:outline-none", className)}
      {...props}
    />
  ),
);
TabsContent.displayName = "TabsContent";

function Tabs({
  children,
  defaultValue,
  onValueChange,
}: {
  children: React.ReactNode;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}) {
  const [value, setValue] = React.useState(defaultValue ?? "");
  const handleChange = (val: string) => {
    setValue(val);
    onValueChange?.(val);
  };
  return (
    <TabsContext.Provider value={{ value, onValueChange: handleChange }}>
      {children}
    </TabsContext.Provider>
  );
}

const TabsContext = React.createContext<{
  value: string;
  onValueChange: (value: string) => void;
}>({ value: "", onValueChange: () => {} });

// Rendre les sous-composants conscients du contexte
const TabsListWithContext = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("inline-flex items-center justify-center gap-1 -mx-2", className)}
      {...props}
    />
  ),
);

export { Tabs, TabsList as TabsListComp, TabsTrigger, TabsContent };

// Ré-export des noms attendus par la page
export { TabsListWithContext as TabsList };
