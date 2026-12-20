"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus, Check } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import type { Product } from "@/data/mock-catalog";
import { whatsappUrl } from "@/lib/site";
import { useCart } from "@/context/cart-context";
import { ProductImage } from "@/components/ui/product-image";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className = "" }: ProductCardProps) {
  const { addItem, isInCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const reducedMotion = useReducedMotion();
  const inCart = isInCart(product.id);

  const handleAddToList = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    setJustAdded(true);
    setClickCount((c) => c + 1);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const waLink = whatsappUrl(
    `¡Hola Rial Electrónica! Quiero consultar cotización y stock de ${product.name} (${product.brand}).`
  );

  const details =
    product.subtitleSpecs ||
    (product.specs && product.specs.length > 0
      ? product.specs.slice(0, 2).join(" · ")
      : null);

  return (
    <article
      className={`product-card group flex flex-col justify-between h-full ${className}`}
    >
      {/* Contenedor Fotográfico con Aspect Ratio y Enlace al Detalle */}
      <Link
        href={`/producto/${product.id}`}
        aria-label={`Ver detalles de ${product.name}`}
        className="relative block aspect-square w-full rounded-2xl bg-elevated/65 border border-border/70 p-4 sm:p-6 overflow-hidden transition-all duration-300 group-hover:border-foreground/20 group-hover:bg-surface group-hover:shadow-md"
      >
        {/* Badge de Descuento en Esquina Superior Derecha Biselada */}
        {product.discountBadge && (
          <div className="absolute top-0 right-0 z-10 px-2.5 py-1.5 sm:px-3 sm:py-1.5 bg-[var(--error)] text-white rounded-bl-2xl flex items-center justify-center shadow-xs font-bold leading-none select-none">
            <span className="text-[11px] sm:text-xs font-bold tracking-tight whitespace-nowrap">
              {product.discountBadge}
            </span>
          </div>
        )}

        {/* Imagen Centrada con Efecto Zoom en Hover y Fallback Automático */}
        <div className="relative w-full h-full flex items-center justify-center p-1.5 sm:p-2.5">
          <div className="relative w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
            <ProductImage
              src={product.image}
              alt={`${product.brand} ${product.name}`}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 380px"
              className="object-contain"
            />
          </div>
        </div>
      </Link>

      {/* Meta, Título y Especificaciones con la Tipografía Estándar del Sitio */}
      <div className="mt-3 flex flex-col flex-1">
        <span className="text-xs font-medium text-muted-foreground tracking-tight">
          {product.brand} · {product.category}
        </span>
        <h3 className="text-base font-bold text-foreground tracking-tight mt-1 line-clamp-1 group-hover:text-[var(--accent)] transition-colors">
          <Link href={`/producto/${product.id}`} title={product.name}>
            {product.name}
          </Link>
        </h3>
        {details && (
          <p className="text-xs font-normal text-muted-foreground mt-1 line-clamp-1">
            {details}
          </p>
        )}
      </div>

      {/* Footer: Precios y Botón Circular de Acción */}
      <div className="mt-3.5 pt-2.5 flex items-center justify-between gap-2 border-t border-border/60">
        <div className="flex flex-col items-start gap-0.5 min-w-0">
          <strong className="text-[15px] sm:text-lg font-bold text-[var(--success)] tracking-tight leading-tight tabular-nums whitespace-nowrap">
            US$ {product.priceUsd.toLocaleString("es-AR")}
          </strong>
          {product.originalPriceUsd && (
            <span className="text-[11px] sm:text-xs text-muted-foreground line-through leading-tight tabular-nums whitespace-nowrap">
              US$ {product.originalPriceUsd.toLocaleString("es-AR")}
            </span>
          )}
        </div>

        {/* Acciones: Botón Secundario (Añadir a lista con micro-animación) + Botón Primario (WhatsApp) */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Botón Secundario: Añadir a lista de consulta con micro-interacción */}
          <div className="relative flex items-center justify-center">
            {/* Badge flotante +1 al presionar */}
            <AnimatePresence>
              {justAdded && !reducedMotion && (
                <motion.span
                  key={clickCount}
                  initial={{ opacity: 0, y: 0, scale: 0.5 }}
                  animate={{ opacity: 1, y: -26, scale: 1 }}
                  exit={{ opacity: 0, y: -34, scale: 0.8 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute -top-1 z-30 select-none whitespace-nowrap rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-black tracking-tight text-white shadow-md shadow-emerald-600/35"
                >
                  +1
                </motion.span>
              )}
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={handleAddToList}
              aria-label={`Añadir ${product.name} a la lista de cotización`}
              title={
                justAdded
                  ? "¡Añadido a la lista!"
                  : inCart
                  ? "Sumar una unidad más"
                  : "Añadir a la lista de consulta"
              }
              whileTap={reducedMotion ? undefined : { scale: 0.82 }}
              whileHover={reducedMotion ? undefined : { scale: 1.08 }}
              animate={
                justAdded && !reducedMotion
                  ? {
                      scale: [1, 1.25, 0.94, 1],
                      transition: { duration: 0.4, ease: "easeOut" },
                    }
                  : { scale: 1 }
              }
              className={`relative size-8 sm:size-10 rounded-full border flex items-center justify-center transition-colors duration-200 ${
                justAdded
                  ? "border-emerald-600 bg-emerald-50 text-emerald-700 ring-4 ring-emerald-500/25 shadow-sm"
                  : inCart
                  ? "border-emerald-500/50 bg-emerald-50/60 text-emerald-700 hover:bg-emerald-100/60"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground hover:bg-elevated hover:border-foreground/30 shadow-2xs"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {justAdded ? (
                  <motion.span
                    key="just-added"
                    initial={reducedMotion ? false : { scale: 0.4, rotate: -60 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 45 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                    className="flex items-center justify-center text-emerald-600"
                  >
                    <Check className="size-4 stroke-[2.8]" />
                  </motion.span>
                ) : inCart ? (
                  <motion.span
                    key="in-cart"
                    initial={reducedMotion ? false : { scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="flex items-center justify-center text-emerald-700"
                  >
                    <Check className="size-4 stroke-[2.2]" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="plus"
                    initial={reducedMotion ? false : { scale: 0.8, rotate: 90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 450, damping: 22 }}
                    className="flex items-center justify-center"
                  >
                    <Plus className="size-4 stroke-[2.2]" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          {/* Botón Primario: Consulta directa por WhatsApp */}
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Consultar cotización de ${product.name} por WhatsApp`}
            title="Consultar por WhatsApp"
            className="size-8 sm:size-10 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] flex items-center justify-center transition-all duration-300 hover:opacity-90 hover:scale-105 active:scale-95 shadow-2xs shrink-0"
          >
            <ArrowUpRight className="size-4 sm:size-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
