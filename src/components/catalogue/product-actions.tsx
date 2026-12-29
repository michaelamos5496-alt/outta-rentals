"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Check, MessageCircle, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useKit } from "@/components/kit/kit-provider";
import { QuantityPicker, useProductQuantity } from "@/components/kit/quantity-picker";

export interface ProductActionsProps {
  productSlug: string;
  productName: string;
  /** Nothing to book yet (e.g. "coming soon") — both actions disable. */
  isAvailable?: boolean;
}

function ProductActions({ productSlug, isAvailable = true }: ProductActionsProps) {
  const router = useRouter();
  const { addItem, openDrawer } = useKit();
  // Stays "In Cart" for as long as the item is in the cart, so it can't be added twice by accident.
  const { quantity, setQuantity, inCart: added, locked } = useProductQuantity(productSlug);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-label">Quantity</p>
        <QuantityPicker
          quantity={quantity}
          onChange={setQuantity}
          disabled={locked || (!added && !isAvailable)}
        />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          size="lg"
          variant={added ? "secondary" : "default"}
          className="flex-1"
          disabled={!added && !isAvailable}
          onClick={() => {
            if (added) openDrawer();
            else addItem(productSlug, quantity);
          }}
        >
          {added ? <Check /> : <Plus />}
          {!isAvailable && !added ? "Coming Soon" : added ? "In Cart — view cart" : "Add to Cart"}
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="flex-1"
          disabled={!isAvailable}
          onClick={() => {
            if (!added) addItem(productSlug, quantity, { silent: true });
            router.push("/kit");
          }}
        >
          <MessageCircle /> Checkout via WhatsApp
        </Button>
      </div>
    </div>
  );
}

export { ProductActions };
