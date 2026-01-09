import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";

export const revalidate = 0;

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductPage(props: ProductPageProps) {
  const params = await props.params;
  const product = await prisma.product.findUnique({
    where: { id: params.id },
    include: { category: true },
  });

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/products"
        className="flex items-center text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Volver a Productos
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Image Gallery (Single Image for now) */}
        <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 border">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              No Image
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Badge variant="secondary" className="mb-2">
                {product.category?.name || "Sin Categoría"}
              </Badge>
              {product.stock > 0 ? (
                <Badge
                  variant="outline"
                  className="text-green-600 border-green-200 bg-green-50"
                >
                  En Stock ({product.stock})
                </Badge>
              ) : (
                <Badge variant="destructive">Agotado</Badge>
              )}
            </div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-2xl font-bold text-primary mb-4">
              ${Number(product.price).toFixed(2)}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="mt-auto pt-6 border-t">
            <Button
              size="lg"
              className="w-full md:w-auto text-lg px-8"
              disabled={product.stock <= 0}
            >
              {product.stock > 0 ? "Añadir al Carrito" : "Agotado"}
            </Button>
            <p className="text-xs text-muted-foreground mt-4 text-center md:text-left">
              Envío gratuito en pedidos superiores a $50.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
