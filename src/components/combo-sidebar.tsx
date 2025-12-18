"use client";

import { useState } from "react";
import { X, LoaderCircle, Sparkles } from "lucide-react";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FinalListingModal } from "@/components/final-listing-modal";
import { generateFinalListingAction } from "@/app/actions";
import { ScrollArea } from "./ui/scroll-area";
import { useToast } from "@/hooks/use-toast";

interface ComboSidebarProps {
  comboItems: Product[];
  onRemoveFromCombo: (productId: string) => void;
  onClearCombo: () => void;
}

export function ComboSidebar({ comboItems, onRemoveFromCombo, onClearCombo }: ComboSidebarProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [finalListing, setFinalListing] = useState<{listingDetails: string, comboName: string} | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();

  const handleFinalize = async () => {
    setIsGenerating(true);
    const result = await generateFinalListingAction(comboItems);

    if ('error' in result) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: result.error,
      });
    } else {
      setFinalListing(result);
      setIsModalOpen(true);
    }
    setIsGenerating(false);
  };

  const totalMrp = comboItems.reduce((sum, item) => sum + item.mrp, 0);
  const totalSellingPrice = comboItems.reduce((sum, item) => sum + item.sellingPrice, 0);

  return (
    <>
      <Card className="flex flex-col h-full sticky top-24">
        <CardHeader>
          <CardTitle className="font-headline text-primary">Current Combo</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col flex-grow p-0">
          <ScrollArea className="flex-grow px-6">
            {comboItems.length === 0 ? (
              <div className="h-full flex items-center justify-center text-center text-muted-foreground">
                <p>Select products to create a combo.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {comboItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-2 rounded-md bg-secondary/50">
                    <p className="text-sm font-medium truncate flex-1 pr-2">{item.name}</p>
                    <span className="text-sm font-semibold">₹{item.sellingPrice.toLocaleString()}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 ml-2"
                      onClick={() => onRemoveFromCombo(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
          
          {comboItems.length > 0 && (
            <div className="px-6 py-4 border-t mt-auto">
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span>Total MRP:</span>
                  <span className="line-through text-muted-foreground">₹{totalMrp.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <span>Selling Price:</span>
                  <span className="text-primary">₹{totalSellingPrice.toLocaleString()}</span>
                </div>
              </div>
              <Separator className="my-4"/>
              <div className="flex flex-col gap-2">
                 <Button
                    variant="accent"
                    className="w-full bg-accent text-accent-foreground"
                    onClick={handleFinalize}
                    disabled={isGenerating}
                  >
                    {isGenerating ? (
                      <LoaderCircle className="animate-spin" />
                    ) : (
                      <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    Finalise Combo
                  </Button>
                  <Button variant="outline" size="sm" onClick={onClearCombo}>Clear Combo</Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      {finalListing && (
        <FinalListingModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setFinalListing(null);
          }}
          listingDetails={finalListing.listingDetails}
          comboName={finalListing.comboName}
        />
      )}
    </>
  );
}
