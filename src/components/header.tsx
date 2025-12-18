"use client";

import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onRefresh?: () => void;
  isRefreshing: boolean;
}

export function Header({ onRefresh, isRefreshing }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 sm:px-6 bg-card border-b shadow-sm">
      <h1 className="text-xl font-headline font-bold text-primary">
        StakBlitz Connector
      </h1>
      <Button
        variant="outline"
        size="sm"
        onClick={onRefresh}
        disabled={isRefreshing || !onRefresh}
        aria-label="Refresh product data"
      >
        <RefreshCw className={isRefreshing ? "animate-spin mr-2" : "mr-2"} />
        <span className="hidden sm:inline-block">
          {isRefreshing ? "Refreshing..." : "Refresh CSV"}
        </span>
      </Button>
    </header>
  );
}
