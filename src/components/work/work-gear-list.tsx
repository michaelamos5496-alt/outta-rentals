"use client";

import Link from "next/link";
import { Check, Plus, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useKit } from "@/components/kit/kit-provider";
import { getProductBySlug } from "@/lib/catalogue";
import { formatPrice } from "@/lib/currency";
import type { WorkEquipmentUsed } from "@/lib/content/work";

/** "Rent this kit" panel: each item the shoot used, plus a one-click add-all. */
export function WorkGearList({ items: gear }: { items: WorkEquipmentUsed[] }) {
  const { addItem, items, openDrawer } = useKit();

  const rows = gear
    .map((g) => ({ ...g, product: getProductBySlug(g.productSlug) }))
    .filter((r): r is typeof r & { product: NonNullable<typeof r.product> } => Boolean(r.product));

  const inCart = (slug: string) => items.some((i) => i.productSlug === slug);
  const allInCart = rows.length > 0 && rows.every((r) => inCart(r.product.slug));
  const dayTotal = rows.reduce((sum, r) => sum + r.product.dayRate * r.quantity, 0);
  const currency = rows[0]?.product.currency;

  function addAll() {
    for (const r of rows) {
      if (!inCart(r.product.slug)) addItem(r.product.slug, r.quantity, { silent: true });
    }
    openDrawer();
  }

  if (rows.length === 0) return null;

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <p className="text-label">Rent this kit</p>
      <p className="text-small mt-1">The gear used on this shoot, ready to book.</p>

      <div className="mt-4 flex flex-col gap-2">
        {rows.map(({ product, quantity }) => {
          const added = inCart(product.slug);
          return (
            <div
              key={product.slug}
              className="flex items-center justify-between gap-3 border border-border py-2.5 pr-2.5 pl-3.5"
            >
              <Link href={`/equipment/${product.slug}`} className="min-w-0 hover:text-brand">
                <p className="truncate text-sm font-medium">
                  {product.name}
                  {quantity > 1 ? <span className="text-muted-foreground"> ×{quantity}</span> : null}
                </p>
                <p className="text-meta">{formatPrice(product.dayRate, product.currency)}/day</p>
              </Link>
              <Button
                variant={added ? "secondary" : "outline"}
                size="sm"
                aria-label={added ? `${product.name} is in your cart` : `Add ${product.name} to cart`}
                onClick={() => (added ? openDrawer() : addItem(product.slug, quantity))}
              >
                {added ? <Check /> : <Plus />}
                <span className="hidden sm:inline">{added ? "In Cart" : "Add"}</span>
              </Button>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        <span className="text-small">Kit total</span>
        <span className="text-sm font-semibold">
          {formatPrice(dayTotal, currency)}
          <span className="font-normal text-muted-foreground">/day</span>
        </span>
      </div>

      <Button
        variant={allInCart ? "secondary" : "default"}
        className="mt-4 w-full"
        onClick={allInCart ? openDrawer : addAll}
      >
        {allInCart ? <Check /> : <ShoppingBag />}
        {allInCart ? "Kit in cart, view cart" : "Add whole kit to cart"}
      </Button>
    </div>
  );
}
