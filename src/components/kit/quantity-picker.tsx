"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useKit } from "@/components/kit/kit-provider";

/**
 * How many of a product the customer wants. Before it's in the cart this is a
 * local choice; once it's in the cart it reads and edits the cart's quantity.
 * Locked for items that came with a package, whose quantities are fixed.
 */
export function useProductQuantity(productSlug: string) {
  const { items, setQuantity: setCartQuantity } = useKit();
  const [chosen, setChosen] = React.useState(1);
  const line = items.find((i) => i.productSlug === productSlug);

  return {
    quantity: line?.quantity ?? chosen,
    setQuantity: (next: number) => {
      const quantity = Math.max(1, next);
      if (line) setCartQuantity(productSlug, quantity);
      else setChosen(quantity);
    },
    inCart: Boolean(line),
    locked: Boolean(line?.packageSlug),
  };
}

export interface QuantityPickerProps {
  quantity: number;
  onChange: (quantity: number) => void;
  disabled?: boolean;
}

function QuantityPicker({ quantity, onChange, disabled }: QuantityPickerProps) {
  return (
    <div className="flex items-center gap-1 rounded-lg border border-input">
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Decrease quantity"
        disabled={disabled || quantity <= 1}
        onClick={() => onChange(quantity - 1)}
      >
        <Minus />
      </Button>
      <span className="min-w-6 text-center text-sm tabular-nums" aria-live="polite">
        {quantity}
      </span>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Increase quantity"
        disabled={disabled}
        onClick={() => onChange(quantity + 1)}
      >
        <Plus />
      </Button>
    </div>
  );
}

export { QuantityPicker };
