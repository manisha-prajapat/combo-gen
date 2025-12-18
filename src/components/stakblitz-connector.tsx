"use client";

import { useState, useMemo, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/types";
import { Header } from "@/components/header";
import { ProductList } from "@/components/product-list";
import { ComboSidebar } from "@/components/combo-sidebar";

interface StakblitzConnectorProps {
  initialProducts: Product[];
}

export function StakblitzConnector({ initialProducts }: StakblitzConnectorProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [combo, setCombo] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isRefreshing, startRefreshTransition] = useTransition();
  const router = useRouter();

  const handleRefresh = () => {
    startRefreshTransition(() => {
      router.refresh();
    });
  };

  const addToCombo = (product: Product) => {
    if (!combo.find((p) => p.id === product.id)) {
      setCombo((prevCombo) => [...prevCombo, product]);
    }
  };

  const removeFromCombo = (productId: string) => {
    setCombo((prevCombo) => prevCombo.filter((p) => p.id !== productId));
  };
  
  const clearCombo = () => {
    setCombo([]);
  }

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products;
    return products.filter((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header onRefresh={handleRefresh} isRefreshing={isRefreshing} />
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_384px] gap-6 p-4 sm:p-6">
        <ProductList
          products={filteredProducts}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onAddToCombo={addToCombo}
          comboItems={combo}
        />
        <aside className="hidden lg:flex flex-col">
          <ComboSidebar
            comboItems={combo}
            onRemoveFromCombo={removeFromCombo}
            onClearCombo={clearCombo}
          />
        </aside>
      </div>
    </div>
  );
}
