"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/types";

interface ProductListProps {
  products: Product[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onAddToCombo: (product: Product) => void;
  comboItems: Product[];
}

export function ProductList({
  products,
  searchTerm,
  setSearchTerm,
  onAddToCombo,
  comboItems,
}: ProductListProps) {
  const comboItemIds = new Set(comboItems.map((p) => p.id));

  return (
    <main>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-headline font-semibold">Products</h1>
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search products..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCombo={onAddToCombo}
            isInCombo={comboItemIds.has(product.id)}
          />
        ))}
        {products.length === 0 && (
          <div className="col-span-full text-center py-12 text-muted-foreground">
            <p>No products found matching your search.</p>
          </div>
        )}
      </div>
    </main>
  );
}
