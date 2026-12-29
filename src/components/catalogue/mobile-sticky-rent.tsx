"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Check, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useKit } from "@/components/kit/kit-provider";
import { QuantityPicker, useProductQuantity } from "@/components/kit/quantity-picker";
import { formatPrice } from "@/lib/currency";

export interface MobileStickyRentProps {
  productSlug: string;
  dayRate: number;
  currency: string;
  /** Nothing to book yet (e.g. "coming soon") — both actions disable. */
  isAvailable?: boolean;
}

// Mobile-only sticky action bar for the product detail page — desktop keeps
// its existing inline `ProductActions` untouched (this renders `lg:hidden`).
function MobileStickyRent({ productSlug, dayRate, currency, isAvailable = true }: MobileStickyRentProps) {
  const router = useRouter();
  const { addItem, openDrawer, hydrated } = useKit();
  // Stays "In Cart" for as long as the item is in the cart, so it can't be added twice by accident.
  const { quantity, setQuantity, inCart: added, locked } = useProductQuantity(productSlug);

  // Rendered on <body>: the smooth-scroll wrapper is transformed, which would
  // otherwise pin this bar to the end of the page instead of the screen.
  if (!hydrated) return null;
  return createPortal(
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 px-5 py-3 backdrop-blur-md lg:hidden">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          {dayRate > 0 ? (
            <div className="shrink-0">
              <p className="font-mono text-lg leading-none font-semibold">{formatPrice(dayRate, currency)}</p>
              <p className="text-meta mt-1">/ day</p>
            </div>
          ) : (
            <p className="text-label">Quantity</p>
          )}
          <QuantityPicker
            quantity={quantity}
            onChange={setQuantity}
            disabled={locked || (!added && !isAvailable)}
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={added ? "secondary" : "outline"}
            size="lg"
            className="flex-1"
            aria-label={added ? "In cart — view cart" : "Add to cart"}
            disabled={!added && !isAvailable}
            onClick={() => {
              if (added) openDrawer();
              else addItem(productSlug, quantity);
            }}
          >
            {added ? <Check /> : <Plus />}
            {!isAvailable && !added ? "Coming Soon" : added ? "In Cart" : "Add to Cart"}
          </Button>
          <Button
            size="lg"
            className="flex-1"
            disabled={!isAvailable}
            onClick={() => {
              if (!added) addItem(productSlug, quantity, { silent: true });
              router.push("/kit");
            }}
          >
            Rent Now
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export { MobileStickyRent };
