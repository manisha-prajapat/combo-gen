"use client";

import Image from "next/image";
import { PlusCircle } from "lucide-react";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";


interface ProductCardProps {
  product: Product;
  onAddToCombo: (product: Product) => void;
  isInCombo: boolean;
}

export function ProductCard({
  product,
  onAddToCombo,
  isInCombo,
}: ProductCardProps) {
  const isLowStock = product.quantity < 10;

  return (
    <Card
      className={cn(
        "flex flex-col overflow-hidden transition-shadow hover:shadow-lg",
        isLowStock && "border-destructive/50 ring-2 ring-destructive/20",
        isInCombo && "ring-2 ring-primary"
      )}
    >
      <CardHeader className="p-0 relative">
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={400}
          height={300}
          className="object-cover aspect-[4/3] w-full"
          data-ai-hint={product.imageHint}
        />
         {isLowStock && (
           <div className="absolute top-2 right-2 bg-destructive text-destructive-foreground px-2 py-1 text-xs font-bold rounded-full">
            LOW STOCK
          </div>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-base font-bold font-headline mb-1">
          {product.name}
        </CardTitle>
        <CardDescription className="text-xs line-clamp-2">
          {product.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <div>
          <p className="font-semibold text-lg text-primary">
            ₹{product.sellingPrice.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground line-through">
            ₹{product.mrp.toLocaleString()}
          </p>
        </div>
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div>
                        <Button
                            size="sm"
                            variant={isInCombo ? "secondary" : "default"}
                            onClick={() => onAddToCombo(product)}
                            disabled={isInCombo}
                            aria-label={`Add ${product.name} to combo`}
                        >
                            <PlusCircle />
                            <span className="ml-2">{isInCombo ? 'Added' : 'Add'}</span>
                        </Button>
                    </div>
                </TooltipTrigger>
                <TooltipContent>
                    <p>{isInCombo ? "Product is already in the combo" : "Add to combo"}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
      </CardFooter>
    </Card>
  );
}
