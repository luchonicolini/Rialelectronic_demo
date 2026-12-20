import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { WhatsappFloat } from "@/components/home/whatsapp-float";
import { ProductDetailView } from "@/components/commerce/product-detail-view";
import {
  getProductBySlug,
  getAllProductSlugs,
  getRelatedProducts,
} from "@/data/mock-catalog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllProductSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Producto no encontrado",
    };
  }

  return {
    title: `${product.name} (${product.brand}) — Cotización y Stock`,
    description:
      product.description ||
      `Consultá precio en dólares y cotización en USDT de ${product.name}. Equipos nuevos sellados en caja cerrada con garantía.`,
    openGraph: {
      title: `${product.name} — Rial Electrónica`,
      description: `Cotización al instante de ${product.name} en USD y USDT. Atención personalizada por WhatsApp.`,
      images: [
        {
          url: product.image,
          alt: `${product.brand} ${product.name}`,
        },
      ],
    },
  };
}

async function ProductDetailContent({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.id, product.categorySlug);

  return (
    <ProductDetailView
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}

function ProductDetailSkeleton() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 xl:px-14">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="aspect-square w-full animate-pulse rounded-3xl bg-elevated" />
        <div className="space-y-4">
          <div className="h-5 w-32 animate-pulse rounded bg-elevated" />
          <div className="h-10 w-3/4 animate-pulse rounded bg-elevated" />
          <div className="h-24 w-full animate-pulse rounded-2xl bg-elevated" />
          <div className="h-12 w-full animate-pulse rounded-full bg-elevated" />
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailPage({ params }: Props) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground antialiased selection:bg-[var(--accent)] selection:text-[var(--accent-contrast)]">
      <SiteHeader />
      <main id="contenido" className="flex-1">
        <Suspense fallback={<ProductDetailSkeleton />}>
          <ProductDetailContent params={params} />
        </Suspense>
      </main>
      <SiteFooter />
      <WhatsappFloat />
    </div>
  );
}
