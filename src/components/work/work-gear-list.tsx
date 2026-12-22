"use client";

import Link from "next/link";
import { Check, Plus, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useKit } from "@/components/kit/kit-provider";
import { getProductBySlug } from "@/lib/catalogue";
import { categories } from "@/lib/catalogue/categories";
import { formatPrice } from "@/lib/currency";
import type { WorkProject } from "@/lib/content/work";

/**
 * "Rent this kit" panel: every piece of gear seen in the shoot's BTS, grouped
 * under the site's equipment categories (same order as the Equipment menu),
 * each linked to its product page — plus a one-click add-all. Gear with no
 * catalogue match is listed unlinked under "Also on set".
 */
export function WorkGearList({ project }: { project: Pick<WorkProject, "equipmentUsed" | "alsoOnSet"> }) {
  const { addItem, items, openDrawer } = useKit();

  const rows = project.equipmentUsed
    .map((g) => ({ ...g, product: getProductBySlug(g.productSlug) }))
    .filter((r): r is typeof r & { product: NonNullable<typeof r.product> } => Boolean(r.product));

  const groups = categories
    .map((c) => ({ category: c, rows: rows.filter((r) => r.product.categorySlug === c.slug) }))
    .filter((g) => g.rows.length > 0);
  // Anything in a category not in the menu list still shows, at the end.
  const known = new Set(categories.map((c) => c.slug));
  const leftovers = rows.filter((r) => !known.has(r.product.categorySlug));

  const inCart = (slug: string) => items.some((i) => i.productSlug === slug);
  const allInCart = rows.length > 0 && rows.every((r) => inCart(r.product.slug));
  const dayTotal = rows.reduce((sum, r) => sum + r.product.dayRate * r.quantity, 0);
  const currency = rows[0]?.product.currency;
  const also = project.alsoOnSet ?? [];

  function addAll() {
    for (const r of rows) {
      if (!inCart(r.product.slug)) addItem(r.product.slug, r.quantity, { silent: true });
    }
    openDrawer();
  }

  if (rows.length === 0 && also.length === 0) return null;

  const renderRow = ({ product, quantity }: (typeof rows)[number]) => {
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
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <p className="text-label">Rent this kit</p>
      <p className="text-small mt-1">Every piece of OUTTA gear seen on this shoot, ready to book.</p>

      <div className="mt-5 flex flex-col gap-5">
        {groups.map(({ category, rows: groupRows }) => (
          <div key={category.slug}>
            <Link
              href={`/equipment/${category.slug}`}
              className="mb-2 inline-block font-mono text-[0.6875rem] tracking-[0.08em] text-muted-foreground uppercase hover:text-brand"
            >
              {category.name}
            </Link>
            <div className="flex flex-col gap-2">{groupRows.map(renderRow)}</div>
          </div>
        ))}
        {leftovers.length > 0 ? (
          <div>
            <p className="mb-2 font-mono text-[0.6875rem] tracking-[0.08em] text-muted-foreground uppercase">Other</p>
            <div className="flex flex-col gap-2">{leftovers.map(renderRow)}</div>
          </div>
        ) : null}
      </div>

      {rows.length > 0 ? (
        <>
          <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
            <span className="text-small">Kit total ({rows.length} items)</span>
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
        </>
      ) : null}

      {also.length > 0 ? (
        <div className="mt-5 border-t border-border pt-4">
          <p className="font-mono text-[0.6875rem] tracking-[0.08em] text-muted-foreground uppercase">Also on set</p>
          <ul className="mt-2 flex flex-col gap-1">
            {also.map((g) => (
              <li key={g.name} className="text-small">
                {g.name} <span className="text-muted-foreground/70">· {g.category}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
