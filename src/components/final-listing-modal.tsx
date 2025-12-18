"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";

interface FinalListingModalProps {
  isOpen: boolean;
  onClose: () => void;
  listingDetails: string;
  comboName: string;
}

export function FinalListingModal({
  isOpen,
  onClose,
  listingDetails,
  comboName,
}: FinalListingModalProps) {
  const [hasCopied, setHasCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(listingDetails);
      setHasCopied(true);
      toast({
        title: "Copied to Clipboard!",
        description: "The listing details have been copied successfully.",
      });
      setTimeout(() => setHasCopied(false), 2000);
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Copy Failed",
        description: "Could not copy text to clipboard.",
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline">Finalised Listing: {comboName}</DialogTitle>
          <DialogDescription>
            Your AI-generated product listing is ready. Copy and paste it into Smartbiz.amazon.in.
          </DialogDescription>
        </DialogHeader>
        <div className="relative">
            <ScrollArea className="h-[50vh] rounded-md border bg-secondary/30">
                <pre className="p-4 text-sm font-code whitespace-pre-wrap">
                    {listingDetails}
                </pre>
            </ScrollArea>
            <Button
              size="icon"
              variant="secondary"
              className="absolute top-2 right-2 h-8 w-8"
              onClick={handleCopy}
              aria-label="Copy listing details"
            >
              {hasCopied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
            </Button>
        </div>
        <DialogFooter>
          <Button onClick={onClose}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
