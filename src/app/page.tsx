import Link from "next/link";
import Image from "next/image";
import prisma from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const revalidate = 0; // Ensure fresh data on every request

export default async function Home() {
  const products = await prisma.product.findMany({
    take: 8,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex flex-col gap-8 pb-10">
      {/* Hero Section */}
      <section className="relative w-full h-[500px] flex items-center justify-center bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80")',
          }}
        />
        <div className="relative z-20 container text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            Descubre la Nueva Colección
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Productos exclusivos y tecnología de vanguardia al mejor precio.
          </p>
          <Button size="lg" asChild className="text-lg px-8 py-6">
            <Link href="/products">Ver Productos</Link>
          </Button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold tracking-tight">
            Productos Destacados
          </h2>
          <Link href="/products" className="text-primary hover:underline">
            Ver todos
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="h-full flex flex-col justify-between hover:shadow-lg transition-shadow"
            >
              <CardHeader className="p-0 overflow-hidden relative aspect-square">
                {product.imageUrl && (
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
                {!product.imageUrl && (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}
              </CardHeader>
              <CardContent className="pt-4 px-4 flex-1">
                <CardTitle className="text-lg mb-2 line-clamp-1">
                  {product.name}
                </CardTitle>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-lg">
                    ${Number(product.price).toFixed(2)}
                  </span>
                  {product.stock > 0 ? (
                    <Badge
                      variant="outline"
                      className="text-green-600 border-green-200 bg-green-50"
                    >
                      En Stock
                    </Badge>
                  ) : (
                    <Badge variant="destructive">Agotado</Badge>
                  )}
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full" asChild>
                  <Link href={`/products/${product.id}`}>Ver Detalles</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Categories / Promo Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative h-[300px] rounded-lg overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80"
              alt="Electrónica"
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <h3 className="text-3xl font-bold text-white uppercase tracking-wider">
                Electrónica
              </h3>
            </div>
          </div>
          <div className="relative h-[300px] rounded-lg overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80"
              alt="Ropa"
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <h3 className="text-3xl font-bold text-white uppercase tracking-wider">
                Moda
              </h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
